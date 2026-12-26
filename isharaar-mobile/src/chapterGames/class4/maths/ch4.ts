/**
 * Chapter games for Class 4 Maths, chapter 4: Thousands Around Us (हमारे आस-पास हजार). Book: Maths Mela,
 * demm104.pdf / dhmm104.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c4-maths-ch4-`. Test: __tests__/chapterGames/class4/maths/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { num, numFill, numQuiz, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class4/maths/ch1to7-games';
import { BETWEEN_7000_8000, PEAKS, PLACE_NAME, RUNS, SLIDER, digitsOf, fromPlaces, toThousand } from '@/lineart/lessons/class4/maths/ch4';

/** Numbers shown on a Th H T O table in the "which place" quiz, with the place asked about. */
export const PLACE_ROUNDS = [
  { n: 3452, place: 1 },
  { n: 7024, place: 2 },
  { n: 5603, place: 1 },
  { n: 1895, place: 0 },
  { n: 6487, place: 3 },
] as const;
const PLACE_KEYS = ['Th', 'H', 'T', 'O'] as const;

/** Place counts read in the regrouping quiz (from the book's "Let Us Solve" lists). */
export const REGROUP_ROUNDS = [
  { t: 10, o: 1 },
  { t: 15, o: 23 },
  { t: 34, o: 12 },
  { t: 19, o: 10 },
  { t: 6, o: 22 },
  { t: 4, o: 12 },
] as const;

