/**
 * Picture lessons for Class 1 Maths, chapter 3: Mango Treat (Numbers 1 to 9) (स्वादिष्ट आम (1 से 9 तक की
 * संख्याएँ)). Book: Joyful Mathematics, aejm103.pdf / ahjm103.pdf.
 *
 * Counting on by one (birds join a squirrel at a mango), fingers and dots, more, less and the same (the drawing
 * day), numerals 1 to 9, order and missing numbers, and counting groups. Our own sentences and drawings; numbers
 * come from the constants in pictures3.ts.
 */
import { bi, JAMUN, pickNumber, pickWord } from '@/lineart/gen/class1/maths/kit';
import {
  BIGGEST_OF,
  birdsFingersPicture,
  countMatchPicture,
  COUNT_MATCH,
  countPicture,
  CUPS,
  cupsSpoonsPicture,
  DRAWING_DAY,
  FRUIT_GROUPS,
  fruitGroupsPicture,
  fingersDotsPicture,
  JAMUNS,
  MANGO_EATERS,
  mangoPicture,
  MISSING_ROWS,
  numeralsPicture,
  oneMoreStrip,
  SAPTARSHI,
  saptarshiPicture,
  sharePicture,
  SPOONS,
  stonesPicture,
  towersPicture,
  twoWaysPicture,
} from '@/lineart/gen/class1/maths/pictures3';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

const NUMBER_TERM = ['', '1 one', '2 two', '3 three', '4 four', '5 five', '6 six', '7 seven', '8 eight', '9 nine'];
const numberTerm = (n: number): string[] => (NUMBER_TERM[n] ? [NUMBER_TERM[n] ?? ''] : []);

const ONE_MORE_FROM = 6;
const BIGGEST = Math.max(...BIGGEST_OF);
const [rowA, , rowC] = MISSING_ROWS;
const stars = SAPTARSHI.length;
const [apples, bananas, mangoes] = FRUIT_GROUPS;

const mango: Lesson = {
  id: 'c1-maths-ch3-mango',
  section: 'count',
  title: bi('One more joins', 'एक और आता है'),
  steps: [
    step('one', bi('A squirrel eats a mango. Count: 1.', 'एक गिलहरी आम खा रही है। गिनो: 1।'), d => mangoPicture(d, 1, { before: 0, numbers: true }), ['squirrel', 'mango', ...numberTerm(1)]),
    step(
      'two',
      bi('One bird joins. Now 2 are eating.', 'एक पक्षी आता है। अब 2 खा रहे हैं।'),
      d => mangoPicture(d, 2, { before: 1, numbers: true }),
      ['birds', ...numberTerm(2)],
      pickNumber(bi('How many are eating now?', 'अब कितने खा रहे हैं?'), [1, 2, 3], 2, bi('The squirrel and 1 bird: 2.', 'गिलहरी और 1 पक्षी: 2।')),
    ),
    step('five', bi('One more joins, and one more. Now 5 are eating.', 'एक और आता है, फिर एक और। अब 5 खा रहे हैं।'), d => mangoPicture(d, 5, { before: 2, numbers: true }), ['birds', ...numberTerm(5)]),
    step(
      'nine',
      bi(`At the end, ${MANGO_EATERS} eat the mango.`, `अंत में ${MANGO_EATERS} पशु-पक्षी आम खाते हैं।`),
      d => mangoPicture(d, MANGO_EATERS, { before: 5, numbers: true }),
      ['mango', ...numberTerm(MANGO_EATERS)],
      pickNumber(
        bi('How many ate the mango at the end?', 'अंत में कितनों ने आम खाया?'),
        [MANGO_EATERS - 1, MANGO_EATERS, MANGO_EATERS + 1],
        MANGO_EATERS,
        bi(`1 squirrel and ${MANGO_EATERS - 1} birds: ${MANGO_EATERS}.`, `1 गिलहरी और ${MANGO_EATERS - 1} पक्षी: ${MANGO_EATERS}।`),
      ),
    ),
    step(
      'one-more',
      bi(`Each time, 1 more. 1 more than ${ONE_MORE_FROM} is ${ONE_MORE_FROM + 1}.`, `हर बार 1 और। ${ONE_MORE_FROM} से 1 अधिक ${ONE_MORE_FROM + 1} है।`),
      d => oneMoreStrip(d, { ring: ONE_MORE_FROM }),
      ['more', 'number'],
      pickNumber(
        bi(`What is 1 more than ${ONE_MORE_FROM}?`, `${ONE_MORE_FROM} से 1 अधिक कितना है?`),
        [ONE_MORE_FROM, ONE_MORE_FROM + 1, ONE_MORE_FROM + 2],
        ONE_MORE_FROM + 1,
        bi(`Hop 1 step on from ${ONE_MORE_FROM}: ${ONE_MORE_FROM + 1}.`, `${ONE_MORE_FROM} से 1 कदम आगे: ${ONE_MORE_FROM + 1}।`),
      ),
    ),
  ],
};

