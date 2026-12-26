/**
 * Picture lessons for Class 4 Hindi, chapter 7: The Fake Diamonds (नकली हीरे). Book: Veena, dhve107.pdf.
 * A picture story (चित्रकथा) by Neera Benegal, retold in our own words: the old, wise king of Kananpur looks for an
 * adviser for his only son, tests his courtiers with one question, and rewards the one honest answer with the only
 * real diamond. Then: how a comic is read, word meanings, ही, repeat words like बारी-बारी, polite words, saying what
 * we like, a spot-the-difference picture, and the short poem हवा और धूल retold.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch7-`. Test: __tests__/lineart/class4/hindi/chapter7.test.ts.
 */
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { brokenDiamond, crown, diamond, dustCloud, magnifier, throne, wave } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { arrow, b, bubble, card, cross, hi, lab, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Draw, Opts } from '@/lineart/draw';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The story in order, in our own words. */
export const STORY_STEPS = [
  { en: 'The king wants an adviser for his son', hi: 'राजा को बेटे के लिए सलाहकार चाहिए' },
  { en: 'He asks the courtiers one question', hi: 'राजा दरबारियों से एक प्रश्न पूछता है' },
  { en: 'All praise him and get a diamond', hi: 'सब तारीफ़ करते हैं, हीरा पाते हैं' },
  { en: 'One young man answers honestly', hi: 'एक नौजवान सच्चा उत्तर देता है' },
  { en: 'The jeweller finds the diamonds fake', hi: 'जौहरी बताता है, हीरे नकली हैं' },
] as const;

/** Who got which diamond, and why. */
export const DIAMONDS = [
  { who: 'दरबारी', en: 'the courtiers', real: false, why: 'pleasing, untrue answers' },
  { who: 'नौजवान', en: 'the young man', real: true, why: 'a plain, true answer' },
] as const;

/** Word meanings (page 82). */
export const MEANINGS = [
  { word: 'वृद्ध', meaning: 'बूढ़ा', en: 'old' },
  { word: 'निस्संदेह', meaning: 'बिना संदेह', en: 'without doubt' },
  { word: 'बुद्धिमान', meaning: 'विवेकवान', en: 'wise' },
  { word: 'श्रेष्ठ', meaning: 'सर्वोत्तम', en: 'the best' },
  { word: 'ठहरना', meaning: 'रुकना', en: 'to stop, wait' },
] as const;

/** Sentences with and without ही (only). */
export const HI_PAIRS = [
  { plain: 'राजा का एक बेटा था।', withHi: 'राजा का एक ही बेटा था।' },
  { plain: 'नौजवान चुप रहा।', withHi: 'नौजवान ही चुप रहा।' },
  { plain: 'उसे असली हीरा मिला।', withHi: 'उसे ही असली हीरा मिला।' },
] as const;
/** Put ही after a word in a sentence. */
export function addHi(sentence: string, after: string): string {
  return sentence.replace(after, `${after} ही`);
}

/** Repeated words (page 84). */
export const REPEATS = [
  { word: 'बारी-बारी', en: 'one by one, in turns' },
  { word: 'धीरे-धीरे', en: 'slowly' },
  { word: 'साथ-साथ', en: 'together' },
  { word: 'बार-बार', en: 'again and again' },
  { word: 'भिन्न-भिन्न', en: 'different kinds' },
] as const;
/** True when a word is one word said twice with a hyphen. */
export function isRepeat(word: string): boolean {
  const [a, z, ...rest] = word.split('-');
  return rest.length === 0 && a !== undefined && a.length > 0 && a === z;
}

/** Polite words (page 85), and when we use them. */
export const POLITE = [
  { word: 'कृपया', en: 'please', when: b('when we ask for something', 'कुछ माँगते समय') },
  { word: 'धन्यवाद', en: 'thank you', when: b('when someone helps us', 'कोई मदद करे तब') },
  { word: 'क्षमा कीजिए', en: 'sorry, excuse me', when: b('when we make a mistake', 'गलती होने पर') },
  { word: 'आपका आभार', en: 'I am grateful', when: b('to thank someone warmly', 'दिल से धन्यवाद देने के लिए') },
] as const;

