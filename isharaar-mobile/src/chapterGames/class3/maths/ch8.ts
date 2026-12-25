/**
 * Chapter games for Class 3 Maths, chapter 8: Fair Share (उचित हिस्सा). Book: Maths Mela, cemm108.pdf / chmm108.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c3-maths-ch8-`.
 * Test: __tests__/chapterGames/class3/maths/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { cut, paratha, partsOf } from '@/lineart/gen/class3/maths/ch8to14-kit';
import { num, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class3/maths/ch8to14-games';
import {
  BIRDS,
  CHIKKI_TOTAL,
  FLOWERS,
  HALVES_IN_WHOLE,
  MARBLE_ROUNDS,
  QUARTERS_IN_WHOLE,
  double,
  halfOf,
  partName,
  vsHalf,
  type PartName,
  type VsHalf,
} from '@/lineart/lessons/class3/maths/ch8';

const PART: Record<Exclude<PartName, 'other'>, Bi> = {
  quarter: bi('A quarter', 'एक-चौथाई'),
  half: bi('Half', 'आधा'),
  'three-quarters': bi('Three quarters', 'तीन-चौथाई'),
  whole: bi('The whole', 'पूरा'),
};
const PART_KEYS = Object.keys(PART) as Array<keyof typeof PART>;

const VS: Record<VsHalf, Bi> = {
  less: bi('Less than half', 'आधे से कम'),
  half: bi('Half', 'आधा'),
  more: bi('More than half', 'आधे से अधिक'),
};

/** Shapes for "What part is shaded?": how they are cut, into how many parts, how many shaded. */
export const SHADED_SHAPES: ReadonlyArray<{
  kind: 'wedges' | 'grid4' | 'strips' | 'bands' | 'cross';
  parts: number;
  shaded: number;
}> = [
  { kind: 'wedges', parts: 4, shaded: 2 },
  { kind: 'grid4', parts: 4, shaded: 1 },
  { kind: 'strips', parts: 4, shaded: 3 },
  { kind: 'bands', parts: 2, shaded: 1 },
  { kind: 'wedges', parts: 4, shaded: 4 },
  { kind: 'cross', parts: 4, shaded: 3 },
];

function shadedShape(d: Draw, s: (typeof SHADED_SHAPES)[number]): void {
  const shaded = Array.from({ length: s.shaded }, (_, k) => k);
  const parts =
    s.kind === 'wedges'
      ? cut.wedges(160, 112, 72, s.parts)
      : s.kind === 'grid4'
      ? cut.grid4(90, 42, 140, 140)
      : s.kind === 'strips'
      ? cut.strips(50, 62, 220, 100, s.parts)
      : s.kind === 'bands'
      ? cut.bands(70, 42, 180, 140, s.parts)
      : cut.crossDiagonals(90, 42, 140, 140);
  partsOf(d, parts, shaded, { at: 0.2, every: 0.2 });
  d.text([160, 214], bi(`${s.parts} equal parts`, `${s.parts} बराबर भाग`), {
    size: 16,
    at: 0.1,
  });
}

/** Pictures for "Equal parts or not?": a paratha, a chocolate or a paper, cut evenly or not. */
export const CUTS: ReadonlyArray<{
  thing: 'paratha' | 'chocolate' | 'paper';
  equal: boolean;
  at: number;
}> = [
  { thing: 'paratha', equal: true, at: 0.5 },
  { thing: 'chocolate', equal: false, at: 3 / 4 },
  { thing: 'paper', equal: true, at: 0.5 },
  { thing: 'paratha', equal: false, at: 0.72 },
  { thing: 'chocolate', equal: true, at: 2 / 4 },
  { thing: 'paper', equal: false, at: 1 / 3 },
];

function cutPicture(d: Draw, c: (typeof CUTS)[number]): void {
  if (c.thing === 'paratha') {
    paratha(d, [160, 112], 80, { at: 0.1 });
    const x = 80 + 160 * c.at;
    const h = Math.sqrt(80 * 80 - (x - 160) ** 2);
    d.line([x, 112 - h], [x, 112 + h], { role: 'ink', stroke: 3.5, at: 0.6 });
  } else if (c.thing === 'chocolate') {
    const split = Math.round(c.at * 4);
    for (let col = 0; col < 4; col++) {
      for (let r = 0; r < 2; r++) {
        const x = 60 + col * 50 + (col >= split ? 16 : 0);
        const y = 62 + r * 50;
        d.rect([x, y], [x + 50, y + 50], {
          role: 'ink',
          stroke: 2,
          fill: 'accent',
          fillOpacity: 0.3,
          at: 0.1 + col * 0.05,
        });
        d.rect([x + 8, y + 8], [x + 42, y + 42], {
          role: 'ink',
          stroke: 1,
          at: 0.1 + col * 0.05,
        });
      }
    }
  } else {
    partsOf(
      d,
      [
        [
          [50, 50],
          [270, 50],
          [270, 180],
          [50, 180],
        ],
      ],
      [],
      { at: 0.1 },
    );
    const x = 50 + 220 * c.at;
    d.line([x, 50], [x, 180], {
      role: 'ink',
      stroke: 3.5,
      dash: true,
      at: 0.6,
    });
  }
}