const fingers: Lesson = {
  id: 'c1-maths-ch3-fingers',
  section: 'count',
  title: bi('Fingers and dots', 'उँगलियाँ और बिंदु'),
  steps: [
    step('birds', bi('3 birds. Show 3 fingers.', '3 पक्षी। 3 उँगलियाँ दिखाओ।'), d => birdsFingersPicture(d, 3), ['birds', 'hand', ...numberTerm(3)]),
    step(
      'dots',
      bi('4 fingers and 4 dots. They match.', '4 उँगलियाँ और 4 बिंदु। ये मिलते हैं।'),
      d => fingersDotsPicture(d, 4),
      ['hand', 'dot', ...numberTerm(4)],
      pickNumber(bi('Count the dots. How many?', 'बिंदु गिनो। कितने हैं?'), [3, 4, 5], 4, bi('4 dots, one for each finger.', '4 बिंदु, हर उँगली के लिए एक।')),
    ),
    step(
      'two-ways',
      bi('Show 3 another way: 2 fingers on one hand, 1 on the other.', '3 को दूसरे तरीके से दिखाओ: एक हाथ पर 2, दूसरे पर 1।'),
      d => twoWaysPicture(d, 3, 2),
      ['hand', ...numberTerm(3)],
      pickNumber(bi('2 fingers and 1 finger. How many in all?', '2 उँगलियाँ और 1 उँगली। कुल कितनी?'), [2, 3, 4], 3, bi('Count them all: 1, 2, 3.', 'सब गिनो: 1, 2, 3।')),
    ),
  ],
};

const drawingDay: Lesson = {
  id: 'c1-maths-ch3-drawing-day',
  section: 'compare',
  title: bi('Enough for everyone?', 'क्या सबके लिए काफ़ी है?'),
  steps: [
    step(
      'papers',
      bi(
        `Drawing day on Ekta Diwas! ${DRAWING_DAY.children} children, ${DRAWING_DAY.papers} papers. Papers are more.`,
        `एकता दिवस पर चित्रकला! ${DRAWING_DAY.children} बच्चे, ${DRAWING_DAY.papers} काग़ज़। काग़ज़ अधिक हैं।`,
      ),
      d => sharePicture(d, 'papers'),
      ['child', 'paper', 'more'],
    ),
    step(
      'crayons',
      bi(`${DRAWING_DAY.crayons} crayons for ${DRAWING_DAY.children} children. One child has none. Crayons are less.`, `${DRAWING_DAY.children} बच्चों के लिए ${DRAWING_DAY.crayons} क्रेयॉन। एक बच्चे को नहीं मिला। क्रेयॉन कम हैं।`),
      d => sharePicture(d, 'crayons'),
      ['crayon', 'less than'],
      pickWord(
        bi('Crayons and children: which are less?', 'क्रेयॉन और बच्चे: कौन कम हैं?'),
        [bi('Crayons', 'क्रेयॉन'), bi('Children', 'बच्चे'), bi('They are the same', 'दोनों बराबर')],
        bi('Crayons', 'क्रेयॉन'),
        bi('One child is left without a crayon.', 'एक बच्चे को क्रेयॉन नहीं मिला।'),
      ),
    ),
    step(
      'pencils',
      bi(`${DRAWING_DAY.pencils} pencils for ${DRAWING_DAY.children} children. Each child gets one. They are the same.`, `${DRAWING_DAY.children} बच्चों के लिए ${DRAWING_DAY.pencils} पेंसिलें। सबको एक मिली। ये बराबर हैं।`),
      d => sharePicture(d, 'pencils'),
      ['pencil', 'same', 'equal'],
      pickWord(
        bi('Pencils and children: what is true?', 'पेंसिलें और बच्चे: क्या सही है?'),
        [bi('More pencils', 'पेंसिलें अधिक'), bi('Same number', 'बराबर संख्या'), bi('Less pencils', 'पेंसिलें कम')],
        bi('Same number', 'बराबर संख्या'),
        bi('Every child has one pencil, and none is left.', 'हर बच्चे के पास एक पेंसिल है, कोई नहीं बची।'),
      ),
    ),
  ],
};

