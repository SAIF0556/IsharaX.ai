/**
 * Picture lessons for Class 4 Maths, chapter 14: Data Handling (आँकड़ों का प्रबंधन). Book: Maths Mela, demm114.pdf /
 * dhmm114.pdf. Guide: docs/line-art-authoring.md (Classes 1 to 5). Lesson ids start with `c4-maths-ch14-`.
 * Test: __tests__/lineart/class4/maths/chapter14.test.ts.
 *
 * Every count is worked out in code from the records the pictures draw: the 45 subject answers, the gola rows and the
 * Bal Mela pictographs. The gola and Bal Mela numbers are read from the book's pictures only (see the notes). The
 * chess and cricket table is our own example class, because the book asks each class to collect its own. Hindi words
 * are the Hindi book's: आँकड़े, सारणी, चित्रालेख, सर्वाधिक प्रिय, सबसे कम प्रिय, छात्र, छात्राएँ, गोला, फलों की चाट, सैंडविच, बाल
 * मेला, कुल बिक्री, शतरंज, क्रिकेट.
 */
import type { Draw } from '@/lineart/draw';
import { tally } from '@/lineart/gen/charts';
import { glyph } from '@/lineart/gen/datahandling';
import { askAt, askNum, bi, box, dotArray, same, table } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Favourite subjects (p. 204-205).

export type Code = 'M' | 'L' | 'T' | 'P' | 'A';

/** The five subjects in the book's table order, with the letter each book writes for it. */
export const SUBJECTS: ReadonlyArray<{ code: Code; name: Bi; letter: Bi }> = [
  { code: 'M', name: bi('Mathematics', 'गणित'), letter: bi('M', 'ग') },
  { code: 'L', name: bi('Languages', 'भाषा'), letter: bi('L', 'भा') },
  { code: 'T', name: bi('The World Around Us', 'हमारे आस-पास की दुनिया'), letter: bi('T', 'ह') },
  { code: 'P', name: bi('Physical Education', 'शारीरिक शिक्षा'), letter: bi('P.E.', 'शा') },
  { code: 'A', name: bi('Arts', 'कला'), letter: bi('A', 'क') },
];

/** The 45 answers to "Which subject do you like the most?", in the order Anjali and Rohan wrote them (both books agree). */
export const RESPONSES: readonly Code[] = 'TAPAMPLLPATMAPPTPMLPPAMALPMTATMMPALMLPATLMMTL'.split('') as Code[];
export const CLASS_SIZE = 45;

const subject = (code: Code) => SUBJECTS.find(s => s.code === code) ?? SUBJECTS[0];
export const letterOf = (code: Code): Bi => subject(code)?.letter ?? same(code);
export const nameOf = (code: Code): Bi => subject(code)?.name ?? same(code);
export const countOf = (code: Code): number => RESPONSES.filter(r => r === code).length;
export const COUNTS: readonly number[] = SUBJECTS.map(s => countOf(s.code));
export const mostLiked = (): Code => SUBJECTS.reduce((a, b) => (countOf(b.code) > countOf(a.code) ? b : a)).code;
export const leastLiked = (): Code => SUBJECTS.reduce((a, b) => (countOf(b.code) < countOf(a.code) ? b : a)).code;

/** Answers to Rohan's question "Which subjects do you like?" from three children (our own example): many each. */
export const MANY_ANSWERS: ReadonlyArray<readonly Code[]> = [
  ['M', 'A', 'L'],
  ['T', 'P'],
  ['L', 'A', 'T'],
];
/** The same three children answering Anjali's question: one each. */
export const ONE_ANSWER: readonly Code[] = ['M', 'P', 'L'];

const listOf = (codes: readonly Code[]): Bi => bi(codes.map(c => letterOf(c).en).join(', '), codes.map(c => letterOf(c).hi).join(', '));

const twoQuestions: Lesson = {
  id: 'c4-maths-ch14-good-question',
  section: 'subjects',
  title: bi('Ask a good question', 'अच्छा प्रश्न पूछो'),
  steps: [
    step(
      'two',
      bi('Rohan asks: which subjects do you like? A child may name 3. Anjali asks: which subject do you like the most? Each child names 1.', 'रोहन पूछता है: आपके प्रिय विषय कौन-कौन से हैं? एक बच्चा 3 बता सकता है। अंजलि पूछती है: सबसे प्रिय विषय कौन-सा है? हर बच्चा 1 बताता है।'),
      d => {
        d.text([80, 22], bi('Rohan', 'रोहन'), { size: 15, role: 'primary', at: 0.1 });
        d.text([240, 22], bi('Anjali', 'अंजलि'), { size: 15, role: 'primary', at: 0.1 });
        d.text([80, 44], bi('subjects you like?', 'प्रिय विषय कौन-कौन से?'), { size: 12, at: 0.3 });
        d.text([240, 44], bi('the most liked subject?', 'सबसे प्रिय विषय?'), { size: 12, at: 0.3 });
        d.line([160, 10], [160, 200], { role: 'grid', stroke: 1, at: 0.1 });
        MANY_ANSWERS.forEach((codes, i) => box(d, 20, 56 + i * 36, 120, 28, listOf(codes), { size: 14, at: 0.6 + i * 0.4 }));
        ONE_ANSWER.forEach((c, i) => box(d, 190, 56 + i * 36, 100, 28, letterOf(c), { size: 14, hot: true, at: 0.8 + i * 0.4 }));
        const many = MANY_ANSWERS.flat().length;
        d.text([80, 182], bi(`${many} answers, 3 children`, `${many} उत्तर, 3 बच्चे`), { size: 13, at: 2.2 });
        d.text([240, 182], bi(`${ONE_ANSWER.length} answers, 3 children`, `${ONE_ANSWER.length} उत्तर, 3 बच्चे`), { size: 13, role: 'accent', at: 2.4 });
        d.text([160, 210], bi('M Mathematics   L Languages   A Arts', 'ग गणित   भा भाषा   क कला'), { size: 12, at: 2.6 });
        d.text([160, 230], bi('T The World Around Us   P.E. Physical Education', 'ह हमारे आस-पास की दुनिया   शा शारीरिक शिक्षा'), { size: 12, at: 2.6 });
      },
      ['question', 'subject', 'favourite'],
      askAt(
        bi('Which question finds the most liked subject?', 'सर्वाधिक प्रिय विषय जानने के लिए कौन-सा प्रश्न ठीक है?'),
        bi("Anjali's question", 'अंजलि का प्रश्न'),
        [bi("Rohan's question", 'रोहन का प्रश्न'), bi('both are the same', 'दोनों एक जैसे')],
        0,
        bi('"The most" gets one answer from each child, so the answers can be counted and compared.', '"सबसे" पूछने पर हर बच्चा एक उत्तर देता है, इसलिए उत्तर गिने और मिलाए जा सकते हैं।'),
      ),
    ),
    step(
      'one-each',
      bi(`Anjali asked all ${CLASS_SIZE} children in the grade. One answer each gives ${RESPONSES.length} answers in all.`, `अंजलि ने कक्षा के सभी ${CLASS_SIZE} विद्यार्थियों से पूछा। हर एक का एक उत्तर, तो कुल ${RESPONSES.length} उत्तर।`),
      d => {
        dotArray(d, 160, 90, 5, 9, 26, { at: 0.2, every: 0.25, r: 7 });
        d.text([160, 190], bi(`${CLASS_SIZE} children`, `${CLASS_SIZE} विद्यार्थी`), { size: 15, at: 1.6 });
        d.text([160, 218], bi(`${RESPONSES.length} answers`, `${RESPONSES.length} उत्तर`), { size: 15, role: 'accent', at: 2 });
      },
      ['answer', 'class', 'student'],
    ),
  ],
};

