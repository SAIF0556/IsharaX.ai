/**
 * Chapter games for Class 1 Maths, chapter 2: What is Long? What is Round? (Shapes) (क्या है लंबा? क्या है गोल?
 * (आकृतियाँ)). Book: Joyful Mathematics, aejm102.pdf / ahjm102.pdf.
 *
 * Same shapes (the book's ball, cap, glass and matchbox families), rolling and sliding, long and round, and the
 * story of the wise grandmother. The shape quiz shows the things, so a child can answer by looking.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillWord, wordQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames, QuizRound } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { familyOf, FAMILIES, shortWord, THINGS, type Thing2 } from '@/lineart/gen/class1/maths/pictures2';
import type { Bi } from '@/lineart/scene';

/** Shape-quiz rounds: the thing to match, and the three things to choose from (one has the same shape). */
export const SHAPE_ROUNDS: readonly { target: Thing2; options: [Thing2, Thing2, Thing2] }[] = [
  { target: 'ball', options: ['watermelon', 'bottle', 'book'] },
  { target: 'cap', options: ['glass', 'iceCream', 'orange'] },
  { target: 'glass', options: ['matchbox', 'cap', 'bottle'] },
  { target: 'matchbox', options: ['orange', 'pencilBox', 'paperCone'] },
  { target: 'ball', options: ['giftBox', 'candle', 'orange'] },
  { target: 'glass', options: ['candle', 'watermelon', 'book'] },
];

/** The option in a shape round that has the target's shape. */
export const sameShape = (r: (typeof SHAPE_ROUNDS)[number]): Thing2 | undefined => r.options.find(o => familyOf(o) === familyOf(r.target));

function shapeRound(r: (typeof SHAPE_ROUNDS)[number]): QuizRound {
  const right = sameShape(r) ?? r.target;
  return wordQuiz(
    bi(`Which one is shaped like a ${shortWord(r.target).en}?`, `कौन-सी चीज़ ${shortWord(r.target).hi} जैसी है?`),
    r.options.map(o => THINGS[o].word),
    THINGS[right].word,
    bi(`The ${shortWord(right).en} has the same shape as the ${shortWord(r.target).en}.`, `${THINGS[right].word.hi} की आकृति ${shortWord(r.target).hi} जैसी है।`),
    picture(d => {
      d.rect([14, 40], [96, 170], { role: 'primary', stroke: 2.5, dash: true });
      glyph(d, THINGS[r.target].g, { at: [55, 98], size: 30 });
      d.text([55, 158], shortWord(r.target), { size: 15, role: 'primary' });
      d.after(0.6);
      r.options.forEach((o, i) => {
        const x = 142 + 66 * i;
        glyph(d, THINGS[o].g, { at: [x, 98], size: 22, start: d.t + 0.3 * i });
        d.text([x, 150], shortWord(o), { size: shortWord(o).en.length > 8 ? 12 : 13, at: d.t + 0.3 * i + 0.2 });
      });
    }),
  );
}

const rolls = bi('Rolls', 'लुढ़कती है');
const slides = bi('Slides', 'सरकती है');