/** Things a child may like doing (page 84 lists more). */
export const LIKES = [
  { hi: 'कहानियाँ पढ़ना', en: 'reading stories' },
  { hi: 'चित्र बनाना', en: 'drawing' },
  { hi: 'गीत गाना', en: 'singing' },
  { hi: 'बागवानी', en: 'gardening' },
] as const;

/** Our spot-the-difference picture: what changes between the left and right. */
export const DIFFERENCES = [
  { en: 'the sun', hi: 'सूरज' },
  { en: 'a bird', hi: 'चिड़िया' },
  { en: 'a window', hi: 'खिड़की' },
  { en: 'a flower', hi: 'फूल' },
  { en: 'a ball', hi: 'गेंद' },
] as const;

const G = 196;

/** A king: a grown-up seen from the front, with a crown on the head. */
function king(d: Draw, at: Pt, height: number, o: Opts & { pose?: 'stand' | 'armsOut' | 'handsOnHips' } = {}): Draw {
  front(d, { at, pose: o.pose ?? 'stand', look: 'adult', height, start: o.at });
  glyph(d, crown, { at: [at[0], at[1] - height * 1.02], size: height * 0.075, start: (o.at ?? 0) + 0.2 });
  return d;
}

// ---------------------------------------------------------------------------------------------------
// The story.

const kingLesson: Lesson = {
  id: 'c4-hindi-ch7-king',
  section: 'story',
  title: b('The old, wise king', 'बूढ़ा और बुद्धिमान राजा'),
  steps: [
    step(
      'son',
      b('The king of काननपुर is old and wise, with only one son. He feels he will not live long, so he wants a सलाहकार (adviser) for his son.', 'काननपुर का राजा बूढ़ा और बुद्धिमान है। उसका एक ही बेटा है। राजा सोचता है, बेटे के लिए एक सलाहकार चाहिए।'),
      d => {
        ground(d);
        glyph(d, throne, { at: [100, G], size: 46, standing: true });
        king(d, [190, G], 120);
        front(d, { at: [250, G], pose: 'stand', look: 'boy', height: 80, start: 0.5 });
      },
      ['king', 'old', 'son'],
    ),
    step(
      'ask',
      b('One morning he calls all his courtiers and asks one question: “Am I a wise and honest king? Please answer clearly.”', 'एक सुबह राजा सब दरबारियों को बुलाता है और पूछता है: क्या मैं बुद्धिमान और ईमानदार राजा हूँ? साफ़ बताइए।'),
      d => {
        ground(d);
        king(d, [60, G], 120);
        bubble(d, [80, 40], 60, 34, '?', [70, 72], { size: 22, at: 0.4 });
        xs(3, 60, 220).forEach((x, i) => person(d, { at: [x, G], pose: 'stand', look: 'adult', height: 108, facing: 'left', start: 0.6 + i * 0.15 }));
      },
      ['question', 'honest', 'court', 'morning'],
      {
        question: b('Why did the king need someone?', 'राजा को किसकी ज़रूरत थी?'),
        options: [b('an adviser for his son', 'बेटे के लिए सलाहकार'), b('a new jeweller', 'नया जौहरी'), b('a cook for the palace', 'महल का रसोइया')],
        answer: 0,
        why: b('He wanted a trusted adviser for his only son.', 'उसे अपने इकलौते बेटे के लिए भरोसेमंद सलाहकार चाहिए था।'),
      },
    ),
  ],
};

