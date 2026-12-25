/**
 * Chapter games for Class 4 Maths, chapter 5: Sharing and Measuring (बाँटना और मापना). Book: Maths Mela,
 * demm105.pdf / dhmm105.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c4-maths-ch5-`. Test: __tests__/chapterGames/class4/maths/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { num, numQuiz, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class4/maths/ch1to7-games';
import { BARFIS, COOKIES, DIYAS, bar, bigger, diya, fr, partOf, pie, sameFraction } from '@/lineart/lessons/class4/maths/ch5';

/** Shaded pictures for the naming quiz: shape, parts, shaded parts. */
export const NAME_ROUNDS = [
  { shape: 'pie', n: 4, k: 1 },
  { shape: 'pie', n: 5, k: 2 },
  { shape: 'bar', n: 3, k: 2 },
  { shape: 'pie', n: 2, k: 1 },
  { shape: 'bar', n: 8, k: 3 },
  { shape: 'pie', n: 6, k: 1 },
] as const;

/** Fraction-of-a-group rounds: total things and number of equal parts. */
export const GROUP_ROUNDS = [
  { total: DIYAS, parts: 4, what: bi('diyas', 'दीये') },
  { total: COOKIES, parts: 3, what: bi('cookies', 'बिस्कुट') },
  { total: COOKIES, parts: 6, what: bi('cookies', 'बिस्कुट') },
  { total: COOKIES, parts: 2, what: bi('cookies', 'बिस्कुट') },
  { total: BARFIS, parts: 4, what: bi('barfis', 'बर्फियाँ') },
] as const;