/** The story's events, in order. */
const EVENTS: readonly Bi[] = [
  bi('Lamb goes to Grandmother', 'मेमना दादी के घर चला'),
  bi('Wolf sees the lamb', 'भेड़िया मेमने को देखता है'),
  bi('Lamb asks to grow big first', 'मेमना: पहले बड़ा होने दो'),
  bi('Lamb tells Grandmother', 'मेमना दादी को सब बताता है'),
  bi('Lamb gets into the dholak', 'मेमना ढोलक में बैठता है'),
  bi('The dholak rolls fast', 'ढोलक तेज़ी से लुढ़कती है'),
  bi('Wolf runs behind', 'भेड़िया पीछे भागता है'),
  bi('Lamb is home safe', 'मेमना सुरक्षित घर पहुँचा'),
];
/** Which events each order round uses (indexes into EVENTS, in story order). */
export const STORY_ROUNDS: readonly (readonly number[])[] = [
  [0, 1, 2, 3],
  [1, 3, 4, 5],
  [2, 4, 6, 7],
  [0, 3, 5, 7],
  [1, 2, 4, 6],
];

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 2,
  topicId: 'class1.maths.2',
  games: [
    {
      id: 'c1-maths-ch2-same-shape',
      kind: 'quiz',
      title: bi('Same shape', 'एक जैसी आकृति'),
      intro: bi('Look at the thing in the box. Find one with its shape.', 'डिब्बे वाली चीज़ देखो। उसी आकृति की चीज़ ढूँढ़ो।'),
      rounds: SHAPE_ROUNDS.map(shapeRound),
    },
    {
      id: 'c1-maths-ch2-roll-or-slide',
      kind: 'sort',
      title: bi('Sort the things', 'चीज़ें छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Push it. Does it roll or slide?', 'धक्का दो। लुढ़कती है या सरकती है?'),
          bins: [rolls, slides],
          items: [
            { text: THINGS.ball.word, bin: 0 },
            { text: THINGS.book.word, bin: 1 },
            { text: THINGS.orange.word, bin: 0 },
            { text: THINGS.pencilBox.word, bin: 1 },
            { text: THINGS.watermelon.word, bin: 0 },
            { text: THINGS.matchbox.word, bin: 1 },
          ],
          why: bi('Round things roll. Flat things slide.', 'गोल चीज़ें लुढ़कती हैं। सपाट चीज़ें सरकती हैं।'),
        },
        {
          prompt: bi('Push it. Does it roll or slide?', 'धक्का दो। लुढ़कती है या सरकती है?'),
          bins: [rolls, slides],
          items: [
            { text: bi('Marble', 'कंचा'), bin: 0 },
            { text: bi('Brick', 'ईंट'), bin: 1 },
            { text: bi('Wheel', 'पहिया'), bin: 0 },
            { text: bi('Eraser', 'रबड़'), bin: 1 },
            { text: bi('Laddoo', 'लड्डू'), bin: 0 },
            { text: THINGS.striker.word, bin: 1 },
          ],
          why: bi('A marble, a wheel and a laddoo are round. They roll.', 'कंचा, पहिया और लड्डू गोल हैं। वे लुढ़कते हैं।'),
        },
        {
          prompt: bi('Is it long or round?', 'यह लंबा है या गोल?'),
          bins: [bi('Long', 'लंबा'), bi('Round', 'गोल')],
          items: [
            { text: bi('Pencil', 'पेंसिल'), bin: 0 },
            { text: bi('Bangle', 'चूड़ी'), bin: 1 },
            { text: bi('Ruler', 'स्केल'), bin: 0 },
            { text: bi('Plate', 'थाली'), bin: 1 },
            { text: bi('Stick', 'डंडी'), bin: 0 },
            { text: THINGS.ball.word, bin: 1 },
          ],
          why: bi('A pencil, a ruler and a stick are long.', 'पेंसिल, स्केल और डंडी लंबी हैं।'),
        },
        {
          prompt: bi('Which shape is it like?', 'यह किस आकृति जैसी है?'),
          bins: [FAMILIES.ball.like, FAMILIES.box.like],
          items: [
            { text: THINGS.orange.word, bin: 0 },
            { text: THINGS.giftBox.word, bin: 1 },
            { text: THINGS.watermelon.word, bin: 0 },
            { text: THINGS.book.word, bin: 1 },
            { text: bi('Marble', 'कंचा'), bin: 0 },
            { text: THINGS.pencilBox.word, bin: 1 },
          ],
          why: bi('Round things are like a ball. Things with corners are like a matchbox.', 'गोल चीज़ें गेंद जैसी हैं। कोनों वाली चीज़ें माचिस की डिब्बी जैसी हैं।'),
        },
        {
          prompt: bi('Which shape is it like?', 'यह किस आकृति जैसी है?'),
          bins: [FAMILIES.cap.like, FAMILIES.glass.like],
          items: [
            { text: THINGS.iceCream.word, bin: 0 },
            { text: THINGS.bottle.word, bin: 1 },
            { text: THINGS.paperCone.word, bin: 0 },
            { text: THINGS.candle.word, bin: 1 },
            { text: THINGS.cap.word, bin: 0 },
            { text: THINGS.glass.word, bin: 1 },
          ],
          why: bi('Cones have a point. Glasses and bottles have straight sides.', 'कोन की नोक होती है। गिलास और बोतल की बगल सीधी होती है।'),
        },
      ],
    },
    {
      id: 'c1-maths-ch2-pairs',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से मिलाओ।'),
      rounds: [
        {
          prompt: bi('Match things with the same shape.', 'एक जैसी आकृति वाली चीज़ें मिलाओ।'),
          pairs: [
            { left: THINGS.ball.word, right: THINGS.orange.word },
            { left: THINGS.cap.word, right: THINGS.iceCream.word },
            { left: THINGS.glass.word, right: THINGS.bottle.word },
            { left: THINGS.matchbox.word, right: THINGS.pencilBox.word },
          ],
          why: bi('Each pair has the same shape.', 'हर जोड़े की आकृति एक जैसी है।'),
        },
        {
          prompt: bi('Match things with the same shape.', 'एक जैसी आकृति वाली चीज़ें मिलाओ।'),
          pairs: [
            { left: bi('Football', 'फ़ुटबॉल'), right: THINGS.watermelon.word },
            { left: THINGS.candle.word, right: THINGS.glass.word },
            { left: THINGS.giftBox.word, right: THINGS.book.word },
            { left: THINGS.paperCone.word, right: THINGS.cap.word },
          ],
          why: bi('Each pair has the same shape.', 'हर जोड़े की आकृति एक जैसी है।'),
        },
        {
          prompt: bi('What does it do when you push it?', 'धक्का देने पर यह क्या करती है?'),
          pairs: [
            { left: THINGS.ball.word, right: bi('Rolls', 'लुढ़कती है') },
            { left: THINGS.book.word, right: bi('Slides', 'सरकती है') },
            { left: THINGS.bottle.word, right: bi('Rolls and slides', 'लुढ़कती और सरकती है') },
          ],
          why: bi('A ball rolls, a book slides, and a bottle can do both.', 'गेंद लुढ़कती है, किताब सरकती है, बोतल दोनों करती है।'),
        },
        {
          prompt: bi('Who does what in the story?', 'कहानी में किसने क्या किया?'),
          pairs: [
            { left: bi('Lamb', 'मेमना'), right: bi('Hides in the dholak', 'ढोलक में छिपता है') },
            { left: bi('Wolf', 'भेड़िया'), right: bi('Runs behind', 'पीछे भागता है') },
            { left: bi('Grandmother', 'दादी'), right: bi('Has an idea', 'तरकीब सोचती है') },
            { left: THINGS.dholak.word, right: bi('Rolls fast', 'तेज़ लुढ़कती है') },
          ],
          why: bi('Grandmother’s idea kept the lamb safe.', 'दादी की तरकीब से मेमना बच गया।'),
        },
        {
          prompt: bi('Match each thing to a word.', 'हर चीज़ को एक शब्द से मिलाओ।'),
          pairs: [
            { left: THINGS.pencilBox.word, right: bi('Long', 'लंबा') },
            { left: THINGS.ball.word, right: bi('Round', 'गोल') },
            { left: THINGS.striker.word, right: bi('Slides', 'सरकता है') },
            { left: THINGS.dholak.word, right: bi('Rolls', 'लुढ़कती है') },
          ],
          why: bi('A pencil box is long. A ball is round.', 'पेंसिल बॉक्स लंबा है। गेंद गोल है।'),
        },
      ],
    },
    {
      id: 'c1-maths-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read it. Is it true?', 'पढ़ो। क्या यह सही है?'),
      rounds: [
        { statement: bi('A ball can roll.', 'गेंद लुढ़क सकती है।'), isTrue: true, why: bi('A ball is round, so it rolls.', 'गेंद गोल है, इसलिए लुढ़कती है।') },
        { statement: bi('A book rolls when you push it.', 'धक्का देने पर किताब लुढ़कती है।'), isTrue: false, why: bi('A book has flat sides. It slides.', 'किताब सपाट है। वह सरकती है।') },
        { statement: bi('A bottle can roll and slide.', 'बोतल लुढ़क भी सकती है और सरक भी।'), isTrue: true, why: bi('Lying down it rolls. Standing up it slides.', 'लेटी हुई लुढ़कती है। खड़ी हुई सरकती है।') },
        { statement: bi('An ice cream cone is shaped like a cap.', 'आइसक्रीम कोन टोपी जैसा दिखता है।'), isTrue: true, why: bi('Both are round at one end and pointed at the other.', 'दोनों का एक सिरा गोल और दूसरा नुकीला है।') },
        { statement: bi('A matchbox is round like a ball.', 'माचिस की डिब्बी गेंद जैसी गोल है।'), isTrue: false, why: bi('A matchbox has flat sides and corners.', 'माचिस की डिब्बी सपाट है और उसके कोने हैं।') },
        { statement: bi('The wolf caught the lamb.', 'भेड़िये ने मेमने को पकड़ लिया।'), isTrue: false, why: bi('The dholak rolled too fast. The lamb got home safe.', 'ढोलक बहुत तेज़ लुढ़की। मेमना सुरक्षित घर पहुँचा।') },
      ],
    },
    {
      id: 'c1-maths-ch2-fill-word',
      kind: 'fill_blank',
      title: bi('Fill the word', 'सही शब्द भरो'),
      intro: bi('Pick the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        fillWord(bi('A ball can ___.', 'गेंद ___ सकती है।'), [bi('roll', 'लुढ़क'), bi('slide', 'सरक')], bi('roll', 'लुढ़क'), bi('A ball is round, so it rolls.', 'गेंद गोल है, इसलिए लुढ़कती है।')),
        fillWord(
          bi('The carrom striker ___ to the corner.', 'कैरम का स्ट्राइकर कोने तक ___ है।'),
          [bi('rolls', 'लुढ़कता'), bi('slides', 'सरकता')],
          bi('slides', 'सरकता'),
          bi('A striker is flat. It slides on the board.', 'स्ट्राइकर चपटा है। वह बोर्ड पर सरकता है।'),
        ),
        fillWord(
          bi('Grandmother put the lamb in a ___.', 'दादी ने मेमने को ___ में रखा।'),
          [bi('box', 'बक्से'), bi('dholak', 'ढोलक'), bi('bag', 'थैले')],
          bi('dholak', 'ढोलक'),
          bi('The round dholak rolled the lamb home.', 'गोल ढोलक मेमने को लुढ़का कर घर ले गई।'),
        ),
        fillWord(
          bi('A watermelon is round like a ___.', 'तरबूज़ ___ की तरह गोल है।'),
          [bi('book', 'किताब'), bi('box', 'डिब्बे'), bi('ball', 'गेंद')],
          bi('ball', 'गेंद'),
          bi('A watermelon is round all over, like a ball.', 'तरबूज़ गेंद की तरह पूरा गोल है।'),
        ),
        fillWord(
          bi('My pencil box is ___.', 'मेरा पेंसिल बॉक्स ___ है।'),
          [bi('long', 'लंबा'), bi('round', 'गोल')],
          bi('long', 'लंबा'),
          bi('A pencil box is long, so pencils fit in it.', 'पेंसिल बॉक्स लंबा है, इसलिए पेंसिलें आती हैं।'),
        ),
      ],
    },
    {
      id: 'c1-maths-ch2-story-order',
      kind: 'order',
      title: bi('Wise Grandmother', 'समझदार दादी'),
      intro: bi('Put the story in order.', 'कहानी को क्रम से लगाओ।'),
      rounds: STORY_ROUNDS.map(r => ({
        prompt: bi('What happened first? Then?', 'पहले क्या हुआ? फिर?'),
        items: r.map(i => EVENTS[i] ?? bi('', '')),
        why: bi('The lamb hid in the dholak, and it rolled her home.', 'मेमना ढोलक में छिपा और ढोलक उसे घर ले गई।'),
      })),
    },
  ],
};
