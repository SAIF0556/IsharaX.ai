/**
 * Chapter games for Class 3 Maths, chapter 7: Raksha Bandhan (रक्षाबंधन). Book: Maths Mela, cemm107.pdf /
 * chmm107.pdf. Guide: docs/chapter-games-authoring.md (Classes 1 to 5). Game ids start with `c3-maths-ch7-`.
 * Test: __tests__/chapterGames/class3/maths/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { sweet, type Sweet } from '@/lineart/gen/class3/maths/melaKit';
import { num, numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class3/maths/melaGames';
import { AUTO_WHEELS, ENVELOPES, LEGS, SPOKES_PER_WHEEL, frogBack, frogForward, jumpSizesTo, lastDigitTimes5, skipLandings, solveEnvelopes, takeAway } from '@/lineart/lessons/class3/maths/ch7';

/** Equal groups of sweets for the quiz: how many groups, how many in each, which sweet. */
export const GROUP_ROUNDS: ReadonlyArray<{ groups: number; each: number; kind: Sweet; name: Bi; howMany: string }> = [
  { groups: 3, each: 4, kind: 'laddoo', name: bi('laddoos', 'लड्डू'), howMany: 'कितने' },
  { groups: 5, each: 2, kind: 'jalebi', name: bi('jalebis', 'जलेबियाँ'), howMany: 'कितनी' },
  { groups: 4, each: 3, kind: 'peda', name: bi('pedas', 'पेड़े'), howMany: 'कितने' },
  { groups: 2, each: 5, kind: 'kaju', name: bi('kaju katlis', 'काजू कतलियाँ'), howMany: 'कितनी' },
  { groups: 6, each: 3, kind: 'laddoo', name: bi('laddoos', 'लड्डू'), howMany: 'कितने' },
  { groups: 3, each: 6, kind: 'jalebi', name: bi('jalebis', 'जलेबियाँ'), howMany: 'कितनी' },
];

/** Rings of sweets, up to 3 rings a row, the sweets in two columns inside each ring. */
function groupScene(d: Draw, groups: number, each: number, kind: Sweet): void {
  const perRow = Math.min(3, groups);
  const rows = Math.ceil(groups / perRow);
  for (let g = 0; g < groups; g++) {
    const row = Math.floor(g / perRow);
    const col = g % perRow;
    const cx = 160 + (col - (perRow - 1) / 2) * 96;
    const cy = 120 + (row - (rows - 1) / 2) * 92;
    const at = 0.2 + g * 0.2;
    d.circle([cx, cy], 38, { role: 'grid', stroke: 1.5, dash: true, at, dur: 0.2 });
    const lines = Math.ceil(each / 2);
    for (let k = 0; k < each; k++) {
      const x = each === 1 ? cx : cx + (k % 2 ? 11 : -11);
      const y = cy + (Math.floor(k / 2) - (lines - 1) / 2) * 20;
      sweet(d, kind, [x, y], 8, { at: at + 0.1 });
    }
  }
}

export const SHARES: ReadonlyArray<{ total: number; by: number; text: Bi; wrong: readonly number[] }> = [
  { total: 18, by: 9, text: bi('18 laddoos for 9 people: ___ each.', '9 लोगों के लिए 18 लड्डू: हर एक को ___।'), wrong: [9, 3] },
  { total: 20, by: 5, text: bi('20 kaju katlis on 5 plates: ___ on each.', '5 थालियों में 20 काजू कतलियाँ: हर थाली में ___।'), wrong: [15, 5] },
  { total: 15, by: 5, text: bi('15 pedas on 5 plates: ___ on each.', '5 थालियों में 15 पेड़े: हर थाली में ___।'), wrong: [5, 10] },
  { total: 12, by: 2, text: bi('12 wheels, 2 on each cycle: ___ cycles.', '12 पहिए, हर साइकिल में 2: ___ साइकिलें।'), wrong: [10, 24] },
  { total: 30, by: 5, text: bi('30 cookies for 5 children: ___ each.', '5 बच्चों के लिए 30 बिस्कुट: हर एक को ___।'), wrong: [25, 5] },
  { total: 32, by: 8, text: bi('32 spider legs, 8 on each spider: ___ spiders.', 'मकड़ियों के 32 पैर, हर एक के 8: ___ मकड़ियाँ।'), wrong: [24, 8] },
];

