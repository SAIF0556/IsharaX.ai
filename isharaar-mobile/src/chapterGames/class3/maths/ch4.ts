/**
 * Chapter games for Class 3 Maths, chapter 4: Vacation with My Nani Maa (नानी माँ के साथ छुट्टियाँ). Book: Maths
 * Mela, cemm104.pdf / chmm104.pdf. Guide: docs/chapter-games-authoring.md (Classes 1 to 5). Game ids start with
 * `c3-maths-ch4-`. Test: __tests__/chapterGames/class3/maths/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { box } from '@/lineart/gen/class3/maths/melaKit';
import { num, numFill, numQuiz, ordered, pairs, sorted, tf } from '@/lineart/gen/class3/maths/melaGames';
import { APPLES, MAGIC, NEAR_100, PLANTS, RADISHES, RUNS, BABLI, SEED_TABLE, VEG_BOX, gridMove, hidden, landings, monuments, raceTotals, seedScene } from '@/lineart/lessons/class3/maths/ch4';

/** A strip of numbers that go up (or down) by the same step, with a leaf hiding one of them (p. 34). */
export const LEAF_STRIPS: ReadonlyArray<{ start: number; by: number; hide: number }> = [
  { start: 31, by: 1, hide: 3 },
  { start: 7, by: 10, hide: 2 },
  { start: 34, by: 5, hide: 2 },
  { start: 76, by: -10, hide: 3 },
  { start: 29, by: 9, hide: 1 },
];
export const stripOf = (s: { start: number; by: number }) => Array.from({ length: 5 }, (_, i) => s.start + i * s.by);

function leafStrip(d: Draw, s: { start: number; by: number; hide: number }): void {
  stripOf(s).forEach((v, i) => {
    const x = 14 + i * 60;
    box(d, x, 90, 52, 44, i === s.hide ? '' : String(v), { at: 0.2 + i * 0.1, size: 18 });
    if (i === s.hide) {
      d.poly(
        [
          [x + 4, 128],
          [x + 10, 100],
          [x + 26, 86],
          [x + 46, 82],
          [x + 44, 104],
          [x + 32, 122],
        ],
        { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.5, at: 0.8 },
      );
      d.line([x + 4, 128], [x + 40, 90], { role: 'primary', stroke: 1.5, at: 0.9 });
    }
  });
}

