/**
 * Chapter games for Class 4 Maths, chapter 14: Data Handling (आँकड़ों का प्रबंधन). Book: Maths Mela, demm114.pdf /
 * dhmm114.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c4-maths-ch14-`.
 * Test: __tests__/chapterGames/class4/maths/ch14.test.ts. Every count comes from the records in the lessons file (the
 * 45 subject answers, Rohan's gola rows, the Bal Mela pictographs), so the games and the pictures cannot disagree.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { tally } from '@/lineart/gen/charts';
import { numFill, numQuiz, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class4/maths/ch8to14-games';
import {
  BEST_DAY,
  CHAATS,
  CLASS_SIZE,
  DAYS,
  DAY_TOTALS,
  GOLAS,
  GOLA_TOTALS,
  MOST_SANDWICH_DAY,
  SANDWICHES,
  SUBJECTS,
  TOTAL_CHAATS,
  TOTAL_SANDWICHES,
  countOf,
  golaOf,
  golaTotal,
  leastLiked,
  mostLiked,
  nameOf,
  pictograph,
  type Code,
} from '@/lineart/lessons/class4/maths/ch14';

const same = (s: string | number): Bi => bi(String(s), String(s));
const day = (i: number): Bi => DAYS[i] ?? same('');

/** A tally alone, the subject written above it: the child reads the number. */
const tallyScene = (label: Bi, n: number) =>
  picture((d: Draw) => {
    d.text([160, 70], label, { size: 16, at: 0.1 });
    const w = Math.ceil(n / 5) * 30 - 10;
    tally(d, 160 - w / 2, 100, n, { at: 0.3, height: 30 });
  });

function tallyRound(label: Bi, n: number, pos: number) {
  const fives = Math.floor(n / 5);
  const rest = n % 5;
  return numQuiz(
    bi('How many marks are in this tally?', 'इस मिलान चिह्न में कितनी रेखाएँ हैं?'),
    n,
    [fives * 4 + rest, n + 1, n - 1],
    bi(`${fives} crossed group${fives === 1 ? '' : 's'} of 5 and ${rest} more: ${n}.`, `5-5 के ${fives} कटे समूह और ${rest} और: ${n}।`),
    pos,
    tallyScene(label, n),
  );
}