const [ENVELOPE_CARDS = []] = solveEnvelopes(ENVELOPES);
const multiples = (by: number, n: number) => skipLandings(by, n);

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 7,
  topicId: 'class3.maths.7',
  games: [
    {
      id: 'c3-maths-ch7-groups-quiz',
      kind: 'quiz',
      title: bi('Count the groups', 'समूह गिनो'),
      intro: bi('Each ring holds the same number of sweets. Count them all.', 'हर घेरे में बराबर मिठाइयाँ हैं। सब गिनो।'),
      rounds: GROUP_ROUNDS.map((r, i) =>
        numQuiz(
          bi(`How many ${r.name.en} are there in all?`, `कुल ${r.howMany} ${r.name.hi} हैं?`),
          r.groups * r.each,
          [r.groups + r.each, r.groups * r.each + r.each, r.groups * r.each - r.each],
          bi(`${r.groups} groups of ${r.each}: ${r.groups} × ${r.each} = ${r.groups * r.each}.`, `${r.each}-${r.each} के ${r.groups} समूह: ${r.groups} × ${r.each} = ${r.groups * r.each}।`),
          i % 3,
          picture(d => groupScene(d, r.groups, r.each, r.kind)),
        ),
      ),
    },
    {
      id: 'c3-maths-ch7-share-fill',
      kind: 'fill_blank',
      title: bi('Share equally', 'समान रूप से बाँटो'),
      intro: bi('Share so that everyone gets the same.', 'ऐसे बाँटो कि सबको बराबर मिले।'),
      rounds: SHARES.map((s, i) => {
        const each = s.total / s.by;
        return numFill(s.text, each, s.wrong, bi(`${s.total} ÷ ${s.by} = ${each}, because ${s.by} × ${each} = ${s.total}.`, `${s.total} ÷ ${s.by} = ${each}, क्योंकि ${s.by} × ${each} = ${s.total}।`), i % 3);
      }),
    },
    {
      id: 'c3-maths-ch7-in-order',
      kind: 'order',
      title: bi('Jumps in order', 'छलाँगें क्रम से'),
      intro: bi('Put the cards in the order they come.', 'पत्रकों को उसी क्रम में लगाओ जिसमें वे आते हैं।'),
      rounds: [
        ordered(bi('Skip jumps of 3 from 0: where does Dhara land, in order?', '0 से 3 की छलाँगें: धारा क्रम से कहाँ पहुँचती है?'), multiples(3, 5).map(num)),
        ordered(bi('The frog jumps back 7 from 50. Where does it land, in order?', 'मेंढक 50 से 7-7 पीछे कूदता है। क्रम से कहाँ पहुँचता है?'), frogBack().slice(0, 5).map(num), bi('Each landing is 7 less than the one before.', 'हर बार 7 कम।')),
        ordered(bi('20 kaju katlis on 5 plates: how many are left after each round?', '5 थालियों में 20 काजू कतलियाँ: हर बार के बाद कितनी शेष?'), takeAway(20, 5).map(num), bi('Each round takes away 5.', 'हर बार 5 कम होती हैं।')),
        ordered(
          bi('Share 18 laddoos among 9 people. What happens first?', '18 लड्डू 9 लोगों में बाँटो। पहले क्या होता है?'),
          [bi('Put 1 on each plate', 'हर थाली में 1 रखो'), bi('9 are left', '9 शेष'), bi('Put 1 more on each plate', 'हर थाली में 1 और रखो'), bi('0 are left: 2 each', '0 शेष: हर एक को 2')],
        ),
        ordered(bi('The times-5 table: put the answers in order.', '5 का पहाड़ा: उत्तर क्रम से लगाओ।'), multiples(5, 5).map(num), bi('Each answer is 5 more than the one before.', 'हर उत्तर पिछले से 5 अधिक।')),
      ],
    },
    {
      id: 'c3-maths-ch7-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each sum with its multiplication.', 'हर जोड़ को उसके गुणा से मिलाओ।'),
          (
            [
              [2, 5],
              [4, 3],
              [3, 4],
              [6, 2],
            ] as const
          ).map(([each, times]) => [num(Array.from({ length: times }, () => each).join(' + ')), num(`${times} × ${each}`)] as const),
          bi('Count how many times the number is added.', 'गिनो कि संख्या कितनी बार जुड़ी है।'),
        ),
        pairs(
          bi('Match each multiplication with its answer.', 'हर गुणा को उसके उत्तर से मिलाओ।'),
          (
            [
              [6, 7],
              [4, 9],
              [8, 6],
              [7, 7],
            ] as const
          ).map(([a, b]) => [num(`${a} × ${b}`), num(a * b)] as const),
        ),
        pairs(
          bi('Match each group with its count.', 'हर समूह को उसकी गिनती से मिलाओ।'),
          [
            [bi('legs of 5 spiders', '5 मकड़ियों के पैर'), num(5 * LEGS.spider)],
            [bi('wheels of 4 autos', '4 ऑटो के पहिए'), num(4 * AUTO_WHEELS)],
            [bi('spokes of 3 wheels', '3 पहियों की तीलियाँ'), num(3 * SPOKES_PER_WHEEL)],
            [bi('legs of 2 cows', '2 गायों के पैर'), num(2 * LEGS.cow)],
            [bi('legs of 3 ants', '3 चींटियों के पैर'), num(3 * LEGS.ant)],
          ],
        ),
        pairs(
          bi('Match each sharing with its answer.', 'हर बँटवारे को उसके उत्तर से मिलाओ।'),
          (
            [
              [32, 8],
              [45, 5],
              [12, 2],
              [18, 9],
            ] as const
          ).map(([a, b]) => [num(`${a} ÷ ${b}`), num(a / b)] as const),
        ),
        pairs(
          bi('Match each envelope with its two cards.', 'हर लिफाफे को उसके दो पत्रकों से मिलाओ।'),
          ENVELOPES.map((p, i) => {
            const [a, b] = ENVELOPE_CARDS[i] ?? [0, 0];
            return [num(p), bi(`${a} and ${b}`, `${a} और ${b}`)] as const;
          }),
          bi('Each card from 1 to 10 is used once.', '1 से 10 तक हर पत्रक एक ही बार।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true?', 'हर वाक्य पढ़ो। क्या यह सही है?'),
      rounds: [
        tf(bi('8 × 6 and 6 × 8 give the same answer.', '8 × 6 और 6 × 8 का उत्तर एक ही है।'), true, bi('Rows or columns, the flower bed has 48 plants.', 'पंक्तियाँ हों या स्तंभ, क्यारी में 48 पौधे हैं।')),
        tf(bi('24 jalebis give 9 people 4 each.', '24 जलेबियों से 9 लोगों को 4-4 मिलेंगी।'), false, bi('9 × 4 = 36, so 24 is not enough.', '9 × 4 = 36, तो 24 काफ़ी नहीं।')),
        tf(bi('12 × 5 ends in 5.', '12 × 5 का अंतिम अंक 5 है।'), lastDigitTimes5(12) === 5, bi('12 × 5 = 60, which ends in 0.', '12 × 5 = 60, जिसका अंतिम अंक 0 है।')),
        tf(bi('A frog jumping 7 at a time from 0 lands on 49.', '0 से 7-7 कूदने वाला मेंढक 49 पर पहुँचता है।'), frogForward().includes(49), bi('7 × 7 = 49.', '7 × 7 = 49।')),
        tf(bi('112 shells make 4 necklaces of 28 shells.', '112 सीपियों से 28-28 के 4 हार बनते हैं।'), true, bi('28 + 28 + 28 + 28 = 112.', '28 + 28 + 28 + 28 = 112।')),
        tf(bi('45 spokes are enough for 10 wheels of 5 spokes.', '45 तीलियाँ 5-5 तीलियों वाले 10 पहियों के लिए काफ़ी हैं।'), false, bi('10 wheels need 50 spokes.', '10 पहियों में 50 तीलियाँ लगती हैं।')),
        tf(bi('55 ants have 330 legs.', '55 चींटियों के 330 पैर हैं।'), 55 * LEGS.ant === 330, bi('50 ants have 300 legs, and 5 more ants have 30.', '50 चींटियों के 300 पैर, और 5 के 30।')),
      ],
    },
    {
      id: 'c3-maths-ch7-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'पत्रक छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(bi('Is it in the times-5 table?', 'क्या यह 5 के पहाड़े में है?'), [bi('Yes', 'हाँ'), bi('No', 'नहीं')], [
          [15, 30, 45, 20].map(num),
          [12, 27, 33, 41].map(num),
        ], bi('Times-5 answers end in 5 or 0.', '5 के पहाड़े के उत्तर 5 या 0 पर खत्म होते हैं।')),
        sorted(bi('Does a frog jumping 7 from 0 land on it?', 'क्या 0 से 7-7 कूदता मेंढक इस पर पहुँचेगा?'), [bi('Lands on it', 'पहुँचेगा'), bi('Jumps over it', 'ऊपर से निकल जाएगा')], [
          [14, 21, 35, 49].map(num),
          [15, 22, 30, 50].map(num),
        ]),
        sorted(
          bi('Can equal jumps other than 1 reach it from 0?', 'क्या 1 के सिवा बराबर छलाँगें 0 से इस पर पहुँचती हैं?'),
          [bi('Only jumps of 1', 'केवल 1 की छलाँग'), bi('Other jumps work too', 'दूसरी छलाँगें भी')],
          [0, 1].map(bin => [7, 8, 9, 11, 12, 13, 15, 17].filter(n => (jumpSizesTo(n).length > 0 ? 1 : 0) === bin).map(num)),
          bi('12 = 2 jumps of 6, but 7 has no equal jumps except 1.', '12 = 6 की 2 छलाँगें, पर 7 की 1 के सिवा कोई बराबर छलाँग नहीं।'),
        ),
        sorted(bi('Is the answer more than 20?', 'क्या उत्तर 20 से अधिक है?'), [bi('More than 20', '20 से अधिक'), bi('20 or less', '20 या कम')], [
          ['3 × 8', '5 × 5', '7 × 3'].map(num),
          ['4 × 4', '6 × 3', '2 × 9'].map(num),
        ]),
        sorted(bi('Do you multiply or share to solve it?', 'इसे हल करने के लिए गुणा करोगे या बाँटोगे?'), [bi('Multiply (×)', 'गुणा (×)'), bi('Share (÷)', 'बाँटना (÷)')], [
          [bi('4 cookies in each of 5 jars', '5 पात्रों में 4-4 बिस्कुट'), bi('6 plates of 4 idlis', '4-4 इडली की 6 थालियाँ'), bi('8 legs on each of 3 spiders', '3 मकड़ियाँ, हर एक के 8 पैर')],
          [bi('30 cookies for 5 children', '5 बच्चों के लिए 30 बिस्कुट'), bi('12 wheels, 2 on each cycle', '12 पहिए, हर साइकिल में 2'), bi('18 laddoos for 9 people', '9 लोगों के लिए 18 लड्डू')],
        ]),
      ],
    },
  ],
};
