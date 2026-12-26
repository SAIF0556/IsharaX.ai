/**
 * Chapter games for Class 2 Maths, chapter 8: Grouping and Sharing. Book: Joyful Mathematics, bejm108.pdf /
 * bhjm108.pdf. Game ids start with `c2-maths-ch8-`. Test: __tests__/chapterGames/class2/maths/ch8.test.ts.
 * Answers come from the lessons' `timesBy`, `sharePer` and `groupCount`.
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import { LET_US_MAKE, addedUp, groupCount, sharePer, tableOf, timesBy } from '@/lineart/lessons/class2/maths/ch8';

/** Equal groups as rings of dots: `groups` rings of `each`. */
const groupScene = (groups: number, each: number) =>
  picture(d => {
    const perRow = groups > 4 ? Math.ceil(groups / 2) : groups;
    const w = 300 / perRow;
    for (let g = 0; g < groups; g++) {
      const cx = 10 + w / 2 + (g % perRow) * w;
      const cy = groups > perRow ? 70 + Math.floor(g / perRow) * 100 : 120;
      d.rect([cx - w / 2 + 4, cy - 40], [cx + w / 2 - 4, cy + 40], { role: 'grid', stroke: 1.8, dash: true, at: 0.1 + g * 0.2 });
      const cols = each > 4 ? 3 : 2;
      const rows = Math.ceil(each / cols);
      for (let k = 0; k < each; k++) {
        d.circle([cx - ((cols - 1) * 18) / 2 + (k % cols) * 18, cy - ((rows - 1) * 18) / 2 + Math.floor(k / cols) * 18], 7, { role: 'primary', fill: 'primary', fillOpacity: 0.7, at: 0.2 + g * 0.2 + k * 0.03 });
      }
    }
  });

/** Match the following (book): repeated adding with the times fact. */
const MATCH: Array<Array<[number, number]>> = [
  [
    [3, 9],
    [7, 5],
    [5, 3],
    [4, 10],
  ],
  [
    [3, 8],
    [2, 7],
    [4, 3],
    [3, 5],
  ],
  [
    [4, 2],
    [2, 3],
    [2, 8],
  ],
  [
    [6, 3],
    [4, 4],
    [2, 5],
  ],
  [
    [7, 4],
    [4, 6],
    [8, 5],
  ],
];

