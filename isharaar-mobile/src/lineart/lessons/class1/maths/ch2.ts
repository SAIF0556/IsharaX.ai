/**
 * Picture lessons for Class 1 Maths, chapter 2: What is Long? What is Round? (Shapes) (क्या है लंबा? क्या है गोल?
 * (आकृतियाँ)). Book: Joyful Mathematics, aejm102.pdf / ahjm102.pdf.
 *
 * Long and round things, the book's four shape families (like a ball, a cap, a glass, a matchbox), the story of
 * the wise grandmother whose dholak rolls, and things that roll, slide or do both. Our own sentences and drawings.
 */
import { bi, pickWord } from '@/lineart/gen/class1/maths/kit';
import { carromPicture, familyPicture, FAMILIES, longRoundPicture, movePicture, rollSlideTable, shortWord, storyPicture, THINGS, type Family, type Thing2 } from '@/lineart/gen/class1/maths/pictures2';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const word = (t: Thing2): Bi => THINGS[t].word;

const longRound: Lesson = {
  id: 'c1-maths-ch2-long-round',
  section: 'long-round',
  title: bi('Long or round?', 'लंबा या गोल?'),
  steps: [
    step('long', bi('Look: my pencil box is long.', 'देखो: मेरा पेंसिल बॉक्स लंबा है।'), d => longRoundPicture(d, 'long'), ['pencil box', 'long']),
    step(
      'round',
      bi('My ball is round.', 'मेरी गेंद गोल है।'),
      d => longRoundPicture(d, 'round'),
      ['ball', 'round'],
      pickWord(
        bi('Which one is round?', 'कौन-सी चीज़ गोल है?'),
        [word('pencilBox'), word('ball')],
        word('ball'),
        bi('A ball is round. A pencil box is long.', 'गेंद गोल है। पेंसिल बॉक्स लंबा है।'),
      ),
    ),
    step(
      'me',
      bi('My legs are long. My face is round.', 'मेरी टाँगें लंबी हैं। मेरा चेहरा गोल है।'),
      d => longRoundPicture(d, 'body'),
      ['long', 'round', 'face'],
      pickWord(
        bi('What is long on your body?', 'तुम्हारे शरीर में क्या लंबा है?'),
        [bi('My face', 'मेरा चेहरा'), bi('My legs', 'मेरी टाँगें')],
        bi('My legs', 'मेरी टाँगें'),
        bi('Legs are long. A face is round.', 'टाँगें लंबी हैं। चेहरा गोल है।'),
      ),
    ),
  ],
};

/** What each family's first thing looks like, and the right and wrong answers of its check. */
const FAMILY_TEXT: Record<Family, { one: Bi; more: Bi; right: Thing2; wrong: [Thing2, Thing2]; why: Bi; terms: string[] }> = {
  ball: {
    one: bi('A ball is round all over. It has no corners.', 'गेंद पूरी गोल है। उसका कोई कोना नहीं।'),
    more: bi('A watermelon and an orange are shaped like a ball.', 'तरबूज़ और संतरा गेंद जैसे दिखते हैं।'),
    right: 'orange',
    wrong: ['bottle', 'book'],
    why: bi('An orange is round all over, like a ball.', 'संतरा गेंद की तरह पूरा गोल है।'),
    terms: ['ball', 'round', 'watermelon', 'orange'],
  },
  cap: {
    one: bi('A birthday cap is round at the bottom. It has a point at the top.', 'जन्मदिन की टोपी नीचे से गोल है। ऊपर उसकी नोक है।'),
    more: bi('An ice cream cone and a paper cone are shaped like a cap.', 'आइसक्रीम कोन और काग़ज़ का कोन टोपी जैसे दिखते हैं।'),
    right: 'iceCream',
    wrong: ['glass', 'ball'],
    why: bi('It is round at one end and pointed at the other.', 'उसका एक सिरा गोल है और दूसरा नुकीला।'),
    terms: ['cap', 'ice cream', 'cone'],
  },
  glass: {
    one: bi('A glass is round at the top and bottom. Its side is straight.', 'गिलास ऊपर और नीचे से गोल है। उसकी बगल सीधी है।'),
    more: bi('A bottle and a candle are shaped like a glass.', 'बोतल और मोमबत्ती गिलास जैसी दिखती हैं।'),
    right: 'bottle',
    wrong: ['orange', 'matchbox'],
    why: bi('A bottle is round at the ends, with a long straight side.', 'बोतल के सिरे गोल हैं और बगल लंबी व सीधी।'),
    terms: ['glass', 'bottle', 'candle'],
  },
  box: {
    one: bi('A matchbox has flat sides and corners.', 'माचिस की डिब्बी की सतहें सपाट हैं और कोने हैं।'),
    more: bi('A pencil box, a gift box and a book are shaped like a matchbox.', 'पेंसिल बॉक्स, उपहार का डिब्बा और किताब माचिस की डिब्बी जैसे हैं।'),
    right: 'pencilBox',
    wrong: ['watermelon', 'cap'],
    why: bi('A pencil box has flat sides and corners too.', 'पेंसिल बॉक्स की भी सपाट सतहें और कोने हैं।'),
    terms: ['matchbox', 'pencil box', 'gift', 'book'],
  },
};