/** The blanks of p. 111 in the book's order: "x marbles are ___ of y marbles". */
export const HALF_DOUBLE_BLANKS: ReadonlyArray<readonly [number, number]> = [
  [4, 8],
  [8, 4],
  [10, 5],
  [5, 10],
  [6, 12],
  [12, 6],
];

/** The chikki's pieces left, for "Less than half, half or more?" (out of the book's 24). */
export const CHIKKI_LEFT = [10, 12, 15, 6, 20] as const;

const fairText = (a: number, b: number, what: Bi): Bi => bi(`${a} and ${b} ${what.en}`, `${a} और ${b} ${what.hi}`);

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 8,
  topicId: 'class3.maths.8',
  games: [
    {
      id: 'c3-maths-ch8-which-part',
      kind: 'quiz',
      title: bi('What part is shaded?', 'कितना भाग छायांकित है?'),
      intro: bi('Look at the shape. Count its equal parts and the shaded ones.', 'आकृति देखो। उसके बराबर भाग और छायांकित भाग गिनो।'),
      rounds: SHADED_SHAPES.map((s, i) => {
        const name = partName(s.shaded, s.parts);
        const right = name === 'other' ? PART.half : PART[name];
        const wrongs = PART_KEYS.filter(k => k !== name)
          .slice(0, 2)
          .map(k => PART[k]);
        return textQuiz(
          bi('What part of the shape is shaded?', 'आकृति का कितना भाग छायांकित है?'),
          right,
          wrongs,
          bi(`${s.shaded} of the ${s.parts} equal parts are shaded.`, `${s.parts} बराबर भागों में से ${s.shaded} छायांकित हैं।`),
          i % 3,
          picture(d => shadedShape(d, s)),
        );
      }),
    },
    {
      id: 'c3-maths-ch8-equal-or-not',
      kind: 'quiz',
      title: bi('Equal parts or not?', 'बराबर भाग या नहीं?'),
      intro: bi('A fair share needs equal parts. Look at the cut.', 'उचित हिस्से के लिए भाग बराबर होने चाहिए। कटी हुई रेखा देखो।'),
      rounds: CUTS.map((c, i) =>
        textQuiz(
          bi('Is it cut into two equal parts?', 'क्या यह दो बराबर भागों में कटा है?'),
          c.equal ? bi('Yes, equal parts', 'हाँ, बराबर भाग') : bi('No, not equal', 'नहीं, बराबर नहीं'),
          [c.equal ? bi('No, not equal', 'नहीं, बराबर नहीं') : bi('Yes, equal parts', 'हाँ, बराबर भाग')],
          c.equal
            ? bi('The cut is in the middle. Both parts are the same size.', 'रेखा बीच में है। दोनों भाग एक जैसे हैं।')
            : bi('The cut is not in the middle. One part is bigger.', 'रेखा बीच में नहीं है। एक भाग बड़ा है।'),
          i % 2,
          picture(d => cutPicture(d, c)),
        ),
      ),
    },
    {
      id: 'c3-maths-ch8-half-double',
      kind: 'fill_blank',
      title: bi('Half or double?', 'आधा या दोगुना?'),
      intro: bi('Two friends play with marbles. Fill in half or double.', 'दो दोस्त कंचे खेलते हैं। आधे या दोगुने भरो।'),
      rounds: HALF_DOUBLE_BLANKS.map(([x, y], i) => {
        const isHalf = double(x) === y;
        return textFill(
          bi(`${x} marbles are ___ of ${y} marbles.`, `${x} कंचे ${y} कंचों के ___ हैं।`),
          isHalf ? bi('half', 'आधे') : bi('double', 'दोगुने'),
          [isHalf ? bi('double', 'दोगुने') : bi('half', 'आधे')],
          isHalf
            ? bi(`${x} + ${x} = ${y}, so ${x} is half of ${y}.`, `${x} + ${x} = ${y}, तो ${x}, ${y} का आधा है।`)
            : bi(`${y} + ${y} = ${x}, so ${x} is double of ${y}.`, `${y} + ${y} = ${x}, तो ${x}, ${y} का दोगुना है।`),
          i % 2,
        );
      }),
    },
    {
      id: 'c3-maths-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: halves and quarters', 'सही या गलत: आधा और चौथाई'),
      rounds: [
        tf(
          bi(`${HALVES_IN_WHOLE} halves make one whole.`, `${HALVES_IN_WHOLE} आधे मिलकर एक पूरा बनाते हैं।`),
          partName(HALVES_IN_WHOLE, 2) === 'whole',
          bi('Two equal halves fit together into the whole.', 'दो बराबर आधे मिलकर पूरा बनाते हैं।'),
        ),
        tf(
          bi('3 quarters make one whole.', '3 चौथाई मिलकर एक पूरा बनाते हैं।'),
          partName(3, QUARTERS_IN_WHOLE) === 'whole',
          bi(
            `It takes ${QUARTERS_IN_WHOLE} quarters to make a whole. 3 quarters is less.`,
            `पूरा बनाने के लिए ${QUARTERS_IN_WHOLE} चौथाई चाहिए। 3 चौथाई कम है।`,
          ),
        ),
        tf(
          bi('A quarter is half of a half.', 'एक-चौथाई, आधे का आधा है।'),
          partName(1, 2 * HALVES_IN_WHOLE) === 'quarter',
          bi('Fold a paper in half, then in half again: you get a quarter.', 'कागज को आधा मोड़ो, फिर से आधा: एक-चौथाई बनता है।'),
        ),
        tf(
          bi(
            `${MARBLE_ROUNDS[0]?.[1] ?? 0} is half of ${MARBLE_ROUNDS[0]?.[0] ?? 0}.`,
            `${MARBLE_ROUNDS[0]?.[1] ?? 0}, ${MARBLE_ROUNDS[0]?.[0] ?? 0} का आधा है।`,
          ),
          halfOf(MARBLE_ROUNDS[0]?.[0] ?? 0) === MARBLE_ROUNDS[0]?.[1],
          bi(
            `${MARBLE_ROUNDS[0]?.[1] ?? 0} is double of ${MARBLE_ROUNDS[0]?.[0] ?? 0}. Half of ${MARBLE_ROUNDS[0]?.[1] ?? 0} is ${MARBLE_ROUNDS[0]?.[0] ?? 0}.`,
            `${MARBLE_ROUNDS[0]?.[1] ?? 0}, ${MARBLE_ROUNDS[0]?.[0] ?? 0} का दोगुना है। ${MARBLE_ROUNDS[0]?.[1] ?? 0} का आधा ${MARBLE_ROUNDS[0]?.[0] ?? 0} है।`,
          ),
        ),
        tf(
          bi('If one part is bigger, the share is fair.', 'अगर एक भाग बड़ा है, तो हिस्सा उचित है।'),
          false,
          bi('A fair share has equal parts.', 'उचित हिस्से में भाग बराबर होते हैं।'),
        ),
        tf(
          bi(`Half of ${FLOWERS.total} flowers is ${halfOf(FLOWERS.total)} flowers.`, `${FLOWERS.total} पुष्पों का आधा ${halfOf(FLOWERS.total)} पुष्प है।`),
          halfOf(FLOWERS.total) === FLOWERS.peehu,
          bi(
            `${halfOf(FLOWERS.total)} + ${halfOf(FLOWERS.total)} = ${FLOWERS.total}.`,
            `${halfOf(FLOWERS.total)} + ${halfOf(FLOWERS.total)} = ${FLOWERS.total}।`,
          ),
        ),
        tf(
          bi('Folding is one way to check that two parts are equal.', 'मोड़कर देखना दो भागों के बराबर होने की जाँच का एक तरीका है।'),
          true,
          bi('Equal parts lie exactly on each other.', 'बराबर भाग एक-दूसरे पर पूरे मिल जाते हैं।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch8-match',
      kind: 'match',
      title: bi('Match the parts', 'भागों को मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match each number to its double.', 'हर संख्या को उसके दोगुने से मिलाओ।'),
          [3, 4, 5, 7].map(n => [num(n), num(double(n))] as const),
          bi('Double means the same number twice: 7 + 7 = 14.', 'दोगुना मतलब वही संख्या दो बार: 7 + 7 = 14।'),
        ),
        pairs(
          bi('Match each number to its half.', 'हर संख्या को उसके आधे से मिलाओ।'),
          [8, 12, 14, 10].map(n => [num(n), num(halfOf(n))] as const),
          bi('Half of 14 is 7, because 7 + 7 = 14.', '14 का आधा 7 है, क्योंकि 7 + 7 = 14।'),
        ),
        pairs(
          bi('4 equal parts. Match the shaded parts to the name.', '4 बराबर भाग। छायांकित भागों को नाम से मिलाओ।'),
          [1, 2, 3, 4].map(n => {
            const name = partName(n, QUARTERS_IN_WHOLE);
            return [bi(`${n} of 4 shaded`, `4 में से ${n} छायांकित`), name === 'other' ? PART.half : PART[name]] as const;
          }),
        ),
        pairs(
          bi(`${FLOWERS.total} flowers. Match each part to how many flowers.`, `${FLOWERS.total} पुष्प। हर भाग को पुष्पों की संख्या से मिलाओ।`),
          PART_KEYS.map(
            k =>
              [
                PART[k],
                num(
                  (
                    {
                      quarter: FLOWERS.total / 4,
                      half: FLOWERS.total / 2,
                      'three-quarters': (FLOWERS.total * 3) / 4,
                      whole: FLOWERS.total,
                    } as const
                  )[k],
                ),
              ] as const,
          ),
          bi(
            `A quarter of ${FLOWERS.total} is ${FLOWERS.total / 4}. Half is ${FLOWERS.total / 2}.`,
            `${FLOWERS.total} का एक-चौथाई ${FLOWERS.total / 4} है। आधा ${FLOWERS.total / 2} है।`,
          ),
        ),
        pairs(
          bi(`${BIRDS.total} birds. Match each part to how many birds.`, `${BIRDS.total} पक्षी। हर भाग को पक्षियों की संख्या से मिलाओ।`),
          PART_KEYS.map(
            k =>
              [
                PART[k],
                num(
                  (
                    {
                      quarter: BIRDS.total / 4,
                      half: BIRDS.total / 2,
                      'three-quarters': (BIRDS.total * 3) / 4,
                      whole: BIRDS.total,
                    } as const
                  )[k],
                ),
              ] as const,
          ),
          bi(
            `Half of ${BIRDS.total} is ${BIRDS.total / 2}. A quarter is ${BIRDS.total / 4}.`,
            `${BIRDS.total} का आधा ${BIRDS.total / 2} है। एक-चौथाई ${BIRDS.total / 4} है।`,
          ),
        ),
      ],
    },
    {
      id: 'c3-maths-ch8-sort',
      kind: 'sort',
      title: bi('Less than half, half or more?', 'आधे से कम, आधा या अधिक?'),
      intro: bi('Put each card in the right box.', 'हर पत्रक को सही खाने में रखो।'),
      rounds: [
        sorted(
          bi('Is it less than half, half, or more than half?', 'यह आधे से कम है, आधा है, या आधे से अधिक?'),
          [VS.less, VS.half, VS.more],
          (['less', 'half', 'more'] as const).map(b =>
            [1, 2, 3]
              .filter(n => vsHalf(n, QUARTERS_IN_WHOLE) === b)
              .map(n => bi(`${n} quarter${n === 1 ? '' : 's'}`, `${n} चौथाई`))
              .concat([2, 4, 6].filter(n => vsHalf(n, BIRDS.total) === b).map(n => bi(`${n} of ${BIRDS.total} birds`, `${BIRDS.total} में से ${n} पक्षी`))),
          ),
          bi('2 quarters is half. 4 of 8 birds is half too.', '2 चौथाई आधा है। 8 में से 4 पक्षी भी आधे हैं।'),
        ),
        sorted(
          bi(`A chikki has ${CHIKKI_TOTAL} pieces. How much is left?`, `चिक्की में ${CHIKKI_TOTAL} टुकड़े हैं। कितनी बची?`),
          [VS.less, VS.half, VS.more],
          (['less', 'half', 'more'] as const).map(b =>
            CHIKKI_LEFT.filter(n => vsHalf(n, CHIKKI_TOTAL) === b).map(n => bi(`${n} pieces left`, `${n} टुकड़े बचे`)),
          ),
          bi(`Half of ${CHIKKI_TOTAL} is ${halfOf(CHIKKI_TOTAL)}.`, `${CHIKKI_TOTAL} का आधा ${halfOf(CHIKKI_TOTAL)} है।`),
        ),
        sorted(
          bi('Out of 10 marbles: less than half, half, or more?', '10 कंचों में से: आधे से कम, आधा, या अधिक?'),
          [VS.less, VS.half, VS.more],
          (['less', 'half', 'more'] as const).map(b => [5, 3, 8, 1, 7].filter(n => vsHalf(n, 10) === b).map(n => bi(`${n} marbles`, `${n} कंचे`))),
          bi('Half of 10 is 5.', '10 का आधा 5 है।'),
        ),
        sorted(
          bi(`Out of ${FLOWERS.total} flowers: less than half, half, or more?`, `${FLOWERS.total} पुष्पों में से: आधे से कम, आधा, या अधिक?`),
          [VS.less, VS.half, VS.more],
          (['less', 'half', 'more'] as const).map(b =>
            [FLOWERS.peehu, FLOWERS.lakshanya, 12, 10, 3].filter(n => vsHalf(n, FLOWERS.total) === b).map(n => bi(`${n} flowers`, `${n} पुष्प`)),
          ),
          bi(`Half of ${FLOWERS.total} is ${halfOf(FLOWERS.total)}.`, `${FLOWERS.total} का आधा ${halfOf(FLOWERS.total)} है।`),
        ),
        sorted(
          bi('Two children share. Is it fair?', 'दो बच्चे बाँटते हैं। क्या यह उचित है?'),
          [bi('Fair share', 'उचित हिस्सा'), bi('Not fair', 'उचित नहीं')],
          (
            [
              [4, 4, bi('pieces', 'टुकड़े')],
              [6, 2, bi('pieces', 'टुकड़े')],
              [3, 3, bi('mangoes', 'आम')],
              [5, 1, bi('mangoes', 'आम')],
              [6, 6, bi('marbles', 'कंचे')],
              [7, 5, bi('marbles', 'कंचे')],
            ] as const
          ).reduce<[Bi[], Bi[]]>(
            (acc, [a, b, what]) => {
              acc[a === b ? 0 : 1].push(fairText(a, b, what));
              return acc;
            },
            [[], []],
          ),
          bi('A share is fair when both get the same.', 'हिस्सा तब उचित है जब दोनों को बराबर मिले।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch8-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Move the cards into the right order.', 'पत्रकों को सही क्रम में लगाओ।'),
      rounds: [
        ordered(
          bi('From the smallest part to the biggest.', 'सबसे छोटे भाग से सबसे बड़े तक।'),
          PART_KEYS.map(k => PART[k]),
          bi('1 quarter, 2 quarters, 3 quarters, 4 quarters.', '1 चौथाई, 2 चौथाई, 3 चौथाई, 4 चौथाई।'),
        ),
        ordered(
          bi('Start at 3. Double it each time.', '3 से शुरू करो। हर बार दोगुना करो।'),
          [3, double(3), double(double(3)), double(double(double(3)))].map(num),
          bi('3 + 3 = 6, 6 + 6 = 12, 12 + 12 = 24.', '3 + 3 = 6, 6 + 6 = 12, 12 + 12 = 24।'),
        ),
        ordered(
          bi('Start at 16. Take half each time.', '16 से शुरू करो। हर बार आधा करो।'),
          [16, halfOf(16), halfOf(halfOf(16)), halfOf(halfOf(halfOf(16)))].map(num),
          bi('Half of 16 is 8, half of 8 is 4, half of 4 is 2.', '16 का आधा 8, 8 का आधा 4, 4 का आधा 2।'),
        ),
        ordered(bi('Make quarters from a paper. Put the steps in order.', 'कागज से चौथाई बनाओ। चरण क्रम से लगाओ।'), [
          bi('Take a square paper', 'एक वर्गाकार कागज लो'),
          bi('Fold it in half', 'उसे आधा मोड़ो'),
          bi('Fold it in half again', 'फिर से आधा मोड़ो'),
          bi('Open it: 4 equal parts', 'खोलो: 4 बराबर भाग'),
        ]),
        ordered(
          bi('From the smallest number to the biggest.', 'सबसे छोटी संख्या से सबसे बड़ी तक।'),
          (
            [
              [bi('Half of 14', '14 का आधा'), halfOf(14)],
              [bi('Double of 4', '4 का दोगुना'), double(4)],
              [bi('Half of 20', '20 का आधा'), halfOf(20)],
              [bi('Double of 6', '6 का दोगुना'), double(6)],
            ] as const
          )
            .slice()
            .sort((a, b) => a[1] - b[1])
            .map(([text]) => text),
          bi(
            `They are ${[halfOf(14), double(4), halfOf(20), double(6)].sort((a, b) => a - b).join(', ')}.`,
            `ये ${[halfOf(14), double(4), halfOf(20), double(6)].sort((a, b) => a - b).join(', ')} हैं।`,
          ),
        ),
      ],
    },
  ],
};
