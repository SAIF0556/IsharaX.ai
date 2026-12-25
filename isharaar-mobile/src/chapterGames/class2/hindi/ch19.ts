/**
 * Chapter games for Class 2 Hindi, chapter 19: Out (आउट). Book: Sarangi, bhsr119.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch19-`. Test: __tests__/chapterGames/class2/hindi/ch19.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { bat, padlock, racket, ragBall } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, hi } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { BALL_PARTS, GAME_THINGS, GAMES_PLAYED } from '@/lineart/lessons/class2/hindi/ch19';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
/** The book asks to write the event numbers as words (page 90). */
const NUMBER_WORDS = ['एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह'] as const;

export const CHAPTER_19_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 19,
  topicId: 'class2.hindi.19',
  games: [
    {
      id: 'c2-hindi-ch19-quiz',
      kind: 'quiz',
      title: bi('Out! The story', 'आउट! कहानी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: words(['बल्ला', 'रस्सी', 'गेंद']),
          answer: 0,
          why: bi('A flat blade and a handle: a bat (बल्ला).', 'चपटा और लंबा, हाथ में पकड़ने का: बल्ला।'),
          scene: picture(d => glyph(d, bat, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('What was on Mohit’s door?', 'मोहित के दरवाज़े पर क्या लगा था?'),
          options: words(['पर्दा', 'ताला', 'झंडा']),
          answer: 1,
          why: bi('The house was locked, so the ball stayed inside.', 'घर पर ताला था, गेंद अंदर रह गई।'),
          scene: picture(d => glyph(d, padlock, { at: [160, 120], size: 70 })),
        },
        { question: bi('Where did the ball go?', 'गेंद कहाँ चली गई?'), options: words(['पेड़ पर', 'नदी में', 'मोहित के आँगन में']), answer: 2, why: bi('Babli hit it into Mohit’s courtyard.', 'बबली ने गेंद मोहित के आँगन में पहुँचा दी।') },
        { question: bi('Who knew how to make a ball?', 'किसे गेंद बनानी आती थी?'), options: words(['जीत को', 'बबली को', 'मोहित को']), answer: 1, why: bi('Babli said she could make one.', 'बबली ने कहा कि उसे गेंद बनानी आती है।') },
        {
          question: bi('This new ball is made of…', 'यह नई गेंद किससे बनी है?'),
          options: [bi('rags and twine', 'कपड़े और सुतली'), bi('wood', 'लकड़ी'), bi('stone', 'पत्थर')],
          answer: 0,
          why: bi('Rags, paper and foil, tied with twine.', 'कतरनें, कागज़ और पन्नी, सुतली से बँधी।'),
          scene: picture(d => glyph(d, ragBall, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('Which game uses this?', 'इससे कौन-सा खेल खेलते हैं?'),
          options: words(['कंचा', 'फुटबॉल', 'बैडमिंटन']),
          answer: 2,
          why: bi('A racket and a shuttle: badminton.', 'रैकेट और चिड़िया: बैडमिंटन।'),
          scene: picture(d => glyph(d, racket, { at: [160, 120], size: 80 })),
        },
      ],
    },
    {
      id: 'c2-hindi-ch19-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Jeet and Babli played on a school day.', 'जीत और बबली स्कूल के दिन खेले।'), isTrue: false, why: bi('It was a holiday.', 'उस दिन छुट्टी थी।') },
        { statement: bi('The two skipped rope.', 'दोनों ने रस्सी कूदी।'), isTrue: true, why: bi('Rope was their first game.', 'पहला खेल रस्सी कूद था।') },
        { statement: bi('Mohit gave the ball back.', 'मोहित ने गेंद लौटा दी।'), isTrue: false, why: bi('His house was locked; no one was there.', 'उसके घर ताला था।') },
        { statement: bi('Babli tied the ball with twine.', 'बबली ने गोले को सुतली से कसा।'), isTrue: true, why: bi('Twine held the rags together.', 'सुतली से कतरनें बँधी रहीं।') },
        { statement: bi('At the end Babli caught the whole ball.', 'आखिर में बबली ने पूरी गेंद पकड़ी।'), isTrue: false, why: bi('The ball came open; she caught one rag.', 'गेंद खुल गई; उसने एक कपड़ा पकड़ा।') },
      ],
    },
    {
      id: 'c2-hindi-ch19-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('The games, in the story’s order', 'कहानी के खेल, क्रम से'), items: words(GAMES_PLAYED), why: bi('Rope, hide and seek, gilli-danda, then cricket.', 'रस्सी, छुपन-छुपाई, गिल्ली-डंडा, फिर क्रिकेट।') },
        {
          prompt: bi('What happened first?', 'पहले क्या हुआ?'),
          items: [bi('Ball in the courtyard', 'गेंद आँगन में'), bi('Rags collected', 'कतरनें जमा कीं'), bi('A गोला made', 'गोला बनाया'), bi('Tied with twine', 'सुतली से कसा')],
          why: bi('The ball was lost, so they made a new one.', 'गेंद खोई, तो नई गेंद बनाई।'),
        },
        {
          prompt: bi('And then?', 'फिर क्या हुआ?'),
          items: [bi('Babli threw', 'बबली ने गेंद फेंकी'), bi('Jeet hit it', 'जीत ने बल्ला घुमाया'), bi('The ball came open', 'गेंद खुल गई'), bi('“Out!”', '“आउट!”')],
          why: bi('Throw, hit, open, out.', 'फेंकी, मारी, खुली, आउट।'),
        },
        { prompt: bi('Make the word कपड़ा.', 'शब्द बनाओ: कपड़ा'), items: words(akshars('कपड़ा')), why: bi('क + प + ड़ा = कपड़ा.', 'क + प + ड़ा = कपड़ा।') },
        { prompt: bi('Make the word सुतली.', 'शब्द बनाओ: सुतली'), items: words(akshars(BALL_PARTS[3])), why: bi('सु + त + ली = सुतली.', 'सु + त + ली = सुतली।') },
      ],
    },
    {
      id: 'c2-hindi-ch19-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Game and its thing', 'खेल और उसकी चीज़'), pairs: GAME_THINGS.slice(0, 4).map(([game, it]) => ({ left: hi(game), right: hi(it) })) },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('कतरनें'), right: bi('bits of cloth', 'कपड़े के टुकड़े') },
            { left: hi('सुतली'), right: bi('thick string', 'मोटी रस्सी') },
            { left: hi('गोला'), right: bi('a round lump', 'गोल चीज़') },
          ],
        },
        { prompt: bi('Number and word', 'अंक और शब्द'), pairs: [1, 2, 3, 4].map(n => ({ left: hi(String(n)), right: hi(NUMBER_WORDS[n - 1] ?? '') })) },
        { prompt: bi('More numbers', 'और अंक'), pairs: [3, 4, 5, 6].map(n => ({ left: hi(String(n)), right: hi(NUMBER_WORDS[n - 1] ?? '') })) },
        {
          prompt: bi('Who did it?', 'किसने किया?'),
          pairs: [
            { left: hi('बबली'), right: bi('made the ball', 'गेंद बनाई') },
            { left: hi('जीत'), right: bi('hit the new ball', 'नई गेंद पर बल्ला मारा') },
            { left: hi('मोहित'), right: bi('was not at home', 'घर पर नहीं था') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch19-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Did it go into the ball?', 'क्या यह गेंद में लगा?'), bins: [bi('In the ball', 'गेंद में लगा'), bi('Not used', 'नहीं लगा')], items: sorted([[BALL_PARTS[0], 0], ['पत्थर', 1], [BALL_PARTS[1], 0], ['लकड़ी', 1], [BALL_PARTS[2], 0], [BALL_PARTS[3], 0]]) },
        { prompt: bi('Played with a ball?', 'क्या यह गेंद से खेलते हैं?'), bins: [bi('With a ball', 'गेंद से'), bi('No ball', 'बिना गेंद')], items: sorted([['क्रिकेट', 0], ['छुपन-छुपाई', 1], ['फुटबॉल', 0], ['रस्सी कूद', 1], ['कबड्डी', 1]]) },
        { prompt: bi('Did Jeet and Babli play it?', 'क्या जीत-बबली ने यह खेला?'), bins: [bi('Played', 'खेला'), bi('Did not', 'नहीं खेला')], items: sorted([['गिल्ली-डंडा', 0], ['फुटबॉल', 1], ['क्रिकेट', 0], ['बैडमिंटन', 1], ['रस्सी कूद', 0]]) },
        { prompt: bi('A person or a thing?', 'व्यक्ति या चीज़?'), bins: [bi('Person', 'व्यक्ति'), bi('Thing', 'चीज़')], items: sorted([['जीत', 0], ['बल्ला', 1], ['मोहित', 0], ['ताला', 1], ['बबली', 0], ['गेंद', 1]]) },
        { prompt: bi('Needs a stick?', 'क्या इसमें डंडा या बल्ला लगता है?'), bins: [bi('Stick or bat', 'डंडा या बल्ला'), bi('No stick', 'नहीं')], items: sorted([['गिल्ली-डंडा', 0], ['कंचा', 1], ['क्रिकेट', 0], ['फुटबॉल', 1]]) },
      ],
    },
    {
      id: 'c2-hindi-ch19-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('जीत और बबली ने ___ कूदी।', 'जीत और बबली ने ___ कूदी।'), options: words(['रस्सी', 'गेंद', 'नदी']), answer: 0, why: bi('They skipped rope.', 'उन्होंने रस्सी कूदी।') },
        { sentence: bi('मोहित के घर पर ___ था।', 'मोहित के घर पर ___ था।'), options: words(['झूला', 'ताला', 'पेड़']), answer: 1, why: bi('The house was locked.', 'घर बंद था, ताला लगा था।') },
        { sentence: bi('बबली ने गोले को ___ से कसा।', 'बबली ने गोले को ___ से कसा।'), options: words(['पानी', 'मिट्टी', 'सुतली']), answer: 2, why: bi('Twine holds it tight.', 'सुतली से गोला कसा।') },
        { sentence: bi('गेंद खुलकर हवा में ___ गई।', 'गेंद खुलकर हवा में ___ गई।'), options: words(['फैल', 'सो']), answer: 0, why: bi('The rags spread out in the air.', 'कतरनें हवा में बिखर गईं।') },
        { sentence: bi('बबली ने उछलकर एक ___ पकड़ा।', 'बबली ने उछलकर एक ___ पकड़ा।'), options: words(['तोता', 'कपड़ा', 'पत्ता']), answer: 1, why: bi('She caught a rag from the ball.', 'उसने गेंद का एक कपड़ा पकड़ा।') },
      ],
    },
  ],
};
