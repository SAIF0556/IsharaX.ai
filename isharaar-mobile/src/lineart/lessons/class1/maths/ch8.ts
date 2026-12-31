/**
 * Picture lessons for Class 1 Maths, chapter 8: Fun with Numbers (Numbers 21 to 99) (संख्याओं के साथ खेल (21 से 99
 * तक की संख्याएँ)). Book: Joyful Mathematics, aejm108.pdf / ahjm108.pdf.
 *
 * Numbers to 99 as groups of 10 and some more: Simran's boxes of 10 oranges, garlands of 10 flowers, bundles of 10
 * neem sticks; missing milestones; gaps on a number board; and counting a Warli dance. Our own sentences and drawings.
 */
import { bi, pickNumber } from '@/lineart/gen/class1/maths/kit';
import { boardPicture, groupsSentence, milestonesPicture, numberName, tensOnesPicture, warliPicture } from '@/lineart/gen/class1/maths/pictures8';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book's numbers (Simran's 23 oranges, the board rows 41 to 60, top row first) and our own for the rest. */
export const CH8 = {
  simran: 23,
  boxes: [27, 30],
  garlands: [34, 39, 40],
  bundles: [45, 49, 50],
  big: [53, 68, 99],
  stones: { start: 34, gaps: [36, 38] },
  stones2: { start: 41, gaps: [43, 45] },
  board: { rows: [51, 41], gaps: [44, 46, 47, 49, 55, 57, 60] },
  dancers: 10,
  huts: 3,
} as const;

/** Three numbers in a row around `n` (never below 1); `v` moves where `n` sits. */
const nearNumbers = (n: number, v = 0, min = 1, max = 100): number[] => {
  const lo = Math.min(max - 2, Math.max(min, n - ([1, 0, 2][v % 3] ?? 1)));
  return [lo, lo + 1, lo + 2];
};

const tens = (n: number): number => Math.floor(n / 10);
const ones = (n: number): number => n % 10;
const swapped = (n: number): number => ones(n) * 10 + tens(n);
/** Number options for a groups-of-10 check: the answer, its digits swapped (a common slip) and one more. */
const groupOptions = (n: number): number[] => {
  const s = swapped(n);
  const opts = s !== n && s > 0 ? [n, s, n + 1] : nearNumbers(n, 0, 1, 100);
  return [...new Set(opts)].sort((a, b) => a - b);
};

const [b27, b30] = CH8.boxes;
const [g34, g39, g40] = CH8.garlands;
const [s45, s49, s50] = CH8.bundles;
const [n53, n68, n99] = CH8.big;

const boxes: Lesson = {
  id: 'c1-maths-ch8-boxes',
  section: 'to50',
  title: bi('Boxes of 10 oranges', '10 संतरों के डिब्बे'),
  steps: [
    step(
      'simran',
      bi(`Simran packs oranges. Each box holds 10. 2 full boxes and 3 more make ${CH8.simran}.`, `सिमरन संतरे रखती है। हर डिब्बे में 10 आते हैं। 2 भरे डिब्बे और 3 और: ${CH8.simran}।`),
      d => tensOnesPicture(d, CH8.simran, 'box', { label: true }),
      ['orange', 'box', '10 ten'],
      pickNumber(bi('How many oranges are there?', 'कितने संतरे हैं?'), groupOptions(CH8.simran), CH8.simran, bi('10, 20, then 21, 22, 23.', '10, 20, फिर 21, 22, 23।')),
    ),
    step(
      'twenty-seven',
      bi(`2 boxes and 7 more oranges: ${b27}.`, `2 डिब्बे और 7 संतरे: ${b27}।`),
      d => tensOnesPicture(d, b27, 'box', { label: true }),
      ['orange', 'box'],
      pickNumber(bi('How many oranges?', 'कितने संतरे?'), groupOptions(b27), b27, bi(`Count on from 20: 21 to 27.`, `20 से आगे गिनो: 21 से 27।`)),
    ),
    step(
      'thirty',
      bi(`3 full boxes and nothing more: ${b30}, ${numberName(b30).en.toLowerCase()}.`, `3 भरे डिब्बे, और कुछ नहीं: ${b30}, ${numberName(b30).hi}।`),
      d => tensOnesPicture(d, b30, 'box', { label: true }),
      ['30 thirty', 'box'],
    ),
  ],
};

