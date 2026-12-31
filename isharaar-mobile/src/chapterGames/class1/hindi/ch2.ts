/**
 * Chapter games for Class 1 Hindi, chapter 2: Grandpa and Grandma (दादा-दादी). Book: Sarangi, ahsr102.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch2-`. Test: __tests__/chapterGames/class1/hindi/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, person } from '@/lineart/gen/figures';
import { akshars, firstLetter, hi, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { A_PICTURES, APPU_WORDS, FISH, GHA_WORDS, KHADI, NOT_A_PICTURES, SWAPS } from '@/lineart/lessons/class1/hindi/ch2';

/** Sort items into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const parts = (w: string) => akshars(w).length;
/** The parts of a word, to put in order. */
const partsOf = (w: string) => akshars(w).map(hi);

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 2,
  topicId: 'class1.hindi.2',
  games: [
    {
      id: 'c1-hindi-ch2-poem-quiz',
      kind: 'quiz',
      title: bi('दादा-दादी quiz', 'दादा-दादी: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do दादा and दादी wear?', 'दादा और दादी क्या पहनते हैं?'),
          options: [hi(KHADI.cloth), bi('Silk', 'रेशम'), bi('Wool', 'ऊन')],
          answer: 0,
          why: bi(`Both wear ${KHADI.colour} ${KHADI.cloth}.`, `दोनों ${KHADI.colour} ${KHADI.cloth} पहनते हैं।`),
          scene: picture(d => {
            person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 116 });
            person(d, { at: [210, 196], pose: 'stand', look: 'woman', height: 108, facing: 'left' });
            ground(d);
          }),
        },
        {
          question: bi(`What colour is their ${KHADI.cloth}?`, `उनकी ${KHADI.cloth} किस रंग की है?`),
          options: [bi(`Brown (${KHADI.colour})`, KHADI.colour), bi('Red (लाल)', 'लाल'), bi('Green (हरी)', 'हरी')],
          answer: 0,
          why: bi(`It is ${KHADI.colour}: brown.`, `खादी ${KHADI.colour} है।`),
        },
        {
          question: bi('Who sings songs in the poem?', 'कविता में गाना कौन गाती हैं?'),
          options: [hi('दादी'), hi('अप्पू'), hi('मीना')],
          answer: 0,
          why: bi('दादी sings songs.', 'दादी गाना गाती हैं।'),
        },
        {
          question: bi('What does दादा do when दादी sings?', 'दादी गाती हैं तो दादाजी क्या करते हैं?'),
          options: [bi('He smiles', 'मुस्कुराते हैं'), bi('He sleeps', 'सो जाते हैं'), bi('He cries', 'रोते हैं')],
          answer: 0,
          why: bi('दादा smiles.', 'दादाजी मुस्कुराते हैं।'),
        },
        {
          question: bi('How many fish are in the picture?', 'चित्र में कितनी मछलियाँ हैं?'),
          options: [hi(`${FISH}`), hi(`${FISH - 1}`), hi(`${FISH + 2}`)],
          answer: 0,
          why: bi(`Count them: 1, 2, 3, ${FISH}.`, `गिनो: 1, 2, 3, ${FISH}।`),
          scene: picture(d => {
            d.rect([30, 50], [290, 200], { role: 'primary', stroke: 2.5 });
            xs(FISH, 60).forEach((x, i) => animal(d, 'fish', { at: [x, i % 2 ? 160 : 110], start: i * 0.3 }));
          }),
        },
        {
          question: bi('What does अप्पा come to get?', 'अप्पा क्या लेने आए?'),
          options: [hi('अप्पम'), hi('अनार'), hi('घड़ी')],
          answer: 0,
          why: bi('He comes to अनंतनगर to get अप्पम.', 'वे अप्पम लेने अनंतनगर आए।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi(`दादा and दादी both wear ${KHADI.cloth}.`, `दादा और दादी दोनों ${KHADI.cloth} पहनते हैं।`), isTrue: true, why: bi(`Both wear ${KHADI.colour} ${KHADI.cloth}.`, `दोनों ${KHADI.colour} ${KHADI.cloth} पहनते हैं।`) },
        { statement: bi(`Their ${KHADI.cloth} is red.`, `उनकी ${KHADI.cloth} लाल है।`), isTrue: false, why: bi(`It is ${KHADI.colour}: brown.`, `उनकी ${KHADI.cloth} ${KHADI.colour} है।`) },
        { statement: bi('दादी sings songs.', 'दादी गाना गाती हैं।'), isTrue: true, why: bi('दादी sings and दादा smiles.', 'दादी गाती हैं और दादाजी मुस्कुराते हैं।') },
        { statement: bi('दादा never sings.', 'दादाजी कभी नहीं गाते।'), isTrue: false, why: bi('Sometimes दादा sings a song too.', 'कभी-कभी दादाजी भी गाना गाते हैं।') },
        { statement: bi('अनार starts with अ.', 'अनार अ से शुरू होता है।'), isTrue: firstLetter('अनार') === 'अ', why: bi('अनार: अ + ना + र.', 'अनार: अ + ना + र।') },
        { statement: bi('घर starts with अ.', 'घर अ से शुरू होता है।'), isTrue: firstLetter('घर') === 'अ', why: bi('घर starts with घ.', 'घर घ से शुरू होता है।') },
      ],
    },
    {
      id: 'c1-hindi-ch2-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्दों को छाँटो'),
      intro: bi('Look at the letters and the parts.', 'अक्षरों को ध्यान से देखो।'),
      rounds: [
        { prompt: bi('Starts with अ or not?', 'अ से शुरू होता है या नहीं?'), bins: [hi('अ'), bi('Not अ', 'अ नहीं')], items: byRule([...A_PICTURES, ...NOT_A_PICTURES], w => firstLetter(w) === 'अ') },
        { prompt: bi('Starts with अ or घ?', 'अ से या घ से?'), bins: [hi('अ'), hi('घ')], items: byRule([...APPU_WORDS.slice(0, 3), ...GHA_WORDS], w => firstLetter(w) === 'अ') },
        { prompt: bi('2 parts or 3 parts?', '2 अक्षर या 3 अक्षर?'), bins: [bi('2 parts', '2 अक्षर'), bi('3 parts', '3 अक्षर')], items: byRule(['दादा', 'नानी', 'मामी', 'अनार', 'अपना', 'नमन'], w => parts(w) === 2) },
        { prompt: bi('3 parts or 4 parts?', '3 अक्षर या 4 अक्षर?'), bins: [bi('3 parts', '3 अक्षर'), bi('4 parts', '4 अक्षर')], items: byRule(['अनार', 'अपना', 'नमन', 'दनादन', 'अमरूद', 'अदरक'], w => parts(w) === 3) },
        {
          prompt: bi('The same part two times?', 'एक ही अक्षर दो बार?'),
          bins: [bi('Same two times', 'दो बार एक ही'), bi('Not the same', 'अलग-अलग')],
          items: byRule(['दादा', 'नाना', 'मामा', 'दादी', 'नानी', 'मामी'], w => akshars(w)[0] === akshars(w)[1]),
        },
      ],
    },
    {
      id: 'c1-hindi-ch2-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Put the parts in order to make अनार.', 'अनार बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('अनार'), why: bi(`${akshars('अनार').join(' + ')} = अनार.`, `${akshars('अनार').join(' + ')} = अनार।`) },
        { prompt: bi('Put the parts in order to make अमरूद.', 'अमरूद बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('अमरूद'), why: bi(`${akshars('अमरूद').join(' + ')} = अमरूद.`, `${akshars('अमरूद').join(' + ')} = अमरूद।`) },
        { prompt: bi('Put the parts in order to make अदरक.', 'अदरक बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('अदरक'), why: bi(`${akshars('अदरक').join(' + ')} = अदरक.`, `${akshars('अदरक').join(' + ')} = अदरक।`) },
        { prompt: bi('Put the parts in order to make मछली.', 'मछली बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('मछली'), why: bi(`${akshars('मछली').join(' + ')} = मछली.`, `${akshars('मछली').join(' + ')} = मछली।`) },
        {
          prompt: bi('Put the poem in order.', 'कविता की बातें क्रम में लगाओ।'),
          items: [bi(`Both wear ${KHADI.cloth}`, `दोनों ${KHADI.cloth} पहनते हैं`), bi('दादी sings', 'दादी गाना गाती हैं'), bi('दादा smiles', 'दादाजी मुस्कुराते हैं'), bi('Sometimes दादा sings too', 'कभी-कभी दादाजी भी गाते हैं')],
        },
      ],
    },
    {
      id: 'c1-hindi-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: ['अनार', 'घड़ी', 'दादी', 'मछली'].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
        {
          prompt: bi('Change द to न. Match.', 'द की जगह न लगाओ। मिलाओ।'),
          pairs: [...SWAPS.map(([from, to]) => ({ left: hi(from), right: hi(to) })), { left: hi('दल'), right: hi('नल') }],
          why: bi('Only the first letter changes.', 'बस पहला अक्षर बदलता है।'),
        },
        {
          prompt: bi('Match the word with its number of parts.', 'शब्द को उसके अक्षरों की गिनती से मिलाओ।'),
          pairs: ['दादा', 'अनार', 'दनादन'].map(w => ({ left: hi(w), right: hi(`${parts(w)}`) })),
        },
        {
          prompt: bi('Who or what is it?', 'कौन या क्या है?'),
          pairs: [
            { left: hi('अप्पू'), right: bi('A boy', 'एक लड़का') },
            { left: hi('अप्पा'), right: bi('His father', 'उसके पिता') },
            { left: hi('अप्पम'), right: bi('A rice pancake', 'चावल का पकवान') },
            { left: hi('अनंतनगर'), right: bi('A town', 'एक शहर') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('घड़ी'), right: bi('It shows the time', 'समय बताती है') },
            { left: hi('घर'), right: bi('We live in it', 'हम इसमें रहते हैं') },
            { left: hi('मछली'), right: bi('It lives in water', 'पानी में रहती है') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi(`दादा and दादी wear ___ ${KHADI.cloth}.`, `दादा और दादी ___ ${KHADI.cloth} पहनते हैं।`), options: [bi('brown', KHADI.colour), bi('red', 'लाल'), bi('blue', 'नीली')], answer: 0, why: bi(`Their ${KHADI.cloth} is brown (${KHADI.colour}).`, `उनकी ${KHADI.cloth} ${KHADI.colour} है।`) },
        { sentence: bi('दादी sings and दादा ___.', 'दादी गाती हैं और दादाजी ___।'), options: [bi('smiles', 'मुस्कुराते हैं'), bi('sleeps', 'सो जाते हैं'), bi('cries', 'रोते हैं')], answer: 0, why: bi('दादा smiles.', 'दादाजी मुस्कुराते हैं।') },
        { sentence: bi('Change द to न: दादी becomes ___.', 'द की जगह न: दादी से ___ बनता है।'), options: [hi('नानी'), hi('मामी'), hi('दादा')], answer: 0, why: bi('दा + दी → ना + नी.', 'दा + दी → ना + नी।') },
        { sentence: bi('___ starts with घ.', '___ घ से शुरू होता है।'), options: [hi('घड़ी'), hi('अनार'), hi('दादी')], answer: 0, why: bi('घड़ी: घ + ड़ी.', 'घड़ी: घ + ड़ी।') },
        { sentence: bi('अप्पा comes to get ___.', 'अप्पा ___ लेने आए।'), options: [hi('अप्पम'), hi('अनार'), hi('घड़ी')], answer: 0, why: bi('He comes to get अप्पम.', 'वे अप्पम लेने आए।') },
      ],
    },
  ],
};
