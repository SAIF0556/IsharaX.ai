/**
 * Chapter games for Class 3 Maths, chapter 10: Fun at Class Party! (कक्षा उत्सव का आनंद). Book: Maths Mela,
 * cemm110.pdf / chmm110.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c3-maths-ch10-`. Test: __tests__/chapterGames/class3/maths/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { num, numFill, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class3/maths/ch8to14-games';
import {
  HALVES_IN_METRE,
  LIGHTS,
  QUARTERS_IN_METRE,
  ROPE_STEPS,
  WALL_PENCILS,
  bunting,
  cutsFor,
  looksTallest,
  passes,
  reallyTallest,
  spansFor,
} from '@/lineart/lessons/class3/maths/ch10';

/** "Which is the longest?" rounds: flags in strings A, B, C and where each starts (a later start is a trap). */
export const LONGEST_ROUNDS: ReadonlyArray<ReadonlyArray<{ flags: number; start: number }>> = [
  [
    { flags: 4, start: 0 },
    { flags: 7, start: 0 },
    { flags: 5, start: 0 },
  ],
  [
    { flags: 6, start: 0 },
    { flags: 3, start: 0 },
    { flags: 8, start: 0 },
  ],
  [
    { flags: 7, start: 0 },
    { flags: 5, start: 3 },
    { flags: 6, start: 0 },
  ],
  [
    { flags: 4, start: 4 },
    { flags: 6, start: 0 },
    { flags: 5, start: 0 },
  ],
  [
    { flags: 8, start: 0 },
    { flags: 6, start: 0 },
    { flags: 7, start: 1 },
  ],
  [
    { flags: 3, start: 0 },
    { flags: 5, start: 2 },
    { flags: 6, start: 0 },
  ],
];
const NAMES = ['A', 'B', 'C'] as const;
export const longestOf = (round: ReadonlyArray<{ flags: number }>) =>
  NAMES[round.reduce((best, s, i) => (s.flags > (round[best]?.flags ?? 0) ? i : best), 0)] ?? 'A';

function strings(d: Draw, round: ReadonlyArray<{ flags: number; start: number }>): void {
  round.forEach((s, i) => {
    const y = 50 + i * 55;
    d.text([22, y + 10], NAMES[i] ?? '', { size: 18, at: 0 });
    bunting(d, 44 + s.start * 28, y, s.flags, 0, { w: 28 });
  });
}

/** A unit: English singular and plural, Hindi singular and plural. */
type Unit = { one: Bi; many: Bi };
const unit = (en1: string, en2: string, hi1: string, hi2: string): Unit => ({ one: bi(en1, hi1), many: bi(en2, hi2) });
const STRIP = unit('strip', 'strips', 'पट्टी', 'पट्टियाँ');
const LONG_STRIP = unit('long strip', 'long strips', 'लंबी पट्टी', 'लंबी पट्टियाँ');
const PENCIL = unit('pencil', 'pencils', 'पेंसिल', 'पेंसिल');
const METRE = unit('metre', 'metres', 'मीटर', 'मीटर');
const HALF_METRE = unit('half metre', 'half metres', 'आधा मीटर', 'आधे मीटर');
const QUARTER_METRE = unit('quarter metre', 'quarter metres', 'एक-चौथाई मीटर', 'एक-चौथाई मीटर');

/** "Change the unit" fill rounds: a length in big units, and how many small units make one big unit. */
export const UNIT_BLANKS: ReadonlyArray<{ thing: Bi; big: number; bigUnit: Unit; per: number; smallUnit: Unit }> = [
  { thing: bi('curtain', 'पर्दे'), big: 6, bigUnit: LONG_STRIP, per: 2, smallUnit: STRIP },
  { thing: bi('table', 'मेज'), big: 5, bigUnit: STRIP, per: 2, smallUnit: PENCIL },
  { thing: bi('wall', 'दीवार'), big: 4, bigUnit: METRE, per: QUARTERS_IN_METRE, smallUnit: QUARTER_METRE },
  { thing: bi('saree', 'साड़ी'), big: 3, bigUnit: METRE, per: HALVES_IN_METRE, smallUnit: HALF_METRE },
  { thing: bi('board', 'बोर्ड'), big: 3, bigUnit: LONG_STRIP, per: 4, smallUnit: PENCIL },
  { thing: bi('rope', 'रस्सी'), big: 2, bigUnit: METRE, per: QUARTERS_IN_METRE, smallUnit: QUARTER_METRE },
];