function tablePic(n: number, hot: number) {
  return picture(d => {
    const w = 56;
    const x = 160 - 2 * w;
    const dg = digitsOf(n);
    PLACE_KEYS.forEach((p, i) => {
      d.rect([x + i * w, 60], [x + (i + 1) * w, 90], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.6, at: 0.1 });
      d.text([x + i * w + w / 2, 81], bi(p, ['ह', 'सै', 'द', 'इ'][i] ?? ''), { size: 14, at: 0.1 });
      d.rect([x + i * w, 90], [x + (i + 1) * w, 140], { role: i === hot ? 'accent' : 'ink', stroke: i === hot ? 3.5 : 1.5, at: 0.2 });
      d.text([x + i * w + w / 2, 126], String(dg[i]), { size: 28, role: i === hot ? 'accent' : 'ink', at: 0.3 });
    });
    d.text([160, 190], String(n), { size: 22, at: 0.6 });
  });
}

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 4,
  topicId: 'class4.maths.4',
  games: [
    {
      id: 'c4-maths-ch4-place',
      kind: 'quiz',
      title: bi('What is this digit worth?', 'इस अंक का मान क्या है?'),
      intro: bi('Look at the marked box in the place value table.', 'स्थानीय मान तालिका में चिह्नित खाना देखो।'),
      rounds: PLACE_ROUNDS.map(({ n, place }, i) => {
        const dg = digitsOf(n)[place] ?? 0;
        const value = dg * 10 ** (3 - place);
        const wrongs = [dg * 10 ** (3 - ((place + 1) % 4)), dg * 10 ** (3 - ((place + 3) % 4))].filter(v => v !== value);
        const key = PLACE_KEYS[place] ?? 'O';
        return textQuiz(
          bi(`In ${n}, what is the marked digit worth?`, `${n} में चिह्नित अंक का मान क्या है?`),
          num(value),
          wrongs.map(num),
          bi(`${dg} in the ${PLACE_NAME[key].en} place is ${value}.`, `${PLACE_NAME[key].hi} के स्थान पर ${dg} का मान ${value} है।`),
          i,
          tablePic(n, place),
        );
      }),
    },
    {
      id: 'c4-maths-ch4-regroup',
      kind: 'quiz',
      title: bi('Regroup and read', 'पुनः समूह बनाओ और पढ़ो'),
      intro: bi('10 Ones make a Ten, 10 Tens make a Hundred.', '10 इकाई से एक दहाई, 10 दहाई से एक सैकड़ा।'),
      rounds: REGROUP_ROUNDS.map(({ t, o }, i) => {
        const n = fromPlaces(0, 0, t, o);
        return numQuiz(
          bi(`What number is ${t} Tens and ${o} Ones?`, `${t} दहाई और ${o} इकाई कौन-सी संख्या है?`),
          n,
          [t * 10 + (o % 10), Number(`${t}${o}`)],
          bi(`${t * 10} + ${o} = ${n}.`, `${t * 10} + ${o} = ${n}।`),
          i,
        );
      }),
    },
    {
      id: 'c4-maths-ch4-sort',
      kind: 'sort',
      title: bi('Sort the numbers', 'संख्याएँ छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Less than 1000 or more than 1000?', '1000 से कम या 1000 से अधिक?'),
          [bi('less than 1000', '1000 से कम'), bi('more than 1000', '1000 से अधिक')],
          [
            ['982', '788', '999', '550'].map(x => num(x)),
            ['1024', '4000', '7500', '1001'].map(x => num(x)),
          ],
          bi('4-digit numbers are 1000 or more.', '4-अंकीय संख्याएँ 1000 या अधिक होती हैं।'),
        ),
        sorted(
          bi('Which numbers lie between 2226 and 3226?', 'कौन-सी संख्याएँ 2226 और 3226 के बीच हैं?'),
          [bi('between', 'बीच में'), bi('not between', 'बीच में नहीं')],
          [
            ['2300', '3100', '2999'].map(x => num(x)),
            ['2200', '3300', '1999'].map(x => num(x)),
          ],
        ),
        sorted(
          bi('Which pairs make 1000?', 'किन जोड़ियों से 1000 बनता है?'),
          [bi('makes 1000', '1000 बनता है'), bi('does not', 'नहीं बनता')],
          [
            ['900 + 100', '850 + 150', '760 + 240'].map(x => num(x)),
            ['800 + 300', '670 + 230', '950 + 150'].map(x => num(x)),
          ],
          bi('Count up to the next hundred, then to 1000.', 'पहले अगले सैकड़े तक गिनो, फिर 1000 तक।'),
        ),
        sorted(
          bi('Thousands digit: 7 or 8?', 'हजार का अंक: 7 या 8?'),
          [bi('7 Thousands', '7 हजार'), bi('8 Thousands', '8 हजार')],
          [
            ['7805', '7138', '7816'].map(x => num(x)),
            ['8586', '8611', '8002'].map(x => num(x)),
          ],
        ),
        sorted(
          bi('Is the 0 holding a place?', 'क्या 0 कोई स्थान रख रहा है?'),
          [bi('0 in Hundreds', 'सैकड़े में 0'), bi('0 in Tens', 'दहाई में 0')],
          [
            ['7024', '4085', '1038'].map(x => num(x)),
            ['5603', '2108', '9305'].map(x => num(x)),
          ],
        ),
      ],
    },
    {
      id: 'c4-maths-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('10 Hundreds make 1 Thousand.', '10 सैकड़े से 1 हजार बनता है।'), true, bi('10 × 100 = 1000.', '10 × 100 = 1000।')),
        tf(bi('7 Thousand 0 Hundreds 2 Tens 4 Ones is 724.', '7 हजार 0 सैकड़ा 2 दहाई 4 इकाई = 724।'), false, bi('It is 7024; the 0 holds the Hundreds place.', 'यह 7024 है; 0 सैकड़े का स्थान रखता है।')),
        tf(bi('3102 is bigger than 3012.', '3102, 3012 से बड़ी है।'), true, bi('1 Hundred is more than 0 Hundreds.', '1 सैकड़ा, 0 सैकड़े से अधिक है।')),
        tf(bi('982 is bigger than 1024.', '982, 1024 से बड़ी है।'), false, bi('A 3-digit number is less than a 4-digit one.', '3-अंकीय संख्या 4-अंकीय से छोटी होती है।')),
        tf(
          bi(`There are ${BETWEEN_7000_8000} numbers between 7000 and 8000.`, `7000 और 8000 के बीच ${BETWEEN_7000_8000} संख्याएँ हैं।`),
          true,
          bi('7001 up to 7999.', '7001 से 7999 तक।'),
        ),
        tf(bi('2 Tens is more than 2 Hundreds.', '2 दहाई, 2 सैकड़े से अधिक है।'), false, bi('20 is less than 200.', '20, 200 से कम है।')),
        tf(bi('11 Tens and 14 Ones is 124.', '11 दहाई और 14 इकाई = 124।'), true, bi('110 + 14 = 124.', '110 + 14 = 124।')),
        tf(bi('5000 + 30 + 4 is the same as 5034.', '5000 + 30 + 4 और 5034 बराबर हैं।'), true, bi('5 Thousands, 0 Hundreds, 3 Tens, 4 Ones.', '5 हजार, 0 सैकड़ा, 3 दहाई, 4 इकाई।')),
      ],
    },
    {
      id: 'c4-maths-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the number that fits.', 'सही संख्या चुनो।'),
      rounds: [
        numFill(same2('900 + ___ = 1000.'), toThousand(900), [10, 1000], bi('One more hundred.', 'एक और सैकड़ा।'), 0),
        numFill(same2('760 + ___ = 1000.'), toThousand(760), [340, 140], bi('40 to 800, then 200 more.', '800 तक 40, फिर 200।'), 1),
        numFill(same2('1000 − ___ = 400.'), 600, [400, 500], bi('400 + 600 = 1000.', '400 + 600 = 1000।'), 2),
        ...SLIDER.slice(0, 3).map(({ from, by }, i) =>
          numFill(
            by > 0 ? bi(`${from} increased by ${by} is ___.`, `${from} में ${by} अधिक = ___।`) : bi(`${from} decreased by ${-by} is ___.`, `${from} में से ${-by} कम = ___।`),
            from + by,
            [from - by, from + by * 10],
            bi(`${from} ${by > 0 ? '+' : '−'} ${Math.abs(by)} = ${from + by}.`, `${from} ${by > 0 ? '+' : '−'} ${Math.abs(by)} = ${from + by}।`),
            i,
          ),
        ),
      ],
    },
    {
      id: 'c4-maths-ch4-match',
      kind: 'match',
      title: bi('Match the forms', 'रूप मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Match each number with its expanded form.', 'हर संख्या को उसके विस्तारित रूप से मिलाओ।'), [
          [num(3452), num('3000 + 400 + 50 + 2')],
          [num(4085), num('4000 + 80 + 5')],
          [num(7024), num('7000 + 20 + 4')],
          [num(1001), num('1000 + 1')],
        ]),
        pairs(bi('Match the blocks with the number.', 'ब्लॉकों को संख्या से मिलाओ।'), [
          [bi('10 Ones', '10 इकाई'), num(10)],
          [bi('10 Tens', '10 दहाई'), num(100)],
          [bi('10 Hundreds', '10 सैकड़े'), num(1000)],
        ]),
        pairs(
          bi('Match each start with what makes 1000.', 'हर संख्या को 1000 बनाने वाली संख्या से मिलाओ।'),
          [900, 800, 850, 760].map(n => [num(n), num(toThousand(n))] as const),
        ),
        pairs(bi('Match the words with the number.', 'शब्दों को संख्या से मिलाओ।'), [
          [bi('one thousand one', 'एक हजार एक'), num(1001)],
          [bi('one thousand one hundred', 'एक हजार एक सौ'), num(1100)],
          [bi('three thousand four hundred fifty-two', 'तीन हजार चार सौ बावन'), num(3452)],
        ]),
        pairs(bi('Match each change with its answer.', 'हर बदलाव को उसके उत्तर से मिलाओ।'), SLIDER.slice(1).map(({ from, by }) => [num(`${from} ${by > 0 ? '+' : '−'} ${Math.abs(by)}`), num(from + by)] as const)),
      ],
    },
    {
      id: 'c4-maths-ch4-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में खींचो।'),
      rounds: [
        ordered(bi('Prices, smallest first.', 'मूल्य, सबसे कम पहले।'), ['₹1099', '₹1899', '₹1986'].map(x => num(x))),
        ordered(
          bi('Runs, lowest first.', 'रन, सबसे कम पहले।'),
          [...RUNS].sort((a, b) => a.runs - b.runs).map(r => bi(`${r.name.en} ${r.runs}`, `${r.name.hi} ${r.runs}`)),
        ),
        ordered(
          bi('Mountains, highest first.', 'पर्वत, सबसे ऊँचा पहले।'),
          [...PEAKS]
            .sort((a, b) => b.m - a.m)
            .slice(0, 5)
            .map(p => bi(`${p.name.en} ${p.m}`, `${p.name.hi} ${p.m}`)),
        ),
        ordered(bi('Count on from 4892.', '4892 से आगे गिनो।'), ['4892', '4893', '4894', '4895'].map(x => num(x))),
        ordered(bi('Count back from 8003.', '8003 से पीछे गिनो।'), ['8003', '8002', '8001', '8000', '7999'].map(x => num(x))),
      ],
    },
  ],
};

function same2(s: string) {
  return bi(s, s.replace(/\.$/, '।'));
}
