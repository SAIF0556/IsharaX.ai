/**
 * A complete, short chapter of games for the Classes 1 to 5 checks (and the worked example in
 * docs/chapter-games-authoring.md section 7): Class 3 Maths chapter 5, Fun with Shapes. Our own sentences, not the
 * book's. Test data only; the real chapter lives in src/chapterGames/class3/maths/ch5.ts.
 *
 * Written within the Class 1 and 2 limits (short text, at most 3 options, 4 pairs, 4 cards, 2 bins), so
 * `asClass(1, 2)` re-labels it as Class 1 Maths chapter 2 (shapes too) to test the strictest limits.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import { chapterIdPrefix, topicIdOf } from '@/lineart/lessons/subjects';

const circle = bi('Circle', 'वृत्त');
const square = bi('Square', 'वर्ग');
const triangle = bi('Triangle', 'त्रिभुज');

export const PRIMARY_FIXTURE: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 5,
  topicId: 'class3.maths.5',
  games: [
    {
      id: 'c3-maths-ch5-shape-quiz',
      kind: 'quiz',
      title: bi('Shape quiz', 'आकृति प्रश्नोत्तरी'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which shape is this?', 'यह कौन-सी आकृति है?'),
          options: [circle, square, triangle],
          answer: 0,
          why: bi('It is round. It has no corners.', 'यह गोल है। इसका कोई कोना नहीं।'),
          scene: picture(d => {
            d.circle([160, 110], 60);
          }),
        },
        {
          question: bi('How many corners does a triangle have?', 'त्रिभुज के कितने कोने होते हैं?'),
          options: [same('3'), same('4'), same('2')],
          answer: 0,
          why: bi('A triangle has 3 sides and 3 corners.', 'त्रिभुज की 3 भुजाएँ और 3 कोने होते हैं।'),
        },
        {
          question: bi('Which shape has 4 equal sides?', 'किस आकृति की 4 भुजाएँ बराबर होती हैं?'),
          options: [triangle, square, circle],
          answer: 1,
          why: bi('All 4 sides of a square are equal.', 'वर्ग की चारों भुजाएँ बराबर होती हैं।'),
        },
        {
          question: bi('Which one is round like a ball?', 'कौन-सी चीज़ गेंद जैसी गोल है?'),
          options: [bi('Orange', 'संतरा'), bi('Book', 'किताब'), bi('Brick', 'ईंट')],
          answer: 0,
          why: bi('An orange is round like a ball.', 'संतरा गेंद की तरह गोल है।'),
        },
        {
          question: bi('How many corners does a square have?', 'वर्ग के कितने कोने होते हैं?'),
          options: [same('3'), same('4'), same('5')],
          answer: 1,
          why: bi('A square has 4 corners.', 'वर्ग के 4 कोने होते हैं।'),
        },
      ],
    },
    {
      id: 'c3-maths-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: shapes', 'सही या गलत: आकृतियाँ'),
      rounds: [
        { statement: bi('A circle has corners.', 'वृत्त के कोने होते हैं।'), isTrue: false, why: bi('A circle is round. It has no corners.', 'वृत्त गोल है। उसका कोई कोना नहीं।') },
        { statement: bi('A triangle has 3 sides.', 'त्रिभुज की 3 भुजाएँ होती हैं।'), isTrue: true, why: bi('Count them: 1, 2, 3.', 'गिनो: 1, 2, 3।') },
        { statement: bi('A square has 5 corners.', 'वर्ग के 5 कोने होते हैं।'), isTrue: false, why: bi('A square has 4 corners.', 'वर्ग के 4 कोने होते हैं।') },
        { statement: bi('A wheel is round.', 'पहिया गोल होता है।'), isTrue: true, why: bi('A wheel is round, so it rolls.', 'पहिया गोल है, इसलिए लुढ़कता है।') },
        { statement: bi('A book has flat faces.', 'किताब की सतहें सपाट होती हैं।'), isTrue: true, why: bi('A book lies flat on a table.', 'किताब मेज़ पर सपाट रखी जाती है।') },
      ],
    },
    {
      id: 'c3-maths-ch5-match',
      kind: 'match',
      title: bi('Match the shapes', 'आकृतियाँ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the shape to its corners.', 'आकृति को उसके कोनों से मिलाओ।'),
          pairs: [
            { left: triangle, right: bi('3 corners', '3 कोने') },
            { left: square, right: bi('4 corners', '4 कोने') },
            { left: circle, right: bi('No corners', 'कोई कोना नहीं') },
          ],
          why: bi('Count the corners of each shape.', 'हर आकृति के कोने गिनो।'),
        },
        {
          prompt: bi('Match the thing to its shape.', 'चीज़ को उसकी आकृति से मिलाओ।'),
          pairs: [
            { left: bi('Wheel', 'पहिया'), right: circle },
            { left: bi('Window', 'खिड़की'), right: square },
            { left: bi('Samosa', 'समोसा'), right: triangle },
          ],
        },
        {
          prompt: bi('Match the thing to what it does.', 'चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Ball', 'गेंद'), right: bi('Rolls', 'लुढ़कती है') },
            { left: bi('Box', 'डिब्बा'), right: bi('Slides', 'खिसकता है') },
            { left: bi('Top', 'लट्टू'), right: bi('Spins', 'घूमता है') },
          ],
        },
        {
          prompt: bi('Match the shape to a thing like it.', 'आकृति को उस जैसी चीज़ से मिलाओ।'),
          pairs: [
            { left: circle, right: bi('Coin', 'सिक्का') },
            { left: square, right: bi('Carrom board', 'कैरम बोर्ड') },
            { left: triangle, right: bi('Tent', 'तंबू') },
          ],
        },
        {
          prompt: bi('Match each shape to its name.', 'हर आकृति को उसके नाम से मिलाओ।'),
          pairs: [
            { left: same('○'), right: circle },
            { left: same('△'), right: triangle },
            { left: same('□'), right: square },
          ],
        },
      ],
    },
    {
      id: 'c3-maths-ch5-sort',
      kind: 'sort',
      title: bi('Sort the things', 'चीज़ें बाँटो'),
      rounds: [
        {
          prompt: bi('Can it roll?', 'क्या यह लुढ़क सकता है?'),
          bins: [bi('Rolls', 'लुढ़कता है'), bi('Does not roll', 'नहीं लुढ़कता')],
          items: [
            { text: bi('Ball', 'गेंद'), bin: 0 },
            { text: bi('Book', 'किताब'), bin: 1 },
            { text: bi('Wheel', 'पहिया'), bin: 0 },
            { text: bi('Brick', 'ईंट'), bin: 1 },
          ],
          why: bi('Round things roll. Flat things do not.', 'गोल चीज़ें लुढ़कती हैं। सपाट चीज़ें नहीं।'),
        },
        {
          prompt: bi('Does it have corners?', 'क्या इसके कोने हैं?'),
          bins: [bi('Corners', 'कोने हैं'), bi('No corners', 'कोने नहीं')],
          items: [
            { text: square, bin: 0 },
            { text: circle, bin: 1 },
            { text: triangle, bin: 0 },
            { text: bi('Coin', 'सिक्का'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it round?', 'क्या यह गोल है?'),
          bins: [bi('Round', 'गोल'), bi('Not round', 'गोल नहीं')],
          items: [
            { text: bi('Orange', 'संतरा'), bin: 0 },
            { text: bi('Bangle', 'चूड़ी'), bin: 0 },
            { text: bi('Door', 'दरवाज़ा'), bin: 1 },
            { text: bi('Table', 'मेज़'), bin: 1 },
          ],
        },
        {
          prompt: bi('3 corners or 4 corners?', '3 कोने या 4 कोने?'),
          bins: [bi('3 corners', '3 कोने'), bi('4 corners', '4 कोने')],
          items: [
            { text: triangle, bin: 0 },
            { text: square, bin: 1 },
            { text: bi('Rectangle', 'आयत'), bin: 1 },
            { text: bi('Samosa', 'समोसा'), bin: 0 },
          ],
        },
        {
          prompt: bi('Big or small?', 'बड़ा या छोटा?'),
          bins: [bi('Big', 'बड़ा'), bi('Small', 'छोटा')],
          items: [
            { text: bi('Elephant', 'हाथी'), bin: 0 },
            { text: bi('Ant', 'चींटी'), bin: 1 },
            { text: bi('Bus', 'बस'), bin: 0 },
            { text: bi('Pea', 'मटर'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-maths-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Fewest corners first.', 'सबसे कम कोने पहले।'), items: [circle, triangle, square], why: bi('0, then 3, then 4 corners.', '0, फिर 3, फिर 4 कोने।') },
        { prompt: bi('Small to big.', 'छोटे से बड़ा।'), items: [bi('Ant', 'चींटी'), bi('Cat', 'बिल्ली'), bi('Elephant', 'हाथी')] },
        { prompt: bi('Count up.', 'गिनती करो।'), items: [same('1'), same('2'), same('3'), same('4')] },
        { prompt: bi('Short to tall.', 'छोटे से लंबा।'), items: [bi('Grass', 'घास'), bi('Bush', 'झाड़ी'), bi('Tree', 'पेड़')] },
        {
          prompt: bi('Draw a triangle, step by step.', 'त्रिभुज बनाओ, एक-एक कदम।'),
          items: [bi('Draw 1 side', '1 भुजा खींचो'), bi('Draw 1 more side', '1 और भुजा खींचो'), bi('Close the shape', 'आकृति बंद करो')],
        },
      ],
    },
  ],
};

/** The same games as another class's chapter: new class, chapter, topic and id prefix. */
export function asClass(klass: number, chapter: number, games: ChapterGames = PRIMARY_FIXTURE): ChapterGames {
  const from = chapterIdPrefix(games.klass, games.subject, games.chapter);
  const to = chapterIdPrefix(klass, games.subject, chapter);
  return {
    ...games,
    klass,
    chapter,
    topicId: topicIdOf(klass, games.subject, chapter),
    games: games.games.map(g => ({ ...g, id: to + g.id.slice(from.length) }) as ChapterGame),
  };
}