const FAMILY_TITLE: Record<Family, Bi> = {
  ball: bi('Like a ball', 'गेंद जैसी चीज़ें'),
  cap: bi('Like a cap', 'टोपी जैसी चीज़ें'),
  glass: bi('Like a glass', 'गिलास जैसी चीज़ें'),
  box: bi('Like a matchbox', 'माचिस की डिब्बी जैसी चीज़ें'),
};

function familyLesson(f: Family): Lesson {
  const t = FAMILY_TEXT[f];
  const [first] = FAMILIES[f].members;
  const options = [t.wrong[0], t.right, t.wrong[1]].map(word);
  return {
    id: `c1-maths-ch2-like-${f}`,
    section: 'shapes',
    title: FAMILY_TITLE[f],
    steps: [
      step('one', t.one, d => familyPicture(d, f), t.terms.slice(0, 1)),
      step(
        'more',
        t.more,
        d => familyPicture(d, f, { others: true }),
        [...t.terms, 'same', 'shape'],
        pickWord(bi(`Which one is shaped like a ${shortWord(first ?? t.right).en}?`, `कौन-सी चीज़ ${shortWord(first ?? t.right).hi} जैसी है?`), options, word(t.right), t.why),
      ),
    ],
  };
}

const story: Lesson = {
  id: 'c1-maths-ch2-wise-grandmother',
  section: 'story',
  title: bi('Wise Grandmother', 'समझदार दादी'),
  steps: [
    step('go', bi('A little lamb goes to meet her grandmother.', 'एक छोटा मेमना अपनी दादी से मिलने जाता है।'), d => storyPicture(d, 1), ['lamb', 'grandmother']),
    step(
      'wolf',
      bi('A wolf wants to catch her. She says: let me grow big first.', 'एक भेड़िया उसे पकड़ना चाहता है। मेमना कहता है: पहले मुझे बड़ा होने दो।'),
      d => storyPicture(d, 2),
      ['wolf', 'lamb', 'catch'],
    ),
    step(
      'dholak',
      bi('Grandmother has an idea. She puts the lamb in a dholak.', 'दादी को एक तरकीब सूझती है। वह मेमने को ढोलक में रख देती है।'),
      d => storyPicture(d, 3),
      ['grandmother', 'dholak'],
    ),
    step(
      'roll',
      bi('The dholak rolls down the hill, fast! The wolf runs behind it.', 'ढोलक ढलान से तेज़ी से लुढ़कती है! भेड़िया पीछे भागता है।'),
      d => storyPicture(d, 4),
      ['dholak', 'roll', 'fast', 'run'],
      pickWord(
        bi('Why does the dholak go so fast?', 'ढोलक इतनी तेज़ क्यों जाती है?'),
        [bi('It has wheels', 'उसके पहिए हैं'), bi('It is round, so it rolls', 'वह गोल है, लुढ़कती है'), bi('The wolf pushes it', 'भेड़िया धक्का देता है')],
        bi('It is round, so it rolls', 'वह गोल है, लुढ़कती है'),
        bi('A dholak is round. It rolls down a slope.', 'ढोलक गोल है। वह ढलान पर लुढ़कती है।'),
      ),
    ),
    step('safe', bi('The wolf cannot catch her. The lamb gets home safe.', 'भेड़िया उसे पकड़ नहीं पाता। मेमना सुरक्षित घर पहुँचता है।'), d => storyPicture(d, 5), ['lamb', 'wolf', 'house home']),
  ],
};

