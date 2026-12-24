/**
 * Chapter games for Class 1 Maths, chapter 9: Utsav (Patterns) (उत्सव (पैटर्न)).
 * Book: Joyful Mathematics, aejm109.pdf / ahjm109.pdf.
 *
 * What comes next in a repeating row, the hidden number in a number pattern, the next number of a pattern, counting
 * on and back in order, and true or false. Every answer comes from the pattern rule.
 */
import { bi, picture } from '@/chapterGames/build';
import { numberQuiz, wordQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { ITEM_WORDS, itemAt, numberPatternPicture, patternRow, patternValues, type Item, type NumberPattern } from '@/lineart/gen/class1/maths/pictures9';

/** Repeating rows for "what comes next" and how many items are shown before the gap. */
export const NEXT_ROUNDS: readonly { unit: readonly Item[]; shown: number }[] = [
  { unit: ['flower', 'leaf'], shown: 5 },
  { unit: ['candle', 'candle', 'diya'], shown: 4 },
  { unit: ['square', 'triangle', 'triangle'], shown: 6 },
  { unit: ['down', 'up'], shown: 5 },
  { unit: ['bead', 'star', 'star'], shown: 5 },
  { unit: ['stamp', 'clap'], shown: 4 },
];

/** Number patterns with one hidden place. */
export const GAP_ROUNDS: readonly NumberPattern[] = [
  { holder: 'flags', start: 2, jump: 2, length: 7, hidden: [3] },
  { holder: 'caterpillar', start: 30, jump: -1, length: 7, hidden: [4] },
  { holder: 'train', start: 20, jump: 10, length: 6, hidden: [2] },
  { holder: 'pads', start: 5, jump: 5, length: 6, hidden: [4] },
  { holder: 'flowers', start: 1, jump: 3, length: 7, hidden: [5] },
];

/** "Next number" matches: the first three numbers of a pattern. */
export const NEXT_NUMBER_ROUNDS: readonly (readonly (readonly [number, number])[])[] = [
  [
    [1, 2],
    [10, 10],
    [22, -1],
  ],
  [
    [5, 5],
    [11, 11],
    [2, 3],
    [20, -2],
  ],
  [
    [3, 2],
    [50, 10],
    [9, -1],
  ],
  [
    [10, 5],
    [4, 4],
    [40, -10],
    [1, 1],
  ],
  [
    [6, 3],
    [15, -1],
    [12, 2],
  ],
];

/** Order rounds: count on or back, written in pattern order. */
export const ORDER_ROUNDS: readonly NumberPattern[] = [
  { holder: 'flags', start: 1, jump: 2, length: 4, hidden: [] },
  { holder: 'caterpillar', start: 25, jump: -1, length: 4, hidden: [] },
  { holder: 'train', start: 30, jump: 10, length: 4, hidden: [] },
  { holder: 'pads', start: 15, jump: 5, length: 4, hidden: [] },
  { holder: 'beads', start: 22, jump: 11, length: 3, hidden: [] },
];

/** True-or-false claims about what comes next; the truth is worked out from the unit. */
export const CLAIMS: readonly { unit: readonly Item[]; shown: number; claim: Item }[] = [
  { unit: ['stone', 'stick'], shown: 4, claim: 'stone' },
  { unit: ['leaf', 'leaf', 'flower'], shown: 5, claim: 'leaf' },
  { unit: ['triangle', 'square'], shown: 5, claim: 'square' },
  { unit: ['up', 'right', 'down'], shown: 4, claim: 'right' },
  { unit: ['clap', 'clap', 'stamp'], shown: 3, claim: 'stamp' },
];

const first3 = ([start, jump]: readonly [number, number]): number[] => [start, start + jump, start + 2 * jump];
const nextOf = ([start, jump]: readonly [number, number]): number => start + 3 * jump;
const rowText = (unit: readonly Item[], shown: number, lang: 'en' | 'hi'): string =>
  Array.from({ length: shown }, (_, i) => (lang === 'en' ? ITEM_WORDS[itemAt(unit, i)].en.toLowerCase() : ITEM_WORDS[itemAt(unit, i)].hi)).join(', ');

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 9,
  topicId: 'class1.maths.9',
  games: [
    {
      id: 'c1-maths-ch9-whats-next',
      kind: 'quiz',
      title: bi('What comes next?', 'आगे क्या आएगा?'),
      intro: bi('Find the part that repeats. What fills the gap?', 'दोहराने वाला हिस्सा ढूँढ़ो। खाली जगह में क्या आएगा?'),
      rounds: NEXT_ROUNDS.map(({ unit, shown }) => {
        const right = itemAt(unit, shown);
        const options = [...new Set(unit)].sort().map(i => ITEM_WORDS[i]);
        return wordQuiz(
          bi('What comes next?', 'आगे क्या आएगा?'),
          options,
          ITEM_WORDS[right],
          bi(`The part ${unit.map(i => ITEM_WORDS[i].en.toLowerCase()).join(', ')} repeats.`, `${unit.map(i => ITEM_WORDS[i].hi).join(', ')} दोहराता है।`),
          picture(d => patternRow(d, unit, shown, 8)),
        );
      }),
    },
    {
      id: 'c1-maths-ch9-hidden-number',
      kind: 'quiz',
      title: bi('The hidden number', 'छिपी संख्या'),
      intro: bi('Find the jump between numbers. Which number is hidden?', 'संख्याओं के बीच की छलाँग ढूँढ़ो। कौन-सी संख्या छिपी है?'),
      rounds: GAP_ROUNDS.map(p => {
        const truth = patternValues(p);
        const gap = p.hidden[0] ?? 0;
        const right = truth[gap] ?? 0;
        const options = [right - p.jump, right, right + p.jump].sort((a, b) => a - b);
        const before = truth[gap - 1] ?? 0;
        return numberQuiz(
          bi('Which number is hidden?', 'कौन-सी संख्या छिपी है?'),
          right,
          options,
          p.jump > 0 ? bi(`${before} and ${p.jump} more is ${right}.`, `${before} और ${p.jump} = ${right}।`) : bi(`${before} take away ${-p.jump} is ${right}.`, `${before} में से ${-p.jump} कम = ${right}।`),
          picture(d => numberPatternPicture(d, p.holder, truth.map((v, i) => (i === gap ? null : v)), truth)),
        );
      }),
    },
    {
      id: 'c1-maths-ch9-next-number',
      kind: 'match',
      title: bi('Next number', 'अगली संख्या'),
      intro: bi('Join each pattern to the number that comes next.', 'हर पैटर्न को उसकी अगली संख्या से मिलाओ।'),
      rounds: NEXT_NUMBER_ROUNDS.map(r => ({
        prompt: bi('What comes next?', 'आगे क्या आएगा?'),
        pairs: r.map(p => ({ left: bi(first3(p).join(', '), first3(p).join(', ')), right: bi(String(nextOf(p)), String(nextOf(p))) })),
        why: bi(r.map(p => `${first3(p).join(', ')}, ${nextOf(p)}`).join('; ') + '.', r.map(p => `${first3(p).join(', ')}, ${nextOf(p)}`).join('; ') + '।'),
      })),
    },
    {
      id: 'c1-maths-ch9-order',
      kind: 'order',
      title: bi('Put the pattern in order', 'पैटर्न को क्रम में रखो'),
      intro: bi('Some count up, some count back. Find the first one.', 'कुछ आगे गिनते हैं, कुछ पीछे। पहली संख्या ढूँढ़ो।'),
      rounds: ORDER_ROUNDS.map(p => {
        const values = patternValues(p);
        return {
          prompt: p.jump > 0 ? bi(`Count on in jumps of ${p.jump}.`, `${p.jump} की छलाँग से आगे गिनो।`) : bi(`Count back in jumps of ${-p.jump}.`, `${-p.jump} की छलाँग से पीछे गिनो।`),
          items: values.map(v => bi(String(v), String(v))),
          why: bi(values.join(', ') + '.', values.join(', ') + '।'),
        };
      }),
    },
    {
      id: 'c1-maths-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या ग़लत?'),
      intro: bi('Read the pattern. Is the next one right?', 'पैटर्न पढ़ो। क्या अगला सही है?'),
      rounds: CLAIMS.map(({ unit, shown, claim }) => {
        const right = itemAt(unit, shown);
        return {
          statement: bi(`${rowText(unit, shown, 'en')}. Next: ${ITEM_WORDS[claim].en.toLowerCase()}.`, `${rowText(unit, shown, 'hi')}। अगला: ${ITEM_WORDS[claim].hi}।`),
          isTrue: right === claim,
          why: right === claim ? bi(`Yes, ${ITEM_WORDS[right].en.toLowerCase()} comes next.`, `हाँ, आगे ${ITEM_WORDS[right].hi} आएगा।`) : bi(`No, ${ITEM_WORDS[right].en.toLowerCase()} comes next.`, `नहीं, आगे ${ITEM_WORDS[right].hi} आएगा।`),
        };
      }),
    },
  ],
};
