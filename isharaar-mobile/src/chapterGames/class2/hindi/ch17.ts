/**
 * Chapter games for Class 2 Hindi, chapter 17: The Rains and the Frogs (बरसात और मेंढक). Book: Sarangi,
 * bhsr117.pdf. The book's "do these letters sound different?" task becomes sorting by written shape. Hindi words
 * being learnt stay in Hindi in both fields; the English explains. Game ids start with `c2-hindi-ch17-`.
 * Test: __tests__/chapterGames/class2/hindi/ch17.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph } from '@/lineart/gen/figures';
import { damru, dryGrass } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, hasLetter, hi } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { CHAIN, CROAK, LETTERS } from '@/lineart/lessons/class2/hindi/ch17';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
/** Sorts words by which of two letters they are written with (bin 0 = first letter). */
const byLetter = (first: string, list: readonly string[]) => list.map(w => ({ text: hi(w), bin: (hasLetter(w, first) ? 0 : 1) as 0 | 1 }));

export const CHAPTER_17_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 17,
  topicId: 'class2.hindi.17',
  games: [
    {
      id: 'c2-hindi-ch17-quiz',
      kind: 'quiz',
      title: bi('Who needs what?', 'किसे क्या चाहिए?'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        { question: bi('What did the cow need?', 'गाय को क्या चाहिए था?'), options: words(['घास', 'पानी', 'दूध']), answer: 0, why: bi('Green grass to eat.', 'खाने को हरी घास।') },
        {
          question: bi('What did the dry grass need?', 'सूखी घास को क्या चाहिए था?'),
          options: words(['धूप', 'पानी', 'पत्थर']),
          answer: 1,
          why: bi('Water, to turn green again.', 'फिर से हरी होने को पानी।'),
          scene: picture(d => glyph(d, dryGrass, { at: [160, 200], size: 90, standing: true })),
        },
        { question: bi('What did the dry river need?', 'सूखी नदी को क्या चाहिए था?'), options: words(['बर्फ़', 'हवा', 'बरसात']), answer: 2, why: bi('Rain to fill it.', 'भरने को बरसात।') },
        {
          question: bi('Who had to call out before the clouds rained?', 'बादलों के बरसने से पहले किसे बोलना था?'),
          options: words(['मेंढक', 'गाय', 'चिड़िया']),
          answer: 0,
          why: bi(`The frogs, ${CROAK}.`, `मेंढकों को, ${CROAK}।`),
          scene: picture(d => animal(d, 'frog', { at: [160, 190], scale: 2 })),
        },
        { question: bi('Why did the frogs hide?', 'मेंढक क्यों छिपे थे?'), options: [bi('Children threw stones', 'बच्चे पत्थर मारते थे'), bi('They were sleepy', 'उन्हें नींद आई थी')], answer: 0, why: bi('Stones hurt them.', 'पत्थरों से चोट लगती थी।') },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: words(['घड़ी', 'डमरू', 'मेंढक']),
          answer: 1,
          why: bi('An hourglass drum: डमरू, written with ड.', 'डमरू, जो ड से लिखा जाता है।'),
          scene: picture(d => glyph(d, damru, { at: [160, 120], size: 80 })),
        },
      ],
    },
    {
      id: 'c2-hindi-ch17-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The cow gave milk at once.', 'गाय ने तुरंत दूध दे दिया।'), isTrue: false, why: bi('She needed grass first.', 'पहले उसे घास चाहिए थी।') },
        { statement: bi('The grass had dried and turned yellow.', 'घास सूखकर पीली हो गई थी।'), isTrue: true, why: bi('It needed water.', 'उसे पानी चाहिए था।') },
        { statement: bi('The children said sorry to the frogs.', 'बच्चों ने मेंढकों से माफ़ी माँगी।'), isTrue: true, why: bi('And promised no more stones.', 'और वादा किया: अब पत्थर नहीं।') },
        { statement: bi('The river was full of water at first.', 'शुरू में नदी पानी से भरी थी।'), isTrue: false, why: bi('It was dry until the rain.', 'बरसात तक नदी सूखी थी।') },
        { statement: bi('ड़ has a dot under it.', 'ड़ के नीचे बिंदी है।'), isTrue: true, why: bi('ड़ = ड + nukta.', 'ड़ = ड + नुक्ता।') },
      ],
    },
    {
      id: 'c2-hindi-ch17-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Whom did they ask, in order?', 'उन्होंने क्रम से किससे पूछा?'), items: words(CHAIN.map(c => c.who)), why: bi('Cow, grass, river, clouds.', 'गाय, घास, नदी, बादल।') },
        {
          prompt: bi('After the frogs agreed', 'मेंढक मान गए, फिर'),
          items: [bi('Frogs called', 'मेंढक बोले'), bi('Clouds rained', 'बादल बरसे'), bi('River flowed', 'नदी बही'), bi('Grass grew green', 'घास हरी हुई')],
          why: bi('Each one helped the next.', 'हर एक से अगले को मदद मिली।'),
        },
        {
          prompt: bi('At the end', 'आखिर में'),
          items: [bi('Gave grass to the cow', 'गाय को घास दी'), bi('Cow gave milk', 'गाय ने दूध दिया'), bi('They drank it', 'दूध पिया'), bi('Went home', 'घर गए')],
          why: bi('Grass, milk, drink, home.', 'घास, दूध, पीना, घर।'),
        },
        { prompt: bi('Make the word मेंढक.', 'शब्द बनाओ: मेंढक'), items: words(akshars('मेंढक')), why: bi('में + ढ + क = मेंढक.', 'में + ढ + क = मेंढक।') },
        { prompt: bi('Make the word बरसात.', 'शब्द बनाओ: बरसात'), items: words(akshars('बरसात')), why: bi('ब + र + सा + त = बरसात.', 'ब + र + सा + त = बरसात।') },
      ],
    },
    {
      id: 'c2-hindi-ch17-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Letter and word', 'अक्षर और शब्द'), pairs: LETTERS.map(l => ({ left: hi(l.letter), right: hi(l.word) })) },
        { prompt: bi('Who needed what?', 'किसे क्या चाहिए था?'), pairs: CHAIN.slice(0, 3).map(c => ({ left: hi(c.who), right: hi(c.needs) })) },
        {
          prompt: bi('Opposites', 'उल्टे शब्द'),
          pairs: [
            { left: hi('सूखी'), right: hi('गीली') },
            { left: hi('भूख'), right: bi('full', 'पेट भरा') },
            { left: hi('बाहर'), right: hi('अंदर') },
          ],
        },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('माफ़ करो'), right: bi('we are sorry', 'क्षमा करो') },
            { left: hi('राह'), right: bi('the way', 'रास्ता') },
            { left: hi('बरसात'), right: bi('the rains', 'बारिश') },
          ],
        },
        {
          prompt: bi('What turned into what?', 'क्या, क्या बन गया?'),
          pairs: [
            { left: bi('dry river', 'सूखी नदी'), right: bi('flowing river', 'बहती नदी') },
            { left: bi('yellow grass', 'पीली घास'), right: bi('green grass', 'हरी घास') },
            { left: bi('hungry children', 'भूखे बच्चे'), right: bi('happy children', 'खुश बच्चे') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch17-sort',
      kind: 'sort',
      title: bi('Sort by letter shape', 'अक्षर देखकर छाँटो'),
      intro: bi('Look for the letter in each word.', 'हर शब्द में अक्षर खोजो।'),
      rounds: [
        { prompt: bi('ड or ड़ (with a dot)?', 'ड या ड़ (बिंदी वाला)?'), bins: [bi('Has ड', 'ड है'), bi('Has ड़', 'ड़ है')], items: byLetter('ड', ['डमरू', 'घड़ी', 'डाली', 'पेड़', 'डिब्बा', 'सड़क']) },
        { prompt: bi('ढ or द?', 'ढ या द?'), bins: [bi('Has ढ', 'ढ है'), bi('Has द', 'द है')], items: byLetter('ढ', ['मेंढक', 'बादाम', 'ढोल', 'दवा', 'ढक्कन']) },
        { prompt: bi('ड or द?', 'ड या द?'), bins: [bi('Has ड', 'ड है'), bi('Has द', 'द है')], items: byLetter('ड', ['डमरू', 'दाल', 'डाकिया', 'दरवाज़ा']) },
        { prompt: bi('Dry or wet?', 'सूखा या गीला?'), bins: [bi('Dry', 'सूखा'), bi('Wet', 'गीला')], items: sorted([['पीली घास', 0], ['बहती नदी', 1], ['सूखी नदी', 0], ['बारिश', 1]]) },
        { prompt: bi('Kind or unkind?', 'अच्छा या बुरा काम?'), bins: [bi('Kind', 'अच्छा'), bi('Unkind', 'बुरा')], items: sorted([['माफ़ी माँगना', 0], ['पत्थर मारना', 1], ['पानी देना', 0], ['चिढ़ाना', 1]]) },
      ],
    },
    {
      id: 'c2-hindi-ch17-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the missing letter', 'छूटा अक्षर भरो'),
      intro: bi('Look at the word and choose the letter.', 'शब्द देखकर अक्षर चुनो।'),
      rounds: [
        {
          sentence: bi('में___क (a frog)', 'में___क'),
          options: words(['ढ', 'द', 'ड']),
          answer: 0,
          why: bi('मेंढक is written with ढ.', 'मेंढक में ढ है।'),
        },
        { sentence: bi('___मरू (a small drum)', '___मरू'), options: words(['द', 'ड', 'ढ']), answer: 1, why: bi('डमरू starts with ड.', 'डमरू ड से शुरू होता है।') },
        {
          sentence: bi('घ___ी (a clock)', 'घ___ी'),
          options: words(['ड', 'द', 'ड़']),
          answer: 2,
          why: bi('घड़ी has ड़, with the dot.', 'घड़ी में बिंदी वाला ड़ है।'),
        },
        { sentence: bi('बा___ाम (an almond)', 'बा___ाम'), options: words(['ड', 'द']), answer: 1, why: bi('बादाम has द.', 'बादाम में द है।') },
        { sentence: bi('घास सूखकर ___ हो गई थी।', 'घास सूखकर ___ हो गई थी।'), options: words(['पीली', 'नीली', 'लाल']), answer: 0, why: bi('Dry grass turns yellow.', 'सूखी घास पीली हो जाती है।') },
      ],
    },
  ],
};
