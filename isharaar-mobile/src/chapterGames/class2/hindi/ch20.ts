/**
 * Chapter games for Class 2 Hindi, chapter 20: Hide and Seek (छुपन-छुपाई). Book: Sarangi, bhsr120.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch20-`. Test: __tests__/chapterGames/class2/hindi/ch20.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { cupboard, door, sheetOnLine } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, hi } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { CHAINS, COUNT_TO, FOUND, FOUND_BY_JEET, HIDER_NOT_FOUND } from '@/lineart/lessons/class2/hindi/ch20';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_20_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 20,
  topicId: 'class2.hindi.20',
  games: [
    {
      id: 'c2-hindi-ch20-quiz',
      kind: 'quiz',
      title: bi('Who hid where?', 'कौन कहाँ छिपा?'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who hid behind this?', 'इसके पीछे कौन छिपा था?'),
          options: words(['बबली', 'मोहित', 'सिमरन']),
          answer: 0,
          why: bi('Babli hid behind the cupboard.', 'बबली अलमारी के पीछे थी।'),
          scene: picture(d => glyph(d, cupboard, { at: [160, 200], size: 70, standing: true })),
        },
        {
          question: bi('Who hid behind the door?', 'दरवाज़े के पीछे कौन मिला?'),
          options: words(['मारिया', 'मोहित', 'नाज़िया']),
          answer: 1,
          why: bi('Mohit was behind the door.', 'मोहित दरवाज़े के पीछे था।'),
          scene: picture(d => glyph(d, door, { at: [160, 200], size: 70, standing: true })),
        },
        {
          question: bi('Was Nazia behind this sheet?', 'क्या नाज़िया इस चादर के पीछे थी?'),
          options: [bi('No', 'नहीं'), bi('Yes', 'हाँ')],
          answer: 0,
          why: bi('Jeet looked there; she was up the tree.', 'जीत ने वहाँ देखा; वह पेड़ पर थी।'),
          scene: picture(d => glyph(d, sheetOnLine, { at: [160, 200], size: 80, standing: true })),
        },
        { question: bi('How many children did Jeet find?', 'जीत ने कितने बच्चों को ढूँढ़ा?'), options: [3, FOUND_BY_JEET, 5].map(n => hi(String(n))), answer: 1, why: bi('Mohit, Babli, Maria and Simran: four.', 'मोहित, बबली, मारिया और सिमरन: चार।') },
        { question: bi('Who said धप्पा to Jeet?', 'जीत को धप्पा किसने दिया?'), options: words(['दादी', 'बबली', HIDER_NOT_FOUND]), answer: 2, why: bi('Nazia jumped down and tapped his back.', 'नाज़िया ने कूदकर पीठ थपथपाई।') },
        { question: bi('What does Jeet do at the end?', 'अंत में जीत क्या करता है?'), options: [bi('Counts again', 'फिर से गिनता है'), bi('Goes home', 'घर चला जाता है')], answer: 0, why: bi('He was caught, so it is his turn again.', 'धप्पा मिला, तो फिर उसकी बारी।') },
      ],
    },
    {
      id: 'c2-hindi-ch20-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi(`Jeet counted up to ${COUNT_TO}.`, `जीत ने ${COUNT_TO} तक गिनती गिनी।`), isTrue: true, why: bi('He counted to a hundred (सौ).', 'उसने सौ तक गिना।') },
        { statement: bi('Maria hid on top of the bed.', 'मारिया पलंग के ऊपर छिपी।'), isTrue: false, why: bi('She was under the bed.', 'वह पलंग के नीचे थी।') },
        { statement: bi('Simran hid behind Dadi.', 'सिमरन दादी के पीछे छिपी।'), isTrue: true, why: bi('Jeet found her in the courtyard.', 'जीत ने उसे आँगन में ढूँढ़ा।') },
        { statement: bi('Jeet found Nazia behind the sheet.', 'जीत को नाज़िया चादर के पीछे मिली।'), isTrue: false, why: bi('She was not there; she was up the tree.', 'वहाँ नहीं थी; वह पेड़ पर थी।') },
        { statement: bi('An elephant can hide behind an ant.', 'हाथी चींटी के पीछे छिप सकता है।'), isTrue: false, why: bi('The elephant is far too big.', 'हाथी बहुत बड़ा है।') },
      ],
    },
    {
      id: 'c2-hindi-ch20-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Who was found where?', 'कौन कहाँ मिला?'), pairs: FOUND.map(([who, where]) => ({ left: hi(who), right: hi(where) })) },
        {
          prompt: bi('Which word comes next?', 'अगला शब्द कौन-सा?'),
          pairs: CHAINS.map(chain => ({ left: hi(chain[0]), right: hi(chain[1]) })),
          why: bi('The next word starts with the last letter.', 'अगला शब्द आखिरी अक्षर से शुरू होता है।'),
        },
        {
          prompt: bi('Opposites', 'उल्टे शब्द'),
          pairs: [
            { left: hi('ऊपर'), right: hi('नीचे') },
            { left: hi('आगे'), right: hi('पीछे') },
            { left: hi('अंदर'), right: hi('बाहर') },
          ],
        },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('ढूँढ़ना'), right: bi('to look for', 'खोजना') },
            { left: hi('छिपना'), right: bi('to hide', 'ओट में जाना') },
            { left: hi('बारी'), right: bi('one’s turn', 'मौका') },
          ],
        },
        {
          prompt: bi('Animal and what it has', 'जानवर और उसकी पहचान'),
          pairs: [
            { left: hi('हाथी'), right: bi('a trunk', 'लंबी सूँड') },
            { left: hi('सारस'), right: bi('long legs', 'लंबी टाँगें') },
            { left: hi('साँप'), right: bi('no legs', 'पैर नहीं') },
          ],
          why: bi('Look at the animals in the picture lesson.', 'पाठ के चित्र में जानवर देखो।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch20-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Who did Jeet find first?', 'जीत को कौन पहले मिला?'), items: FOUND.map(([who]) => hi(who)), why: bi('Mohit, then Babli, then Maria, then Simran.', 'मोहित, फिर बबली, फिर मारिया, फिर सिमरन।') },
        ...CHAINS.map(chain => ({
          prompt: bi('Make the word chain', 'शब्दों की कड़ी बनाओ'),
          items: words(chain),
          why: bi('Each word starts with the last letter of the one before.', 'हर शब्द पिछले शब्द के आखिरी अक्षर से शुरू होता है।'),
        })),
        { prompt: bi('Make the word अलमारी.', 'शब्द बनाओ: अलमारी'), items: words(akshars('अलमारी')), why: bi('अ + ल + मा + री = अलमारी.', 'अ + ल + मा + री = अलमारी।') },
      ],
    },
    {
      id: 'c2-hindi-ch20-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('In the room or in the courtyard?', 'कमरे में या आँगन में?'), bins: [bi('Room', 'कमरा'), bi('Courtyard', 'आँगन')], items: sorted([['अलमारी', 0], ['दादी', 1], ['पलंग', 0], ['चादर', 1]]) },
        { prompt: bi('Did Jeet find them?', 'क्या जीत ने इन्हें ढूँढ़ा?'), bins: [bi('Found', 'मिल गए'), bi('Not found', 'नहीं मिली')], items: sorted([[FOUND[0][0], 0], [HIDER_NOT_FOUND, 1], [FOUND[1][0], 0], [FOUND[2][0], 0], [FOUND[3][0], 0]]) },
        { prompt: bi('Does it begin with ल?', 'क्या यह ल से शुरू होता है?'), bins: [bi('Begins with ल', 'ल से'), bi('No', 'नहीं')], items: sorted([['लड्डू', 0], ['डफली', 1], ['लट्टू', 0], ['खेल', 1], ['लकड़ी', 0], ['पानी', 1]]) },
        { prompt: bi('A place word?', 'क्या यह जगह बताने वाला शब्द है?'), bins: [bi('Place word', 'जगह का शब्द'), bi('A thing', 'चीज़')], items: sorted([['पीछे', 0], ['पलंग', 1], ['नीचे', 0], ['चादर', 1], ['ऊपर', 0]]) },
        { prompt: bi('Animal or thing?', 'जानवर या चीज़?'), bins: [bi('Animal', 'जानवर'), bi('Thing', 'चीज़')], items: sorted([['कौआ', 0], ['अलमारी', 1], ['साँप', 0], ['दरवाज़ा', 1], ['सारस', 0]]) },
      ],
    },
    {
      id: 'c2-hindi-ch20-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('जीत ने ___ तक गिनती गिनी।', 'जीत ने ___ तक गिनती गिनी।'), options: words(['दस', 'सौ', 'बीस']), answer: 1, why: bi(`He counted to ${COUNT_TO}.`, `उसने ${COUNT_TO} तक गिना।`) },
        { sentence: bi('मोहित दरवाज़े के ___ मिला।', 'मोहित दरवाज़े के ___ मिला।'), options: words(['पीछे', 'ऊपर']), answer: 0, why: bi('He hid behind the door.', 'वह दरवाज़े के पीछे था।') },
        { sentence: bi('मारिया पलंग के ___ मिली।', 'मारिया पलंग के ___ मिली।'), options: words(['ऊपर', 'पीछे', 'नीचे']), answer: 2, why: bi('She hid under the bed.', 'वह पलंग के नीचे थी।') },
        { sentence: bi('नाज़िया ने पेड़ से कूदकर ___ दिया।', 'नाज़िया ने पेड़ से कूदकर ___ दिया।'), options: words(['धप्पा', 'खाना', 'पानी']), answer: 0, why: bi('She tapped Jeet: धप्पा!', 'उसने जीत को धप्पा दिया।') },
        { sentence: bi(`${CHAINS[0].slice(0, 3).join(', ')}, ___`, `${CHAINS[0].slice(0, 3).join(', ')}, ___`), options: words(['पानी', CHAINS[0][3], 'गेंद']), answer: 1, why: bi('डफली ends in ल; लट्टू begins with ल.', 'डफली का आखिरी अक्षर ल; लट्टू ल से शुरू।') },
      ],
    },
  ],
};