const ROLLS: readonly Thing2[] = ['ball', 'orange', 'watermelon'];
const SLIDES: readonly Thing2[] = ['book', 'pencilBox', 'matchbox'];

const rollSlide: Lesson = {
  id: 'c1-maths-ch2-roll-slide',
  section: 'roll',
  title: bi('Roll or slide?', 'लुढ़कती है या सरकती है?'),
  steps: [
    step('roll', bi('Push a ball. It turns round and round. It rolls.', 'गेंद को धक्का दो। वह घूमती जाती है। वह लुढ़कती है।'), d => movePicture(d, 'ball', 'rolls'), ['ball', 'roll']),
    step(
      'slide',
      bi('Push a book. It does not turn. It slides.', 'किताब को धक्का दो। वह घूमती नहीं। वह सरकती है।'),
      d => movePicture(d, 'book', 'slides'),
      ['book', 'slide'],
      pickWord(
        bi('What does the book do?', 'किताब क्या करती है?'),
        [bi('It rolls', 'लुढ़कती है'), bi('It slides', 'सरकती है')],
        bi('It slides', 'सरकती है'),
        bi('A book has flat sides. It slides and does not turn.', 'किताब की सतह सपाट है। वह सरकती है, घूमती नहीं।'),
      ),
    ),
    step('carrom', bi('In carrom, the striker slides to the corner.', 'कैरम में स्ट्राइकर सरक कर कोने तक जाता है।'), d => carromPicture(d), ['carrom', 'slide']),
    step(
      'table',
      bi('Round things roll. Things with flat sides slide.', 'गोल चीज़ें लुढ़कती हैं। सपाट सतह वाली चीज़ें सरकती हैं।'),
      d => rollSlideTable(d, ROLLS, SLIDES),
      ['roll', 'slide'],
      pickWord(
        bi('Which one slides?', 'कौन-सी चीज़ सरकती है?'),
        [word('orange'), word('matchbox'), word('ball')],
        word('matchbox'),
        bi('A matchbox has flat sides, so it slides.', 'माचिस की डिब्बी सपाट है, इसलिए सरकती है।'),
      ),
    ),
  ],
};

const both: Lesson = {
  id: 'c1-maths-ch2-roll-and-slide',
  section: 'roll',
  title: bi('Roll and slide', 'लुढ़कती भी, सरकती भी'),
  steps: [
    step('lying', bi('Lay a bottle down and push it. It rolls.', 'बोतल को लिटा कर धक्का दो। वह लुढ़कती है।'), d => movePicture(d, 'bottle', 'rolls', { lying: true }), ['bottle', 'roll']),
    step(
      'standing',
      bi('Stand the bottle up and push it. It slides.', 'बोतल को खड़ा करके धक्का दो। वह सरकती है।'),
      d => movePicture(d, 'bottle', 'slides'),
      ['bottle', 'slide'],
      pickWord(
        bi('What can a bottle do?', 'बोतल क्या कर सकती है?'),
        [bi('Only roll', 'बस लुढ़कना'), bi('Only slide', 'बस सरकना'), bi('Roll and slide', 'लुढ़कना और सरकना')],
        bi('Roll and slide', 'लुढ़कना और सरकना'),
        bi('Lying down it rolls. Standing up it slides.', 'लेटी हुई लुढ़कती है। खड़ी हुई सरकती है।'),
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 2,
  topicId: 'class1.maths.2',
  title: chapterTitle(1, 'maths', 2),
  sections: [
    { id: 'long-round', title: bi('Long and round', 'लंबा और गोल'), ref: '2' },
    { id: 'shapes', title: bi('Same shape', 'एक जैसी आकृति'), ref: '2' },
    { id: 'story', title: bi('Wise Grandmother', 'समझदार दादी'), ref: '2' },
    { id: 'roll', title: bi('Roll and slide', 'लुढ़कना और सरकना'), ref: '2' },
  ],
  lessons: [longRound, familyLesson('ball'), familyLesson('cap'), familyLesson('glass'), familyLesson('box'), story, rollSlide, both],
};
