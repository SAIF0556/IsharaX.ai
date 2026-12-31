/**
 * Chapter games for Class 5 Maths, chapter 1: We the Travellers — I (हम हैं यात्री – 1). Book: Maths Mela,
 * eemm101.pdf / ehmm101.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch1-`. Test: __tests__/chapterGames/class5/maths/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { markValue, numberLine } from '@/lineart/gen/numberline';
import { expanded, g, nameEn, nameHi, nearest, placeChart } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { num, numFill, numQuiz, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { CARS, VEHICLES, children, notesOf, vehiclesNeeded } from '@/lineart/lessons/class5/maths/ch1';

/** The numbers the chart quiz shows, each with two plausible misreadings. */
export const CHART_NUMBERS: ReadonlyArray<readonly [number, number, number]> = [
  [23004, 2304, 23040],
  [70405, 7405, 74050],
  [10304, 13040, 1304],
  [45867, 45687, 54867],
  [13520, 1352, 13502],
  [8062, 8620, 862],
];

/** The book's sequences to continue (p. 5): the shown numbers, then the right next one. */
export const NEXT_IN: ReadonlyArray<{ shown: readonly number[]; next: number; wrong: readonly number[] }> = [
  { shown: [5501, 6401, 7301], next: 8201, wrong: [8301, 7401] },
  { shown: [10100, 10200, 10300], next: 10400, wrong: [11300, 10310] },
  { shown: [10992, 10993], next: 10994, wrong: [11993, 10995] },
  { shown: [10794, 10796, 10798], next: 10800, wrong: [10799, 10900] },
  { shown: [82350, 83350], next: 84350, wrong: [83450, 93350] },
  { shown: [73005, 72004], next: 71003, wrong: [71004, 74006] },
];

