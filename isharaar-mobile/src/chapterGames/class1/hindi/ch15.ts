/**
 * Chapter games for Class 1 Hindi, chapter 15: Holi (होली). Book: Sarangi, ahsr115.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch15-`. Test: __tests__/chapterGames/class1/hindi/ch15.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { garland, pichkari, pua } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { ending, firstLetter, hasVowel, hi, matraSign } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { AEN_WORDS, AU_PICTURES, FESTIVAL, FIRST_ROWS, FOODS, O_PICTURES, OLI_WORDS } from '@/lineart/lessons/class1/hindi/ch15';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const row = (letter: string) => FIRST_ROWS.find(r => r.letter === letter) ?? FIRST_ROWS[0];
const O = matraSign('ओ');
const AU = matraSign('औ');

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 15,
  topicId: 'class1.hindi.15',
  games: [
    {
      id: 'c1-hindi-ch15-poem-quiz',
      kind: 'quiz',
      title: bi('Holi: quiz', 'होली: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which festival is the poem about?', 'कविता में किस त्योहार की बात है?'),
          options: [hi('दिवाली'), hi(FESTIVAL), hi('राखी')],
          answer: 1,
          why: bi('The poem is about Holi.', 'कविता होली के बारे में है।'),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('पिचकारी'), hi('ढोल'), hi('थाली')],
          answer: 0,
          why: bi('A पिचकारी sprays coloured water.', 'पिचकारी से रंग डालते हैं।'),
          scene: picture(d => {
            glyph(d, pichkari, { at: [150, 110], size: 80 });
          }),
        },
        {
          question: bi('What colour is the गुलाल in the poem?', 'कविता में गुलाल किस रंग का है?'),
          options: [bi('Red', 'लाल'), bi('Blue', 'नीला'), bi('Black', 'काला')],
          answer: 0,
          why: bi('The poem says red गुलाल.', 'कविता में लाल गुलाल है।'),
        },
        {
          question: bi('What do they beat while they sing?', 'गीत गाते समय क्या बजाते हैं?'),
          options: [hi('घंटी'), hi('ढोल')],
          answer: 1,
          why: bi('They beat the ढोल.', 'वे ढोल बजाकर गीत गाते हैं।'),
          scene: picture(d => {
            thing(d, 'drum', { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('Which food is in the poem?', 'कविता में कौन-सा खाना है?'),
          options: [hi('भुट्टा'), hi('जलेबी'), hi(FOODS[0])],
          answer: 2,
          why: bi('The poem names पुए and पकवान.', 'कविता में पुए और पकवान हैं।'),
          scene: picture(d => {
            glyph(d, pua, { at: [130, 110], size: 50 });
            glyph(d, pua, { at: [200, 120], size: 50 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('माला'), hi('मटर')],
          answer: 0,
          why: bi('A garland of flowers: माला.', 'फूलों की माला।'),
          scene: picture(d => {
            glyph(d, garland, { at: [160, 90], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch15-true-false',
      kind: 'true_false',
      title: bi('True or false: Holi', 'सही या गलत: होली'),
      rounds: [
        { statement: bi('Everyone likes Holi.', 'होली सबको अच्छी लगती है।'), isTrue: true, why: bi('The poem says Holi pleased everyone.', 'कविता में होली सबको अच्छी लगती है।') },
        { statement: bi('The friends play Holi alone.', 'मित्रों ने अकेले होली खेली।'), isTrue: false, why: bi('They all played together.', 'सबने मिलकर होली खेली।') },
        { statement: bi('They spray colour with a पिचकारी.', 'पिचकारी से रंग उड़ाते हैं।'), isTrue: true, why: bi('Yes, a पिचकारी sprays colour.', 'हाँ, पिचकारी से रंग उड़ते हैं।') },
        { statement: bi('Guests who come home get nothing to eat.', 'घर आए मेहमान को कुछ नहीं खिलाते।'), isTrue: false, why: bi('We feed everyone who comes home.', 'जो घर आए, उसे खिलाते हैं।') },
        { statement: bi('On Holi we hug everyone.', 'होली पर सबको गले लगाते हैं।'), isTrue: true, why: bi('Holi’s message: hug everyone.', 'होली का संदेश: सबको गले लगाओ।') },
        { statement: bi('कौआ has the matra ो.', 'कौआ में ो की मात्रा है।'), isTrue: hasVowel('कौआ', 'ओ'), why: bi('कौआ has ौ (two strokes).', 'कौआ में ौ है।') },
      ],
    },
    {
      id: 'c1-hindi-ch15-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('What comes first in the poem?', 'कविता में पहले क्या आया?'),
          items: [bi('Holi is here', 'होली आई'), bi('Friends set out', 'टोली निकली'), bi('Hug everyone', 'गले लगाएँ')],
        },
        {
          prompt: bi('Put the poem in order.', 'कविता को क्रम में लगाओ।'),
          items: [bi('Beat the dhol', 'ढोल बजाएँ'), bi('Put on gulal', 'गुलाल लगाएँ'), bi('Make पुए', 'पुए बनाएँ'), bi('Hug everyone', 'गले लगाएँ')],
        },
        { prompt: bi('Make the word पिचकारी.', 'पिचकारी शब्द बनाओ।'), items: [hi('पि'), hi('च'), hi('का'), hi('री')] },
        { prompt: bi('Make the word गुलाल.', 'गुलाल शब्द बनाओ।'), items: [hi('गु'), hi('ला'), hi('ल')] },
        { prompt: bi('Make the word हथौड़ा.', 'हथौड़ा शब्द बनाओ।'), items: [hi('ह'), hi('थौ'), hi('ड़ा')] },
      ],
    },
    {
      id: 'c1-hindi-ch15-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('टोली'), right: bi('A group', 'समूह') },
            { left: hi('गुलाल'), right: bi('Colour powder', 'रंग का पाउडर') },
            { left: hi('पकवान'), right: bi('Tasty dishes', 'स्वाद भरा खाना') },
            { left: hi('पिचकारी'), right: bi('Colour sprayer', 'रंग उड़ाने वाली') },
          ],
        },
        {
          prompt: bi('Match words that end the same way.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: [
            { left: hi(OLI_WORDS[0]), right: hi(OLI_WORDS[1]) },
            { left: hi(AEN_WORDS[0]), right: hi(AEN_WORDS[1]) },
            { left: hi('मेला'), right: hi('केला') },
          ],
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: ['तोता', 'भैंस', 'घंटी', 'छाता'].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
        {
          prompt: bi('Match the word with its matra.', 'शब्द को उसकी मात्रा से मिलाओ।'),
          pairs: [
            { left: hi('मोदक'), right: hi(O) },
            { left: hi('पौधा'), right: hi(AU) },
            { left: hi('केला'), right: hi(matraSign('ए')) },
          ],
        },
        {
          prompt: bi('Match the two meanings of माला.', 'माला के दो अर्थ मिलाओ।'),
          pairs: [
            { left: bi('माला bought …', 'माला ने खरीदी …'), right: bi('a girl', 'लड़की') },
            { left: bi('… a माला', '… फूलों की माला'), right: bi('a garland', 'फूलों का हार') },
            { left: bi('मटर, मक्का start with', 'मटर, मक्का शुरू होते हैं'), right: hi('म') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch15-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Which matra: ो or ौ?', 'कौन-सी मात्रा: ो या ौ?'), bins: [hi(O), hi(AU)], items: byRule([...O_PICTURES.slice(1), ...AU_PICTURES], w => !hasVowel(w, 'औ')) },
        { prompt: bi('Which matra: ो or ौ?', 'कौन-सी मात्रा: ो या ौ?'), bins: [hi(O), hi(AU)], items: byRule(['गोभी', 'ढोल', 'होली', 'लौकी', 'चौका'], w => !hasVowel(w, 'औ')) },
        { prompt: bi('Starts with त or not?', 'त से शुरू या नहीं?'), bins: [bi('Starts with त', 'त से शुरू'), bi('Does not', 'त से नहीं')], items: byRule([...row('त').words, row('त').odd], w => firstLetter(w) === 'त') },
        { prompt: bi('Starts with घ or भ?', 'घ से या भ से?'), bins: [hi('घ'), hi('भ')], items: byRule([...row('घ').words, row('घ').odd, row('भ').odd, 'भेल'], w => firstLetter(w) === 'घ') },
        { prompt: bi('Ends like होली or like मनाएँ?', 'होली जैसा अंत या मनाएँ जैसा?'), bins: [hi('होली'), hi('मनाएँ')], items: byRule([...OLI_WORDS.slice(1), ...AEN_WORDS.slice(1)], w => ending(w) === ending('होली')) },
      ],
    },
    {
      id: 'c1-hindi-ch15-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('कविता ___ के त्योहार के बारे में है।'), options: [hi('होली'), hi('दिवाली')], answer: 0, why: bi('The poem is about Holi.', 'कविता होली के बारे में है।') },
        { sentence: hi('बच्चे ढोल बजाकर गीत ___ हैं।'), options: [hi('खाते'), hi('गाते'), hi('सोते')], answer: 1, why: bi('They beat the dhol and sing.', 'बच्चे ढोल बजाकर गीत गाते हैं।') },
        { sentence: hi('सब एक-दूसरे को लाल ___ लगाते हैं।'), options: [hi('गुलाल'), hi('पुए'), hi('ढोल')], answer: 0, why: bi('They put red गुलाल on each other.', 'सब लाल गुलाल लगाते हैं।') },
        { sentence: hi('बच्चे ___ से रंग डालते हैं।'), options: [hi('थाली'), hi('पिचकारी')], answer: 1, why: bi('They spray colour with a पिचकारी.', 'पिचकारी से रंग डालते हैं।') },
        { sentence: hi('हथ___ड़ा'), options: [hi(O), hi(AU)], answer: 1, why: bi('हथौड़ा has ौ.', 'हथौड़ा में ौ है।') },
        { sentence: hi('म___दक'), options: [hi(O), hi(AU)], answer: 0, why: bi('मोदक has ो.', 'मोदक में ो है।') },
      ],
    },
  ],
};