/** Where letter k of the list sits: 9 to a row. */
const listPt = (k: number, x0: number, y0: number, dx: number, dy: number, perRow = 9): Pt => [x0 + (k % perRow) * dx, y0 + Math.floor(k / perRow) * dy];

const tallyLesson: Lesson = {
  id: 'c4-maths-ch14-tally',
  section: 'subjects',
  title: bi('Count the answers', 'उत्तर गिनो'),
  steps: [
    step(
      'letters',
      bi('They wrote one letter for each answer. The key below says which subject each letter stands for.', 'उन्होंने हर उत्तर के लिए एक अक्षर लिखा। नीचे की कुंजी बताती है कि कौन-सा अक्षर किस विषय का है।'),
      d => {
        RESPONSES.forEach((c, k) => d.text(listPt(k, 30, 30, 32, 24), letterOf(c), { size: 14, at: 0.2 + k * 0.04 }));
        SUBJECTS.forEach((s, i) => {
          const x = i < 3 ? 14 : 186;
          const y = 166 + (i % 3) * 22;
          d.text([x, y], bi(`${s.letter.en}  ${s.name.en}`, `${s.letter.hi}  ${s.name.hi}`), { size: 12, anchor: 'start', at: 2.2 + i * 0.2 });
        });
      },
      ['letter', 'record', 'list'],
    ),
    step(
      'tally',
      bi('Go down the list once. For each letter draw one mark beside its subject. The fifth mark crosses the other four.', 'सूची को एक बार पढ़ो। हर अक्षर के लिए उसके विषय के आगे एक रेखा खींचो। पाँचवीं रेखा बाकी चार को काटती है।'),
      d => {
        SUBJECTS.forEach((s, i) => {
          const y = 24 + i * 38;
          d.text([128, y + 14], s.name, { size: 12, anchor: 'end', at: 0.2 + i * 0.1 });
          tally(d, 140, y, countOf(s.code), { at: 0.6 + i * 1.2 });
          d.text([296, y + 14], same(countOf(s.code)), { size: 16, role: 'primary', at: 1.8 + i * 1.2 });
        });
        d.text([160, 222], `${COUNTS.join(' + ')} = ${COUNTS.reduce((a, b) => a + b, 0)}`, { size: 15, role: 'accent', at: 7.6 });
      },
      ['tally', 'how many'],
      askNum(bi('How many children like Physical Education the most?', 'कितने विद्यार्थियों का सबसे प्रिय विषय शारीरिक शिक्षा है?'), countOf('P'), [10, 9], 2, bi('Two groups of 5 and 1 more mark: 11.', '5-5 के दो समूह और 1 रेखा: 11।')),
    ),
    step(
      'check-total',
      bi(`Add the counts: ${COUNTS.join(' + ')} = ${COUNTS.reduce((a, b) => a + b, 0)}. That is every child in the grade, so no answer was missed.`, `संख्याएँ जोड़ो: ${COUNTS.join(' + ')} = ${COUNTS.reduce((a, b) => a + b, 0)}। यह कक्षा के सभी विद्यार्थी हैं, कोई उत्तर छूटा नहीं।`),
      d => {
        let x = 20;
        const unit = 280 / CLASS_SIZE;
        SUBJECTS.forEach((s, i) => {
          const w = countOf(s.code) * unit;
          box(d, x, 70, w, 50, letterOf(s.code), { size: 14, fill: (['primary', 'tint', 'glow', 'accent', 'primary'] as Role[])[i], fillOpacity: 0.3, at: 0.3 + i * 0.4 });
          d.text([x + w / 2, 144], same(countOf(s.code)), { size: 15, at: 0.5 + i * 0.4 });
          x += w;
        });
        d.line([20, 170], [300, 170], { role: 'accent', stroke: 2, at: 2.6 });
        d.text([160, 198], bi(`${CLASS_SIZE} children`, `${CLASS_SIZE} विद्यार्थी`), { size: 16, role: 'accent', at: 2.8 });
      },
      ['total', 'add'],
      askAt(
        bi('The counts add up to 44, not 45. What went wrong?', 'संख्याओं का योग 45 नहीं, 44 आया। क्या गलती हुई?'),
        bi('one answer was not counted', 'एक उत्तर गिनना छूट गया'),
        [bi('nothing, 44 is right', 'कुछ नहीं, 44 ठीक है'), bi('a child said two subjects', 'एक बच्चे ने दो विषय बताए')],
        0,
        bi('45 children gave one answer each, so the counts must add to 45.', '45 विद्यार्थियों ने एक-एक उत्तर दिया, तो योग 45 होना चाहिए।'),
      ),
    ),
  ],
};