const numbers: Lesson = {
  id: 'c1-maths-ch3-numbers',
  section: 'numbers',
  title: bi('Numbers 1 to 9', '1 से 9 तक की संख्याएँ'),
  steps: [
    step('numerals', bi('Numbers 1 to 9. Each card has that many dots.', '1 से 9 तक की संख्याएँ। हर कार्ड पर उतने ही बिंदु हैं।'), d => numeralsPicture(d), ['number', 'dot']),
    step(
      'saptarshi',
      bi(`These stars are the Saptarshi. Count them: ${stars}.`, `ये तारे सप्तर्षि हैं। गिनो: ${stars}।`),
      d => saptarshiPicture(d, { numbers: true }),
      ['star', ...numberTerm(stars)],
      pickNumber(bi('How many stars are in the Saptarshi?', 'सप्तर्षि में कितने तारे हैं?'), [stars - 1, stars, stars + 1], stars, bi('Count each star once: 7.', 'हर तारा एक बार गिनो: 7।')),
    ),
    step(
      'count-match',
      bi(`Count each row: ${COUNT_MATCH.lotus} lotus flowers, ${COUNT_MATCH.elephant} elephants, ${COUNT_MATCH.house} houses.`, `हर पंक्ति गिनो: ${COUNT_MATCH.lotus} कमल, ${COUNT_MATCH.elephant} हाथी, ${COUNT_MATCH.house} घर।`),
      d => countMatchPicture(d, { numbers: true }),
      ['lotus', 'elephant', 'house home'],
      pickNumber(
        bi('How many elephants are there?', 'कितने हाथी हैं?'),
        [COUNT_MATCH.house, COUNT_MATCH.elephant, COUNT_MATCH.lotus],
        COUNT_MATCH.elephant,
        bi(`Count the elephants: ${COUNT_MATCH.elephant}.`, `हाथी गिनो: ${COUNT_MATCH.elephant}।`),
      ),
    ),
  ],
};

const rowAText = (rowA?.row ?? []).map(v => (v === null ? '?' : String(v))).join(', ');
const rowCText = (rowC?.row ?? []).map(v => (v === null ? '?' : String(v))).join(', ');
const rowCAnswer = (rowC?.answers ?? []).join(', ');

const order: Lesson = {
  id: 'c1-maths-ch3-order',
  section: 'order',
  title: bi('What comes next?', 'आगे क्या आता है?'),
  steps: [
    step(
      'missing-a',
      bi(`A cat hid some numbers: ${rowAText}. Find them.`, `बिल्ली ने कुछ संख्याएँ छिपा दीं: ${rowAText}। ढूँढ़ो।`),
      d => stonesPicture(d, rowA?.row ?? [], rowA?.answers ?? [], { reveal: true }),
      ['missing', 'number', 'next'],
      pickNumber(bi('Which number comes just after 6?', '6 के ठीक बाद कौन-सी संख्या आती है?'), [5, 7, 8], 7, bi('After 6 comes 7, then 8.', '6 के बाद 7 आता है, फिर 8।')),
    ),
    step(
      'missing-c',
      bi(`${rowCText}. The missing numbers are ${rowCAnswer}.`, `${rowCText}। छूटी संख्याएँ ${rowCAnswer} हैं।`),
      d => stonesPicture(d, rowC?.row ?? [], rowC?.answers ?? [], { reveal: true }),
      ['missing', 'order'],
      pickWord(
        bi(`What is missing? ${rowCText}`, `क्या छूट गया? ${rowCText}`),
        [bi('6, 8, 7', '6, 8, 7'), bi(rowCAnswer, rowCAnswer), bi('7, 8, 9', '7, 8, 9')],
        bi(rowCAnswer, rowCAnswer),
        bi('Count on from 5: 6, 7, 8, then 9.', '5 से आगे गिनो: 6, 7, 8, फिर 9।'),
      ),
    ),
    step(
      'biggest',
      bi(`${BIGGEST_OF.join(', ')}: which is the biggest? ${BIGGEST} has the tallest tower.`, `${BIGGEST_OF.join(', ')}: सबसे बड़ी कौन-सी है? ${BIGGEST} की मीनार सबसे ऊँची है।`),
      d => towersPicture(d, BIGGEST_OF, { ringBiggest: true }),
      ['big', 'number'],
      pickNumber(bi(`Which is the biggest: ${BIGGEST_OF.join(', ')}?`, `सबसे बड़ी संख्या कौन-सी है: ${BIGGEST_OF.join(', ')}?`), [8, BIGGEST, 4], BIGGEST, bi(`${BIGGEST} is more than 8, 4 and 3.`, `${BIGGEST}, 8, 4 और 3 से बड़ी है।`)),
    ),
  ],
};