const half = [1, 2] as const;

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 5,
  topicId: 'class4.maths.5',
  games: [
    {
      id: 'c4-maths-ch5-name-fraction',
      kind: 'quiz',
      title: bi('Name the fraction', 'भिन्न का नाम बताओ'),
      intro: bi('The parts are equal. What part is coloured?', 'भाग बराबर हैं। कितना भाग रँगा है?'),
      rounds: NAME_ROUNDS.map(({ shape, n, k }, i) =>
        textQuiz(
          bi('What part is coloured?', 'कितना भाग रँगा है?'),
          num(fr(k, n)),
          [fr(n - k, n), fr(n, k), fr(k, n + 1)]
            .filter(x => x !== fr(k, n))
            .slice(0, 2)
            .map(num),
          bi(`${k} of ${n} equal parts: ${fr(k, n)}.`, `${n} बराबर भागों में से ${k}: ${fr(k, n)}।`),
          i,
          picture(d => (shape === 'pie' ? pie(d, [160, 120], 90, n, k, 0.1) : bar(d, 30, 90, 260, 60, n, k, 0.1))),
        ),
      ),
    },
    {
      id: 'c4-maths-ch5-group',
      kind: 'quiz',
      title: bi('Part of a group', 'समूह का भाग'),
      intro: bi('Make equal groups, then count one group.', 'बराबर समूह बनाओ, फिर एक समूह गिनो।'),
      rounds: GROUP_ROUNDS.map(({ total, parts, what }, i) => {
        const each = partOf(total, parts);
        return numQuiz(
          bi(`How many is ${fr(1, parts)} of ${total} ${what.en}?`, `${total} ${what.hi} का ${fr(1, parts)} कितना है?`),
          each,
          [parts, each + 2],
          bi(`${total} in ${parts} equal groups: ${each} in each.`, `${total} को ${parts} बराबर समूहों में: हर एक में ${each}।`),
          i,
          i === 0
            ? picture(d => {
                for (let k = 0; k < total; k++) diya(d, [52 + (k % 4) * 72, k < 4 ? 80 : 170], false, 0.1 + k * 0.05, 1.2);
              })
            : undefined,
        );
      }),
    },
    {
      id: 'c4-maths-ch5-sort',
      kind: 'sort',
      title: bi('Sort the fractions', 'भिन्न छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('More than 1/2, or less than 1/2?', '1/2 से अधिक, या 1/2 से कम?'),
          [bi('more than 1/2', '1/2 से अधिक'), bi('less than 1/2', '1/2 से कम')],
          [
            [
              [2, 3],
              [3, 4],
              [4, 5],
            ].map(([a, b]) => num(fr(a ?? 0, b ?? 1))),
            [
              [1, 3],
              [1, 4],
              [2, 8],
            ].map(([a, b]) => num(fr(a ?? 0, b ?? 1))),
          ],
          bi('Compare with the half line of the chart.', 'चार्ट की आधी रेखा से तुलना करो।'),
        ),
        sorted(
          bi('Is it the same as 1/2?', 'क्या यह 1/2 के बराबर है?'),
          [bi('same as 1/2', '1/2 के बराबर'), bi('not the same', 'बराबर नहीं')],
          [
            [
              [2, 4],
              [3, 6],
              [4, 8],
            ].map(([a, b]) => num(fr(a ?? 0, b ?? 1))),
            [
              [2, 3],
              [1, 4],
              [2, 8],
            ].map(([a, b]) => num(fr(a ?? 0, b ?? 1))),
          ],
        ),
        sorted(
          bi('Equal parts or not?', 'बराबर भाग या नहीं?'),
          [bi('equal parts', 'बराबर भाग'), bi('not equal', 'बराबर नहीं')],
          [
            [bi('a roti cut through the middle', 'बीच से कटी रोटी'), bi('a square folded corner to corner', 'कोने से कोने मुड़ा वर्ग'), bi('a strip folded end to end', 'सिरे से सिरे मुड़ी पट्टी')],
            [bi('a sheet torn near one edge', 'किनारे के पास से फटा कागज'), bi('a dhokla with one big slice', 'एक बड़े टुकड़े वाला ढोकला')],
          ],
        ),
        sorted(
          bi('Which share is bigger: 1/3 or 1/5?', 'कौन-सा भाग बड़ा: 1/3 या 1/5?'),
          [bi('1/3 is bigger', '1/3 बड़ा'), bi('1/5 is smaller', '1/5 छोटा')],
          [
            [bi('3 people share', '3 लोग बाँटें'), bi('fewer pieces', 'कम टुकड़े')],
            [bi('5 people share', '5 लोग बाँटें'), bi('more pieces', 'अधिक टुकड़े')],
          ],
          bi('Fewer people means bigger pieces.', 'कम लोग, बड़े टुकड़े।'),
        ),
        sorted(
          bi('Roses in Idha’s garden: less than half or more than half?', 'इधा के बगीचे में गुलाब: आधे से कम या अधिक?'),
          [bi('less than half', 'आधे से कम'), bi('more than half', 'आधे से अधिक')],
          [
            [num(fr(1, 5)), num(fr(2, 5))],
            [num(fr(3, 5)), num(fr(4, 5)), num(fr(5, 5))],
          ],
          bi('Half of 5 beds is two and a half beds.', '5 क्यारियों का आधा ढाई क्यारी है।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('Two quarters of a paper are the same as one half.', 'कागज के दो-चौथाई भाग आधे के बराबर हैं।'), sameFraction([2, 4], half), bi('2/4 = 1/2.', '2/4 = 1/2।')),
        tf(bi('Any two parts of a shape are halves.', 'किसी आकृति के कोई भी दो भाग आधे हैं।'), false, bi('Halves must be equal parts.', 'आधे भाग बराबर होने चाहिए।')),
        tf(bi('1/8 of a dhokla is bigger than 1/3 of it.', 'ढोकले का 1/8, उसके 1/3 से बड़ा है।'), bigger([1, 8], [1, 3]), bi('Sharing with more people gives smaller pieces.', 'अधिक लोगों में बाँटने से छोटे टुकड़े।')),
        tf(bi('Ten pieces of 1/10 make a whole.', '1/10 के दस टुकड़े पूर्ण बनाते हैं।'), true, bi('10 tenths = 1.', '10 दसवें भाग = 1।')),
        tf(bi('Three pieces of 1/6 equal two pieces of 1/8.', '1/6 के तीन टुकड़े, 1/8 के दो टुकड़ों के बराबर हैं।'), sameFraction([3, 6], [2, 8]), bi('3/6 is 1/2 but 2/8 is only 1/4.', '3/6 = 1/2 पर 2/8 केवल 1/4।')),
        tf(bi('2/3 is more than 1/2.', '2/3, 1/2 से अधिक है।'), bigger([2, 3], half), bi('On the chart 2/3 goes past the half line.', 'चार्ट पर 2/3 आधी रेखा से आगे जाता है।')),
        tf(bi('1/4 of 8 diyas is 4 diyas.', '8 दीयों का 1/4, 4 दीये हैं।'), partOf(8, 4) === 4, bi('8 in 4 equal groups is 2 in each.', '8 को 4 बराबर समूहों में: हर एक में 2।')),
        tf(bi('1/3 is the same as 2/6.', '1/3 और 2/6 बराबर हैं।'), sameFraction([1, 3], [2, 6]), bi('Folding each third in half gives 2 sixths.', 'हर तिहाई को आधा मोड़ने से 2 छठे भाग।')),
      ],
    },
    {
      id: 'c4-maths-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the fraction or word that fits.', 'सही भिन्न या शब्द चुनो।'),
      rounds: [
        textFill(bi('One of two equal parts is called a ___.', 'दो बराबर भागों में से एक को ___ कहते हैं।'), bi('half', 'आधा'), [bi('quarter', 'एक-चौथाई'), bi('whole', 'पूर्ण')], bi('2 equal parts: halves.', '2 बराबर भाग: आधे।'), 0),
        textFill(bi('Shared among 4 people, each piece is ___.', '4 लोगों में बाँटने पर हर टुकड़ा ___ है।'), num(fr(1, 4)), [num(fr(1, 3)), num(fr(4, 1))], bi('One of 4 equal parts.', '4 बराबर भागों में से एक।'), 1),
        textFill(bi('Idha gives her 1/5 to Sumedha, so Sumedha has ___.', 'इधा अपना 1/5 सुमेधा को देती है, तो सुमेधा के पास ___ है।'), num(fr(2, 5)), [num(fr(1, 5)), num(fr(2, 10))], bi('1/5 + 1/5 = 2/5.', '1/5 + 1/5 = 2/5।'), 2),
        textFill(bi('1/2 = 2/4 = ___.', '1/2 = 2/4 = ___।'), num(fr(4, 8)), [num(fr(4, 6)), num(fr(3, 4))], bi('Halve every part again.', 'हर भाग को फिर आधा करो।'), 0),
        textFill(bi('Roses in all 5 of 5 beds fill ___ of the garden.', '5 में से पाँचों क्यारियों में गुलाब: बगीचे का ___।'), bi('the whole', 'पूरा भाग'), [bi('half', 'आधा'), num(fr(1, 5))], bi('5/5 = 1 whole.', '5/5 = 1 पूर्ण।'), 1),
        textFill(bi('Two pieces of 1/8 make ___.', '1/8 के दो टुकड़े ___ बनाते हैं।'), num(fr(1, 4)), [num(fr(1, 2)), num(fr(2, 16))], bi('Two eighths fill one quarter.', 'दो आठवें भाग एक-चौथाई भरते हैं।'), 2),
      ],
    },
    {
      id: 'c4-maths-ch5-match',
      kind: 'match',
      title: bi('Match the fractions', 'भिन्न मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Match the people with each share.', 'लोगों को हर एक के भाग से मिलाओ।'), [
          [bi('2 people', '2 लोग'), num(fr(1, 2))],
          [bi('3 people', '3 लोग'), num(fr(1, 3))],
          [bi('4 people', '4 लोग'), num(fr(1, 4))],
          [bi('5 people', '5 लोग'), num(fr(1, 5))],
        ]),
        pairs(bi('Match the fractions that are the same size.', 'बराबर आकार की भिन्नें मिलाओ।'), [
          [num(fr(1, 2)), num(fr(2, 4))],
          [num(fr(1, 3)), num(fr(2, 6))],
          [num(fr(1, 4)), num(fr(2, 8))],
        ]),
        pairs(bi('Match the words with the fraction.', 'शब्दों को भिन्न से मिलाओ।'), [
          [bi('one half', 'आधा'), num(fr(1, 2))],
          [bi('one quarter', 'एक-चौथाई'), num(fr(1, 4))],
          [bi('one third', 'एक-तिहाई'), num(fr(1, 3))],
          [bi('two fifths', 'दो-बटा-पाँच'), num(fr(2, 5))],
        ]),
        pairs(bi('Karan’s 8-part dosa: match each topping.', 'करण का 8 भागों वाला डोसा: हर परत मिलाओ।'), [
          [bi('potato', 'आलू'), num(fr(3, 8))],
          [bi('paneer', 'पनीर'), num(fr(1, 8))],
          [bi('tomato', 'टमाटर'), num(fr(4, 8))],
        ]),
        pairs(
          bi('Match each group with one part.', 'हर समूह को उसके एक भाग से मिलाओ।'),
          [GROUP_ROUNDS[0], GROUP_ROUNDS[1], GROUP_ROUNDS[3]].map(g => [bi(`${fr(1, g.parts)} of ${g.total} ${g.what.en}`, `${g.total} ${g.what.hi} का ${fr(1, g.parts)}`), num(partOf(g.total, g.parts))] as const),
        ),
      ],
    },
    {
      id: 'c4-maths-ch5-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में खींचो।'),
      rounds: [
        ordered(bi('Pieces of one dhokla, biggest first.', 'एक ढोकले के टुकड़े, सबसे बड़ा पहले।'), [2, 3, 4, 5].map(n => num(fr(1, n)))),
        ordered(bi('Pieces of one dhokla, smallest first.', 'एक ढोकले के टुकड़े, सबसे छोटा पहले।'), [9, 8, 5, 2].map(n => num(fr(1, n)))),
        ordered(bi('Roses in Idha’s garden, least first.', 'इधा के बगीचे में गुलाब, सबसे कम पहले।'), [1, 2, 3, 4, 5].map(n => num(fr(n, 5)))),
        ordered(bi('Fold a strip again and again.', 'पट्टी को बार-बार मोड़ो।'), [num(fr(1, 3)), num(fr(2, 6)), num(fr(4, 12)), num(fr(8, 24))], bi('Each fold doubles both numbers.', 'हर मोड़ से दोनों संख्याएँ दुगुनी।')),
        ordered(bi('Guests arrive at Sumedha’s door, in order.', 'सुमेधा के दरवाजे पर मेहमान, क्रम से।'), [bi('Vinayak shares: 1/2', 'विनायक के साथ: 1/2'), bi('Kumar comes: 1/3', 'कुमार आता है: 1/3'), bi('Paridhi comes: 1/4', 'परिधि आती है: 1/4'), bi('Idha comes: 1/5', 'इधा आती है: 1/5')]),
      ],
    },
  ],
};