/** Things that are longer or shorter than 1 metre, for the sort round. */
const LONGER_THAN_METRE = [bi('A door', 'दरवाजा'), bi('A bus', 'बस'), bi('A classroom wall', 'कक्षा की दीवार'), bi('A bed', 'पलंग')];
const SHORTER_THAN_METRE = [bi('A pencil', 'पेंसिल'), bi('An eraser', 'रबड़'), bi('A spoon', 'चम्मच'), bi('A shoe', 'जूता')];

/** Lengths to sort against half a metre, with their size in quarter metres. */
export const HALF_SORT: ReadonlyArray<readonly [Bi, number]> = [
  [bi('1 quarter metre', '1 एक-चौथाई मीटर'), 1],
  [bi('Half of a half metre', 'आधे मीटर का आधा'), 1],
  [bi('2 quarter metres', '2 एक-चौथाई मीटर'), 2],
  [bi('Half of 1 metre', '1 मीटर का आधा'), 2],
  [bi('3 quarter metres', '3 एक-चौथाई मीटर'), 3],
  [bi('1 metre', '1 मीटर'), QUARTERS_IN_METRE],
];
const HALF_IN_QUARTERS = QUARTERS_IN_METRE / HALVES_IN_METRE;

/** Things to pass under a bridge with a gap 6 blocks wide: name and width in blocks. */
export const BRIDGE_GAP = 6;
export const BRIDGE_THINGS: ReadonlyArray<readonly [Bi, number]> = [
  [bi('A ball 4 blocks wide', '4 ब्लॉक चौड़ी गेंद'), 4],
  [bi('A toy car 5 blocks wide', '5 ब्लॉक चौड़ी खिलौना कार'), 5],
  [bi('A box 8 blocks wide', '8 ब्लॉक चौड़ा डिब्बा'), 8],
  [bi('A bag 7 blocks wide', '7 ब्लॉक चौड़ा थैला'), 7],
  [bi('A pencil box 3 blocks wide', '3 ब्लॉक चौड़ा पेंसिल-बॉक्स'), 3],
  [bi('A drum 9 blocks wide', '9 ब्लॉक चौड़ा ढोल'), 9],
];

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 10,
  topicId: 'class3.maths.10',
  games: [
    {
      id: 'c3-maths-ch10-longest',
      kind: 'quiz',
      title: bi('Which string is the longest?', 'कौन-सी पट्टी सबसे लंबी है?'),
      intro: bi('Count the flags. Watch out: not every string starts at the same place.', 'झंडियाँ गिनो। ध्यान दो: हर पट्टी एक ही जगह से शुरू नहीं होती।'),
      rounds: LONGEST_ROUNDS.map((round, i) => {
        const right = longestOf(round);
        const best = round[NAMES.indexOf(right)]?.flags ?? 0;
        return textQuiz(
          bi('Which paper string is the longest?', 'कौन-सी कागज की पट्टी सबसे लंबी है?'),
          num(right),
          NAMES.filter(n => n !== right).map(num),
          bi(
            `String ${right} has the most flags: ${best}. Where a string starts does not change its length.`,
            `पट्टी ${right} में सबसे अधिक झंडियाँ हैं: ${best}। पट्टी कहाँ से शुरू हो, इससे लंबाई नहीं बदलती।`,
          ),
          i % 3,
          picture(d => strings(d, round)),
        );
      }),
    },
    {
      id: 'c3-maths-ch10-units',
      kind: 'fill_blank',
      title: bi('Change the unit', 'इकाई बदलो'),
      intro: bi('A smaller unit fits more times into the same length.', 'छोटी इकाई उसी लंबाई में अधिक बार आती है।'),
      rounds: UNIT_BLANKS.map((r, i) => {
        const small = r.big * r.per;
        return numFill(
          bi(
            `The ${r.thing.en} is ${r.big} ${r.bigUnit.many.en} long. 1 ${r.bigUnit.one.en} = ${r.per} ${r.smallUnit.many.en}. So it is ___ ${r.smallUnit.many.en} long.`,
            `${r.thing.hi} की लंबाई ${r.big} ${r.bigUnit.many.hi} है। 1 ${r.bigUnit.one.hi} = ${r.per} ${r.smallUnit.many.hi}। तो लंबाई ___ ${r.smallUnit.many.hi} है।`,
          ),
          small,
          [r.big + r.per, r.big, small + r.per],
          bi(
            `${r.big} times ${r.per}: ${Array<number>(r.big).fill(r.per).join(' + ')} = ${small}.`,
            `${r.big} बार ${r.per}: ${Array<number>(r.big).fill(r.per).join(' + ')} = ${small}।`,
          ),
          i % 3,
        );
      }),
    },
    {
      id: 'c3-maths-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true or false?', 'हर वाक्य पढ़ो। यह सही है या गलत?'),
      rounds: [
        tf(
          bi(
            'Two children with different hands always count the same spans for one table.',
            'अलग हाथों वाले दो बच्चे एक मेज के लिए हमेशा बराबर बालिश्त गिनते हैं।',
          ),
          spansFor(240, 30) === spansFor(240, 40),
          bi('A smaller span fits more times: Leena counts 8, Adi counts 6.', 'छोटा बालिश्त अधिक बार आता है: लीना 8 गिनती है, आदि 6।'),
        ),
        tf(
          bi('A curled string of lights can be longer than a straight one.', 'मुड़ी हुई लड़ी सीधी लड़ी से लंबी हो सकती है।'),
          LIGHTS.curled > LIGHTS.straight,
          bi(
            `Pull it straight and count: ${LIGHTS.curled} bulbs against ${LIGHTS.straight}.`,
            `सीधा करके गिनो: ${LIGHTS.curled} बल्ब, दूसरी में ${LIGHTS.straight}।`,
          ),
        ),
        tf(
          bi('Half a metre is longer than a quarter metre.', 'आधा मीटर एक-चौथाई मीटर से लंबा है।'),
          1 / HALVES_IN_METRE > 1 / QUARTERS_IN_METRE,
          bi('Fold a half metre in half and you get a quarter metre.', 'आधे मीटर को आधा मोड़ो तो एक-चौथाई मीटर मिलता है।'),
        ),
        tf(
          bi(`${QUARTERS_IN_METRE} quarter metres make 1 metre.`, `${QUARTERS_IN_METRE} एक-चौथाई मीटर मिलकर 1 मीटर बनाते हैं।`),
          true,
          bi('A metre folded in half twice has 4 equal parts.', 'दो बार आधा मोड़े मीटर में 4 बराबर भाग होते हैं।'),
        ),
        tf(
          bi('To cut a rope into 4 equal pieces, you cut it 4 times.', 'रस्सी के 4 बराबर टुकड़ों के लिए 4 बार काटना पड़ता है।'),
          cutsFor(4) === 4,
          bi('3 cuts are enough for 4 pieces.', '4 टुकड़ों के लिए 3 बार काटना काफ़ी है।'),
        ),
        tf(
          bi(
            `The wall is ${WALL_PENCILS} pencils long. A strip of 2 pencils fits on it 12 times.`,
            `दीवार ${WALL_PENCILS} पेंसिल लंबी है। 2 पेंसिल की पट्टी उस पर 12 बार आती है।`,
          ),
          WALL_PENCILS / 2 === 12,
          bi('Half of 24 is 12.', '24 का आधा 12 है।'),
        ),
        tf(
          bi(`Child ${looksTallest}, standing on a box, is the tallest child.`, `डिब्बे पर खड़ी बच्ची ${looksTallest} सबसे लंबी है।`),
          looksTallest === reallyTallest,
          bi(`Without the box, ${reallyTallest} is the tallest.`, `डिब्बे के बिना ${reallyTallest} सबसे लंबी है।`),
        ),
      ],
    },
    {
      id: 'c3-maths-ch10-sort',
      kind: 'sort',
      title: bi('Sort by length', 'लंबाई से छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Is it longer or shorter than 1 metre?', 'यह 1 मीटर से लंबा है या छोटा?'),
          [bi('Longer than 1 m', '1 मी से लंबा'), bi('Shorter than 1 m', '1 मी से छोटा')],
          [LONGER_THAN_METRE, SHORTER_THAN_METRE],
          bi('A door is taller than a grown-up; a pencil is shorter than your arm.', 'दरवाजा बड़े व्यक्ति से ऊँचा है; पेंसिल तुम्हारी बाँह से छोटी है।'),
        ),
        sorted(
          bi('Does this unit change from person to person?', 'क्या यह इकाई हर व्यक्ति के लिए बदलती है?'),
          [bi('Changes', 'बदलती है'), bi('Same for all', 'सबके लिए एक')],
          [
            [bi('Hand span', 'बालिश्त'), bi('Footstep', 'कदम'), bi('Arm length', 'बाँह की लंबाई')],
            [bi('Metre rod', 'मीटर छड़'), bi('Metre rope', 'मीटर रस्सी'), bi('Measuring tape', 'इंच-टेप')],
          ],
          bi('Hands and feet differ in size; a metre rod is the same everywhere.', 'हाथ-पैर अलग आकार के होते हैं; मीटर छड़ हर जगह एक जैसी है।'),
        ),
        sorted(
          bi(`The gap under the bridge is ${BRIDGE_GAP} blocks wide. Will it pass?`, `सेतु के नीचे ${BRIDGE_GAP} ब्लॉक चौड़ी जगह है। क्या यह निकलेगा?`),
          [bi('Passes', 'निकलेगा'), bi('Does not pass', 'नहीं निकलेगा')],
          [BRIDGE_THINGS.filter(([, w]) => passes(w, BRIDGE_GAP)).map(([t]) => t), BRIDGE_THINGS.filter(([, w]) => !passes(w, BRIDGE_GAP)).map(([t]) => t)],
          bi(`Only things narrower than ${BRIDGE_GAP} blocks go under.`, `केवल ${BRIDGE_GAP} ब्लॉक से कम चौड़ी चीज़ें नीचे से जाती हैं।`),
        ),
        sorted(
          bi('Is it less than, equal to, or more than half a metre?', 'यह आधे मीटर से कम, बराबर या अधिक है?'),
          [bi('Less than ½ m', '½ मी से कम'), bi('Equal to ½ m', '½ मी के बराबर'), bi('More than ½ m', '½ मी से अधिक')],
          [
            HALF_SORT.filter(([, q]) => q < HALF_IN_QUARTERS).map(([t]) => t),
            HALF_SORT.filter(([, q]) => q === HALF_IN_QUARTERS).map(([t]) => t),
            HALF_SORT.filter(([, q]) => q > HALF_IN_QUARTERS).map(([t]) => t),
          ],
          bi('2 quarter metres make half a metre.', '2 एक-चौथाई मीटर मिलकर आधा मीटर बनाते हैं।'),
        ),
        sorted(
          bi('Can the table go through the door this way?', 'क्या मेज इस ओर से दरवाजे से जाएगी?'),
          [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          [
            [bi('Thread shorter than door', 'धागा दरवाजे से छोटा'), bi('Breadth fits the door', 'चौड़ाई दरवाजे में आती है')],
            [bi('Thread longer than door', 'धागा दरवाजे से लंबा'), bi('Both sides longer than door', 'दोनों ओर दरवाजे से लंबी')],
          ],
          bi(
            'If the side we carry first is shorter than the door is wide, the table fits.',
            'जो ओर पहले ले जाएँ वह दरवाजे की चौड़ाई से छोटी हो, तो मेज निकल जाती है।',
          ),
        ),
      ],
    },
    {
      id: 'c3-maths-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में रखो'),
      intro: bi('Drag the cards into the right order.', 'पत्रकों को सही क्रम में रखो।'),
      rounds: [
        ordered(bi('Shortest first.', 'सबसे छोटा पहले।'), [
          bi('A quarter metre', 'एक-चौथाई मीटर'),
          bi('Half a metre', 'आधा मीटर'),
          bi('1 metre', '1 मीटर'),
          bi('2 metres', '2 मीटर'),
        ]),
        ordered(bi("Adi's measuring tools, shortest first.", 'आदि के मापने के साधन, सबसे छोटा पहले।'), [
          bi('A pencil', 'पेंसिल'),
          bi('A strip of 2 pencils', '2 पेंसिल की पट्टी'),
          bi('Two strips stuck together', 'दो चिपकी पट्टियाँ'),
          bi('A metre rod', 'मीटर छड़'),
        ]),
        ordered(
          bi('Make a metre rope. Put the steps in order.', 'मीटर रस्सी बनाओ। चरणों को क्रम में रखो।'),
          ROPE_STEPS.map(s => bi(s.en, s.hi)),
        ),
        ordered(
          bi('Fewest pieces first.', 'सबसे कम टुकड़े पहले।'),
          [1, 2, 3, 4].map(c => bi(`${c} ${c === 1 ? 'cut' : 'cuts'}: ${c + 1} pieces`, `${c} बार काटा: ${c + 1} टुकड़े`)),
        ),
        ordered(
          bi('Most hand spans first, for the same table.', 'एक ही मेज के लिए, सबसे अधिक बालिश्त पहले।'),
          [bi("A baby's hand", 'शिशु का हाथ'), bi("Leena's hand", 'लीना का हाथ'), bi("Adi's hand", 'आदि का हाथ'), bi("The teacher's hand", 'शिक्षिका का हाथ')],
          bi('The smaller the hand, the more spans it takes.', 'हाथ जितना छोटा, बालिश्त उतने अधिक।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch10-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('Match each to the same length.', 'हर एक को बराबर लंबाई से मिलाओ।'), [
          [bi('2 half metres', '2 आधे मीटर'), bi('1 metre', '1 मीटर')],
          [bi('2 quarter metres', '2 एक-चौथाई मीटर'), bi('Half a metre', 'आधा मीटर')],
          [bi('1 metre folded twice', 'दो बार मोड़ा 1 मीटर'), bi('A quarter metre', 'एक-चौथाई मीटर')],
          [bi('4 quarter metres', '4 एक-चौथाई मीटर'), bi('The metre rope', 'मीटर रस्सी')],
        ]),
        pairs(
          bi('Match the cuts to the pieces.', 'काटने की संख्या को टुकड़ों से मिलाओ।'),
          [1, 2, 3, 5].map(c => [bi(`${c} ${c === 1 ? 'cut' : 'cuts'}`, `${c} बार काटा`), bi(`${c + 1} pieces`, `${c + 1} टुकड़े`)] as const),
          bi('There is always one piece more than the cuts.', 'टुकड़े हमेशा काटने से एक अधिक होते हैं।'),
        ),
        pairs(
          bi(
            `The wall is ${WALL_PENCILS} pencils long. Match each tool to its count.`,
            `दीवार ${WALL_PENCILS} पेंसिल लंबी है। हर साधन को उसकी गिनती से मिलाओ।`,
          ),
          [
            [bi('Pencils', 'पेंसिल'), num(WALL_PENCILS)],
            [bi('Strips of 2 pencils', '2 पेंसिल की पट्टियाँ'), num(WALL_PENCILS / 2)],
            [bi('Strips of 4 pencils', '4 पेंसिल की पट्टियाँ'), num(WALL_PENCILS / 4)],
            [bi('Strips of 8 pencils', '8 पेंसिल की पट्टियाँ'), num(WALL_PENCILS / 8)],
          ],
          bi('Each time the strip doubles, the count halves.', 'हर बार पट्टी दोगुनी हो तो गिनती आधी हो जाती है।'),
        ),
        pairs(bi('Match the tool to the job.', 'साधन को काम से मिलाओ।'), [
          [bi('Metre rod', 'मीटर छड़'), bi('Shopkeeper measures cloth', 'दुकानदार कपड़ा मापता है')],
          [bi('Thread', 'धागा'), bi('Compare table and door', 'मेज और दरवाजे की तुलना')],
          [bi('Hand span', 'बालिश्त'), bi('Measure a table quickly', 'मेज जल्दी मापना')],
          [bi('Mark on the wall', 'दीवार पर निशान'), bi('Check if you are 1 m tall', 'क्या तुम 1 मी लंबे हो')],
        ]),
        pairs(
          bi('Match the half metres to the quarter metres.', 'आधे मीटर को एक-चौथाई मीटर से मिलाओ।'),
          [1, 2, 3].map(
            h =>
              [
                bi(`${h} half ${h === 1 ? 'metre' : 'metres'}`, `${h} ${h === 1 ? 'आधा' : 'आधे'} मीटर`),
                bi(`${h * HALF_IN_QUARTERS} quarter metres`, `${h * HALF_IN_QUARTERS} एक-चौथाई मीटर`),
              ] as const,
          ),
          bi('Every half metre is 2 quarter metres.', 'हर आधा मीटर 2 एक-चौथाई मीटर है।'),
        ),
      ],
    },
  ],
};