const chaatScene = picture((d: Draw) => pictograph(d, 'chaat', { at: 0.1, totals: false }));
const sandwichScene = picture((d: Draw) => pictograph(d, 'sandwich', { at: 0.1, totals: false }));
/** Each Bal Mela item with what Day 2 and Day 3 sold. */
const ITEMS = [
  { name: bi('fruit chaats', 'फलों की चाट'), d2: CHAATS[1] ?? 0, d3: CHAATS[2] ?? 0 },
  { name: bi('sandwiches', 'सैंडविच'), d2: SANDWICHES[1] ?? 0, d3: SANDWICHES[2] ?? 0 },
  { name: bi('both items together', 'दोनों वस्तुएँ मिलाकर'), d2: DAY_TOTALS[1] ?? 0, d3: DAY_TOTALS[2] ?? 0 },
];
const byCount = (codes: readonly Code[]) => [...codes].sort((a, b) => countOf(b) - countOf(a));

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 14,
  topicId: 'class4.maths.14',
  games: [
    {
      id: 'c4-maths-ch14-tally',
      kind: 'quiz',
      title: bi('Read the tally', 'मिलान चिह्न पढ़ो'),
      intro: bi('Each crossed group is 5. Count the groups, then the single marks.', 'हर कटा समूह 5 है। पहले समूह गिनो, फिर अकेली रेखाएँ।'),
      rounds: [
        ...SUBJECTS.map((s, i) => tallyRound(s.name, countOf(s.code), i)),
        tallyRound(bi('sandwiches on Day 3', 'दिन 3 के सैंडविच'), SANDWICHES[2] ?? 0, 2),
      ],
    },
    {
      id: 'c4-maths-ch14-pictograph',
      kind: 'quiz',
      title: bi('Read the pictograph', 'चित्रालेख पढ़ो'),
      intro: bi('One symbol stands for one item sold at the Bal Mela.', 'एक चिह्न बाल मेले में बिकी एक वस्तु है।'),
      rounds: [
        numQuiz(bi('How many fruit chaats were sold on Day 1?', 'दिन 1 को फलों की कितनी चाट बिकीं?'), CHAATS[0] ?? 0, [8, 9], bi('Count the plates in the Day 1 row: 7.', 'दिन 1 की पंक्ति की प्लेटें गिनो: 7।'), 0, chaatScene),
        numQuiz(bi('How many fruit chaats were sold in all three days?', 'तीनों दिनों में फलों की कुल कितनी चाट बिकीं?'), TOTAL_CHAATS, [21, 19], bi('7 + 12 + 9 = 28.', '7 + 12 + 9 = 28।'), 1, chaatScene),
        textQuiz(bi('On which day were the fewest fruit chaats sold?', 'किस दिन फलों की सबसे कम चाट बिकीं?'), day(0), [day(1), day(2)], bi('Day 1 has 7 plates; Day 3 has 9 and Day 2 has 12.', 'दिन 1 में 7 प्लेटें; दिन 3 में 9 और दिन 2 में 12।'), 0, chaatScene),
        numQuiz(bi('How many sandwiches were sold on Day 2?', 'दिन 2 को कितने सैंडविच बिके?'), SANDWICHES[1] ?? 0, [9, 18], bi('9 on the first line and 7 on the second: 16.', 'पहली पंक्ति में 9 और दूसरी में 7: 16।'), 2, sandwichScene),
        numQuiz(bi('How many more sandwiches were sold on Day 3 than on Day 1?', 'दिन 1 से दिन 3 को कितने सैंडविच अधिक बिके?'), (SANDWICHES[2] ?? 0) - (SANDWICHES[0] ?? 0), [18, 4], bi('18 − 12 = 6.', '18 − 12 = 6।'), 1, sandwichScene),
        numQuiz(bi('How many sandwiches were sold in all three days?', 'तीनों दिनों में कुल कितने सैंडविच बिके?'), TOTAL_SANDWICHES, [36, 44], bi('12 + 16 = 28, and 28 + 18 = 46.', '12 + 16 = 28, और 28 + 18 = 46।'), 0, sandwichScene),
      ],
    },
    {
      id: 'c4-maths-ch14-counts',
      kind: 'fill_blank',
      title: bi('Fill in the counts', 'संख्याएँ भरो'),
      intro: bi('Use the subject answers, the golas and the Bal Mela.', 'विषयों के उत्तर, गोले और बाल मेले से भरो।'),
      rounds: [
        numFill(bi('___ children like Mathematics the most.', '___ विद्यार्थियों का सबसे प्रिय विषय गणित है।'), countOf('M'), [11, 8], bi('Two crossed groups of 5: 10.', '5-5 के दो कटे समूह: 10।'), 0),
        numFill(bi('___ children like Languages the most.', '___ विद्यार्थियों का सबसे प्रिय विषय भाषा है।'), countOf('L'), [7, 9], bi('One group of 5 and 3 more: 8.', '5 का एक समूह और 3: 8।'), 1),
        numFill(bi(`10 + 8 + 7 + 11 + 9 = ___, all the children in the grade.`, `10 + 8 + 7 + 11 + 9 = ___, कक्षा के सभी विद्यार्थी।`), CLASS_SIZE, [44, 40], bi('Every child gave one answer, so the counts add to 45.', 'हर विद्यार्थी का एक उत्तर, तो योग 45।'), 2),
        numFill(bi('___ blue golas were eaten.', '___ नीले गोले खाए गए।'), golaTotal(1), [4, 7], bi('4 boys and 1 girl: 5.', '4 छात्र और 1 छात्रा: 5।'), 0),
        numFill(bi('The children ate ___ golas in all.', 'विद्यार्थियों ने कुल ___ गोले खाए।'), GOLA_TOTALS.reduce((a, b) => a + b, 0), [25, 32], bi('8 + 5 + 7 + 10 = 30.', '8 + 5 + 7 + 10 = 30।'), 1),
        numFill(bi('___ girls ate orange golas.', '___ छात्राओं ने नारंगी गोले खाए।'), golaOf(2).girls, [3, 7], bi('7 orange golas: 3 boys and 4 girls.', '7 नारंगी गोले: 3 छात्र और 4 छात्राएँ।'), 2),
        numFill(bi('On Day 3, ___ items were sold in all.', 'दिन 3 को कुल ___ वस्तुएँ बिकीं।'), DAY_TOTALS[2] ?? 0, [28, 18], bi('9 fruit chaats + 18 sandwiches = 27.', '9 चाट + 18 सैंडविच = 27।'), 0),
        numFill(bi(`${TOTAL_SANDWICHES} sandwiches and ${TOTAL_CHAATS} chaats: ___ more sandwiches.`, `${TOTAL_SANDWICHES} सैंडविच और ${TOTAL_CHAATS} चाट: ___ सैंडविच अधिक।`), TOTAL_SANDWICHES - TOTAL_CHAATS, [16, 28], bi('46 − 28 = 18.', '46 − 28 = 18।'), 1),
      ],
    },
    {
      id: 'c4-maths-ch14-match',
      kind: 'match',
      title: bi('Match them up', 'मिलान करो'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Subject and its letter', 'विषय और उसका अक्षर'), SUBJECTS.map(s => [s.name, s.letter] as const)),
        pairs(bi('Subject and its count', 'विषय और उसकी संख्या'), SUBJECTS.map(s => [s.name, same(countOf(s.code))] as const)),
        pairs(bi('Gola colour and golas eaten', 'गोले का रंग और खाए गए गोले'), GOLAS.map((g, i) => [g.colour, same(golaTotal(i))] as const)),
        pairs(bi('Day and total sales', 'दिन और कुल बिक्री'), DAYS.map((d, i) => [d, same(DAY_TOTALS[i] ?? 0)] as const)),
        pairs(bi('Day and sandwiches sold', 'दिन और बिके सैंडविच'), DAYS.map((d, i) => [d, same(SANDWICHES[i] ?? 0)] as const)),
      ],
    },
    {
      id: 'c4-maths-ch14-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Put the cards in order, as the prompt says.', 'पत्रकों को बताए गए क्रम में लगाओ।'),
      rounds: [
        ordered(bi('Most liked subject first', 'सर्वाधिक प्रिय विषय पहले'), byCount(SUBJECTS.map(s => s.code)).map(nameOf)),
        ordered(
          bi('Most eaten gola first', 'सबसे अधिक खाया गया गोला पहले'),
          GOLAS.map((g, i) => ({ g, n: golaTotal(i) }))
            .sort((a, b) => b.n - a.n)
            .map(x => x.g.colour),
        ),
        ordered(
          bi('Day with the highest sales first', 'सबसे अधिक बिक्री वाला दिन पहले'),
          DAYS.map((d, i) => ({ d, n: DAY_TOTALS[i] ?? 0 }))
            .sort((a, b) => b.n - a.n)
            .map(x => x.d),
        ),
        ordered(
          bi('Fewest sandwiches first', 'सबसे कम सैंडविच पहले'),
          DAYS.map((d, i) => ({ d, n: SANDWICHES[i] ?? 0 }))
            .sort((a, b) => a.n - b.n)
            .map(x => x.d),
        ),
        ordered(bi('The steps of collecting data, in order', 'आँकड़े इकट्ठा करने के चरण, क्रम से'), [
          bi('ask one clear question', 'एक साफ़ प्रश्न पूछो'),
          bi('write down each answer', 'हर उत्तर लिखो'),
          bi('count with tally marks', 'मिलान चिह्नों से गिनो'),
          bi('make a table', 'सारणी बनाओ'),
          bi('read the most and least', 'सबसे अधिक और कम पढ़ो'),
        ]),
      ],
    },
    {
      id: 'c4-maths-ch14-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर पत्रक को सही खाने में रखो।'),
      rounds: [
        sorted(
          bi('How many answers can one child give?', 'एक बच्चा कितने उत्तर दे सकता है?'),
          [bi('one answer each', 'हर एक का एक उत्तर'), bi('many answers', 'कई उत्तर')],
          [
            [bi('Your most liked subject?', 'सबसे प्रिय विषय?'), bi('Your favourite gola colour?', 'गोले का प्रिय रंग?'), bi('Which month were you born in?', 'किस महीने में जन्म हुआ?')],
            [bi('Which subjects do you like?', 'कौन-कौन से विषय पसंद हैं?'), bi('Which games do you play?', 'कौन-कौन से खेल खेलते हो?'), bi('Which fruits do you eat?', 'कौन-कौन से फल खाते हो?')],
          ],
          bi('A survey question that asks for "the most" or "your favourite" gets one answer from each child.', '"सबसे" या "प्रिय" पूछने वाले प्रश्न पर हर बच्चा एक उत्तर देता है।'),
        ),
        sorted(
          bi('Liked by more than 8 children?', '8 से अधिक विद्यार्थियों को प्रिय?'),
          [bi('more than 8', '8 से अधिक'), bi('8 or fewer', '8 या कम')],
          [SUBJECTS.filter(s => countOf(s.code) > 8).map(s => s.name), SUBJECTS.filter(s => countOf(s.code) <= 8).map(s => s.name)],
          bi('Mathematics 10, Physical Education 11 and Arts 9 are more than 8.', 'गणित 10, शारीरिक शिक्षा 11 और कला 9, 8 से अधिक हैं।'),
        ),
        sorted(
          bi('Who ate more of each colour?', 'हर रंग को किसने अधिक खाया?'),
          [bi('more boys', 'अधिक छात्र'), bi('more girls', 'अधिक छात्राएँ'), bi('the same', 'बराबर')],
          [GOLAS.filter(g => g.boys > g.girls).map(g => g.colour), GOLAS.filter(g => g.boys < g.girls).map(g => g.colour), GOLAS.filter(g => g.boys === g.girls).map(g => g.colour)],
          bi('Red 4 and 4; blue 4 and 1; orange 3 and 4; yellow 6 and 4.', 'लाल 4 और 4; नीला 4 और 1; नारंगी 3 और 4; पीला 6 और 4।'),
        ),
        sorted(
          bi('Does this child play chess?', 'क्या यह बच्चा शतरंज खेलता है?'),
          [bi('plays chess', 'शतरंज खेलता है'), bi('does not', 'नहीं खेलता')],
          [
            [bi('only chess', 'केवल शतरंज'), bi('both', 'दोनों')],
            [bi('only cricket', 'केवल क्रिकेट'), bi('neither', 'कोई नहीं')],
          ],
          bi('Children who play both games play chess too.', 'दोनों खेल खेलने वाले शतरंज भी खेलते हैं।'),
        ),
        sorted(
          bi('Which day sold more of each?', 'किस दिन कौन-सी वस्तु अधिक बिकी?'),
          [bi('Day 2 sold more', 'दिन 2 में अधिक'), bi('Day 3 sold more', 'दिन 3 में अधिक')],
          [ITEMS.filter(x => x.d2 > x.d3).map(x => x.name), ITEMS.filter(x => x.d3 > x.d2).map(x => x.name)],
          bi('Chaats 12 and 9; sandwiches 16 and 18; together 28 and 27.', 'चाट 12 और 9; सैंडविच 16 और 18; मिलाकर 28 और 27।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: reading data', 'सही या गलत: आँकड़े पढ़ना'),
      rounds: [
        tf(bi('Physical Education is the most liked subject.', 'शारीरिक शिक्षा सर्वाधिक प्रिय विषय है।'), mostLiked() === 'P', bi('11 is the biggest count.', '11 सबसे बड़ी संख्या है।')),
        tf(bi('Arts is the least liked subject.', 'कला सबसे कम प्रिय विषय है।'), leastLiked() === 'A', bi('The World Around Us has the fewest, 7; Arts has 9.', 'हमारे आस-पास की दुनिया सबसे कम, 7; कला 9।')),
        tf(bi('The table is quicker to read than the list of 45 letters.', '45 अक्षरों की सूची से सारणी जल्दी पढ़ी जाती है।'), true, bi('The table already shows each count.', 'सारणी में हर संख्या पहले से लिखी है।')),
        tf(bi('Anjali’s gola record shows who ate each gola.', 'अंजलि के गोलों के रिकॉर्ड से पता चलता है कि किसने गोला खाया।'), false, bi('Only Rohan’s record draws a boy or a girl for each gola.', 'केवल रोहन का रिकॉर्ड हर गोले के लिए छात्र या छात्रा दिखाता है।')),
        tf(bi('Girls ate yellow golas more than any other colour.', 'छात्राओं ने पीले गोले किसी भी दूसरे रंग से अधिक खाए।'), GOLAS.filter(g => g.girls >= golaOf(3).girls).length === 1, bi('Girls ate red, orange and yellow 4 times each.', 'छात्राओं ने लाल, नारंगी और पीला 4-4 बार खाया।')),
        tf(bi('On Day 2, more sandwiches than fruit chaats were sold.', 'दिन 2 को फलों की चाट से अधिक सैंडविच बिके।'), (SANDWICHES[1] ?? 0) > (CHAATS[1] ?? 0), bi('16 sandwiches and 12 chaats.', '16 सैंडविच और 12 चाट।')),
        tf(bi('Day 3 had the highest total sales.', 'दिन 3 की कुल बिक्री सबसे अधिक थी।'), BEST_DAY === 2, bi('Day 2 had 28; Day 3 had 27.', 'दिन 2 में 28; दिन 3 में 27।')),
        tf(bi('Most sandwiches were sold on Day 3.', 'सबसे अधिक सैंडविच दिन 3 को बिके।'), MOST_SANDWICH_DAY === 2, bi('18 on Day 3 is more than 12 and 16.', 'दिन 3 के 18, 12 और 16 से अधिक।')),
      ],
    },
  ],
};