const garlands: Lesson = {
  id: 'c1-maths-ch8-garlands',
  section: 'to50',
  title: bi('Garlands of 10 flowers', '10 फूलों की माला'),
  steps: [
    step(
      'thirty-four',
      bi(`Each garland has 10 flowers. 3 garlands and 4 flowers make ${g34}.`, `हर माला में 10 फूल हैं। 3 माला और 4 फूल: ${g34}।`),
      d => tensOnesPicture(d, g34, 'garland', { label: true }),
      ['garland', 'flower'],
    ),
    step(
      'thirty-nine',
      bi('Count the garlands, then the flowers.', 'पहले माला गिनो, फिर फूल।'),
      d => tensOnesPicture(d, g39, 'garland', { label: true }),
      ['garland', 'flower', 'number'],
      pickNumber(bi('How many flowers?', 'कितने फूल?'), groupOptions(g39), g39, groupsSentence(g39, 'garland')),
    ),
    step(
      'forty',
      bi(`1 more flower makes a new garland. 4 garlands: ${g40}.`, `1 और फूल से नई माला बनती है। 4 माला: ${g40}।`),
      d => tensOnesPicture(d, g40, 'garland', { label: true }),
      ['garland', 'next'],
      pickNumber(bi(`What comes just after ${g39}?`, `${g39} के ठीक बाद कौन-सी संख्या आती है?`), [g39 - 1, g40, g39 + 10], g40, bi(`${g39} and 1 more is ${g40}.`, `${g39} और 1 = ${g40}।`)),
    ),
  ],
};

const bundles: Lesson = {
  id: 'c1-maths-ch8-bundles',
  section: 'to50',
  title: bi('Bundles of 10 neem sticks', 'नीम की दातुन के गट्ठर'),
  steps: [
    step(
      'forty-five',
      bi(`Neem sticks are tied in bundles of 10. 4 bundles and 5 sticks: ${s45}.`, `नीम की दातुन 10-10 के गट्ठर में बँधी हैं। 4 गट्ठर और 5 दातुन: ${s45}।`),
      d => tensOnesPicture(d, s45, 'bundle', { label: true }),
      ['stick'],
    ),
    step(
      'forty-nine',
      bi('How many neem sticks are there?', 'कितनी दातुन हैं?'),
      d => tensOnesPicture(d, s49, 'bundle', { label: true }),
      ['stick', 'number'],
      pickNumber(bi('How many sticks?', 'कितनी दातुन?'), groupOptions(s49), s49, groupsSentence(s49, 'bundle')),
    ),
    step(
      'fifty',
      bi(`5 bundles make ${s50}, ${numberName(s50).en.toLowerCase()}.`, `5 गट्ठर = ${s50}, ${numberName(s50).hi}।`),
      d => tensOnesPicture(d, s50, 'bundle', { label: true }),
      ['50 fifty'],
    ),
  ],
};

const stones: Lesson = {
  id: 'c1-maths-ch8-milestones',
  section: 'to50',
  title: bi('Missing milestones', 'छूटे हुए मील के पत्थर'),
  steps: [
    step(
      'first',
      bi('Milestones count up along the road. Some numbers are missing.', 'सड़क पर मील के पत्थर बढ़ते जाते हैं। कुछ संख्याएँ छूटी हैं।'),
      d => milestonesPicture(d, CH8.stones.start, 6, CH8.stones.gaps),
      ['road', 'missing', 'number'],
      pickNumber(
        bi(`What comes between ${CH8.stones.gaps[0] - 1} and ${CH8.stones.gaps[0] + 1}?`, `${CH8.stones.gaps[0] - 1} और ${CH8.stones.gaps[0] + 1} के बीच क्या आता है?`),
        nearNumbers(CH8.stones.gaps[0], 1, 1, 100),
        CH8.stones.gaps[0],
        bi(`${CH8.stones.gaps[0] - 1}, ${CH8.stones.gaps[0]}, ${CH8.stones.gaps[0] + 1}.`, `${CH8.stones.gaps[0] - 1}, ${CH8.stones.gaps[0]}, ${CH8.stones.gaps[0] + 1}।`),
      ),
    ),
    step(
      'second',
      bi('Count on from the first stone to find each gap.', 'पहले पत्थर से आगे गिनकर हर खाली जगह भरो।'),
      d => milestonesPicture(d, CH8.stones2.start, 6, CH8.stones2.gaps),
      ['missing', 'next'],
      pickNumber(
        bi(`What comes just after ${CH8.stones2.gaps[1] - 1}?`, `${CH8.stones2.gaps[1] - 1} के ठीक बाद क्या आता है?`),
        nearNumbers(CH8.stones2.gaps[1], 2, 1, 100),
        CH8.stones2.gaps[1],
        bi(`${CH8.stones2.gaps[1] - 1} and 1 more is ${CH8.stones2.gaps[1]}.`, `${CH8.stones2.gaps[1] - 1} और 1 = ${CH8.stones2.gaps[1]}।`),
      ),
    ),
  ],
};

