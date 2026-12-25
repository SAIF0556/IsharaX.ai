/**
 * Chapter games for Class 4 Maths, chapter 10: Elephants, Tigers, and Leopards (हाथी, बाघ और तेंदुए). Book: Maths Mela,
 * demm110.pdf / dhmm110.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c4-maths-ch10-`. Test: __tests__/chapterGames/class4/maths/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { box } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { num, numFill, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class4/maths/ch8to14-games';
import {
  ASSAM,
  COMPARE,
  EASY,
  ELEPHANTS,
  JUICE,
  LEOPARDS,
  LEOPARDS_2022,
  SLIPS,
  TIGERS,
  VEHICLES,
  VISITORS,
  buses,
  easyAnswer,
  guava,
  october,
  orange,
  reverse,
  reverseTo,
  sign,
  taxis,
  tigersMP,
  tigersUK,
  tractors,
  winningMove,
} from '@/lineart/lessons/class4/maths/ch10';

const ADD1 = bi('add 1', '1 जोड़ो');
const ADD2 = bi('add 2', '2 जोड़ो');
const NO_SURE = bi('I cannot be sure to win', 'जीत पक्की नहीं');

/** The track 0..target with the other player's counter on `total`. */
function nimScene(total: number, target: number) {
  return picture((d: Draw) => {
    const w = Math.min(26, 286 / (target + 1));
    const x0 = 160 - (w * (target + 1)) / 2;
    for (let n = 0; n <= target; n++) box(d, x0 + n * w, 110, w, w, String(n), { at: 0.1 + n * 0.04, size: 13, hot: n === total });
    d.circle([x0 + total * w + w / 2, 96], 7, { role: 'accent', fill: 'accent', fillOpacity: 0.8, at: 0.8 });
    d.text([x0 + total * w + w / 2, 80], bi('other player', 'दूसरा खिलाड़ी'), { size: 12, at: 0.9 });
    d.text([160, 176], bi(`target ${target}: add 1 or 2`, `लक्षित संख्या ${target}: 1 या 2 जोड़ो`), { size: 14, role: 'primary', at: 1.2 });
  });
}

/** A NIM round: the other player is on `total`; is there a sure move? */
function nimRound(total: number, target: number, pos: number) {
  const move = winningMove(total, target);
  const right = move === 1 ? ADD1 : move === 2 ? ADD2 : NO_SURE;
  const why =
    move === null
      ? bi(`From ${total}, adding 1 or 2 leaves the other player a sure win.`, `${total} से 1 या 2 जोड़ने पर दूसरे खिलाड़ी की जीत पक्की हो जाती है।`)
      : bi(`${total} + ${move} = ${total + move}, a safe number. Then you reach ${target} first.`, `${total} + ${move} = ${total + move}, एक सुरक्षित संख्या। फिर तुम पहले ${target} पर पहुँचोगे।`);
  return textQuiz(
    bi(`Target ${target}. The other player reached ${total}. What should you do?`, `लक्षित संख्या ${target}। दूसरा खिलाड़ी ${total} पर पहुँचा। तुम्हें क्या करना चाहिए?`),
    right,
    [ADD1, ADD2, NO_SURE].filter(o => o.en !== right.en),
    why,
    pos,
    nimScene(total, target),
  );
}