const praise: Lesson = {
  id: 'c4-hindi-ch7-praise',
  section: 'story',
  title: b('Everyone says “yes”', 'सबने हाँ कहा'),
  steps: [
    step(
      'all',
      b('One after another, every courtier says the same: “Without doubt! There is no king in the world as wise and honest as you.”', 'हर दरबारी बारी-बारी से एक ही बात कहता है: बेशक! आप जैसा बुद्धिमान, ईमानदार राजा दुनिया में और कोई नहीं।'),
      d => {
        ground(d);
        king(d, [60, G], 120);
        xs(3, 66, 192).forEach((x, i) => person(d, { at: [x, G], pose: 'bend', look: 'adult', height: 86, facing: 'left', start: 0.3 + i * 0.3 }));
        bubble(d, [220, 40], 150, 34, b('No king like you!', 'आप जैसा कोई नहीं!'), [200, 76], { size: 14, at: 1.2 });
      },
      ['praise', 'king'],
    ),
    step(
      'gift',
      b('The king thanks them and gives every courtier a diamond. They all go home very happy.', 'राजा धन्यवाद कहता है और हर दरबारी को एक-एक हीरा देता है। सब खुश होकर चले जाते हैं।'),
      d => {
        ground(d);
        king(d, [60, G], 120, { pose: 'armsOut' });
        xs(3, 60, 220).forEach((x, i) => {
          person(d, { at: [x, G], pose: 'stand', look: 'adult', height: 108, facing: 'left' });
          glyph(d, diamond, { at: [100, 110], size: 10, start: 0.4 + i * 0.3, move: { at: 0.5 + i * 0.3, dur: 0.5, translate: [x - 108, 0] } });
        });
      },
      ['gift', 'diamond', 'happy'],
      {
        question: b('What did each courtier get?', 'हर दरबारी को क्या मिला?'),
        options: [b('a diamond', 'एक हीरा'), b('a crown', 'एक मुकुट'), b('a letter', 'एक पत्र')],
        answer: 0,
        why: b('The king gave each one a diamond.', 'राजा ने हर एक को एक-एक हीरा दिया।'),
      },
    ),
  ],
};

const honest: Lesson = {
  id: 'c4-hindi-ch7-honest',
  section: 'story',
  title: b('The quiet young man', 'चुप खड़ा नौजवान'),
  steps: [
    step(
      'corner',
      b('But one young courtier stands quietly in a corner. The king asks him: “Why are you silent? What is your answer?”', 'पर एक नौजवान दरबारी कोने में चुपचाप खड़ा रहता है। राजा पूछता है: तुम चुप क्यों हो? तुम्हारा उत्तर क्या है?'),
      d => {
        ground(d);
        king(d, [70, G], 120);
        d.path([[250, G], [250, 60], [300, 40]], { role: 'grid', stroke: 3, at: 0.2 });
        person(d, { at: [262, G], pose: 'stand', look: 'boy', height: 104, facing: 'left', start: 0.4 });
        bubble(d, [150, 50], 90, 32, b('Why silent?', 'चुप क्यों?'), [100, 76], { size: 14, at: 0.8 });
      },
      ['young', 'question'],
    ),
    step(
      'answer',
      b('He says: “The others said what pleases you. You are wise and honest, no doubt, but there were kings even better than you.”', 'वह कहता है: दूसरों ने आपको खुश करने वाली बात कही। आप बुद्धिमान और ईमानदार हैं, पर आपसे भी बेहतर राजा हो चुके हैं।'),
      d => {
        ground(d);
        king(d, [70, G], 120);
        person(d, { at: [230, G], pose: 'say', look: 'boy', height: 104, facing: 'left', start: 0.2 });
        bubble(d, [220, 44], 150, 34, b('Better kings lived before.', 'आपसे बेहतर राजा भी थे।'), [222, 84], { size: 13, at: 0.5 });
        glyph(d, diamond, { at: [110, 110], size: 12, start: 1.2, move: { at: 1.4, dur: 0.6, translate: [90, 0] } });
      },
      ['truth', 'honest', 'answer'],
      {
        question: b('How did the king feel at his answer?', 'नौजवान का उत्तर सुनकर राजा को कैसा लगा?'),
        options: [b('angry', 'नाराज़'), b('pleased', 'प्रसन्न'), b('scared', 'डरा हुआ'), b('worried', 'चिंतित')],
        answer: 1,
        why: b('The king was pleased and gave him a diamond too.', 'राजा प्रसन्न हुआ और उसे भी हीरा दिया।'),
      },
    ),
  ],
};