const big: Lesson = {
  id: 'c1-maths-ch8-to-99',
  section: 'to99',
  title: bi('Numbers up to 99', '99 तक की संख्याएँ'),
  steps: [
    step(
      'fifty-three',
      bi(`5 bundles and 3 sticks: ${n53}.`, `5 गट्ठर और 3 दातुन: ${n53}।`),
      d => tensOnesPicture(d, n53, 'bundle', { label: true }),
      ['stick', 'number'],
      pickNumber(bi('How many sticks?', 'कितनी दातुन?'), groupOptions(n53), n53, bi(`5 bundles make 50. 3 more make ${n53}.`, `5 गट्ठर = 50। 3 और = ${n53}।`)),
    ),
    step(
      'sixty-eight',
      bi(`6 bundles and 8 sticks: ${n68}. Not ${swapped(n68)}!`, `6 गट्ठर और 8 दातुन: ${n68}। ${swapped(n68)} नहीं!`),
      d => tensOnesPicture(d, n68, 'bundle', { label: true }),
      ['stick', 'number'],
      pickNumber(bi('How many sticks?', 'कितनी दातुन?'), groupOptions(n68), n68, bi(`The bundles come first: 6 bundles is 60, then 8.`, `गट्ठर पहले: 6 गट्ठर = 60, फिर 8।`)),
    ),
    step(
      'ninety-nine',
      bi(`9 bundles and 9 sticks: ${n99}. One more stick makes 10 bundles: 100.`, `9 गट्ठर और 9 दातुन: ${n99}। 1 और से 10 गट्ठर: 100।`),
      d => tensOnesPicture(d, n99, 'bundle', { label: true }),
      ['100 hundred', 'more'],
      pickNumber(bi(`What comes just after ${n99}?`, `${n99} के ठीक बाद क्या आता है?`), [90, 98, 100], 100, bi(`${n99} and 1 more is 100.`, `${n99} और 1 = 100।`)),
    ),
  ],
};

const boardRow = CH8.board.rows[0];
const board: Lesson = {
  id: 'c1-maths-ch8-board',
  section: 'to99',
  title: bi('Fill the game board', 'खेल का बोर्ड भरो'),
  steps: [
    step(
      'rows',
      bi(`On this board the numbers go one way, then come back the other way.`, 'इस बोर्ड पर संख्याएँ एक ओर जाती हैं, फिर उल्टी ओर लौटती हैं।'),
      d => boardPicture(d, CH8.board.rows, CH8.board.gaps),
      ['game', 'snake', 'ladder', 'missing'],
      pickNumber(
        bi(`Which number comes after ${boardRow + 8} on the board?`, `बोर्ड पर ${boardRow + 8} के बाद कौन-सी संख्या है?`),
        [boardRow + 7, boardRow + 9, boardRow + 18],
        boardRow + 9,
        bi(`${boardRow + 8}, then ${boardRow + 9}. The row ends at ${boardRow + 9}.`, `${boardRow + 8}, फिर ${boardRow + 9}। पंक्ति ${boardRow + 9} पर ख़त्म होती है।`),
      ),
    ),
    step(
      'turn',
      bi(`After ${boardRow - 1}, go up one row. ${boardRow} sits just above ${boardRow - 1}.`, `${boardRow - 1} के बाद एक पंक्ति ऊपर जाओ। ${boardRow}, ${boardRow - 1} के ठीक ऊपर है।`),
      d => boardPicture(d, CH8.board.rows, []),
      ['next', 'numbers'],
      pickNumber(
        bi(`Which number is just above ${boardRow - 1}?`, `${boardRow - 1} के ठीक ऊपर कौन-सी संख्या है?`),
        [boardRow - 10, boardRow, boardRow + 9],
        boardRow,
        bi(`${boardRow - 1} and 1 more is ${boardRow}. The board turns there.`, `${boardRow - 1} और 1 = ${boardRow}। बोर्ड वहीं मुड़ता है।`),
      ),
    ),
  ],
};

const warli: Lesson = {
  id: 'c1-maths-ch8-warli',
  section: 'to99',
  title: bi('Count in a Warli painting', 'वरली चित्र में गिनो'),
  steps: [
    step(
      'look',
      bi('Warli paintings come from Maharashtra. People are drawn with two triangles.', 'वरली चित्रकला महाराष्ट्र की है। लोग दो त्रिभुजों से बनते हैं।'),
      d => warliPicture(d, CH8.dancers, CH8.huts),
      ['maharashtra', 'triangle', 'people', 'dance'],
      pickNumber(bi('How many huts are there?', 'कितनी झोपड़ियाँ हैं?'), nearNumbers(CH8.huts, 1, 1), CH8.huts, bi(`Count the roofs: ${CH8.huts}.`, `छतें गिनो: ${CH8.huts}।`)),
    ),
    step(
      'dancers',
      bi(`They dance in a circle. Count them: ${CH8.dancers}.`, `वे गोले में नाचते हैं। गिनो: ${CH8.dancers}।`),
      d => warliPicture(d, CH8.dancers, CH8.huts, { count: true }),
      ['dance', 'circle', 'people'],
      pickNumber(bi('How many people are dancing?', 'कितने लोग नाच रहे हैं?'), nearNumbers(CH8.dancers, 2, 1), CH8.dancers, bi('Start at the top and go round once.', 'ऊपर से शुरू करो और एक बार घूमो।')),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 8,
  topicId: 'class1.maths.8',
  title: chapterTitle(1, 'maths', 8),
  sections: [
    { id: 'to50', title: bi('Numbers 21 to 50', '21 से 50 तक की संख्याएँ'), ref: '8' },
    { id: 'to99', title: bi('Numbers 51 to 99', '51 से 99 तक की संख्याएँ'), ref: '8' },
  ],
  lessons: [boxes, garlands, bundles, stones, big, board, warli],
};
