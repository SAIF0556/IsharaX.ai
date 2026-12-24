/**
 * Chapter games for Class 3 Maths, chapter 3: Double Century (दोहरा शतक). Book: Maths Mela, cemm103.pdf /
 * chmm103.pdf. Guide: docs/chapter-games-authoring.md (Classes 1 to 5). Game ids start with `c3-maths-ch3-`.
 * Test: __tests__/chapterGames/class3/maths/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { sticksFor } from '@/lineart/gen/class3/maths/melaKit';
import { num, numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class3/maths/melaGames';
import { MAKE_100, STONES, fromActions, hto, numberNameBi, partner, potSays } from '@/lineart/lessons/class3/maths/ch3';

/** Numbers shown as bundles and sticks in the quiz (p. 22-23, 27). */
export const BUNDLE_NUMBERS = [123, 104, 140, 116, 172] as const;

/** Wrong answers a child often gives: the tens and ones swapped, or ten more. */
const swapTO = (n: number) => {
  const { h, t, o } = hto(n);
  return h * 100 + o * 10 + t;
};

const sticksScene = (n: number) =>
  picture(d => {
    sticksFor(d, n, 20, 60, { at: 0.2, every: 0.12, len: 90 });
  });

const htoText = (n: number): Bi => {
  const { h, t, o } = hto(n);
  return bi(`${h} hundred, ${t} tens, ${o} ones`, `${h} सौ, ${t} दहाई, ${o} इकाई`);
};

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 3,
  topicId: 'class3.maths.3',
  games: [
    {
      id: 'c3-maths-ch3-bundles',
      kind: 'quiz',
      title: bi('Bundles and sticks', 'बंडल और तीलियाँ'),
      intro: bi('A thick bundle is 100. A thin bundle is 10. A loose stick is 1.', 'मोटा बंडल 100 है। पतला बंडल 10 है। खुली तीली 1 है।'),
      rounds: BUNDLE_NUMBERS.map((n, i) =>
        numQuiz(
          bi('Which number do the sticks show?', 'तीलियाँ कौन-सी संख्या दिखाती हैं?'),
          n,
          [swapTO(n), n + 10, n - 10],
          bi(`${hto(n).h} hundred, ${hto(n).t} tens and ${hto(n).o} ones make ${n}.`, `${hto(n).h} सौ, ${hto(n).t} दहाई और ${hto(n).o} इकाई मिलकर ${n}।`),
          i,
          sticksScene(n),
        ),
      ),
    },
    {
      id: 'c3-maths-ch3-one-more',
      kind: 'fill_blank',
      title: bi('One more, one less', 'एक अधिक, एक कम'),
      rounds: [
        numFill(bi('One more than 99 is ___.', '99 से एक अधिक ___ है।'), potSays(99), [98, 1000], bi('After 99 comes 100.', '99 के बाद 100 आता है।'), 0),
        numFill(bi('One less than 160 is ___.', '160 से एक कम ___ है।'), 159, [161, 150], bi('Just before 160 is 159.', '160 के ठीक पहले 159 है।'), 1),
        numFill(bi('70 and ___ make 100.', '70 और ___ मिलकर 100।'), partner(70), [70, 40], bi('70 + 30 = 100.', '70 + 30 = 100।'), 2),
        numFill(bi('45 and ___ make 100.', '45 और ___ मिलकर 100।'), partner(45), [65, 45], bi('45 + 55 = 100.', '45 + 55 = 100।'), 0),
        numFill(bi('100 and 14 more is ___.', '100 और 14 मिलकर ___।'), 114, [140, 104], bi('1 hundred, 1 ten and 4 ones: 114.', '1 सौ, 1 दहाई और 4 इकाई: 114।'), 1),
        numFill(bi('30 more than 150 is ___.', '150 से 30 अधिक ___ है।'), 180, [153, 170], bi('150, 160, 170, 180: three jumps of 10.', '150, 160, 170, 180: दस-दस की तीन छलाँगें।'), 2),
      ],
    },
    {
      id: 'c3-maths-ch3-in-order',
      kind: 'order',
      title: bi('Small to big', 'छोटी से बड़ी'),
      intro: bi('Put the numbers in order, the smallest first.', 'संख्याओं को क्रम से लगाओ, सबसे छोटी पहले।'),
      rounds: [
        ordered(bi('Order the stones: smallest first.', 'पत्थरों को क्रम से लगाओ: सबसे छोटा पहले।'), STONES.slice(0, 5).map(num)),
        ordered(bi('Order the stones: smallest first.', 'पत्थरों को क्रम से लगाओ: सबसे छोटा पहले।'), STONES.slice(4).map(num)),
        ordered(bi('Jumps of 5 from 100: smallest first.', '100 से पाँच-पाँच की छलाँग: सबसे छोटी पहले।'), [100, 105, 110, 115, 120].map(num)),
        ordered(bi('Jumps of 20 from 100: smallest first.', '100 से बीस-बीस की छलाँग: सबसे छोटी पहले।'), [120, 140, 160, 180, 200].map(num)),
        ordered(bi('Smallest first.', 'सबसे छोटी पहले।'), [99, 109, 112, 124, 146].map(num), bi('Compare the hundreds, then the tens, then the ones.', 'पहले सैकड़े, फिर दहाई, फिर इकाई की तुलना करो।')),
      ],
    },
    {
      id: 'c3-maths-ch3-match',
      kind: 'match',
      title: bi('Match the numbers', 'संख्याएँ मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके साथी से मिलाओ।'),
      rounds: [
        pairs(bi('Match each number with its partner to make 100.', 'हर संख्या को उसके साथी से मिलाओ ताकि 100 बने।'), MAKE_100.slice(0, 5).map(([a, b]) => [num(a), num(b)] as const)),
        pairs(bi('Match the number with its name.', 'संख्या को उसके नाम से मिलाओ।'), [101, 110, 116, 140, 150].map(n => [num(n), numberNameBi(n)] as const)),
        pairs(bi('Match the number with its hundreds, tens and ones.', 'संख्या को उसके सौ, दहाई और इकाई से मिलाओ।'), [104, 140, 114, 141].map(n => [num(n), htoText(n)] as const)),
        pairs(
          bi('The pot shows one more. Match Bholu’s number with the pot’s.', 'मटका एक अधिक बताता है। भोलू की संख्या को मटके की संख्या से मिलाओ।'),
          [127, 109, 134, 149].map(n => [num(n), num(potSays(n))] as const),
        ),
        pairs(
          bi('A clap is 100, a snap 10, a pat 1. Match the hands with the number.', 'ताली 100, चुटकी 10, थपकी 1। हाथों को संख्या से मिलाओ।'),
          [
            [1, 2, 3],
            [1, 3, 2],
            [1, 0, 5],
            [2, 0, 0],
          ].map(([c, s, p]) => [bi(`${c} clap, ${s} snaps, ${p} pats`, `${c} ताली, ${s} चुटकी, ${p} थपकी`), num(fromActions(c ?? 0, s ?? 0, p ?? 0))] as const),
        ),
      ],
    },
    {
      id: 'c3-maths-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: 100 and 200', 'सही या गलत: 100 और 200'),
      rounds: [
        tf(bi('10 bundles of 10 sticks make 100 sticks.', '10 तीलियों के 10 बंडल मिलकर 100 तीलियाँ बनाते हैं।'), true, bi('10, 20, 30 ... 100.', '10, 20, 30 ... 100।')),
        tf(bi('One more than 99 is 1000.', '99 से एक अधिक 1000 है।'), potSays(99) === 1000, bi('One more than 99 is 100.', '99 से एक अधिक 100 है।')),
        tf(bi('150 and 50 make 200.', '150 और 50 मिलकर 200।'), 150 + 50 === 200, bi('Jump 50 from 150 and you land on 200.', '150 से 50 की छलाँग लगाओ, 200 पर पहुँचोगे।')),
        tf(bi('60 and 40 make 200.', '60 और 40 मिलकर 200।'), 60 + 40 === 200, bi('60 and 40 make 100, not 200.', '60 और 40 मिलकर 100 होते हैं, 200 नहीं।')),
        tf(bi('In 123 there are 3 tens.', '123 में 3 दहाई हैं।'), hto(123).t === 3, bi('123 has 2 tens and 3 ones.', '123 में 2 दहाई और 3 इकाई हैं।')),
        tf(bi('The symbol 0 means nothing.', 'प्रतीक 0 का अर्थ है "कुछ नहीं"।'), true, bi('A plate with no laddoos has 0 laddoos.', 'बिना लड्डू वाली थाली में 0 लड्डू हैं।')),
      ],
    },
    {
      id: 'c3-maths-ch3-sort',
      kind: 'sort',
      title: bi('Where does it go?', 'यह कहाँ जाएगा?'),
      intro: bi('Put each card in its group.', 'हर पत्रक को उसके समूह में रखो।'),
      rounds: [
        sorted(bi('Is it less than 100, 100, or more than 100?', 'क्या यह 100 से कम है, 100 है, या 100 से अधिक?'), [bi('Less than 100', '100 से कम'), bi('Exactly 100', 'ठीक 100'), bi('More than 100', '100 से अधिक')], [
          [num(99), num(90)],
          [bi('10 tens', '10 दहाई'), num(100)],
          [num(101), num(110), num(190)],
        ]),
        sorted(bi('Add the two numbers. Is the total 100?', 'दोनों संख्याएँ जोड़ो। क्या जोड़ 100 है?'), [bi('Makes 100', '100 बनता है'), bi('Does not make 100', '100 नहीं बनता')], [
          [bi('70 + 30', '70 + 30'), bi('65 + 35', '65 + 35'), bi('25 + 75', '25 + 75')],
          [bi('60 + 50', '60 + 50'), bi('45 + 45', '45 + 45'), bi('80 + 10', '80 + 10')],
        ]),
        sorted(bi('Between 100 and 150, or between 150 and 200?', '100 और 150 के बीच, या 150 और 200 के बीच?'), [bi('100 to 150', '100 से 150'), bi('150 to 200', '150 से 200')], [
          [112, 125, 137, 149].map(num),
          [155, 163, 178, 189].map(num),
        ]),
        sorted(bi('Jump by 5 from 100. Do you land on it?', '100 से पाँच-पाँच कूदो। क्या आप इस पर पहुँचते हो?'), [bi('We land on it', 'इस पर पहुँचते हैं'), bi('We jump over it', 'इसे लाँघ जाते हैं')], [
          [105, 115, 130, 145].map(num),
          [112, 123, 137, 149].map(num),
        ]),
        sorted(bi('Is it one less or one more than 130?', 'क्या यह 130 से एक कम है या एक अधिक?'), [bi('1 less than', '1 कम'), bi('1 more than', '1 अधिक')], [
          [bi('129', '129'), bi('130 − 1', '130 − 1')],
          [bi('131', '131'), bi('130 + 1', '130 + 1')],
        ]),
      ],
    },
  ],
};