const name = (n: number) => bi(nameEn(n), nameHi(n));
const ROUND_TO = [3176, 4017, 5789, 2346, 8203, 6550] as const;

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 1,
  topicId: 'class5.maths.1',
  games: [
    {
      id: 'c5-maths-ch1-read-chart',
      kind: 'quiz',
      title: bi('Read the chart', 'सारणी पढ़ो'),
      intro: bi('Read the digits in the place-value chart. Which number is it?', 'स्थानीय मान सारणी के अंक पढ़ो। यह कौन-सी संख्या है?'),
      rounds: CHART_NUMBERS.map(([n, a, b], i) =>
        numQuiz(
          bi('Which number does the chart show?', 'सारणी कौन-सी संख्या दिखाती है?'),
          n,
          [a, b],
          bi(`${expanded(n)} = ${g(n)}.`, `${expanded(n)} = ${g(n)}।`),
          i % 3,
          picture(d => {
            placeChart(d, 60, 60, [n], { at: 0.2, rh: 40 });
          }),
        ),
      ),
    },
    {
      id: 'c5-maths-ch1-nearest',
      kind: 'quiz',
      title: bi('The hungry rabbit', 'भूखा खरगोश'),
      intro: bi('Find the nearest ten, hundred or thousand. Look at the middle mark.', 'निकटतम दहाई, सैकड़ा या हजार ढूँढ़ो। बीच का निशान देखो।'),
      rounds: ROUND_TO.map((n, i) => {
        const unit = [10, 100, 1000][i % 3] ?? 10;
        const lo = Math.floor(n / unit) * unit;
        const place = [bi('ten', 'की निकटतम दहाई'), bi('hundred', 'का निकटतम सैकड़ा'), bi('thousand', 'का निकटतम हजार')][i % 3] ?? bi('ten', 'की निकटतम दहाई');
        return numQuiz(
          bi(`What is the nearest ${place.en} of ${g(n)}?`, `${g(n)} ${place.hi} क्या है?`),
          nearest(n, unit),
          [nearest(n, unit) === lo ? lo + unit : lo, nearest(n, 100), nearest(n, 1000), nearest(n, 10), lo - unit],
          bi(`${g(n)} is ${nearest(n, unit) === lo ? 'before' : 'past'} the middle, ${g(lo + unit / 2)}.`, `${g(n)} बीच वाली ${g(lo + unit / 2)} से ${nearest(n, unit) === lo ? 'पहले' : 'आगे'} है।`),
          i % 3,
          picture(d => {
            const nl = numberLine(d, { min: lo, max: lo + unit, step: unit / 10, y: 130, at: 0.2, labelEvery: 5, label: v => g(v), size: 14 });
            markValue(d, nl, n, { at: 0.8, label: g(n), above: 22 });
            d.line([nl.at(lo + unit / 2)[0], 112], [nl.at(lo + unit / 2)[0], 124], { role: 'accent', stroke: 2, dash: true, at: 1 });
          }),
        );
      }),
    },
    {
      id: 'c5-maths-ch1-next',
      kind: 'fill_blank',
      title: bi('What comes next?', 'आगे क्या आएगा?'),
      intro: bi('Find the jump between the numbers. Then fill the blank.', 'संख्याओं के बीच की छलाँग ढूँढ़ो। फिर खाली जगह भरो।'),
      rounds: NEXT_IN.map((s, i) => {
        const by = (s.shown[1] ?? 0) - (s.shown[0] ?? 0);
        const text = `${s.shown.map(g).join(', ')}, ___`;
        return numFill(
          bi(text, text),
          s.next,
          s.wrong,
          bi(`Each jump is ${by < 0 ? `${g(-by)} less` : `${g(by)} more`}.`, `हर छलाँग ${by < 0 ? `${g(-by)} कम` : `${g(by)} अधिक`} है।`),
          i % 3,
        );
      }),
    },
    {
      id: 'c5-maths-ch1-in-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Put the cards in order. Compare from the left, one place at a time.', 'पत्रकों को क्रम से लगाओ। बाईं ओर से एक-एक स्थान की तुलना करो।'),
      rounds: [
        ordered(bi('Smallest to biggest (increasing order).', 'सबसे छोटी से सबसे बड़ी (आरोही क्रम)।'), [40347, 34407, 40473, 34740, 18926].sort((a, b) => a - b).map(n => num(n)), bi('Look at the ten thousands first, then the thousands.', 'पहले दस हजार देखो, फिर हजार।')),
        ordered(bi('E-bike prices: cheapest first.', 'इलेक्ट्रिक बाइक के मूल्य: सबसे सस्ता पहले।'), [90000, 89999, 94983, 49900, 39999].sort((a, b) => a - b).map(n => num(`₹${g(n)}`)), bi('₹89,999 is just 1 rupee less than ₹90,000.', '₹89,999, ₹90,000 से सिर्फ़ 1 रुपया कम है।')),
        ordered(bi('Town populations: biggest first (decreasing order).', 'नगरों की जनसंख्या: सबसे बड़ी पहले (अवरोही क्रम)।'), [65232, 53231, 56380, 51336, 66540].sort((a, b) => b - a).map(n => num(n)), bi('66,540 has the most thousands.', '66,540 में सबसे अधिक हजार हैं।')),
        ordered(
          bi('The river crossing: first trips first.', 'नदी पार करना: पहला चक्कर पहले।'),
          [bi('Take the sheep over', 'भेड़ को पार ले जाओ'), bi('Come back alone', 'अकेले लौटो'), bi('Take the lion over', 'शेर को पार ले जाओ'), bi('Bring the sheep back', 'भेड़ को वापस लाओ'), bi('Take the grass over', 'घास को पार ले जाओ')],
          bi('The sheep can never be left with the lion or the grass.', 'भेड़ को कभी शेर या घास के साथ अकेला नहीं छोड़ना।'),
        ),
        ordered(bi('Smallest to biggest.', 'सबसे छोटी से सबसे बड़ी।'), [9990, 10593, 13590, 49014, 50193].map(n => num(n)), bi('A 4-digit number is smaller than any 5-digit number.', '4 अंकों की संख्या किसी भी 5 अंकों की संख्या से छोटी है।')),
      ],
    },
    {
      id: 'c5-maths-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ियाँ मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Match each number with its name.', 'हर संख्या को उसके नाम से मिलाओ।'), [7209, 26050, 81200, 36001].map(n => [num(n), name(n)] as const)),
        pairs(bi('Match each name with its number.', 'हर नाम को उसकी संख्या से मिलाओ।'), [10010, 50005, 90009, 23230].map(n => [name(n), num(n)] as const), bi('An empty place gets a 0.', 'खाली स्थान पर 0 लिखो।')),
        pairs(bi('Match each number with its expanded form.', 'हर संख्या को उसके विस्तारित रूप से मिलाओ।'), [8062, 9980, 10304, 23004].map(n => [num(n), num(expanded(n))] as const)),
        pairs(
          bi(`Match each vehicle with how many carry ${children} children.`, `हर वाहन को उससे मिलाओ कि ${children} बच्चों के लिए कितने चाहिए।`),
          [2, 4, 5, 7].map(i => VEHICLES[i] ?? { name: bi('', ''), seats: 1 }).map(v => [bi(`${v.name.en} (${v.seats})`, `${v.name.hi} (${v.seats})`), num(vehiclesNeeded(v.seats))] as const),
          bi(`Share ${children} by the seats in one vehicle.`, `${children} को एक वाहन की सीटों से बाँटो।`),
        ),
        pairs(
          bi('₹7,934: match each note with how many.', '₹7,934: हर नोट को उसकी गिनती से मिलाओ।'),
          [...[10, 100, 500].map(v => [bi(`notes of ₹${g(v)}`, `₹${g(v)} के नोट`), num(notesOf(7934, v))] as const), [bi('thousands', 'हजार'), num(notesOf(7934, 1000))] as const],
          bi('Two ₹500 notes make ₹1,000.', '₹500 के दो नोट मिलकर ₹1,000।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true or false?', 'हर वाक्य पढ़ो। यह सही है या गलत?'),
      rounds: [
        tf(bi('9,990 is bigger than 49,014.', '9,990 संख्या 49,014 से बड़ी है।'), 9990 > 49014, bi('49,014 has 5 digits, so it is bigger.', '49,014 में 5 अंक हैं, इसलिए वह बड़ी है।')),
        tf(bi('10 thousands make 10,000.', '10 हजार मिलकर 10,000 बनते हैं।'), 10 * 1000 === 10000, bi('10 × 1,000 = 10,000.', '10 × 1,000 = 10,000।')),
        tf(bi('The nearest hundred of 2,346 is 2,400.', '2,346 का निकटतम सैकड़ा 2,400 है।'), nearest(2346, 100) === 2400, bi('46 is less than 50, so it is 2,300.', '46, 50 से कम है, तो 2,300।')),
        tf(bi(`Sheetal’s car (${g(CARS.sheetal)} km) has gone more than Ravi’s (${g(CARS.ravi)} km).`, `शीतल की कार (${g(CARS.sheetal)} कि.मी.) रवि की कार (${g(CARS.ravi)} कि.मी.) से अधिक चली है।`), CARS.sheetal > CARS.ravi, bi('6 ten thousands is more than 5.', '6 दस हजार, 5 से अधिक है।')),
        tf(bi('A cyclist at 15 km an hour goes 60 km in 4 hours.', '15 कि.मी. प्रति घंटे वाली साइकिल सवार 4 घंटे में 60 कि.मी. जाती है।'), 15 * 4 === 60, bi('15 + 15 + 15 + 15 = 60.', '15 + 15 + 15 + 15 = 60।')),
        tf(bi('In ₹7,934 there are 79 notes of ₹10.', '₹7,934 में ₹10 के 79 नोट हैं।'), notesOf(7934, 10) === 79, bi('There are 793 tens. 79 is the number of hundreds.', '793 दहाई हैं। 79 तो सैकड़ों की गिनती है।')),
        tf(bi('In Mira’s puzzle, 82 − 28 = 54, which is 9 × 6.', 'मीरा की पहेली में 82 − 28 = 54, जो 9 × 6 है।'), 82 - 28 === 54 && 9 * 6 === 54, bi('The digits 8 and 2 differ by 6.', 'अंक 8 और 2 में 6 का अंतर है।')),
        tf(bi('The caretaker had 20 horses after the thief came.', 'चोर के आने के बाद अश्वपाल के पास 20 घोड़े थे।'), false, bi('Only 19 were left. Corner horses were counted twice.', 'केवल 19 बचे थे। कोने के घोड़े दो बार गिने गए।')),
      ],
    },
    {
      id: 'c5-maths-ch1-sort',
      kind: 'sort',
      title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Nearest thousand: 7,000 or 8,000?', 'निकटतम हजार: 7,000 या 8,000?'),
          [num(7000), num(8000)],
          [[7126, 7030, 6999, 7499].map(n => num(n)), [7835, 7500, 8203, 7650].map(n => num(n))],
          bi('Below 7,500 goes to 7,000. From 7,500 on, it goes to 8,000.', '7,500 से कम हो तो 7,000। 7,500 या अधिक हो तो 8,000।'),
        ),
        sorted(
          bi('How many digits?', 'कितने अंक?'),
          [bi('4 digits', '4 अंक'), bi('5 digits', '5 अंक')],
          [[9990, 8045, 7209, 1478].map(n => num(n)), [10599, 49014, 20869, 10010].map(n => num(n))],
          bi('A 5-digit number has a ten-thousands digit.', '5 अंकों की संख्या में दस हजार का अंक होता है।'),
        ),
        sorted(
          bi('More or less than 50,000?', '50,000 से अधिक या कम?'),
          [bi('Less than 50,000', '50,000 से कम'), bi('More than 50,000', '50,000 से अधिक')],
          [[45858, 49900, 39999, 45045].map(n => num(n)), [51336, 53231, 65232, 50005].map(n => num(n))],
          bi('Look at the ten-thousands digit first: 4 or less is below 50,000.', 'पहले दस हजार का अंक देखो: 4 या कम हो तो 50,000 से कम।'),
        ),
        sorted(
          bi('River crossing: who can be left alone together?', 'नदी पार करना: किन्हें साथ अकेला छोड़ सकते हैं?'),
          [bi('Safe', 'सुरक्षित'), bi('Not safe', 'सुरक्षित नहीं')],
          [
            [bi('Lion and grass', 'शेर और घास'), bi('Lion alone', 'अकेला शेर'), bi('Grass alone', 'अकेली घास')],
            [bi('Lion and sheep', 'शेर और भेड़'), bi('Sheep and grass', 'भेड़ और घास'), bi('Lion, sheep and grass', 'शेर, भेड़ और घास')],
          ],
          bi('The sheep must not stay with the lion or the grass.', 'भेड़ को शेर या घास के साथ नहीं छोड़ सकते।'),
        ),
        sorted(
          bi('Is the nearest ten the same as the nearest hundred?', 'क्या निकटतम दहाई और निकटतम सैकड़ा एक ही है?'),
          [bi('Same', 'एक ही'), bi('Different', 'अलग')],
          [
            [4003, 6098, 2501, 8197].filter(n => nearest(n, 10) === nearest(n, 100)).map(n => num(n)),
            [3176, 4017, 5789, 2346].filter(n => nearest(n, 10) !== nearest(n, 100)).map(n => num(n)),
          ],
          bi('Round to the nearest ten and to the nearest hundred, then compare.', 'निकटतम दहाई और निकटतम सैकड़ा निकालकर तुलना करो।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch1-puzzles',
      kind: 'quiz',
      title: bi('Puzzles on the train', 'रेलगाड़ी में पहेलियाँ'),
      intro: bi('Sanju and Mira play on a train. Try their puzzles.', 'संजू और मीरा रेलगाड़ी में खेलते हैं। उनकी पहेलियाँ हल करो।'),
      rounds: [
        numQuiz(bi('Digits 4 and 1. What is 41 − 14?', 'अंक 4 और 1। 41 − 14 कितना है?'), 41 - 14, [37, 23], bi('The digits differ by 3, and 9 × 3 = 27.', 'अंकों में 3 का अंतर, और 9 × 3 = 27।'), 0),
        numQuiz(bi('Digits 1 and 9. What is 91 − 19?', 'अंक 1 और 9। 91 − 19 कितना है?'), 91 - 19, [82, 68], bi('9 − 1 = 8, and 9 × 8 = 72.', '9 − 1 = 8, और 9 × 8 = 72।'), 1),
        textQuiz(
          bi('Piles of 7 and 4 pebbles. Your turn. What do you do?', '7 और 4 कंकड़ों के ढेर। तुम्हारी बारी। क्या करोगे?'),
          bi('Take 3 from the 7', '7 में से 3 उठाओ'),
          [bi('Take 4 from the 4', '4 में से 4 उठाओ'), bi('Take 1 from the 7', '7 में से 1 उठाओ')],
          bi('Then both piles have 4. Keep them equal and you win.', 'तब दोनों ढेरों में 4 बचेंगे। बराबर रखो और जीतो।'),
          2,
        ),
        numQuiz(bi('How many trips does the boatman need, at the least?', 'नाविक को कम से कम कितने चक्कर लगाने होंगे?'), 7, [3, 5], bi('The sheep goes over twice and comes back once.', 'भेड़ दो बार पार जाती है और एक बार लौटती है।'), 1),
        numQuiz(bi('Every side of the stable shows 5. What is the fewest horses?', 'अस्तबल के हर ओर 5 दिखते हैं। कम से कम कितने घोड़े हैं?'), 10, [20, 16], bi('Horses in the 4 corners are counted on two sides.', '4 कोनों के घोड़े दो ओर गिने जाते हैं।'), 2),
      ],
    },
  ],
};