const pair = (l: string, r: string | number): readonly [Bi, Bi] => [bi(l, l), bi(String(r), String(r))];

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 10,
  topicId: 'class4.maths.10',
  games: [
    {
      id: 'c4-maths-ch10-nim',
      kind: 'quiz',
      title: bi('Win the NIM game', 'निम खेल जीतो'),
      intro: bi('Players add 1 or 2 in turn. Land on a safe number: 3 less, 6 less ... than the target.', 'खिलाड़ी बारी-बारी 1 या 2 जोड़ते हैं। सुरक्षित संख्या पर पहुँचो: लक्ष्य से 3 कम, 6 कम ...'),
      rounds: [nimRound(6, 10, 0), nimRound(8, 10, 1), nimRound(7, 10, 2), nimRound(3, 10, 0), nimRound(7, 11, 1), nimRound(4, 12, 2)],
    },
    {
      id: 'c4-maths-ch10-animals',
      kind: 'fill_blank',
      title: bi('Count the animals and visitors', 'पशु और पर्यटक गिनो'),
      intro: bi('Add or take away by place. Regroup when a place has 10 or more, or too few.', 'स्थान के अनुसार जोड़ो या घटाओ। 10 या अधिक हों, या कम पड़ें, तो पुनर्समूहित करो।'),
      rounds: [
        numFill(bi('Karnataka 6049 and Kerala 3054 elephants make ___ in all.', 'कर्नाटक के 6049 और केरल के 3054 हाथी मिलकर ___।'), ELEPHANTS.karnataka + ELEPHANTS.kerala, [9093, 9003], bi('9 Th + 9 T + 13 O = 9 Th + 1 H + 0 T + 3 O = 9103.', '9 ह. + 9 द. + 13 इ. = 9 ह. + 1 सै. + 0 द. + 3 इ. = 9103।'), 0),
        numFill(bi('1355 + 1131 + 1817 leopards make ___ in all.', '1355 + 1131 + 1817 तेंदुए मिलकर ___।'), LEOPARDS.gujarat + LEOPARDS.karnataka + LEOPARDS.madhyaPradesh, [4203, 4313], bi('3 Th + 12 H + 9 T + 13 O = 4303.', '3 ह. + 12 सै. + 9 द. + 13 इ. = 4303।'), 1),
        numFill(bi('Madhya Pradesh has 341 more tigers than Maharashtra (444): ___ tigers.', 'मध्य प्रदेश में महाराष्ट्र (444) से 341 अधिक बाघ: ___ बाघ।'), tigersMP, [103, 775], bi('444 + 341 = 785.', '444 + 341 = 785।'), 2),
        numFill(bi('Uttarakhand has 116 more tigers than Maharashtra (444): ___ tigers.', 'उत्तराखंड में महाराष्ट्र (444) से 116 अधिक बाघ: ___ बाघ।'), tigersUK, [328, 550], bi('444 + 116 = 560.', '444 + 116 = 560।'), 0),
        numFill(bi('Assam has 5719 elephants, 3965 more than Meghalaya. Meghalaya has ___.', 'असम में 5719 हाथी, मेघालय से 3965 अधिक। मेघालय में ___।'), ASSAM.elephants - ASSAM.moreThanMeghalaya, [9684, 2254], bi('Take away the extra: 5719 − 3965 = 1754.', 'अधिक वाले घटाओ: 5719 − 3965 = 1754।'), 1),
        numFill(bi('8820 leopards in 2022 is 749 more than in 2018. In 2018 there were ___.', '2022 के 8820 तेंदुए, 2018 से 749 अधिक। 2018 में ___ थे।'), LEOPARDS_2022.count - LEOPARDS_2022.increase, [9569, 8171], bi('8820 − 749 = 8071.', '8820 − 749 = 8071।'), 2),
        numFill(bi('December had 8591 visitors and November 6415. December had ___ more.', 'दिसंबर में 8591 और नवंबर में 6415 पर्यटक। दिसंबर में ___ अधिक।'), VISITORS.december - VISITORS.november, [2186, 15006], bi('8591 − 6415 = 2176.', '8591 − 6415 = 2176।'), 0),
        numFill(bi('November (6415) had 1587 more visitors than October. October had ___.', 'नवंबर (6415) में अक्टूबर से 1587 अधिक पर्यटक। अक्टूबर में ___।'), october, [8002, 4838], bi('6415 − 1587 = 4828.', '6415 − 1587 = 4828।'), 1),
      ],
    },
    {
      id: 'c4-maths-ch10-match',
      kind: 'match',
      title: bi('Match the easy ways', 'सरल तरीके मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़े से मिलाओ।'),
      rounds: [
        pairs(bi('Match each sum to its answer.', 'हर प्रश्न को उसके उत्तर से मिलाओ।'), EASY.slice(0, 4).map(e => pair(`${e.a} ${e.op} ${e.b}`, easyAnswer(e))), bi('8787 − 99: take away 100, add 1.', '8787 − 99: 100 घटाओ, 1 जोड़ो।')),
        pairs(bi('Match each sum to its answer.', 'हर प्रश्न को उसके उत्तर से मिलाओ।'), EASY.slice(4, 8).map(e => pair(`${e.a} ${e.op} ${e.b}`, easyAnswer(e))), bi('4990 + 10 = 5000, then add 300 more.', '4990 + 10 = 5000, फिर 300 और।')),
        pairs(bi('Reverse the digits and add. Match the number to the sum.', 'अंक उलटकर जोड़ो। संख्या को योग से मिलाओ।'), [27, 14, 35, 19].map(n => pair(String(n), n + reverse(n))), bi('27 + 72 = 99, 14 + 41 = 55, 35 + 53 = 88, 19 + 91 = 110.', '27 + 72 = 99, 14 + 41 = 55, 35 + 53 = 88, 19 + 91 = 110।')),
        pairs(
          bi('Match the places to the regrouped number.', 'स्थानों को पुनर्समूहित संख्या से मिलाओ।'),
          [
            [bi('13 ones', '13 इकाई'), bi('1 ten 3 ones', '1 दहाई 3 इकाई')],
            [bi('10 tens', '10 दहाई'), bi('1 hundred', '1 सैकड़ा')],
            [bi('12 hundreds', '12 सैकड़े'), bi('1 thousand 2 hundreds', '1 हजार 2 सैकड़े')],
            [bi('10 hundreds', '10 सैकड़े'), bi('1 thousand', '1 हजार')],
          ],
          bi('10 ones = 1 ten, 10 tens = 1 hundred, 10 hundreds = 1 thousand.', '10 इकाई = 1 दहाई, 10 दहाई = 1 सैकड़ा, 10 सैकड़े = 1 हजार।'),
        ),
        pairs(
          bi('Raju’s deposit slip: match the notes to the amount.', 'राजू की जमा पर्ची: नोटों को राशि से मिलाओ।'),
          SLIPS.raju.notes.slice(0, 4).map(([v, n]) => [bi(`${n} notes of ₹${v}`, `₹${v} के ${n} नोट`), bi(`₹${v * n}`, `₹${v * n}`)] as const),
          bi('3 × 500 = 1500, 3 × 100 = 300, 2 × 50 = 100, 14 × 10 = 140.', '3 × 500 = 1500, 3 × 100 = 300, 2 × 50 = 100, 14 × 10 = 140।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch10-order',
      kind: 'order',
      title: bi('Smallest to biggest', 'सबसे छोटे से सबसे बड़ा'),
      intro: bi('Put the cards in order, smallest first.', 'पत्रकों को क्रम से लगाओ, सबसे छोटा पहले।'),
      rounds: [
        ordered(
          bi('Fewest vehicles first.', 'सबसे कम वाहन पहले।'),
          (
            [
              [bi('jeeps', 'जीप'), VEHICLES.jeeps],
              [bi('buses', 'बसें'), buses],
              [bi('tractors', 'ट्रैक्टर'), tractors],
              [bi('taxis', 'टैक्सी'), taxis],
            ] as Array<[Bi, number]>
          )
            .sort((a, b) => a[1] - b[1])
            .map(([name, n]) => bi(`${name.en} ${n}`, `${name.hi} ${n}`)),
          bi('1310, 2889, 6304, 6557.', '1310, 2889, 6304, 6557।'),
        ),
        ordered(
          bi('Fewest juice bottles first.', 'रस की सबसे कम बोतलें पहले।'),
          (
            [
              [bi('pineapple', 'अनानास'), JUICE.pineapple],
              [bi('guava', 'अमरूद'), guava],
              [bi('orange', 'संतरा'), orange],
              [bi('passion fruit', 'कृष्णा फल'), JUICE.passion],
            ] as Array<[Bi, number]>
          )
            .sort((a, b) => a[1] - b[1])
            .map(([name, n]) => bi(`${name.en} ${n}`, `${name.hi} ${n}`)),
          bi('1348, 2107, 3364, 4781.', '1348, 2107, 3364, 4781।'),
        ),
        ordered(
          bi('Fewest leopards first.', 'सबसे कम तेंदुए पहले।'),
          (
            [
              [bi('Gujarat', 'गुजरात'), LEOPARDS.gujarat],
              [bi('Karnataka', 'कर्नाटक'), LEOPARDS.karnataka],
              [bi('Madhya Pradesh', 'मध्य प्रदेश'), LEOPARDS.madhyaPradesh],
            ] as Array<[Bi, number]>
          )
            .sort((a, b) => a[1] - b[1])
            .map(([name, n]) => bi(`${name.en} ${n}`, `${name.hi} ${n}`)),
          bi('1131 is less than 1355, which is less than 1817.', '1131 < 1355 < 1817।'),
        ),
        ordered(
          bi('Fewest tigers first.', 'सबसे कम बाघ पहले।'),
          (
            [
              [bi('Maharashtra', 'महाराष्ट्र'), TIGERS.maharashtra],
              [bi('Madhya Pradesh', 'मध्य प्रदेश'), tigersMP],
              [bi('Uttarakhand', 'उत्तराखंड'), tigersUK],
            ] as Array<[Bi, number]>
          )
            .sort((a, b) => a[1] - b[1])
            .map(([name, n]) => bi(`${name.en} ${n}`, `${name.hi} ${n}`)),
          bi('444, then 444 + 116 = 560, then 444 + 341 = 785.', '444, फिर 444 + 116 = 560, फिर 444 + 341 = 785।'),
        ),
        ordered(
          bi('Put the steps of 5719 − 3965 in order.', '5719 − 3965 के चरणों को क्रम से लगाओ।'),
          [
            bi('ones: 9 − 5 = 4', 'इकाई: 9 − 5 = 4'),
            bi('tens: regroup, 11 − 6 = 5', 'दहाई: पुनर्समूहन, 11 − 6 = 5'),
            bi('hundreds: regroup, 16 − 9 = 7', 'सैकड़े: पुनर्समूहन, 16 − 9 = 7'),
            bi('thousands: 4 − 3 = 1', 'हजार: 4 − 3 = 1'),
          ],
          bi('Start from the ones place and move left: 1754.', 'इकाई से शुरू करो और बाईं ओर बढ़ो: 1754।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch10-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर पत्रक को सही खाने में रखो।'),
      rounds: [
        sorted(
          bi('Compare without working it out. Which sign goes in the middle?', 'बिना हल किए तुलना करो। बीच में कौन-सा चिह्न आएगा?'),
          [num('>'), num('<'), num('=')],
          [
            [...COMPARE.filter(([, , l, r]) => sign(l, r) === '>').map(([l, r]) => bi(`${l} ? ${r}`, `${l} ? ${r}`))],
            [...COMPARE.filter(([, , l, r]) => sign(l, r) === '<').map(([l, r]) => bi(`${l} ? ${r}`, `${l} ? ${r}`))],
            [bi('40 + 25 ? 45 + 20', '40 + 25 ? 45 + 20'), bi('100 − 30 ? 90 − 20', '100 − 30 ? 90 − 20')],
          ],
          bi('54 + 97 > 54 + 90: the same 54, and 97 is more. 73 − 54 > 73 − 56: less is taken away.', '54 + 97 > 54 + 90: 54 वही, 97 अधिक। 73 − 54 > 73 − 56: कम घटाया।'),
        ),
        sorted(
          bi('Target 10. The other player reached this. Can you be sure to win?', 'लक्षित संख्या 10। दूसरा खिलाड़ी यहाँ पहुँचा। क्या तुम्हारी जीत पक्की है?'),
          [bi('yes, I can win', 'हाँ, जीत पक्की'), bi('no, not sure', 'नहीं, पक्की नहीं')],
          [
            [2, 3, 5, 6, 8].filter(t => winningMove(t) !== null).map(t => bi(`reached ${t}`, `${t} पर पहुँचा`)),
            [1, 4, 7].filter(t => winningMove(t) === null).map(t => bi(`reached ${t}`, `${t} पर पहुँचा`)),
          ],
          bi('From 1, 4 or 7 you cannot land on a safe number. From the others you can.', '1, 4 या 7 से तुम सुरक्षित संख्या पर नहीं पहुँच सकते। बाकी से पहुँच सकते हो।'),
        ),
        sorted(
          bi('Reverse the digits and add. Which sum do you get?', 'अंक उलटकर जोड़ो। कौन-सा योग मिलता है?'),
          [num('55'), num('88'), num('99')],
          [reverseTo(55).slice(0, 2).map(n => num(String(n))), reverseTo(88).slice(0, 3).map(n => num(String(n))), reverseTo(99).slice(0, 3).map(n => num(String(n)))],
          bi('The sum is 11 times the two digits added: 1 + 4 = 5 gives 55.', 'योग = दोनों अंकों के योग का 11 गुना: 1 + 4 = 5 से 55।'),
        ),
        sorted(
          bi('Estimate first. Is the answer more or less than 5000?', 'पहले अनुमान लगाओ। उत्तर 5000 से अधिक है या कम?'),
          [bi('more than 5000', '5000 से अधिक'), bi('less than 5000', '5000 से कम')],
          [
            [
              [3863, '+', 4188],
              [5017, '+', 899],
              [4285, '+', 2132],
            ].map(([a, op, b]) => num(`${a} ${op} ${b}`)),
            [
              [1459, '+', 476],
              [7293, '−', 2819],
              [5000, '−', 4124],
            ].map(([a, op, b]) => num(`${a} ${op} ${b}`)),
          ],
          bi('3863 + 4188 is about 4000 + 4000. 5000 − 4124 is less than 1000.', '3863 + 4188 लगभग 4000 + 4000। 5000 − 4124, 1000 से कम।'),
        ),
        sorted(
          bi('Do we add or take away to find it?', 'इसे पाने के लिए जोड़ें या घटाएँ?'),
          [bi('add', 'जोड़ो'), bi('take away', 'घटाओ')],
          [
            [bi('guava: 759 more than pineapple', 'अमरूद: अनानास से 759 अधिक'), bi('Madhya Pradesh: 341 more tigers', 'मध्य प्रदेश: 341 अधिक बाघ'), bi('leopards in three states', 'तीन राज्यों के तेंदुए')],
            [bi('Meghalaya: Assam has 3965 more', 'मेघालय: असम में 3965 अधिक'), bi('October: November had 1587 more', 'अक्टूबर: नवंबर में 1587 अधिक'), bi('leopards in 2018, before 749 more', '2018 के तेंदुए, 749 बढ़ने से पहले')],
          ],
          bi('"More than" does not always mean add. Ask which number is bigger.', '"से अधिक" का मतलब सदा जोड़ना नहीं। देखो, कौन-सी संख्या बड़ी है।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: add and subtract', 'सही या गलत: जोड़ और घटाव'),
      rounds: [
        tf(bi('6049 + 3054 is about 9000.', '6049 + 3054 लगभग 9000 है।'), Math.abs(ELEPHANTS.karnataka + ELEPHANTS.kerala - 9000) < 500, bi('6000 + 3000 = 9000. The exact sum is 9103.', '6000 + 3000 = 9000। ठीक योग 9103 है।')),
        tf(bi('13 ones are the same as 1 ten and 3 ones.', '13 इकाई और 1 दहाई 3 इकाई बराबर हैं।'), 10 + 3 === 13, bi('10 ones make 1 ten, and 3 ones are left.', '10 इकाई = 1 दहाई, और 3 इकाई बचती हैं।')),
        tf(bi('Uttarakhand has more tigers than Madhya Pradesh.', 'उत्तराखंड में मध्य प्रदेश से अधिक बाघ हैं।'), tigersUK > tigersMP, bi('Uttarakhand has 560 and Madhya Pradesh 785.', 'उत्तराखंड में 560 और मध्य प्रदेश में 785।')),
        tf(bi('Guava and orange bottles together are more than passion fruit bottles.', 'अमरूद और संतरे की बोतलें मिलकर कृष्णा फल से अधिक हैं।'), guava + orange > JUICE.passion, bi('2107 + 3364 = 5471, which is 690 more than 4781.', '2107 + 3364 = 5471, जो 4781 से 690 अधिक है।')),
        tf(bi('8787 − 99 = 8688.', '8787 − 99 = 8688।'), 8787 - 99 === 8688, bi('Take away 100 to get 8687, then add 1 back.', '100 घटाकर 8687, फिर 1 जोड़ो।')),
        tf(bi('In NIM to 10, if the other player reaches 7, you can be sure to win.', 'निम में 10 तक, दूसरा खिलाड़ी 7 पर हो तो तुम्हारी जीत पक्की है।'), winningMove(7) !== null, bi('From 7 you reach 8 or 9, and the other player reaches 10.', '7 से तुम 8 या 9 पर, और दूसरा खिलाड़ी 10 पर पहुँचेगा।')),
        tf(bi('84 − 68 is less than 90 − 68.', '84 − 68, 90 − 68 से कम है।'), 84 - 68 < 90 - 68, bi('The same 68 is taken from a smaller number.', 'वही 68 छोटी संख्या से घटाया गया।')),
      ],
    },
  ],
};
