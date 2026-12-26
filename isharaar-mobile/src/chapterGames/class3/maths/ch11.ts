/**
 * Chapter games for Class 3 Maths, chapter 11: Filling and Lifting (भरना और उठाना). Book: Maths Mela, cemm111.pdf /
 * chmm111.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c3-maths-ch11-`.
 * Test: __tests__/chapterGames/class3/maths/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { balance, glass, packet, type Tilt } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { num, numFill, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class3/maths/ch8to14-games';
import {
  BOWLS_PER_GLASS,
  CHALLENGE,
  DAAL_PER_KG,
  GLASSES_PER_JUG,
  GLASSES_PER_LITRE,
  LADLES_PER_BOWL,
  LEAST_MILK,
  MOST_MILK,
  MUGS_PER_LITRE,
  SMALLS_PER_BIG,
  TEA_PER_KG,
  WATER_PER_BOTTLE,
  heavyBall,
  ladlesFor,
} from '@/lineart/lessons/class3/maths/ch11';

const NAMES = ['A', 'B', 'C'] as const;

/** "Which glass has the most?" rounds: levels in three same-sized glasses A, B, C (our own levels). */
export const LEVEL_ROUNDS: ReadonlyArray<readonly [number, number, number]> = [
  [0.3, 0.8, 0.5],
  [0.9, 0.4, 0.6],
  [0.2, 0.5, 0.7],
  [0.6, 0.3, 0.4],
  [0.4, 0.9, 0.7],
  [0.5, 0.2, 0.8],
];
export const fullest = (levels: readonly number[]) => NAMES[levels.indexOf(Math.max(...levels))] ?? 'A';