const tableRows = (): Bi[][] => SUBJECTS.map(s => [bi(`${s.name.en} (${s.letter.en})`, `${s.name.hi} (${s.letter.hi})`), same(countOf(s.code))]);
const rowOf = (code: Code): number => SUBJECTS.findIndex(s => s.code === code) + 1;

const tableLesson: Lesson = {
  id: 'c4-maths-ch14-table',
  section: 'subjects',
  title: bi('Put it in a table', 'सारणी में भरो'),
  steps: [
    step(
      'fill',
      bi('Write each subject and its count in a table. Now every number can be read at once.', 'हर विषय और उसकी संख्या सारणी में लिखो। अब हर संख्या तुरंत पढ़ी जा सकती है।'),
      d => {
        table(d, 10, 24, [180, 120], 30, [[bi('Subjects', 'विषय'), bi('No. of children', 'विद्यार्थियों की संख्या')], ...tableRows()], { head: 1, size: 13, at: 0.2, every: 0.4 });
      },
      ['chart', 'number', 'subject'],
    ),
    step(
      'most-least',
      bi(`${nameOf(mostLiked()).en} has the biggest number, ${countOf(mostLiked())}: the most liked. ${nameOf(leastLiked()).en} has the smallest, ${countOf(leastLiked())}.`, `${nameOf(mostLiked()).hi} की संख्या सबसे बड़ी, ${countOf(mostLiked())}: सर्वाधिक प्रिय। ${nameOf(leastLiked()).hi} की सबसे छोटी, ${countOf(leastLiked())}।`),
      d => {
        const cells = table(d, 10, 24, [176, 64], 30, [[bi('Subjects', 'विषय'), bi('children', 'विद्यार्थी')], ...tableRows()], { head: 1, size: 13, at: 0.2, every: 0.2, hot: [[rowOf(mostLiked()), 1], [rowOf(leastLiked()), 1]] });
        const most = cells[rowOf(mostLiked())]?.[1] ?? [0, 0];
        const least = cells[rowOf(leastLiked())]?.[1] ?? [0, 0];
        d.text([256, most[1] + 5], bi('most', 'सबसे अधिक'), { size: 12, anchor: 'start', role: 'accent', at: 1.8 });
        d.text([256, least[1] + 5], bi('least', 'सबसे कम'), { size: 12, anchor: 'start', role: 'accent', at: 2.2 });
      },
      ['more', 'few', 'favourite'],
      askAt(
        bi('Which subject is the least common favourite?', 'विद्यार्थियों का सबसे कम प्रिय विषय कौन-सा है?'),
        nameOf(leastLiked()),
        [nameOf('L'), nameOf('A')],
        1,
        bi(`${countOf(leastLiked())} is the smallest number in the table.`, `सारणी में ${countOf(leastLiked())} सबसे छोटी संख्या है।`),
      ),
    ),
    step(
      'two-ways',
      bi('Way 1 is the list of letters; way 2 is the table. In the table you compare 5 numbers instead of counting 45 letters.', 'विधि 1 अक्षरों की सूची है; विधि 2 सारणी। सारणी में 45 अक्षर गिनने के बजाय 5 संख्याएँ मिलानी होती हैं।'),
      d => {
        d.text([70, 18], same('1'), { size: 15, role: 'primary', at: 0.1 });
        d.text([234, 18], same('2'), { size: 15, role: 'primary', at: 0.1 });
        RESPONSES.forEach((c, k) => d.text(listPt(k, 18, 38, 26, 21, 5), letterOf(c), { size: 12, at: 0.2 + k * 0.02 }));
        table(d, 160, 28, [74, 74], 28, [[bi('subject', 'विषय'), bi('children', 'विद्यार्थी')], ...SUBJECTS.map(s => [s.letter, same(countOf(s.code))])], { head: 1, size: 13, at: 1.4, every: 0.2 });
        d.line([140, 20], [140, 225], { role: 'grid', stroke: 1, at: 0.1 });
      },
      ['easy', 'way', 'compare'],
      askAt(
        bi('Which way shows the most liked subject faster?', 'कौन-सी विधि सर्वाधिक प्रिय विषय जल्दी दिखाती है?'),
        bi('the table (way 2)', 'सारणी (विधि 2)'),
        [bi('the list (way 1)', 'सूची (विधि 1)')],
        0,
        bi('The table already holds the counts; the list must be counted first.', 'सारणी में संख्याएँ पहले से हैं; सूची को पहले गिनना पड़ता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Colourful golas (p. 206-207). Counts and who ate them are read from the book's two pictures.

/** Rohan's row for each colour, child by child (true is a girl), as his picture draws them. */
export const ROHAN_ROWS: ReadonlyArray<readonly boolean[]> = [
  [false, true, true, false, false, true, true, false],
  [false, false, true, false, false],
  [false, false, true, true, false, true, true],
  [false, true, true, false, false, true, false, true, false, false],
];
const COLOURS: ReadonlyArray<{ colour: Bi; fill: Role }> = [
  { colour: bi('red', 'लाल'), fill: 'accent' },
  { colour: bi('blue', 'नीला'), fill: 'primary' },
  { colour: bi('orange', 'नारंगी'), fill: 'glow' },
  { colour: bi('yellow', 'पीला'), fill: 'tint' },
];
/** Each colour with the boys and girls counted from Rohan's row. */
export const GOLAS: ReadonlyArray<{ colour: Bi; fill: Role; boys: number; girls: number }> = COLOURS.map((c, i) => {
  const row = ROHAN_ROWS[i] ?? [];
  return { ...c, boys: row.filter(g => !g).length, girls: row.filter(g => g).length };
});
const NONE = { colour: same(''), fill: 'ink' as Role, boys: 0, girls: 0 };
export const golaOf = (i: number) => GOLAS[i] ?? NONE;
export const golaTotal = (i: number): number => golaOf(i).boys + golaOf(i).girls;
export const GOLA_TOTALS: readonly number[] = GOLAS.map((_, i) => golaTotal(i));
const argmax = (xs: readonly number[]) => xs.indexOf(Math.max(...xs));
const argmin = (xs: readonly number[]) => xs.indexOf(Math.min(...xs));
export const MOST_GOLA = argmax(GOLA_TOTALS);
export const LEAST_GOLA = argmin(GOLA_TOTALS);
export const BOYS_MOST = argmax(GOLAS.map(g => g.boys));

/** An ice gola on a stick, `s` across the top, its bottom edge at y. */
export function gola(d: Draw, x: number, y: number, s: number, o: { at?: number; fill?: Role } = {}): void {
  const at = o.at ?? d.t;
  d.poly(
    [
      [x - s / 2, y - s * 1.2],
      [x + s / 2, y - s * 1.2],
      [x + s * 0.36, y],
      [x - s * 0.36, y],
    ],
    { role: 'ink', stroke: 1.4, fill: o.fill ?? 'glow', fillOpacity: 0.6, at, dur: 0.15 },
  );
  d.line([x, y], [x, y + s * 0.6], { role: 'ink', stroke: 1.6, at, dur: 0.1 });
}

/** A stick child (a boy) or a child in a triangle dress (a girl), standing on y. Shape, not colour, tells them apart. */
export function child(d: Draw, x: number, y: number, girl: boolean, s: number, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  const neck = y - s * 1.3;
  d.circle([x, neck - s * 0.3], s * 0.3, { role: 'ink', stroke: 1.3, at, dur: 0.1 });
  d.line([x - s * 0.45, neck + s * 0.3], [x + s * 0.45, neck + s * 0.3], { role: 'ink', stroke: 1.3, at, dur: 0.1 });
  if (girl) {
    d.poly(
      [
        [x, neck],
        [x + s * 0.4, y - s * 0.45],
        [x - s * 0.4, y - s * 0.45],
      ],
      { role: 'ink', stroke: 1.3, fill: 'glow', fillOpacity: 0.4, at, dur: 0.1 },
    );
    d.line([x - s * 0.15, y - s * 0.45], [x - s * 0.15, y], { role: 'ink', stroke: 1.3, at, dur: 0.1 });
    d.line([x + s * 0.15, y - s * 0.45], [x + s * 0.15, y], { role: 'ink', stroke: 1.3, at, dur: 0.1 });
  } else {
    d.line([x, neck], [x, y - s * 0.5], { role: 'ink', stroke: 1.3, at, dur: 0.1 });
    d.line([x, y - s * 0.5], [x - s * 0.3, y], { role: 'ink', stroke: 1.3, at, dur: 0.1 });
    d.line([x, y - s * 0.5], [x + s * 0.3, y], { role: 'ink', stroke: 1.3, at, dur: 0.1 });
  }
}

/** Anjali's record: one gola per gola eaten, a row for each colour, the colour written at the start. */
export function anjaliRecord(d: Draw, o: { at?: number; counts?: boolean; hot?: number } = {}): void {
  const at = o.at ?? 0.2;
  GOLAS.forEach((g, i) => {
    const y = 48 + i * 50;
    d.text([68, y - 2], g.colour, { size: 14, anchor: 'end', at: at + i * 0.6, role: o.hot === i ? 'accent' : 'ink' });
    for (let k = 0; k < golaTotal(i); k++) gola(d, 86 + k * 21, y + 4, 12, { at: at + i * 0.6 + k * 0.05, fill: g.fill });
    if (o.counts !== false) d.text([302, y - 2], same(golaTotal(i)), { size: 16, role: 'primary', at: at + 0.4 + i * 0.6 });
  });
  if (o.hot !== undefined) d.rect([4, 18 + o.hot * 50], [316, 64 + o.hot * 50], { role: 'accent', stroke: 2.5, dash: true, at: at + 2.8 });
}

const golasLesson: Lesson = {
  id: 'c4-maths-ch14-golas',
  section: 'golas',
  title: bi('Colourful golas', 'रंगीन गोले'),
  steps: [
    step(
      'anjali',
      bi(`Anjali draws one gola for each gola eaten, a row for each colour. The longest row, ${golaOf(MOST_GOLA).colour.en}, was eaten the most.`, `अंजलि हर खाए गए गोले के लिए एक गोला बनाती है, हर रंग की एक पंक्ति। सबसे लंबी पंक्ति, ${golaOf(MOST_GOLA).colour.hi}, सबसे अधिक खाई गई।`),
      d => anjaliRecord(d, { hot: MOST_GOLA }),
      ['colour', 'picture', 'lunch'],
      askAt(
        bi('Rohan and Anjali buy the gola eaten most. Which colour?', 'रोहन और अंजलि सबसे अधिक खाया गया गोला लेते हैं। कौन-सा रंग?'),
        golaOf(MOST_GOLA).colour,
        [golaOf(0).colour, golaOf(2).colour],
        2,
        bi(`The ${golaOf(MOST_GOLA).colour.en} row is longest: ${GOLA_TOTALS[MOST_GOLA]} golas.`, `${golaOf(MOST_GOLA).colour.hi} पंक्ति सबसे लंबी है: ${GOLA_TOTALS[MOST_GOLA]} गोले।`),
      ),
    ),
    step(
      'rohan',
      bi('Rohan draws one child for each gola. A stick child is a boy; a child in a triangle dress is a girl.', 'रोहन हर गोले के लिए एक बच्चा बनाता है। सीधी रेखा वाला बच्चा छात्र है; तिकोनी फ्रॉक वाली बच्ची छात्रा है।'),
      d => {
        ROHAN_ROWS.forEach((row, i) => {
          const y = 48 + i * 40;
          d.text([68, y - 6], golaOf(i).colour, { size: 14, anchor: 'end', at: 0.2 + i * 0.6 });
          row.forEach((girl, k) => child(d, 90 + k * 22, y, girl, 16, { at: 0.3 + i * 0.6 + k * 0.05 }));
        });
        child(d, 70, 222, false, 16, { at: 2.8 });
        d.text([84, 216], bi('= boy', '= छात्र'), { size: 13, anchor: 'start', at: 2.8 });
        child(d, 190, 222, true, 16, { at: 3 });
        d.text([204, 216], bi('= girl', '= छात्रा'), { size: 13, anchor: 'start', at: 3 });
      },
      ['boy', 'girl', 'symbol'],
      askNum(bi('How many girls ate blue golas?', 'कितनी छात्राओं ने नीले गोले खाए?'), golaOf(1).girls, [4, 5], 0, bi('Only one child in the blue row wears a triangle dress.', 'नीली पंक्ति में केवल एक बच्ची तिकोनी फ्रॉक में है।')),
    ),
    step(
      'boys-girls',
      bi(`Count boys and girls in each row. Boys ate ${golaOf(BOYS_MOST).colour.en} most (${golaOf(BOYS_MOST).boys}). Girls ate red, orange and yellow 4 times each: a tie.`, `हर पंक्ति में छात्र और छात्राएँ गिनो। छात्रों ने ${golaOf(BOYS_MOST).colour.hi} सबसे अधिक खाया (${golaOf(BOYS_MOST).boys})। छात्राओं ने लाल, नारंगी, पीला 4-4 बार: बराबर।`),
      d => {
        table(
          d,
          20,
          24,
          [90, 70, 70, 70],
          32,
          [[bi('colour', 'रंग'), bi('boys', 'छात्र'), bi('girls', 'छात्राएँ'), bi('total', 'कुल')], ...GOLAS.map((g, i) => [g.colour, same(g.boys), same(g.girls), same(golaTotal(i))])],
          { head: 1, size: 14, at: 0.2, every: 0.4, hot: [[BOYS_MOST + 1, 1]] },
        );
        d.text([160, 204], bi(`most eaten: ${golaOf(MOST_GOLA).colour.en} (${GOLA_TOTALS[MOST_GOLA]})`, `सबसे अधिक: ${golaOf(MOST_GOLA).colour.hi} (${GOLA_TOTALS[MOST_GOLA]})`), { size: 13, at: 2.4 });
        d.text([160, 226], bi(`least eaten: ${golaOf(LEAST_GOLA).colour.en} (${GOLA_TOTALS[LEAST_GOLA]})`, `सबसे कम: ${golaOf(LEAST_GOLA).colour.hi} (${GOLA_TOTALS[LEAST_GOLA]})`), { size: 13, at: 2.8 });
      },
      ['boy', 'girl', 'total'],
      askAt(
        bi('Boys: which colour did they eat most often?', 'छात्रों में कौन-सा रंग सबसे ज़्यादा खाया गया?'),
        golaOf(BOYS_MOST).colour,
        [golaOf(0).colour, golaOf(1).colour],
        1,
        bi('6 boys ate yellow; 4 ate red, 4 blue and 3 orange.', '6 छात्रों ने पीला खाया; लाल 4, नीला 4, नारंगी 3।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Chess or cricket (p. 207). The book leaves the numbers to each class; these are our own example.

export const GAME_ROWS: readonly Bi[] = [bi('chess, not cricket', 'केवल शतरंज'), bi('cricket, not chess', 'केवल क्रिकेट'), bi('both', 'दोनों'), bi('neither', 'कोई नहीं')];
export const EXAMPLE_CLASS = { girls: [7, 4, 3, 5], boys: [4, 7, 5, 3] } as const;
type Side = keyof typeof EXAMPLE_CLASS;
export const playsChess = (side: Side): number => EXAMPLE_CLASS[side][0] + EXAMPLE_CLASS[side][2];
export const playsCricket = (side: Side): number => EXAMPLE_CLASS[side][1] + EXAMPLE_CLASS[side][2];
export const playBoth = (): number => EXAMPLE_CLASS.girls[2] + EXAMPLE_CLASS.boys[2];

const chessLesson: Lesson = {
  id: 'c4-maths-ch14-chess-cricket',
  section: 'games',
  title: bi('Chess or cricket', 'शतरंज या क्रिकेट'),
  steps: [
    step(
      'four-groups',
      bi('Ask each classmate about chess and cricket. Each child fits in just one place: only chess, only cricket, both, or neither.', 'हर सहपाठी से शतरंज और क्रिकेट के बारे में पूछो। हर बच्चा एक ही जगह आता है: केवल शतरंज, केवल क्रिकेट, दोनों, या कोई नहीं।'),
      d => {
        d.rect([14, 16], [306, 214], { role: 'ink', stroke: 1.5, at: 0.1 });
        d.circle([124, 120], 74, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.12, at: 0.3 });
        d.circle([196, 120], 74, { role: 'accent', stroke: 2, dash: true, fill: 'glow', fillOpacity: 0.12, at: 0.6 });
        d.text([96, 32], bi('chess', 'शतरंज'), { size: 14, role: 'primary', at: 0.5 });
        d.text([224, 32], bi('cricket', 'क्रिकेट'), { size: 14, role: 'accent', at: 0.8 });
        d.text([88, 126], bi('only chess', 'केवल शतरंज'), { size: 12, at: 1.2 });
        d.text([160, 126], bi('both', 'दोनों'), { size: 13, at: 1.5 });
        d.text([232, 126], bi('only cricket', 'केवल क्रिकेट'), { size: 12, at: 1.8 });
        d.text([258, 204], bi('neither', 'कोई नहीं'), { size: 13, at: 2.1 });
      },
      ['game', 'cricket', 'play'],
      askAt(
        bi('Meena plays chess and cricket. Where does she go?', 'मीना शतरंज और क्रिकेट दोनों खेलती है। वह कहाँ आएगी?'),
        bi('both', 'दोनों'),
        [bi('only chess', 'केवल शतरंज'), bi('neither', 'कोई नहीं')],
        0,
        bi('She is inside both circles, where they overlap.', 'वह दोनों घेरों के अंदर है, जहाँ वे एक-दूसरे पर आते हैं।'),
      ),
    ),
    step(
      'table',
      bi('Here is one class, as an example. Each row of the table is one place; girls and boys are counted apart.', 'यह एक कक्षा का उदाहरण है। सारणी की हर पंक्ति एक जगह है; छात्राएँ और छात्र अलग गिने गए हैं।'),
      d => {
        table(d, 14, 24, [150, 70, 70], 32, [[bi('games', 'खेल'), bi('girls', 'छात्राएँ'), bi('boys', 'छात्र')], ...GAME_ROWS.map((r, i) => [r, same(EXAMPLE_CLASS.girls[i] ?? 0), same(EXAMPLE_CLASS.boys[i] ?? 0)])], {
          head: 1,
          size: 13,
          at: 0.2,
          every: 0.4,
          hot: [
            [3, 1],
            [3, 2],
          ],
        });
        d.text([160, 214], bi(`play both: ${EXAMPLE_CLASS.girls[2]} + ${EXAMPLE_CLASS.boys[2]} = ${playBoth()}`, `दोनों खेलते: ${EXAMPLE_CLASS.girls[2]} + ${EXAMPLE_CLASS.boys[2]} = ${playBoth()}`), { size: 15, role: 'accent', at: 2.4 });
      },
      ['class', 'girl', 'boy'],
      askNum(bi('How many children in this class play both games?', 'इस कक्षा में कितने विद्यार्थी दोनों खेल खेलते हैं?'), playBoth(), [3, 5], 2, bi('3 girls and 5 boys: 8.', '3 छात्राएँ और 5 छात्र: 8।')),
    ),
    step(
      'who-more',
      bi(`Girls who play chess: ${EXAMPLE_CLASS.girls[0]} + ${EXAMPLE_CLASS.girls[2]} = ${playsChess('girls')}; boys: ${EXAMPLE_CLASS.boys[0]} + ${EXAMPLE_CLASS.boys[2]} = ${playsChess('boys')}. Children who play both count in chess too.`, `शतरंज खेलने वाली छात्राएँ: ${EXAMPLE_CLASS.girls[0]} + ${EXAMPLE_CLASS.girls[2]} = ${playsChess('girls')}; छात्र: ${EXAMPLE_CLASS.boys[0]} + ${EXAMPLE_CLASS.boys[2]} = ${playsChess('boys')}। दोनों खेलने वाले शतरंज में भी गिने जाते हैं।`),
      d => {
        d.text([90, 30], bi('chess', 'शतरंज'), { size: 15, role: 'primary', at: 0.1 });
        d.text([240, 30], bi('cricket', 'क्रिकेट'), { size: 15, role: 'primary', at: 0.1 });
        d.line([160, 14], [160, 220], { role: 'grid', stroke: 1, at: 0.1 });
        (['girls', 'boys'] as const).forEach((side, i) => {
          const y = 80 + i * 70;
          const who = side === 'girls' ? bi('girls', 'छात्राएँ') : bi('boys', 'छात्र');
          const c = EXAMPLE_CLASS[side];
          d.text([90, y - 18], who, { size: 13, at: 0.3 + i * 0.8 });
          box(d, 30, y - 8, 120, 34, same(`${c[0]} + ${c[2]} = ${playsChess(side)}`), { size: 15, hot: playsChess(side) > playsChess(side === 'girls' ? 'boys' : 'girls'), at: 0.5 + i * 0.8 });
          d.text([240, y - 18], who, { size: 13, at: 1.9 + i * 0.8 });
          box(d, 180, y - 8, 120, 34, same(`${c[1]} + ${c[2]} = ${playsCricket(side)}`), { size: 15, hot: playsCricket(side) > playsCricket(side === 'girls' ? 'boys' : 'girls'), at: 2.1 + i * 0.8 });
        });
        d.text([90, 216], bi('more: girls', 'अधिक: छात्राएँ'), { size: 13, role: 'accent', at: 3.6 });
        d.text([240, 216], bi('more: boys', 'अधिक: छात्र'), { size: 13, role: 'accent', at: 3.8 });
      },
      ['game', 'compare', 'more'],
      askAt(
        bi('Who plays cricket more in this class?', 'इस कक्षा में क्रिकेट अधिक कौन खेलता है?'),
        bi('boys', 'छात्र'),
        [bi('girls', 'छात्राएँ'), bi('the same', 'बराबर')],
        0,
        bi(`Boys ${EXAMPLE_CLASS.boys[1]} + ${EXAMPLE_CLASS.boys[2]} = ${playsCricket('boys')}; girls ${EXAMPLE_CLASS.girls[1]} + ${EXAMPLE_CLASS.girls[2]} = ${playsCricket('girls')}.`, `छात्र ${EXAMPLE_CLASS.boys[1]} + ${EXAMPLE_CLASS.boys[2]} = ${playsCricket('boys')}; छात्राएँ ${EXAMPLE_CLASS.girls[1]} + ${EXAMPLE_CLASS.girls[2]} = ${playsCricket('girls')}।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Bal Mela pictographs (p. 208). One symbol stands for one item sold; the counts are read from the book's pictures.

export const DAYS: readonly Bi[] = [bi('Day 1', 'दिन 1'), bi('Day 2', 'दिन 2'), bi('Day 3', 'दिन 3')];
export const CHAATS: readonly number[] = [7, 12, 9];
export const SANDWICHES: readonly number[] = [12, 16, 18];
const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
export const TOTAL_CHAATS = sum(CHAATS);
export const TOTAL_SANDWICHES = sum(SANDWICHES);
export const DAY_TOTALS: readonly number[] = DAYS.map((_, i) => (CHAATS[i] ?? 0) + (SANDWICHES[i] ?? 0));
export const BEST_DAY = argmax(DAY_TOTALS);
export const MOST_SANDWICH_DAY = argmax(SANDWICHES);

/** A plate of fruit chaat: a shallow bowl with a heap on top. */
export function plate(d: Draw, x: number, y: number, s: number, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  const bowl: Pt[] = Array.from({ length: 9 }, (_, k) => {
    const a = (Math.PI * k) / 8;
    return [x + Math.cos(a) * s * 0.5, y + Math.sin(a) * s * 0.3] as Pt;
  });
  d.poly(bowl, { role: 'ink', stroke: 1.3, fill: 'tint', fillOpacity: 0.6, at, dur: 0.12 });
  d.circle([x, y - s * 0.12], s * 0.2, { role: 'ink', stroke: 1, fill: 'accent', fillOpacity: 0.5, at, dur: 0.1 });
}

/** One pictograph row: up to `perLine` symbols on a line, then a second line. */
function symbols(d: Draw, n: number, x0: number, y: number, gap: number, perLine: number, draw: (x: number, y: number, at: number) => void, at: number): void {
  for (let k = 0; k < n; k++) draw(x0 + (k % perLine) * gap, y + Math.floor(k / perLine) * 20, at + k * 0.04);
}

/** A three-day pictograph with a symbol drawer; returns nothing. Used by the lessons and the game pictures. */
export function pictograph(d: Draw, item: 'chaat' | 'sandwich', o: { at?: number; totals?: boolean } = {}): void {
  const at = o.at ?? 0.2;
  const counts = item === 'chaat' ? CHAATS : SANDWICHES;
  const per = 9;
  const gap = 20;
  const rowH = 62;
  table(
    d,
    10,
    12,
    o.totals === false ? [60, 240] : [60, 200, 40],
    26,
    [[bi('Days', 'दिन'), item === 'chaat' ? bi('fruit chaats', 'फलों की चाट') : bi('sandwiches', 'सैंडविच'), ...(o.totals === false ? [] : [bi('total', 'कुल')])]],
    { head: 1, size: 13, at },
  );
  DAYS.forEach((day, i) => {
    const top = 38 + i * rowH;
    d.rect([10, top], [310, top + rowH], { role: 'ink', stroke: 1.2, at: at + 0.2 + i * 0.5 });
    d.line([70, top], [70, top + rowH], { role: 'ink', stroke: 1.2, at: at + 0.2 + i * 0.5 });
    d.text([40, top + rowH / 2 + 5], day, { size: 13, at: at + 0.2 + i * 0.5 });
    const n = counts[i] ?? 0;
    const lines = Math.ceil(n / per);
    const y = top + rowH / 2 - ((lines - 1) * 20) / 2;
    if (item === 'chaat') symbols(d, n, 84, y + 2, gap, per, (x, yy, t) => plate(d, x, yy, 15, { at: t }), at + 0.3 + i * 0.5);
    else symbols(d, n, 86, y, gap, per, (x, yy, t) => glyph(d, 'tri', [x, yy], 7, { at: t, fill: 'glow' }), at + 0.3 + i * 0.5);
    if (o.totals !== false) {
      d.line([270, top], [270, top + rowH], { role: 'ink', stroke: 1.2, at: at + 0.2 + i * 0.5 });
      d.text([290, top + rowH / 2 + 6], same(n), { size: 16, role: 'primary', at: at + 1 + i * 0.5 });
    }
  });
}

const melaLesson: Lesson = {
  id: 'c4-maths-ch14-bal-mela',
  section: 'mela',
  title: bi('Pictographs at the Bal Mela', 'बाल मेले के चित्रालेख'),
  steps: [
    step(
      'chaat',
      bi('Anjali draws one plate for each fruit chaat sold on each of the three days of the Bal Mela.', 'अंजलि बाल मेले के तीनों दिनों में बिकी हर फलों की चाट के लिए एक प्लेट बनाती है।'),
      d => pictograph(d, 'chaat', { totals: false }),
      ['pictograph', 'food', 'fair'],
      askNum(bi('How many fruit chaats were sold on Day 2?', 'दिन 2 को फलों की कितनी चाट बिकीं?'), CHAATS[1] ?? 0, [9, 7], 1, bi('9 plates on the first line and 3 on the second: 12.', 'पहली पंक्ति में 9 प्लेटें और दूसरी में 3: 12।')),
    ),
    step(
      'sandwich',
      bi('Rohan draws one sandwich for each sandwich sold. The rows get longer each day.', 'रोहन हर बिके सैंडविच के लिए एक सैंडविच बनाता है। हर दिन पंक्ति लंबी होती जाती है।'),
      d => pictograph(d, 'sandwich'),
      ['sandwich', 'sell', 'day'],
      askAt(
        bi('Which day sold the most sandwiches?', 'किस दिन सबसे अधिक सैंडविच बिके?'),
        DAYS[MOST_SANDWICH_DAY] ?? same(''),
        [DAYS[0] ?? same(''), DAYS[1] ?? same('')],
        2,
        bi(`Day 3 has ${SANDWICHES[2]} sandwiches, more than ${SANDWICHES[0]} and ${SANDWICHES[1]}.`, `दिन 3 में ${SANDWICHES[2]} सैंडविच, ${SANDWICHES[0]} और ${SANDWICHES[1]} से अधिक।`),
      ),
    ),
    step(
      'totals',
      bi(`Add each pictograph: ${CHAATS.join(' + ')} = ${TOTAL_CHAATS} fruit chaats and ${SANDWICHES.join(' + ')} = ${TOTAL_SANDWICHES} sandwiches.`, `हर चित्रालेख जोड़ो: ${CHAATS.join(' + ')} = ${TOTAL_CHAATS} फलों की चाट और ${SANDWICHES.join(' + ')} = ${TOTAL_SANDWICHES} सैंडविच।`),
      d => {
        table(
          d,
          20,
          30,
          [140, 140],
          36,
          [
            [bi('Items', 'वस्तुएँ'), bi('Total sold', 'कुल बिकी')],
            [bi('Fruit chaats', 'फलों की चाट'), same(TOTAL_CHAATS)],
            [bi('Sandwiches', 'सैंडविच'), same(TOTAL_SANDWICHES)],
          ],
          { head: 1, size: 14, at: 0.2, every: 0.6, hot: [[TOTAL_SANDWICHES > TOTAL_CHAATS ? 2 : 1, 1]] },
        );
        d.text([160, 170], same(`${CHAATS.join(' + ')} = ${TOTAL_CHAATS}`), { size: 15, at: 1.6 });
        d.text([160, 200], same(`${SANDWICHES.join(' + ')} = ${TOTAL_SANDWICHES}`), { size: 15, at: 2 });
      },
      ['total', 'add', 'sandwich'],
      askNum(bi('How many sandwiches were sold in all?', 'कुल कितने सैंडविच बिके?'), TOTAL_SANDWICHES, [28, 36], 0, bi('12 + 16 = 28, and 28 + 18 = 46.', '12 + 16 = 28, और 28 + 18 = 46।')),
    ),
    step(
      'days',
      bi(`Add both items for each day: ${DAY_TOTALS.join(', ')}. Day 2 had the highest sales; on Day 2 sandwiches beat chaats ${SANDWICHES[1]} to ${CHAATS[1]}.`, `हर दिन की दोनों वस्तुएँ जोड़ो: ${DAY_TOTALS.join(', ')}। दिन 2 की बिक्री सबसे अधिक; उस दिन सैंडविच ${SANDWICHES[1]}, चाट ${CHAATS[1]}।`),
      d => {
        const cells = table(
          d,
          14,
          24,
          [70, 76, 90, 56],
          34,
          [[bi('Day', 'दिन'), bi('chaats', 'चाट'), bi('sandwiches', 'सैंडविच'), bi('total', 'कुल')], ...DAYS.map((day, i) => [day, same(CHAATS[i] ?? 0), same(SANDWICHES[i] ?? 0), same(DAY_TOTALS[i] ?? 0)])],
          { head: 1, size: 14, at: 0.2, every: 0.5, hot: [[BEST_DAY + 1, 3]] },
        );
        const c = cells[BEST_DAY + 1]?.[0] ?? [0, 0];
        const ring: Pt[] = Array.from({ length: 24 }, (_, k) => [c[0] + Math.cos((Math.PI * 2 * k) / 24) * 32, c[1] + Math.sin((Math.PI * 2 * k) / 24) * 15] as Pt);
        d.poly(ring, { role: 'accent', stroke: 2.5, at: 2.4 });
        d.text([160, 196], bi(`highest sales: ${DAYS[BEST_DAY]?.en} (${DAY_TOTALS[BEST_DAY]})`, `सबसे अधिक बिक्री: ${DAYS[BEST_DAY]?.hi} (${DAY_TOTALS[BEST_DAY]})`), { size: 14, role: 'accent', at: 2.8 });
      },
      ['day', 'total', 'compare'],
      askAt(
        bi('Which day had the highest total sales?', 'किस दिन कुल बिक्री सबसे अधिक हुई?'),
        DAYS[BEST_DAY] ?? same(''),
        [DAYS[0] ?? same(''), DAYS[2] ?? same('')],
        1,
        bi(`Day 1: ${DAY_TOTALS[0]}, Day 2: ${DAY_TOTALS[1]}, Day 3: ${DAY_TOTALS[2]}.`, `दिन 1: ${DAY_TOTALS[0]}, दिन 2: ${DAY_TOTALS[1]}, दिन 3: ${DAY_TOTALS[2]}।`),
      ),
    ),
  ],
};

const sections: Section[] = [
  { id: 'subjects', title: bi('Favourite subjects', 'सबसे प्रिय विषय'), ref: '14' },
  { id: 'golas', title: bi('Colourful golas', 'रंगीन गोले'), ref: '14' },
  { id: 'games', title: bi('Chess or cricket', 'शतरंज या क्रिकेट'), ref: '14' },
  { id: 'mela', title: bi('Bal Mela', 'बाल मेला'), ref: '14' },
];

export const CHAPTER_14: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 14,
  topicId: 'class4.maths.14',
  title: chapterTitle(4, 'maths', 14),
  sections,
  lessons: [twoQuestions, tallyLesson, tableLesson, golasLesson, chessLesson, melaLesson],
};