const fake: Lesson = {
  id: 'c4-hindi-ch7-fake',
  section: 'story',
  title: b('The fake diamonds', 'नकली हीरे'),
  steps: [
    step(
      'jeweller',
      b('Next morning the courtiers come back upset: “We had the diamonds checked by a jeweller (जौहरी). They are all fake!”', 'अगली सुबह दरबारी लौट आते हैं: हमने जौहरी से हीरों की जाँच करवाई। सारे हीरे नकली निकले!'),
      d => {
        glyph(d, diamond, { at: [100, 110], size: 34 });
        glyph(d, magnifier, { at: [120, 100], size: 50, start: 0.4 });
        arrow(d, [180, 110], [220, 110], { role: 'accent', stroke: 3, at: 1 });
        glyph(d, brokenDiamond, { at: [268, 110], size: 34, start: 1.2 });
        lab(d, [268, 170], hi('नकली'), { size: 18, at: 1.4 });
      },
      ['jeweller', 'fake', 'diamond', 'morning'],
    ),
    step(
      'why',
      b('The king: “A false answer earned a false diamond. This young man spoke plainly, so his is real. He will advise my son.”', 'राजा: झूठे उत्तर का इनाम नकली हीरा। नौजवान ने सीधी बात कही, उसे असली हीरा मिला। वही बेटे का सलाहकार बनेगा।'),
      d => {
        ground(d);
        king(d, [60, G], 120);
        DIAMONDS.forEach((dm, i) => {
          const x = nth([170, 260], i);
          person(d, { at: [x, G], pose: 'stand', look: dm.real ? 'boy' : 'adult', height: 104, facing: 'left', start: 0.2 + i * 0.4 });
          glyph(d, dm.real ? diamond : brokenDiamond, { at: [x, 36], size: 14, start: 0.4 + i * 0.4 });
          if (dm.real) tick(d, [x + 26, 36], 10, { at: 0.8 + i * 0.4 });
          else cross(d, [x + 26, 36], 9, { at: 0.8 + i * 0.4 });
        });
      },
      ['truth', 'fake', 'king', 'son'],
      {
        question: b('Why did the courtiers get fake diamonds?', 'दरबारियों को नकली हीरे क्यों मिले?'),
        options: [b('the shop was closed', 'दुकान बंद थी'), b('the king was poor', 'राजा गरीब था'), b('they gave untrue answers', 'उन्होंने झूठा उत्तर दिया')],
        answer: 2,
        why: b('A false answer got a false diamond.', 'झूठे उत्तर का इनाम नकली हीरा।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Reading a picture story.

const comic: Lesson = {
  id: 'c4-hindi-ch7-comic',
  section: 'reading',
  title: b('Reading a picture story', 'चित्रकथा कैसे पढ़ें'),
  steps: [
    step(
      'panels',
      b('This story is a चित्रकथा: it is told in boxes (चित्र-खंड). What people say is written in speech bubbles (संवाद).', 'यह कहानी एक चित्रकथा है: इसे डिब्बों (चित्र-खंड) में कहा गया है। पात्र जो बोलते हैं, वह गुब्बारों में लिखा है (संवाद)।'),
      d => {
        const xs3 = [62, 160, 258];
        xs3.forEach((x, i) => {
          d.rect([x - 46, 30], [x + 46, 200], { stroke: 3, at: i * 0.3 });
          person(d, { at: [x - 10, 190], pose: i === 1 ? 'say' : 'stand', look: i === 0 ? 'adult' : 'boy', height: 80, start: 0.1 + i * 0.3 });
          bubble(d, [x + 8, 60], 64, 30, i === 1 ? '!' : '?', [x - 4, 92], { size: 18, at: 0.2 + i * 0.3 });
        });
      },
      ['picture', 'read'],
    ),
    step(
      'order',
      b('Read the boxes from left to right, then the next row, just like reading lines in a book.', 'चित्र-खंड बाएँ से दाएँ पढ़ो, फिर अगली पंक्ति, जैसे किताब की पंक्तियाँ पढ़ते हैं।'),
      d => {
        [0, 1, 2, 3].forEach(k => {
          const x = k % 2 === 0 ? 100 : 220;
          const y = k < 2 ? 30 : 130;
          d.rect([x - 50, y], [x + 50, y + 84], { stroke: 3, at: k * 0.3 });
          lab(d, [x, y + 52], String(k + 1), { size: 28, role: 'primary', at: 0.1 + k * 0.3 });
        });
        arrow(d, [150, 72], [170, 72], { role: 'accent', stroke: 3, at: 0.5 });
        arrow(d, [190, 116], [130, 128], { role: 'accent', stroke: 3, at: 0.8 });
        arrow(d, [150, 172], [170, 172], { role: 'accent', stroke: 3, at: 1.1 });
      },
      ['read', 'picture'],
      {
        question: b('In a picture story, where are the spoken words?', 'चित्रकथा में बोले गए शब्द कहाँ लिखे होते हैं?'),
        options: [b('in speech bubbles', 'गुब्बारों में'), b('on the back page', 'पिछले पन्ने पर'), b('nowhere at all', 'कहीं नहीं')],
        answer: 0,
        why: b('Each bubble points to the one who speaks.', 'हर गुब्बारा बोलने वाले की ओर इशारा करता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const meanings: Lesson = {
  id: 'c4-hindi-ch7-meanings',
  section: 'words',
  title: b('Words and their meanings', 'शब्द और उनके अर्थ'),
  steps: [
    step(
      'three',
      b('वृद्ध means बूढ़ा (old). निस्संदेह means without any doubt. बुद्धिमान means विवेकवान (wise).', 'वृद्ध यानी बूढ़ा। निस्संदेह यानी बिना संदेह। बुद्धिमान यानी विवेकवान।'),
      d => {
        MEANINGS.slice(0, 3).forEach((m, i) => {
          const y = 50 + i * 64;
          card(d, [80, y], 110, 40, hi(m.word), { size: 18, mark: true, at: i * 0.4 });
          arrow(d, [140, y], [180, y], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.4 });
          card(d, [246, y], 110, 40, hi(m.meaning), { size: 18, at: 0.3 + i * 0.4 });
        });
      },
      ['old', 'true'],
    ),
    step(
      'two',
      b('श्रेष्ठ means सर्वोत्तम (the best). ठहरना means रुकना (to stop or wait), as in “ठहरिए, मैं समझाता हूँ।”', 'श्रेष्ठ यानी सर्वोत्तम। ठहरना यानी रुकना, जैसे “ठहरिए, मैं समझाता हूँ।”'),
      d => {
        MEANINGS.slice(3).forEach((m, i) => {
          const y = 60 + i * 70;
          card(d, [80, y], 110, 40, hi(m.word), { size: 18, mark: true, at: i * 0.4 });
          arrow(d, [140, y], [180, y], { role: 'accent', stroke: 2.5, at: 0.2 + i * 0.4 });
          card(d, [246, y], 110, 40, hi(m.meaning), { size: 18, at: 0.3 + i * 0.4 });
        });
      },
      ['praise'],
      {
        question: b('Which word means the same as बूढ़ा?', 'बूढ़ा का समान अर्थ वाला शब्द कौन-सा है?'),
        options: [hi('श्रेष्ठ'), hi('वृद्ध'), hi('बुद्धिमान')],
        answer: 1,
        why: b('वृद्ध and बूढ़ा both mean old.', 'वृद्ध और बूढ़ा, दोनों का अर्थ एक है।'),
      },
    ),
  ],
};

const onlyHi: Lesson = {
  id: 'c4-hindi-ch7-hi',
  section: 'words',
  title: b('The little word ही', 'छोटा-सा शब्द ही'),
  steps: [
    step(
      'one',
      b('“राजा का एक बेटा था” just says he had a son. “राजा का एक ही बेटा था” says he had only one, no other. ही means only.', '“राजा का एक बेटा था” में बस बेटे की बात है। “एक ही बेटा” कहने से पता चलता है कि दूसरा कोई नहीं। ही यानी केवल।'),
      d => {
        ground(d);
        king(d, [70, G], 110);
        front(d, { at: [130, G], pose: 'stand', look: 'boy', height: 76, start: 0.3 });
        card(d, [236, 70], 130, 36, hi('एक बेटा'), { size: 16, at: 0.5 });
        card(d, [236, 124], 130, 36, hi('एक ही बेटा'), { size: 16, mark: true, at: 0.9 });
      },
      ['king', 'son'],
    ),
    step(
      'more',
      b(`More: “${HI_PAIRS[1].withHi}” “${HI_PAIRS[2].withHi}” Each ही points at one person.`, `और: “${HI_PAIRS[1].withHi}” “${HI_PAIRS[2].withHi}” ही एक पर ज़ोर देता है।`),
      d => {
        HI_PAIRS.slice(1).forEach((p, i) => {
          card(d, [160, 70 + i * 70], 240, 40, hi(p.withHi), { size: 17, mark: true, at: i * 0.5 });
        });
      },
      ['young'],
      {
        question: b('Which sentence means “he had only one son”?', '“केवल एक बेटा” वाला वाक्य कौन-सा है?'),
        options: [hi('राजा का एक बेटा था।'), hi('राजा का एक ही बेटा था।'), hi('राजा के बेटे थे।')],
        answer: 1,
        why: b('ही adds “only”.', 'ही से “केवल” का भाव आता है।'),
      },
    ),
  ],
};

const repeat: Lesson = {
  id: 'c4-hindi-ch7-repeat',
  section: 'words',
  title: b('बारी-बारी and other twin words', 'बारी-बारी जैसे शब्द'),
  steps: [
    step(
      'turns',
      b('“सब दरबारियों ने बारी-बारी से उत्तर दिया.” बारी-बारी means one by one, each in turn.', '“सब दरबारियों ने बारी-बारी से उत्तर दिया।” बारी-बारी यानी एक के बाद एक।'),
      d => {
        ground(d);
        xs(4, 64, 160).forEach((x, i) => {
          person(d, { at: [x, G], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 90, start: i * 0.15 });
          lab(d, [x, 76], String(i + 1), { size: 20, role: 'primary', at: 0.6 + i * 0.3 });
        });
        card(d, [160, 36], 140, 34, hi('बारी-बारी'), { size: 18, mark: true, at: 0.4 });
      },
      ['together'],
    ),
    step(
      'more',
      b('धीरे-धीरे: slowly. साथ-साथ: together. बार-बार: again and again. भिन्न-भिन्न: of different kinds.', 'धीरे-धीरे यानी आराम से। साथ-साथ यानी एक संग। बार-बार यानी कई बार। भिन्न-भिन्न यानी अलग-अलग।'),
      d => {
        ground(d);
        animal(d, 'snail', { at: [56, G], scale: 0.9 });
        person(d, { at: [130, G], pose: 'walk', look: 'girl', height: 80, start: 0.3 });
        person(d, { at: [160, G], pose: 'walk', look: 'boy', height: 84, start: 0.3 });
        thing(d, 'flower', { at: [256, 150], size: 16, start: 0.6 });
        thing(d, 'leaf', { at: [290, 150], size: 14, start: 0.7 });
        thing(d, 'apple', { at: [222, 150], size: 14, start: 0.8 });
        [['धीरे-धीरे', 56], ['साथ-साथ', 146], ['भिन्न-भिन्न', 256]].forEach(([w, x], i) => lab(d, [x as number, 222], hi(w as string), { size: 14, at: 0.2 + i * 0.3 }));
      },
      ['slow', 'together', 'different'],
      {
        question: b('Which word means “again and again”?', '“कई बार” के लिए कौन-सा शब्द है?'),
        options: [hi('साथ-साथ'), hi('धीरे-धीरे'), hi('बार-बार')],
        answer: 2,
        why: b('बार means a time; बार-बार, time after time.', 'बार-बार यानी एक के बाद एक कई बार।'),
      },
    ),
  ],
};

const polite: Lesson = {
  id: 'c4-hindi-ch7-polite',
  section: 'words',
  title: b('Polite words', 'विनम्र शब्द'),
  steps: [
    step(
      'story',
      b('The king says कृपा करके (please) and धन्यवाद (thank you); the young man says क्षमा कीजिएगा (excuse me). Good manners!', 'कहानी में राजा कहता है कृपा करके और धन्यवाद। नौजवान कहता है क्षमा कीजिएगा। ये शब्द विनम्रता दिखाते हैं।'),
      d => {
        ground(d);
        king(d, [70, G], 120);
        person(d, { at: [240, G], pose: 'say', look: 'boy', height: 104, facing: 'left', start: 0.3 });
        bubble(d, [100, 40], 100, 32, hi('धन्यवाद'), [84, 72], { size: 16, at: 0.5 });
        bubble(d, [234, 52], 120, 32, hi('क्षमा कीजिए'), [232, 86], { size: 16, at: 0.9 });
      },
      ['polite', 'please', 'sorry'],
    ),
    step(
      'when',
      b('कृपया when we ask; धन्यवाद when someone helps; क्षमा कीजिए after a mistake; आपका आभार to thank someone warmly.', 'माँगते समय कृपया, मदद मिलने पर धन्यवाद, गलती पर क्षमा कीजिए, दिल से धन्यवाद के लिए आपका आभार।'),
      d => {
        POLITE.forEach((p, i) => {
          const y = 34 + i * 50;
          card(d, [86, y], 130, 36, hi(p.word), { size: 16, mark: true, at: i * 0.35 });
          lab(d, [236, y + 5], p.en, { size: 14, at: 0.15 + i * 0.35 });
        });
      },
      ['please', 'sorry', 'you'],
      {
        question: b('A friend helps you pick up your books. You say…', 'दोस्त ने गिरी किताबें उठाने में मदद की। तुम कहोगे…'),
        options: [hi('धन्यवाद'), hi('क्षमा कीजिए'), hi('कृपया')],
        answer: 0,
        why: b('We thank people who help us.', 'मदद करने वाले को धन्यवाद कहते हैं।'),
      },
    ),
  ],
};

const likes: Lesson = {
  id: 'c4-hindi-ch7-likes',
  section: 'words',
  title: b('What I like', 'मुझे क्या पसंद है'),
  steps: [
    step(
      'things',
      b('Some like reading stories, some like drawing, singing, or looking after plants. What do you like?', 'किसी को कहानियाँ पढ़ना पसंद है, किसी को चित्र बनाना, गाना या पौधों की देखभाल। तुम्हें क्या पसंद है?'),
      d => {
        ground(d);
        person(d, { at: [44, G], pose: 'hold', look: 'girl', height: 84, holding: 'book' });
        thing(d, 'palette', { at: [120, 150], size: 18, start: 0.3 });
        thing(d, 'brush', { at: [140, 120], size: 14, start: 0.4 });
        person(d, { at: [200, G], pose: 'say', look: 'boy', height: 84, start: 0.6 });
        thing(d, 'plant', { at: [276, G], size: 20, start: 0.9 });
        LIKES.forEach((l, i) => lab(d, [nth([44, 128, 200, 276], i), 222], hi(l.hi), { size: 12, at: 0.2 + i * 0.3 }));
      },
      ['read', 'draw', 'sing', 'garden'],
    ),
    step(
      'say',
      b('Say it like this: मुझे ___ पसंद है. For example: मुझे चित्र बनाना पसंद है.', 'ऐसे कहो: मुझे ___ पसंद है। जैसे: मुझे चित्र बनाना पसंद है।'),
      d => {
        card(d, [160, 70], 240, 40, hi('मुझे ___ पसंद है।'), { size: 18, mark: true });
        card(d, [160, 140], 240, 40, hi('मुझे चित्र बनाना पसंद है।'), { size: 16, at: 0.6 });
        thing(d, 'palette', { at: [160, 200], size: 16, start: 0.9 });
      },
      ['draw', 'happy'],
      {
        question: b('Which sentence tells what someone likes?', 'किस वाक्य में पसंद की बात है?'),
        options: [hi('मुझे गीत गाना पसंद है।'), hi('मैं कल स्कूल गया।'), hi('वह राजा था।')],
        answer: 0,
        why: b('It uses मुझे … पसंद है.', 'इसमें “मुझे … पसंद है” है।'),
      },
    ),
  ],
};

/** One half of the spot-the-difference picture. `changed` adds the five extra things. */
function diffScene(d: Draw, x0: number, changed: boolean, at = 0): void {
  const o = (k: number): Opts => ({ at: at + k * 0.1 });
  d.rect([x0, 40], [x0 + 140, 196], { role: 'grid', stroke: 2, ...o(0) });
  d.path([[x0, 180], [x0 + 140, 180]], { role: 'grid', stroke: 2, ...o(0) });
  thing(d, 'house', { at: [x0 + 50, 180], size: 26, start: at + 0.1 });
  thing(d, 'tree', { at: [x0 + 112, 180], size: 18, start: at + 0.2 });
  if (changed) {
    thing(d, 'sun', { at: [x0 + 28, 62], size: 10, start: at + 0.3 });
    animal(d, 'bird', { at: [x0 + 100, 66], scale: 0.4, start: at + 0.3 });
    d.rect([x0 + 30, 150], [x0 + 40, 160], { stroke: 2, ...o(3) });
    thing(d, 'flower', { at: [x0 + 90, 170], size: 8, start: at + 0.4 });
    thing(d, 'ball', { at: [x0 + 20, 172], size: 7, start: at + 0.4 });
  }
}

const spot: Lesson = {
  id: 'c4-hindi-ch7-spot',
  section: 'more',
  title: b('Spot the differences', 'अंतर खोजो'),
  steps: [
    step(
      'look',
      b('These two pictures look alike, but the right one has 5 extra things. Can you find them?', 'ये दोनों चित्र एक जैसे लगते हैं, पर दाएँ वाले में 5 चीज़ें ज़्यादा हैं। खोज सकते हो?'),
      d => {
        diffScene(d, 12, false);
        diffScene(d, 168, true, 0.3);
      },
      ['picture', 'different', 'search'],
    ),
    step(
      'found',
      b(`Found them: ${DIFFERENCES.map(x => x.en).join(', ')}.`, `ये रहे: ${DIFFERENCES.map(x => x.hi).join(', ')}।`),
      d => {
        diffScene(d, 12, false);
        diffScene(d, 168, true);
        const marks: Pt[] = [[196, 62], [268, 66], [203, 155], [258, 168], [188, 172]];
        marks.forEach((m, i) => d.circle(m, 13, { role: 'accent', stroke: 2.5, at: 0.3 + i * 0.25 }));
      },
      ['eye', 'puzzle'],
      {
        question: b('How many differences are there?', 'कुल कितने अंतर हैं?'),
        options: [b('3', '3'), b('5', '5'), b('7', '7')],
        answer: 1,
        why: b(`Sun, bird, window, flower and ball: ${DIFFERENCES.length}.`, `सूरज, चिड़िया, खिड़की, फूल, गेंद: ${DIFFERENCES.length}।`),
      },
    ),
  ],
};

const windDust: Lesson = {
  id: 'c4-hindi-ch7-wind-dust',
  section: 'more',
  title: b('The wind and the dust', 'हवा और धूल'),
  steps: [
    step(
      'chase',
      b('In the poem हवा और धूल, the wind pokes the sleeping dust and runs. The dust wakes up and flies after it, looking left and right.', 'कविता हवा और धूल में हवा सोई धूल को छेड़कर भाग जाती है। धूल जागती है और उसके पीछे उड़ती है, इधर-उधर खोजती है।'),
      d => {
        ground(d);
        [70, 90, 110].forEach((y, i) => d.path(wave([30, y], [150, y], 6, 2, 16), { role: 'primary', stroke: 2.5, at: i * 0.15, move: { at: 0.6, dur: 1.4, translate: [130, 0] } }));
        glyph(d, dustCloud, { at: [80, 170], size: 30, start: 0.5, move: { at: 1, dur: 1.4, translate: [120, -50] } });
      },
      ['wind', 'dust', 'run'],
    ),
    step(
      'gone',
      b('At last the dust drops down with a thud, and the wind slips away. “हवा-हवाई हो जाना” means to vanish without a trace.', 'आखिर धूल धप्प से नीचे गिरती है और हवा गायब हो जाती है। “हवा-हवाई हो जाना” यानी अचानक गायब हो जाना।'),
      d => {
        ground(d);
        glyph(d, dustCloud, { at: [120, 100], size: 30, move: { at: 0.3, dur: 0.6, translate: [0, 70] } });
        [60, 80].forEach((y, i) => d.path(wave([200, y], [290, y], 5, 2, 12), { role: 'primary', stroke: 2.5, at: 0.6, hideAt: 1.4 + i * 0.1 }));
        card(d, [230, 140], 130, 36, hi('हवा-हवाई'), { size: 18, mark: true, at: 1.2 });
      },
      ['wind', 'dust'],
      {
        question: b('Who runs away first in the poem?', 'कविता में पहले कौन भागती है?'),
        options: [hi('हवा'), hi('धूल'), hi('राजा')],
        answer: 0,
        why: b('The wind pokes the dust and runs off.', 'हवा धूल को छेड़कर भागती है।'),
      },
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 7,
  topicId: 'class4.hindi.7',
  title: chapterTitle(4, 'hindi', 7),
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '7' },
    { id: 'reading', title: b('Picture stories', 'चित्रकथा'), ref: '7' },
    { id: 'words', title: b('Language', 'भाषा की बात'), ref: '7' },
    { id: 'more', title: b('Find and enjoy', 'खोजिए और आनंद लीजिए'), ref: '7' },
  ],
  lessons: [kingLesson, praise, honest, fake, comic, meanings, onlyHi, repeat, polite, likes, spot, windDust],
};