const magicMissing = (r: number, c: number): Bi => {
  const row = MAGIC[r] ?? [];
  const text = row.map((v, i) => (i === c ? '?' : String(v))).join(' + ');
  return bi(`${text} = 15`, `${text} = 15`);
};

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 4,
  topicId: 'class3.maths.4',
  games: [
    {
      id: 'c3-maths-ch4-hidden-seeds',
      kind: 'quiz',
      title: bi('Nani Maa’s magic trick', 'नानी माँ का जादुई खेल'),
      intro: bi('Some seeds hide under the cloth. Find how many.', 'कुछ बीज रुमाल के नीचे छिपे हैं। पता करो कितने।'),
      rounds: SEED_TABLE.map(([total, seen], i) =>
        numQuiz(
          bi('How many seeds are under the cloth?', 'रुमाल के नीचे कितने बीज हैं?'),
          hidden(total, seen),
          [total + seen, hidden(total, seen) + 1, hidden(total, seen) - 1, hidden(total, seen) + 10],
          bi(`${total} − ${seen} = ${hidden(total, seen)}.`, `${total} − ${seen} = ${hidden(total, seen)}।`),
          i % 4,
          picture(d => seedScene(d, total, seen)),
        ),
      ),
    },
    {
      id: 'c3-maths-ch4-under-leaf',
      kind: 'quiz',
      title: bi('Under the leaf', 'पत्ती के नीचे'),
      intro: bi('A leaf hides one number. The numbers jump by the same amount.', 'एक पत्ती ने एक संख्या छिपा दी है। संख्याएँ बराबर छलाँग से बढ़ती या घटती हैं।'),
      rounds: LEAF_STRIPS.map((s, i) => {
        const v = stripOf(s)[s.hide] ?? 0;
        const step = Math.abs(s.by);
        return numQuiz(
          bi('Which number is under the leaf?', 'पत्ती के नीचे कौन-सी संख्या है?'),
          v,
          [v + 1, v - 1, v + step + 1, v + 10, v - 10],
          s.by > 0 ? bi(`Each number is ${step} more than the one before.`, `हर संख्या पिछली से ${step} अधिक है।`) : bi(`Each number is ${step} less than the one before.`, `हर संख्या पिछली से ${step} कम है।`),
          (i + 1) % 4,
          picture(d => leafStrip(d, s)),
        );
      }),
    },
    {
      id: 'c3-maths-ch4-ginladi-sums',
      kind: 'fill_blank',
      title: bi('Add and take away', 'जोड़ो और घटाओ'),
      intro: bi('Use a ginladi or a tens frame in your head.', 'मन में गिनलड़ी या 10 का फ्रेम सोचो।'),
      rounds: [
        numFill(bi('34 + 6 = ___', '34 + 6 = ___'), 34 + 6, [30, 41], bi('34 and 6 more reach the next ten: 40.', '34 में 6 मिलाकर अगली दहाई: 40।'), 0),
        numFill(bi('23 + 12 = ___', '23 + 12 = ___'), 23 + 12, [25, 45], bi('23 + 10 = 33, and 2 more is 35.', '23 + 10 = 33, और 2 मिलाकर 35।'), 1),
        numFill(bi('33 − 5 = ___', '33 − 5 = ___'), 33 - 5, [38, 27], bi('Back 3 to 30, then back 2 more: 28.', '3 पीछे 30, फिर 2 और पीछे: 28।'), 2),
        numFill(bi('42 − 15 = ___', '42 − 15 = ___'), 42 - 15, [37, 33], bi('Back 2 to 40, back 10 to 30, back 3 to 27.', '2 पीछे 40, 10 पीछे 30, 3 पीछे 27।'), 0),
        numFill(bi('6 + 8 = ___', '6 + 8 = ___'), 6 + 8, [12, 16], bi('6 and 4 make 10. 4 more make 14.', '6 और 4 मिलकर 10। 4 और मिलाकर 14।'), 1),
        numFill(bi('18 − 9 = ___', '18 − 9 = ___'), 18 - 9, [8, 11], bi('9 + 9 = 18, so 18 − 9 = 9.', '9 + 9 = 18, तो 18 − 9 = 9।'), 2),
      ],
    },
    {
      id: 'c3-maths-ch4-jumps-in-order',
      kind: 'order',
      title: bi('Jumps in order', 'छलाँगें क्रम से'),
      intro: bi('Put the cards in the order they come.', 'पत्रकों को उसी क्रम में लगाओ जिसमें वे आते हैं।'),
      rounds: [
        ordered(bi('A frog starts on 7 and jumps 10 each time. Where does it land, in order?', 'मेंढक 7 से 10-10 कूदता है। वह क्रम से कहाँ-कहाँ पहुँचता है?'), landings(7, 10).slice(0, 5).map(num)),
        ordered(bi('A grasshopper starts on 76 and jumps back 10. Where does it land, in order?', 'टिड्डा 76 से 10-10 पीछे कूदता है। क्रम से कहाँ-कहाँ पहुँचता है?'), landings(76, -10).slice(0, 5).map(num)),
        ordered(bi('25 + 36 on a number line: where do the jumps land, in order?', 'संख्या-रेखा पर 25 + 36: छलाँगें क्रम से कहाँ पहुँचती हैं?'), [30, 40, 50, 60, 61].map(num), bi('25 + 5 = 30, then three tens to 60, then 1 more.', '25 + 5 = 30, फिर तीन दहाई 60 तक, फिर 1 और।')),
        ordered(bi('The race to 100: put the first five totals in order.', '100 तक की दौड़: पहले पाँच कुल क्रम से लगाओ।'), raceTotals.slice(0, 5).map(num)),
        ordered(
          bi('Solve a number story: what do you do first?', 'संख्याओं की कहानी हल करो: पहले क्या करोगे?'),
          [bi('Read the story', 'कहानी पढ़ो'), bi('Draw a box diagram', 'बॉक्स आरेख बनाओ'), bi('Jump on a number line', 'संख्या-रेखा पर छलाँग लगाओ'), bi('Write the answer', 'उत्तर लिखो')],
        ),
      ],
    },
    {
      id: 'c3-maths-ch4-match',
      kind: 'match',
      title: bi('Match the answers', 'उत्तर मिलाओ'),
      intro: bi('Match each card with its answer.', 'हर पत्रक को उसके उत्तर से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each story with its answer.', 'हर कहानी को उसके उत्तर से मिलाओ।'),
          [
            [bi('25 red + 36 white radishes', '25 लाल + 36 सफ़ेद मूलियाँ'), num(RADISHES.red + RADISHES.white)],
            [bi('Carrots: 100 − 65', 'गाजर: 100 − 65'), num(VEG_BOX.total - VEG_BOX.tomatoes)],
            [bi('85 + 67 apples', '85 + 67 सेब'), num(APPLES.nandini + APPLES.chirag)],
            [bi('Monument stamps: 52 − 37', 'स्मारक वाले टिकट: 52 − 37'), num(monuments)],
          ],
        ),
        pairs(
          bi('Where does the counter land on the grid?', 'ग्रिड पर गोटी कहाँ पहुँचेगी?'),
          (
            [
              [23, 11],
              [19, 54],
              [45, 34],
              [30, 66],
            ] as const
          ).map(([a, r]) => [bi(`On ${a}, gets ${r}`, `${a} पर, मिले ${r}`), num(gridMove(a, r))] as const),
        ),
        pairs(
          bi('Each line of the magic square makes 15. Find the missing number.', 'जादुई वर्ग की हर रेखा का जोड़ 15 है। गायब संख्या खोजो।'),
          (
            [
              [0, 2],
              [1, 1],
              [2, 2],
              [1, 0],
            ] as const
          ).map(([r, c]) => [magicMissing(r, c), num(MAGIC[r]?.[c] ?? 0)] as const),
        ),
        pairs(
          bi('Match: how many seeds are hidden?', 'मिलाओ: कितने बीज छिपे हैं?'),
          (
            [
              [15, 12],
              [17, 10],
              [23, 7],
              [27, 12],
            ] as const
          ).map(([t, s]) => [bi(`${t} in all, ${s} seen`, `कुल ${t}, दिखे ${s}`), num(hidden(t, s))] as const),
        ),
        pairs(
          bi('Match each story with its answer.', 'हर कहानी को उसके उत्तर से मिलाओ।'),
          [
            [bi('Books sold in two days', 'दो दिन में बिकी पुस्तकें'), num(BABLI.monday + BABLI.tuesday)],
            [bi('Books more on Tuesday', 'मंगलवार को अधिक पुस्तकें'), num(BABLI.tuesday - BABLI.monday)],
            [bi('Team Red’s runs', 'टीम लाल के रन'), num(RUNS.beforeLunch + RUNS.afterLunch)],
            [bi('Plants that dried up', 'सूखे पौधे'), num(PLANTS.brought - PLANTS.left)],
          ],
        ),
      ],
    },
    {
      id: 'c3-maths-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      rounds: [
        tf(bi('7 balushahi and 5 balushahi make 12.', '7 बालूशाही और 5 बालूशाही मिलकर 12।'), 7 + 5 === 12, bi('7 + 3 = 10, and 2 more is 12.', '7 + 3 = 10, और 2 मिलाकर 12।')),
        tf(bi('7 − 5 = 3', '7 − 5 = 3'), 7 - 5 === 3, bi('7 − 5 = 2.', '7 − 5 = 2।')),
        tf(bi('85 + 67 is more than 100.', '85 + 67, 100 से अधिक है।'), APPLES.nandini + APPLES.chirag > 100, bi('80 and 20 already make 100.', '80 और 20 ही मिलकर 100 हो जाते हैं।')),
        tf(bi('150 − 49 is less than 100.', '150 − 49, 100 से कम है।'), 150 - 49 < 100, bi('150 − 50 = 100, so 150 − 49 is 101.', '150 − 50 = 100, तो 150 − 49 = 101।')),
        tf(bi('In the magic square, 2 + 5 + 8 = 15.', 'जादुई वर्ग में 2 + 5 + 8 = 15।'), 2 + 5 + 8 === 15, bi('The corner-to-corner line also makes 15.', 'विकर्ण का जोड़ भी 15 है।')),
        tf(bi('52 − 37 = 25', '52 − 37 = 25'), 52 - 37 === 25, bi('37 + 3 = 40, 40 + 12 = 52: the answer is 15.', '37 + 3 = 40, 40 + 12 = 52: उत्तर 15 है।')),
        tf(bi('The cards 2, 4 and 6 make a sum: 2 + 4 = 6.', 'पत्ते 2, 4 और 6 से जोड़ बनता है: 2 + 4 = 6।'), 2 + 4 === 6, bi('So a player keeps all three cards.', 'इसलिए खिलाड़ी तीनों पत्ते रख लेता है।')),
      ],
    },
    {
      id: 'c3-maths-ch4-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Estimate: is the answer more than 100 or less than 100?', 'अनुमान लगाओ: उत्तर 100 से अधिक है या कम?'),
          [bi('More than 100', '100 से अधिक'), bi('Less than 100', '100 से कम')],
          [NEAR_100.slice(0, 6).filter(e => e.value > 100).map(e => num(e.text)), NEAR_100.slice(0, 6).filter(e => e.value < 100).map(e => num(e.text))],
        ),
        sorted(
          bi('Estimate: is the answer more than 100 or less than 100?', 'अनुमान लगाओ: उत्तर 100 से अधिक है या कम?'),
          [bi('More than 100', '100 से अधिक'), bi('Less than 100', '100 से कम')],
          [NEAR_100.slice(6).filter(e => e.value > 100).map(e => num(e.text)), NEAR_100.slice(6).filter(e => e.value < 100).map(e => num(e.text))],
        ),
        sorted(
          bi('Do these words tell you to add or to take away?', 'ये शब्द जोड़ने को कहते हैं या घटाने को?'),
          [bi('Add', 'जोड़ो'), bi('Take away', 'घटाओ')],
          [
            [bi('total', 'कुल'), bi('sum', 'योग'), bi('added to', 'में जोड़ा'), bi('more', 'अधिक')],
            [bi('take away', 'हटाना'), bi('difference', 'अंतर'), bi('less', 'कम'), bi('reduce', 'कम करना')],
          ],
        ),
        sorted(
          bi('Add or take away? Read the question.', 'जोड़ोगे या घटाओगे? प्रश्न पढ़ो।'),
          [bi('Add', 'जोड़ो'), bi('Take away', 'घटाओ')],
          [
            [bi('25 red, 36 white: how many?', '25 लाल, 36 सफ़ेद: कुल कितनी?'), bi('34 books, then 45: total?', '34 पुस्तकें, फिर 45: कुल?'), bi('15 stamps and 7 more?', '15 टिकट और 7 और?')],
            [bi('100 in a box, 65 tomatoes: carrots?', '100 का डिब्बा, 65 टमाटर: गाजर?'), bi('56 plants, 29 left: dried?', '56 पौधे, 29 बचे: सूखे?'), bi('85 and 67: how many more?', '85 और 67: कितने अधिक?')],
          ],
        ),
        sorted(
          bi('Do the two numbers fill a tens frame exactly?', 'क्या दोनों संख्याएँ मिलकर 10 का फ्रेम ठीक भरती हैं?'),
          [bi('Makes 10', '10 बनता है'), bi('Does not make 10', '10 नहीं बनता')],
          [
            [bi('6 + 4', '6 + 4'), bi('3 + 7', '3 + 7'), bi('8 + 2', '8 + 2')],
            [bi('6 + 5', '6 + 5'), bi('4 + 4', '4 + 4'), bi('9 + 2', '9 + 2')],
          ],
        ),
      ],
    },
  ],
};