const countCompare: Lesson = {
  id: 'c1-maths-ch3-count-compare',
  section: 'groups',
  title: bi('Count and compare', 'गिनो और तुलना करो'),
  steps: [
    step(
      'jamuns',
      bi(`Count the jamuns: ${JAMUNS}.`, `जामुन गिनो: ${JAMUNS}।`),
      d => countPicture(d, JAMUN, JAMUNS, { numbers: true, cols: 4 }),
      ['jamun', ...numberTerm(JAMUNS)],
      pickNumber(bi('How many jamuns are there?', 'कितने जामुन हैं?'), [JAMUNS - 1, JAMUNS, JAMUNS + 1], JAMUNS, bi(`Two rows of 4: ${JAMUNS}.`, `4-4 की दो पंक्तियाँ: ${JAMUNS}।`)),
    ),
    step(
      'two-groups',
      bi(`Which two groups make 8? ${apples?.n} apples and ${bananas?.n} bananas.`, `कौन-से दो समूह मिलकर 8 हैं? ${apples?.n} सेब और ${bananas?.n} केले।`),
      d => fruitGroupsPicture(d, { ring: [0, 1] }),
      ['apple', 'banana', 'group', ...numberTerm(8)],
      pickWord(
        bi('Which two groups make 8?', 'कौन-से दो समूह मिलकर 8 हैं?'),
        [bi('Apples and bananas', 'सेब और केले'), bi('Apples and mangoes', 'सेब और आम'), bi('Bananas and mangoes', 'केले और आम')],
        bi('Apples and bananas', 'सेब और केले'),
        bi(
          `${apples?.n} and ${bananas?.n} make 8. ${apples?.n} and ${mangoes?.n} make ${(apples?.n ?? 0) + (mangoes?.n ?? 0)}.`,
          `${apples?.n} और ${bananas?.n} मिलकर 8। ${apples?.n} और ${mangoes?.n} मिलकर ${(apples?.n ?? 0) + (mangoes?.n ?? 0)}।`,
        ),
      ),
    ),
    step(
      'cups',
      bi('One spoon for each cup. One cup gets no spoon. Spoons are less.', 'हर कप के लिए एक चम्मच। एक कप को चम्मच नहीं मिला। चम्मच कम हैं।'),
      d => cupsSpoonsPicture(d),
      ['cup', 'spoon', 'less than'],
      pickWord(
        bi('Which are less: cups or spoons?', 'कौन कम हैं: कप या चम्मच?'),
        [bi('Cups', 'कप'), bi('Spoons', 'चम्मच')],
        bi('Spoons', 'चम्मच'),
        bi(`${SPOONS} spoons and ${CUPS} cups. ${SPOONS} is less than ${CUPS}.`, `${SPOONS} चम्मच और ${CUPS} कप। ${SPOONS}, ${CUPS} से कम है।`),
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 3,
  topicId: 'class1.maths.3',
  title: chapterTitle(1, 'maths', 3),
  sections: [
    { id: 'count', title: bi('Count one more', 'एक और गिनो'), ref: '3' },
    { id: 'compare', title: bi('More, less, same', 'अधिक, कम, बराबर'), ref: '3' },
    { id: 'numbers', title: bi('Numbers 1 to 9', '1 से 9 तक की संख्याएँ'), ref: '3' },
    { id: 'order', title: bi('Order', 'क्रम'), ref: '3' },
    { id: 'groups', title: bi('Count groups', 'समूह गिनो'), ref: '3' },
  ],
  lessons: [mango, fingers, drawingDay, numbers, order, countCompare],
};