/** "Which side is heavier?" balance rounds: what is on each pan and which pan goes down. */
export const BALANCE_ROUNDS: ReadonlyArray<{ left: Bi; right: Bi; tilt: Tilt }> = [
  { left: bi('Apple', 'सेब'), right: bi('Watermelon', 'तरबूज'), tilt: 'right' },
  { left: bi('School bag', 'बस्ता'), right: bi('Lunch box', 'लंच बॉक्स'), tilt: 'left' },
  { left: bi('Balloon', 'गुब्बारा'), right: bi('Basketball', 'बास्केटबॉल'), tilt: 'right' },
  { left: bi('3 books', '3 किताबें'), right: bi('Pencil box', 'पेंसिल बॉक्स'), tilt: 'left' },
  { left: bi('2 daal packets', '2 दाल पैकेट'), right: bi('1 kg salt', '1 किग्रा नमक'), tilt: 'level' },
  { left: bi('Feather', 'पंख'), right: bi('Stone', 'पत्थर'), tilt: 'right' },
];
const heavierSide = (r: (typeof BALANCE_ROUNDS)[number]): Bi =>
  r.tilt === 'left' ? r.left : r.tilt === 'right' ? r.right : bi('Both weigh the same', 'दोनों का भार समान');

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 11,
  topicId: 'class3.maths.11',
  games: [
    {
      id: 'c3-maths-ch11-glasses',
      kind: 'quiz',
      title: bi('Which glass has the most?', 'किस गिलास में सबसे अधिक है?'),
      intro: bi('The glasses are the same size. Look at how high the milk comes.', 'गिलास एक जैसे हैं। देखो दूध कितना ऊपर तक है।'),
      rounds: LEVEL_ROUNDS.map((levels, i) => {
        const right = fullest(levels);
        return textQuiz(
          bi('Which glass has the most milk?', 'किस गिलास में सबसे अधिक दूध है?'),
          num(right),
          NAMES.filter(n => n !== right).map(num),
          bi(`In same-sized glasses, the highest level holds the most: glass ${right}.`, `एक जैसे गिलासों में सबसे ऊँचा स्तर सबसे अधिक: गिलास ${right}।`),
          i % 3,
          picture(d => {
            levels.forEach((l, k) => {
              glass(d, 50 + k * 90, 50, 50, 110, l, 0);
              d.text([75 + k * 90, 190], NAMES[k] ?? '', { size: 18, at: 0 });
            });
          }),
        );
      }),
    },
    {
      id: 'c3-maths-ch11-pour',
      kind: 'fill_blank',
      title: bi('Ladles, bowls, glasses, jugs', 'करछुल, कटोरी, गिलास, जग'),
      intro: bi(
        `${LADLES_PER_BOWL} ladles fill a bowl, ${BOWLS_PER_GLASS} bowls fill a glass, a jug fills ${GLASSES_PER_JUG} glasses.`,
        `${LADLES_PER_BOWL} करछुल से कटोरी, ${BOWLS_PER_GLASS} कटोरी से गिलास, एक जग से ${GLASSES_PER_JUG} गिलास भरते हैं।`,
      ),
      rounds: [
        numFill(
          bi('One glass needs ___ ladles.', 'एक गिलास के लिए ___ करछुल चाहिए।'),
          ladlesFor(1),
          [2, 6],
          bi('2 bowls, and 2 ladles for each bowl: 2 + 2 = 4.', '2 कटोरी, हर कटोरी में 2 करछुल: 2 + 2 = 4।'),
          0,
        ),
        numFill(
          bi('3 jugs fill ___ glasses.', '3 जग से ___ गिलास भरते हैं।'),
          3 * GLASSES_PER_JUG,
          [3, 5],
          bi('Each jug fills 2 glasses: 2 + 2 + 2 = 6.', 'हर जग से 2 गिलास: 2 + 2 + 2 = 6।'),
          1,
        ),
        numFill(
          bi('4 glasses need ___ ladles.', '4 गिलास के लिए ___ करछुल चाहिए।'),
          ladlesFor(4),
          [8, 12],
          bi('Each glass is 4 ladles: 4 + 4 + 4 + 4 = 16.', 'हर गिलास 4 करछुल: 4 + 4 + 4 + 4 = 16।'),
          2,
        ),
        numFill(
          bi('One jug holds ___ bowls.', 'एक जग में ___ कटोरी आती हैं।'),
          GLASSES_PER_JUG * BOWLS_PER_GLASS,
          [2, 6],
          bi('2 glasses, each 2 bowls: 2 + 2 = 4.', '2 गिलास, हर एक 2 कटोरी: 2 + 2 = 4।'),
          0,
        ),
        numFill(
          bi('Half a glass is ___ bowl.', 'आधा गिलास ___ कटोरी है।'),
          BOWLS_PER_GLASS / 2,
          [2, 4],
          bi('A full glass is 2 bowls, so half of it is 1 bowl.', 'पूरा गिलास 2 कटोरी, तो आधा 1 कटोरी।'),
          1,
        ),
        numFill(
          bi('One jug holds ___ ladles.', 'एक जग में ___ करछुल आते हैं।'),
          ladlesFor(GLASSES_PER_JUG),
          [4, 6],
          bi('2 glasses, each 4 ladles: 4 + 4 = 8.', '2 गिलास, हर एक 4 करछुल: 4 + 4 = 8।'),
          2,
        ),
      ],
    },
    {
      id: 'c3-maths-ch11-balance',
      kind: 'quiz',
      title: bi('Which side is heavier?', 'कौन-सी ओर भारी है?'),
      intro: bi('The heavier pan goes down. Level pans weigh the same.', 'भारी पलड़ा नीचे जाता है। बराबर पलड़ों का भार समान है।'),
      rounds: BALANCE_ROUNDS.map((r, i) => {
        const right = heavierSide(r);
        const others = [r.left, r.right, bi('Both weigh the same', 'दोनों का भार समान')].filter(o => o.en !== right.en);
        return textQuiz(
          bi('Which is heavier?', 'कौन भारी है?'),
          right,
          others,
          bi(
            r.tilt === 'level' ? 'The pans are level, so both sides weigh the same.' : `${right.en} is on the pan that went down.`,
            r.tilt === 'level' ? 'पलड़े बराबर हैं, तो दोनों ओर भार समान है।' : `${right.hi} वाला पलड़ा नीचे गया।`,
          ),
          i % 3,
          picture(d => {
            const pans = balance(d, 160, 220, 92, r.tilt, 0);
            packet(d, pans.left[0], pans.left[1], 50, 30, '', 0);
            packet(d, pans.right[0], pans.right[1], 50, 30, '', 0);
            d.text([pans.left[0], pans.left[1] + 26], r.left, { size: 14, at: 0 });
            d.text([pans.right[0], pans.right[1] + 26], r.right, { size: 14, at: 0 });
          }),
        );
      }),
    },
    {
      id: 'c3-maths-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true or false?', 'हर वाक्य पढ़ो। यह सही है या गलत?'),
      rounds: [
        tf(
          bi(`${CHALLENGE} big glasses hold as much as ${CHALLENGE} small glasses.`, `${CHALLENGE} बड़े गिलासों में ${CHALLENGE} छोटे गिलासों जितना आता है।`),
          SMALLS_PER_BIG === 1,
          bi(`One big glass holds ${SMALLS_PER_BIG} small ones, so 6 big = 12 small.`, `एक बड़े गिलास में ${SMALLS_PER_BIG} छोटे, तो 6 बड़े = 12 छोटे।`),
        ),
        tf(
          bi(`${MOST_MILK} drank the most milk.`, 'रितु ने सबसे अधिक दूध पिया।'),
          MOST_MILK === 'Ritu',
          bi("In the same-sized glasses, Ritu's milk is the highest.", 'एक जैसे गिलासों में रितु का दूध सबसे ऊपर है।'),
        ),
        tf(
          bi(`${LEAST_MILK} drank more milk than Monu.`, 'नीता ने मोनू से अधिक दूध पिया।'),
          LEAST_MILK !== 'Nita',
          bi('Nita drank the least of the three.', 'नीता ने तीनों में सबसे कम पिया।'),
        ),
        tf(
          bi(`${MUGS_PER_LITRE} half-litre mugs fill a 1 litre bottle.`, `आधे लीटर के ${MUGS_PER_LITRE} मग से 1 लीटर की बोतल भरती है।`),
          MUGS_PER_LITRE === 2,
          bi('Two halves make one whole litre.', 'दो आधे मिलकर एक पूरा लीटर।'),
        ),
        tf(
          bi('A quarter-litre glass holds more than a half-litre mug.', 'एक-चौथाई लीटर का गिलास आधे लीटर के मग से अधिक भरता है।'),
          1 / GLASSES_PER_LITRE > 1 / MUGS_PER_LITRE,
          bi('A quarter is less than a half.', 'चौथाई आधे से कम है।'),
        ),
        tf(
          bi(`${TEA_PER_KG} quarter-kilogram tea packets weigh 1 kilogram.`, `एक-चौथाई किलोग्राम के ${TEA_PER_KG} चाय पैकेट 1 किलोग्राम हैं।`),
          TEA_PER_KG === 4,
          bi('4 quarters make 1 whole.', '4 चौथाई मिलकर 1 पूरा।'),
        ),
        tf(
          bi('A bigger thing is always heavier.', 'बड़ी चीज़ हमेशा भारी होती है।'),
          false,
          bi('A big balloon full of air is lighter than a small stone.', 'हवा भरा बड़ा गुब्बारा छोटे पत्थर से हल्का है।'),
        ),
        tf(
          bi(
            `About ${WATER_PER_BOTTLE} litres of water go into making one 1 litre plastic bottle.`,
            `1 लीटर की एक प्लास्टिक बोतल बनाने में लगभग ${WATER_PER_BOTTLE} लीटर पानी लगता है।`,
          ),
          true,
          bi('So carrying your own bottle saves water.', 'इसलिए अपनी बोतल रखने से पानी बचता है।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch11-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Does it hold more or less than 1 litre?', 'इसमें 1 लीटर से अधिक आता है या कम?'),
          [bi('More than 1 litre', '1 लीटर से अधिक'), bi('Less than 1 litre', '1 लीटर से कम')],
          [
            [bi('Bucket', 'बाल्टी'), bi('Water tank', 'पानी की टंकी'), bi('Big cooking pot', 'बड़ा पतीला')],
            [bi('Ladle', 'करछुल'), bi('Bowl', 'कटोरी'), bi('Glass', 'गिलास'), bi('Spoon', 'चम्मच')],
          ],
          bi('A bucket fills many bottles; a glass is only a quarter litre.', 'बाल्टी से कई बोतलें भरती हैं; गिलास केवल एक-चौथाई लीटर।'),
        ),
        sorted(
          bi('Is it heavier or lighter than 1 kg?', 'यह 1 किलोग्राम से भारी है या हल्का?'),
          [bi('Heavier than 1 kg', '1 किग्रा से भारी'), bi('Lighter than 1 kg', '1 किग्रा से हल्का')],
          [
            [bi('A desk', 'मेज'), bi('A watermelon', 'तरबूज'), bi('A bag of rice, 5 kg', '5 किग्रा चावल का थैला')],
            [bi('A pencil', 'पेंसिल'), bi('Balloons', 'गुब्बारे'), bi('A pencil box', 'पेंसिल बॉक्स'), bi('A tea packet, ¼ kg', '¼ किग्रा चाय पैकेट')],
          ],
          bi('Compare with the 1 kg salt packet in your hand.', 'हाथ में 1 किलोग्राम नमक के पैकेट से तुलना करो।'),
        ),
        sorted(
          bi('Is it about capacity or about weight?', 'यह क्षमता के बारे में है या भार के बारे में?'),
          [bi('How much it holds', 'कितना आता है'), bi('How heavy it is', 'कितना भारी है')],
          [
            [bi('Litre', 'लीटर'), bi('Half litre', 'आधा लीटर'), bi('Measuring cup', 'मापने वाला पात्र')],
            [bi('Kilogram', 'किलोग्राम'), bi('Pan balance', 'तराजू'), bi('Quarter kilogram', 'एक-चौथाई किलोग्राम')],
          ],
          bi(
            'Litres tell how much a vessel holds; kilograms tell how heavy a thing is.',
            'लीटर बताता है पात्र में कितना आता है; किलोग्राम बताता है चीज़ कितनी भारी है।',
          ),
        ),
        sorted(
          bi('Equal to 1 litre or 1 kg, or not?', '1 लीटर या 1 किलोग्राम के बराबर, या नहीं?'),
          [bi('Equal to 1 whole', '1 पूरे के बराबर'), bi('Not equal', 'बराबर नहीं')],
          [
            [
              bi(`${MUGS_PER_LITRE} half-litre mugs`, `आधे लीटर के ${MUGS_PER_LITRE} मग`),
              bi(`${GLASSES_PER_LITRE} quarter-litre glasses`, `एक-चौथाई लीटर के ${GLASSES_PER_LITRE} गिलास`),
              bi(`${DAAL_PER_KG} half-kg daal packets`, `आधे किग्रा के ${DAAL_PER_KG} दाल पैकेट`),
            ],
            [
              bi('3 quarter-litre glasses', 'एक-चौथाई लीटर के 3 गिलास'),
              bi('1 half-litre mug', 'आधे लीटर का 1 मग'),
              bi('2 quarter-kg tea packets', '¼ किग्रा के 2 चाय पैकेट'),
            ],
          ],
          bi('2 halves or 4 quarters make one whole.', '2 आधे या 4 चौथाई मिलकर एक पूरा।'),
        ),
        sorted(
          bi('Ritu, Monu or Nita: who drank more?', 'रितु, मोनू या नीता: किसने अधिक पिया?'),
          [bi('More than Monu', 'मोनू से अधिक'), bi('Less than Monu', 'मोनू से कम')],
          [
            [bi('Ritu', 'रितु'), bi("Ritu's glass", 'रितु का गिलास'), bi('The fullest glass', 'सबसे भरा गिलास')],
            [bi('Nita', 'नीता'), bi("Nita's glass", 'नीता का गिलास'), bi('The emptiest glass', 'सबसे खाली गिलास')],
          ],
          bi('Ritu has the most, Monu is in the middle, Nita has the least.', 'रितु का सबसे अधिक, मोनू बीच में, नीता का सबसे कम।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में रखो'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में रखो।'),
      rounds: [
        ordered(bi('Holds the least first.', 'सबसे कम आने वाला पहले।'), [
          bi('Ladle', 'करछुल'),
          bi('Bowl', 'कटोरी'),
          bi('Glass', 'गिलास'),
          bi('Jug', 'जग'),
          bi('Bucket', 'बाल्टी'),
        ]),
        ordered(bi('Least first.', 'सबसे कम पहले।'), [
          bi('A quarter litre', 'एक-चौथाई लीटर'),
          bi('Half a litre', 'आधा लीटर'),
          bi('1 litre', '1 लीटर'),
          bi('5 litres', '5 लीटर'),
        ]),
        ordered(bi('Lightest first.', 'सबसे हल्का पहले।'), [
          bi('A feather', 'पंख'),
          bi('A pencil', 'पेंसिल'),
          bi('A tea packet, ¼ kg', '¼ किग्रा चाय पैकेट'),
          bi('A daal packet, ½ kg', '½ किग्रा दाल पैकेट'),
          bi('A salt packet, 1 kg', '1 किग्रा नमक पैकेट'),
        ]),
        ordered(
          bi('Who drank the least milk first?', 'सबसे कम दूध पीने वाला पहले।'),
          [bi('Nita', 'नीता'), bi('Monu', 'मोनू'), bi('Ritu', 'रितु')],
          bi("In same-sized glasses: Nita's is lowest, then Monu's, then Ritu's.", 'एक जैसे गिलासों में: नीता का सबसे नीचे, फिर मोनू, फिर रितु।'),
        ),
        ordered(
          bi('Find the heavy ball. Put the steps in order.', 'भारी गेंद खोजो। चरणों को क्रम में रखो।'),
          [
            bi('Put ball A and ball B on the balance', 'गेंद A और B को तराजू पर रखो'),
            bi('Watch which pan goes down', 'देखो कौन-सा पलड़ा नीचे जाता है'),
            bi('If level, ball C is the heavy one', 'बराबर हो तो गेंद C भारी है'),
          ],
          bi(`One weighing is enough. Level pans mean ball ${heavyBall('level')}.`, `एक बार तौलना काफ़ी है। बराबर पलड़े मतलब गेंद ${heavyBall('level')}।`),
        ),
      ],
    },
    {
      id: 'c3-maths-ch11-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Match the same amounts.', 'बराबर मात्राएँ मिलाओ।'), [
          [bi('2 half litres', '2 आधे लीटर'), bi('1 litre', '1 लीटर')],
          [bi('2 quarter litres', '2 एक-चौथाई लीटर'), bi('Half a litre', 'आधा लीटर')],
          [bi('4 quarter litres', '4 एक-चौथाई लीटर'), bi('A 1 litre bottle', '1 लीटर की बोतल')],
          [bi('1 mug', '1 मग'), bi('2 glasses', '2 गिलास')],
        ]),
        pairs(bi('Match the same weights.', 'बराबर भार मिलाओ।'), [
          [bi(`${DAAL_PER_KG} daal packets`, `${DAAL_PER_KG} दाल पैकेट`), bi('1 kg of salt', '1 किग्रा नमक')],
          [bi('1 daal packet', '1 दाल पैकेट'), bi('2 tea packets', '2 चाय पैकेट')],
          [bi('1 tea packet', '1 चाय पैकेट'), bi('A quarter kilogram', 'एक-चौथाई किलोग्राम')],
          [bi(`${TEA_PER_KG} tea packets`, `${TEA_PER_KG} चाय पैकेट`), bi('1 kilogram', '1 किलोग्राम')],
        ]),
        pairs(bi('How many fill it?', 'कितने से भरता है?'), [
          [bi('Ladles for a bowl', 'कटोरी के लिए करछुल'), num(LADLES_PER_BOWL)],
          [bi('Ladles for a glass', 'गिलास के लिए करछुल'), num(ladlesFor(1))],
          [bi('Glasses from 3 jugs', '3 जग से गिलास'), num(3 * GLASSES_PER_JUG)],
          [bi('Ladles for a jug', 'जग के लिए करछुल'), num(ladlesFor(GLASSES_PER_JUG))],
        ]),
        pairs(bi('Match the thing to its unit.', 'चीज़ को उसकी इकाई से मिलाओ।'), [
          [bi('Milk in a jug', 'जग में दूध'), bi('Litre', 'लीटर')],
          [bi('A packet of salt', 'नमक का पैकेट'), bi('Kilogram', 'किलोग्राम')],
          [bi('A table', 'मेज'), bi('Metre', 'मीटर')],
        ]),
        pairs(bi('Match the tool to the job.', 'साधन को काम से मिलाओ।'), [
          [bi('Pan balance', 'तराजू'), bi('Which is heavier?', 'कौन भारी है?')],
          [bi('Measuring cup', 'मापने वाला पात्र'), bi('Pour 1 litre of milk', '1 लीटर दूध डालना')],
          [bi('Same-sized glasses', 'एक जैसे गिलास'), bi('Who drank the most?', 'सबसे अधिक किसने पिया?')],
          [bi('Matchbox of sand', 'रेत भरी डिबिया'), bi('A weight for small things', 'छोटी चीज़ों का बाट')],
        ]),
      ],
    },
  ],
};
