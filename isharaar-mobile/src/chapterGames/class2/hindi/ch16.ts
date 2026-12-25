/**
 * Chapter games for Class 2 Hindi, chapter 16: The Radish (मूली). Book: Sarangi, bhsr116.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch16-`. Test: __tests__/chapterGames/class2/hindi/ch16.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { radish } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, hi } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { LASSI, PARATHA, PULLED_OUT_WITH, PULLERS } from '@/lineart/lessons/class2/hindi/ch16';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_16_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 16,
  topicId: 'class2.hindi.16',
  games: [
    {
      id: 'c2-hindi-ch16-quiz',
      kind: 'quiz',
      title: bi('The big radish', 'बड़ी मूली'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: words(['मूली', 'गाजर', 'आलू']),
          answer: 0,
          why: bi('A long white root with leaves: मूली.', 'पत्तों वाली लंबी सफ़ेद जड़: मूली।'),
          scene: picture(d => glyph(d, radish, { at: [160, 120], size: 90 })),
        },
        { question: bi('Who sowed the radish?', 'मूली किसने बोई?'), options: words(['नानाजी', 'नानी', 'नातिन']), answer: 0, why: bi('Nanaji sowed it in his garden.', 'नानाजी ने बगीचे में बोई।') },
        { question: bi('Whom did Nana call first?', 'नाना ने पहले किसे बुलाया?'), options: words(['कुत्ते को', 'नानी को', 'नातिन को']), answer: 1, why: bi('First Nani came to help.', 'पहले नानी मदद को आईं।') },
        { question: bi('Whom did the नातिन call?', 'नातिन ने किसे बुलाया?'), options: words(['नाना को', 'बिल्ली को', 'अपने कुत्ते को']), answer: 2, why: bi('She called her dog.', 'उसने अपने कुत्ते को बुलाया।') },
        { question: bi('How many pulled the radish out?', 'कितनों ने मिलकर मूली निकाली?'), options: [PULLED_OUT_WITH, 1, 2].map(n => hi(String(n))), answer: 0, why: bi('All four together.', 'चारों ने मिलकर।') },
        { question: bi('What does थामा mean?', 'थामा का अर्थ क्या है?'), options: [bi('held on to', 'पकड़ा'), bi('let go', 'छोड़ा'), bi('ran away', 'भागा')], answer: 0, why: bi('थामा = पकड़ा, held on to.', 'थामा = पकड़ा।') },
      ],
    },
    {
      id: 'c2-hindi-ch16-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Nana pulled the radish out alone.', 'नाना ने अकेले मूली निकाल ली।'), isTrue: false, why: bi('He could not do it alone.', 'वे अकेले नहीं निकाल पाए।') },
        { statement: bi('The radish grew fat and long.', 'मूली मोटी और लंबी उगी।'), isTrue: true, why: bi('Just as Nanaji wished.', 'जैसा नानाजी ने कहा था।') },
        { statement: bi('The dog held the नातिन.', 'कुत्ते ने नातिन को थामा।'), isTrue: true, why: bi('The dog was at the end of the line.', 'कुत्ता सबसे पीछे था।') },
        { statement: bi('Nani and Nana together pulled it out.', 'नाना-नानी दोनों ने मिलकर मूली निकाल ली।'), isTrue: false, why: bi('Two were not enough.', 'दो से नहीं निकली।') },
        { statement: bi('Working together, they did it.', 'मिलकर काम किया तो मूली निकल आई।'), isTrue: true, why: bi('All four pulled together.', 'चारों ने मिलकर ज़ोर लगाया।') },
      ],
    },
    {
      id: 'c2-hindi-ch16-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Who joined the pull, in order?', 'खींचने कौन-कौन आया, क्रम से?'), items: words(PULLERS), why: bi('Nana, then Nani, then the girl, then the dog.', 'नाना, फिर नानी, फिर नातिन, फिर कुत्ता।') },
        {
          prompt: bi('What happened?', 'क्या-क्या हुआ?'),
          items: [bi('Nanaji sowed it', 'नानाजी ने बोई'), bi('It grew big', 'मूली बड़ी हुई'), bi('All pulled', 'सबने खींचा'), bi('It came out', 'मूली निकली')],
          why: bi('Sow, grow, pull, out.', 'बोई, उगी, खींची, निकली।'),
        },
        { prompt: bi('Make the word नातिन.', 'शब्द बनाओ: नातिन'), items: words(akshars('नातिन')), why: bi('ना + ति + न = नातिन.', 'ना + ति + न = नातिन।') },
        { prompt: bi('Make the word पराँठा.', 'शब्द बनाओ: पराँठा'), items: words(akshars('पराँठा')), why: bi('प + राँ + ठा = पराँठा.', 'प + राँ + ठा = पराँठा।') },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: words(['नानी ने', 'नाना को', 'थामा']), why: bi('नानी ने नाना को थामा.', 'नानी ने नाना को थामा।') },
      ],
    },
    {
      id: 'c2-hindi-ch16-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Who held whom?', 'किसने किसे थामा?'),
          pairs: [
            { left: hi('कुत्ता'), right: hi('नातिन को') },
            { left: hi('नातिन'), right: hi('नानी को') },
            { left: hi('नानी'), right: hi('नाना को') },
            { left: hi('नाना'), right: hi('मूली को') },
          ],
        },
        {
          prompt: bi('Family words', 'रिश्ते के शब्द'),
          pairs: [
            { left: hi('नाना'), right: bi('mother’s father', 'माँ के पिता') },
            { left: hi('नानी'), right: bi('mother’s mother', 'माँ की माँ') },
            { left: hi('नातिन'), right: bi('daughter’s daughter', 'बेटी की बेटी') },
          ],
        },
        {
          prompt: bi('What goes into what?', 'किसमें क्या डलता है?'),
          pairs: [
            { left: hi('पराँठा'), right: hi('आटा') },
            { left: hi('लस्सी'), right: hi('दही') },
            { left: hi('सलाद'), right: hi('मूली') },
          ],
        },
        {
          prompt: bi('Opposites', 'उल्टे शब्द'),
          pairs: [
            { left: hi('मोटी'), right: hi('पतली') },
            { left: hi('लंबी'), right: hi('छोटी') },
            { left: hi('गरम'), right: hi('ठंडी') },
          ],
        },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('थामा'), right: bi('held on to', 'पकड़ा') },
            { left: hi('ज़ोर'), right: bi('strength', 'ताकत') },
            { left: hi('दावत'), right: bi('a feast', 'भोज') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch16-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Parathas or lassi?', 'पराँठा या लस्सी?'), bins: [bi('Paratha', 'पराँठा'), bi('Lassi', 'लस्सी')], items: sorted([['आटा', 0], ['दही', 1], ['मूली', 0], ['बर्फ़', 1], ['घी', 0]]) },
        { prompt: bi('Did they pull the radish?', 'क्या इसने मूली खींची?'), bins: [bi('Pulled', 'खींची'), bi('Did not', 'नहीं')], items: sorted([['नाना', 0], ['बिल्ली', 1], ['कुत्ता', 0], ['चूहा', 1], ['नानी', 0]]) },
        { prompt: bi('Hot or cold?', 'गरम या ठंडा?'), bins: [bi('Hot', 'गरम'), bi('Cold', 'ठंडा')], items: sorted([['पराँठा', 0], ['लस्सी', 1], ['चाय', 0], ['बर्फ़', 1]]) },
        { prompt: bi('Grows under the ground?', 'क्या यह ज़मीन के नीचे उगता है?'), bins: [bi('Under the ground', 'ज़मीन के नीचे'), bi('Above', 'ऊपर')], items: sorted([['मूली', 0], ['आम', 1], ['गाजर', 0], ['केला', 1], ['आलू', 0]]) },
        { prompt: bi('A person or an animal?', 'व्यक्ति या जानवर?'), bins: [bi('Person', 'व्यक्ति'), bi('Animal', 'जानवर')], items: sorted([['नातिन', 0], ['कुत्ता', 1], ['नानाजी', 0], ['गाय', 1]]) },
      ],
    },
    {
      id: 'c2-hindi-ch16-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('नानाजी ने बगीचे में ___ बोई।', 'नानाजी ने बगीचे में ___ बोई।'), options: words(['मूली', 'रोटी', 'गेंद']), answer: 0, why: bi('He sowed a radish.', 'उन्होंने मूली बोई।') },
        { sentence: bi('नानी ने नाना को ___।', 'नानी ने नाना को ___।'), options: words(['छोड़ा', 'थामा', 'डाँटा']), answer: 1, why: bi('She held on to him.', 'नानी ने नाना को थामा।') },
        { sentence: bi('नातिन ने अपने ___ को बुलाया।', 'नातिन ने अपने ___ को बुलाया।'), options: words(['तोते', 'घोड़े', 'कुत्ते']), answer: 2, why: bi('She called her dog.', 'उसने कुत्ते को बुलाया।') },
        { sentence: bi('मूली मोटी और ___ उगी।', 'मूली मोटी और ___ उगी।'), options: words(['लंबी', 'नीली']), answer: 0, why: bi('Fat and long.', 'मोटी और लंबी।') },
        { sentence: bi('लस्सी के लिए ___ चाहिए।', 'लस्सी के लिए ___ चाहिए।'), options: words([LASSI[0], PARATHA[1], 'मिट्टी']), answer: 0, why: bi('Lassi is made from curd.', 'लस्सी दही से बनती है।') },
      ],
    },
  ],
};