const GROUP_QUIZ: Array<[number, number]> = [
  [4, 2],
  [2, 3],
  [3, 2],
  [2, 8],
  [4, 5],
  [6, 4],
];

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch8-adding-to-times',
    kind: 'match',
    title: bi('Adding and times', 'जोड़ और गुणा'),
    rounds: MATCH.map(set => ({
      prompt: bi('Match each sum with its times fact.', 'हर जोड़ को उसके गुणा से मिलाओ।'),
      pairs: set.map(([g, e]) => ({ left: num(addedUp(g, e).replace(/ /g, '')), right: num(`${g} × ${e} = ${timesBy(g, e)}`) })),
      why: bi('Adding the same number again and again is times.', 'एक ही संख्या को बार-बार जोड़ना गुणा है।'),
    })),
  },
  {
    id: 'c2-maths-ch8-how-many-in-all',
    kind: 'quiz',
    title: bi('How many in all?', 'कुल कितने?'),
    rounds: GROUP_QUIZ.map(([g, e], i) =>
      numQuiz(bi(`${g} groups of ${e}. How many in all?`, `${e} के ${g} समूह। कुल कितने?`), timesBy(g, e), [g + e, timesBy(g, e) + e], bi(`${g} × ${e} = ${timesBy(g, e)}.`, `${g} × ${e} = ${timesBy(g, e)}।`), i, groupScene(g, e)),
    ),
  },
  {
    id: 'c2-maths-ch8-true-false',
    kind: 'true_false',
    title: bi('True or false?', 'सही या गलत?'),
    rounds: [
      tf(bi('4 × 3 = 3 × 4', '4 × 3 = 3 × 4'), timesBy(4, 3) === timesBy(3, 4), bi('Both are 12 flowers.', 'दोनों 12 फूल हैं।')),
      tf(bi('2 × 8 = 10', '2 × 8 = 10'), timesBy(2, 8) === 10, bi('2 × 8 is 8 + 8 = 16.', '2 × 8 यानी 8 + 8 = 16।')),
      tf(bi('7 × 4 = 28', '7 × 4 = 28'), timesBy(7, 4) === 28, bi('7 fours are 28.', '7 बार 4 = 28।')),
      tf(bi('5 × 4 = 9', '5 × 4 = 9'), timesBy(5, 4) === 9, bi('5 × 4 = 20; 9 is 5 + 4.', '5 × 4 = 20; 9 तो 5 + 4 है।')),
      tf(bi('8 gulab jamuns shared by 2 gives 4 each.', '8 गुलाब जामुन 2 में बाँटने पर हर एक को 4।'), sharePer(8, 2) === 4, bi('One for you, one for me: 4 each.', 'एक तुम्हारा, एक मेरा: हर एक को 4।')),
      tf(bi('20 beads make 3 bracelets of 5.', '20 मनकों से 5 वाले 3 कड़े बनते हैं।'), groupCount(20, 5) === 3, bi('20 → 15 → 10 → 5 → 0: 4 bracelets.', '20 → 15 → 10 → 5 → 0: 4 कड़े।')),
    ],
  },
  {
    id: 'c2-maths-ch8-share-equally',
    kind: 'fill_blank',
    title: bi('Share equally', 'बराबर बाँटो'),
    rounds: [
      numFill(bi('8 gulab jamuns for 2: ___ each.', '2 के लिए 8 गुलाब जामुन: हर एक को ___।'), sharePer(8, 2), [2, 6], bi('8 = 4 + 4.', '8 = 4 + 4।'), 0),
      numFill(bi('12 bindis on 2 cones: ___ on each.', '2 कोन पर 12 बिंदियाँ: हर एक पर ___।'), sharePer(12, 2), [4, 10], bi('12 = 6 + 6.', '12 = 6 + 6।'), 1),
      numFill(bi('27 candles in 3 boxes: ___ in each.', '3 डिब्बों में 27 मोमबत्तियाँ: हर एक में ___।'), sharePer(LET_US_MAKE.candles.total, LET_US_MAKE.candles.boxes), [3, 24], bi('27 = 9 + 9 + 9.', '27 = 9 + 9 + 9।'), 2),
      numFill(bi('24 bananas for 3 monkeys: ___ each.', '3 बंदरों के लिए 24 केले: हर एक को ___।'), sharePer(LET_US_MAKE.bananas.total, LET_US_MAKE.bananas.monkeys), [6, 21], bi('24 = 8 + 8 + 8.', '24 = 8 + 8 + 8।'), 0),
      numFill(bi('10 laddoos on 2 plates: ___ on each.', '2 थालियों में 10 लड्डू: हर एक में ___।'), sharePer(10, 2), [4, 8], bi('10 = 5 + 5.', '10 = 5 + 5।'), 1),
    ],
  },
  {
    id: 'c2-maths-ch8-how-many-groups',
    kind: 'quiz',
    title: bi('How many groups?', 'कितने समूह?'),
    rounds: [
      { en: '20 beads, 5 in each bracelet. How many bracelets?', hi: '20 मनके, हर कड़े में 5। कितने कड़े?', t: 20, s: 5 },
      { en: '21 beads, 7 on each string. How many strings?', hi: '21 मनके, हर लड़ी में 7। कितनी लड़ियाँ?', t: LET_US_MAKE.strings.total, s: LET_US_MAKE.strings.size },
      { en: '54 flowers, 9 in each bracelet. How many bracelets?', hi: '54 फूल, हर माला में 9। कितनी मालाएँ?', t: LET_US_MAKE.bracelets.total, s: LET_US_MAKE.bracelets.size },
      { en: '25 roses, 5 in each vase. How many vases?', hi: '25 गुलाब, हर फूलदान में 5। कितने फूलदान?', t: LET_US_MAKE.vases.total, s: LET_US_MAKE.vases.size },
      { en: '30 buttons, 6 on each shirt. How many shirts?', hi: '30 बटन, हर कमीज पर 6। कितनी कमीजें?', t: LET_US_MAKE.shirts.total, s: LET_US_MAKE.shirts.size },
    ].map((r, i) => numQuiz(bi(r.en, r.hi), groupCount(r.t, r.s), [groupCount(r.t, r.s) + 2, r.s], bi(`Take away ${r.s} at a time: ${groupCount(r.t, r.s)} groups.`, `हर बार ${r.s} घटाओ: ${groupCount(r.t, r.s)} समूह।`), i)),
  },
  {
    id: 'c2-maths-ch8-count-in-steps',
    kind: 'order',
    title: bi('Say the table', 'पहाड़ा बोलो'),
    rounds: [2, 3, 4, 5, 10].map(n => ({
      prompt: bi(`Put the table of ${n} in order.`, `${n} का पहाड़ा क्रम से लगाओ।`),
      items: tableOf(n)
        .slice(0, 4)
        .map(v => num(v)),
      why: bi(`Add ${n} each time.`, `हर बार ${n} जोड़ो।`),
    })),
  },
];

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 8,
  topicId: 'class2.maths.8',
  games: GAMES,
};
