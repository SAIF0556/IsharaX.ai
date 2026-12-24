/**
 * Chapter games for Class 1 Hindi, chapter 18: How Lovely This World Is (कितनी प्यारी है ये दुनिया).
 * Book: Sarangi, ahsr118.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c1-hindi-ch18-`. Test: __tests__/chapterGames/class1/hindi/ch18.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { bow, buffalo, egret, parrot, peacock, rabbit } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { firstLetter, hasLetter, hi } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { FIRST_WORDS, LOVES } from '@/lineart/lessons/class1/hindi/ch18';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));

export const CHAPTER_18_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 18,
  topicId: 'class1.hindi.18',
  games: [
    {
      id: 'c1-hindi-ch18-quiz',
      kind: 'quiz',
      title: bi('A lovely world: quiz', 'प्यारी दुनिया: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this bird?', 'यह कौन-सा पक्षी है?'),
          options: [hi('मोर'), hi('तोता'), hi('बगुला')],
          answer: 0,
          why: bi('A peacock (मोर) with its tail fan.', 'पंखे जैसी पूँछ वाला मोर।'),
          scene: picture(d => {
            glyph(d, peacock, { at: [160, 196], size: 60, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What is this bird?', 'यह कौन-सा पक्षी है?'),
          options: [hi('मोर'), hi('तोता'), hi('बगुला')],
          answer: 1,
          why: bi('A parrot (तोता) with a hooked beak.', 'मुड़ी चोंच वाला तोता।'),
          scene: picture(d => {
            glyph(d, parrot, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('Who sits on the buffalo?', 'भैंस पर कौन बैठा है?'),
          options: [hi('खरगोश'), hi('बगुला'), hi('मोर')],
          answer: 1,
          why: bi('An egret (बगुला) rides on the buffalo.', 'बगुला भैंस की पीठ पर बैठा है।'),
          scene: picture(d => {
            glyph(d, buffalo, { at: [160, 196], size: 70, standing: true });
            glyph(d, egret, { at: [134, 109], size: 26, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What is this animal?', 'यह कौन-सा जानवर है?'),
          options: [hi('घोड़ा'), hi('खरगोश')],
          answer: 1,
          why: bi('Long ears: a rabbit (खरगोश).', 'लंबे कान वाला खरगोश।'),
          scene: picture(d => {
            glyph(d, rabbit, { at: [160, 196], size: 50, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('धनुष'), hi('वन'), hi('गाय')],
          answer: 0,
          why: bi('A bow and arrow: धनुष.', 'यह धनुष है।'),
          scene: picture(d => {
            glyph(d, bow, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('In the piece, the child loves …', 'बच्चे को क्या प्यारा लगता है?'),
          options: [bi('The whole world', 'सारी दुनिया'), bi('Nothing', 'कुछ नहीं')],
          answer: 0,
          why: bi('The child loves the whole world.', 'बच्चे को सारी दुनिया प्यारी लगती है।'),
          scene: picture(d => {
            thing(d, 'globe', { at: [160, 110], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch18-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child loves the sun and the rain.', 'बच्चे को सूरज और बारिश अच्छे लगते हैं।'), isTrue: true, why: bi('Wind, sun and rain are all loved.', 'हवा, सूरज और बारिश सब अच्छे लगते हैं।') },
        { statement: bi('The child does not like fish.', 'बच्चे को मछलियाँ अच्छी नहीं लगतीं।'), isTrue: false, why: bi('Birds, animals and fish are all loved.', 'चिड़ियाँ, जानवर और मछलियाँ सब अच्छी लगती हैं।') },
        { statement: bi('The child likes their books and toys.', 'बच्चे को अपनी किताबें और खिलौने अच्छे लगते हैं।'), isTrue: true, why: bi('Books, clothes and toys too.', 'किताबें, कपड़े और खिलौने भी।') },
        { statement: bi('In the picture, the egret and the buffalo are friends.', 'चित्र में बगुला और भैंस दोस्त हैं।'), isTrue: true, why: bi('The egret rides on the buffalo.', 'बगुला भैंस पर बैठा है।') },
        { statement: bi('फूल starts with ध.', 'फूल ध से शुरू होता है।'), isTrue: firstLetter('फूल') === 'ध', why: bi('फूल starts with फ.', 'फूल फ से शुरू होता है।') },
        { statement: bi('धनुष has the letter ष.', 'धनुष में ष है।'), isTrue: hasLetter('धनुष', 'ष'), why: bi('धनुष ends with ष.', 'धनुष के अंत में ष है।') },
      ],
    },
    {
      id: 'c1-hindi-ch18-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('What comes first in the piece?', 'पाठ में पहले क्या आया?'),
          items: [bi('Wind, sun, rain', 'हवा, सूरज, बारिश'), bi('Birds, animals, fish', 'चिड़ियाँ, जानवर, मछलियाँ'), bi('Books, clothes, toys', 'किताबें, कपड़े, खिलौने')],
        },
        {
          prompt: bi('Put the piece in order.', 'पाठ को क्रम में लगाओ।'),
          items: [bi('Earth, sea, sky', 'धरती, समुद्र, आसमान'), bi('Flowers, fruits', 'फूल, फल'), bi('Family', 'माँ, बापू, भाई, बहन'), bi('The whole world', 'सारी दुनिया')],
        },
        { prompt: bi('Make the word खरगोश.', 'खरगोश शब्द बनाओ।'), items: [hi('ख'), hi('र'), hi('गो'), hi('श')] },
        { prompt: bi('Make the word दुनिया.', 'दुनिया शब्द बनाओ।'), items: [hi('दु'), hi('नि'), hi('या')] },
        { prompt: bi('Make the word खिलौना.', 'खिलौना शब्द बनाओ।'), items: [hi('खि'), hi('लौ'), hi('ना')] },
      ],
    },
    {
      id: 'c1-hindi-ch18-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('बापू'), right: bi('Father', 'पिता') },
            { left: hi('आसमान'), right: bi('Sky', 'आकाश') },
            { left: hi('समुद्र'), right: bi('Sea', 'सागर') },
            { left: hi('वन'), right: bi('Forest', 'जंगल') },
          ],
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: ['धनुष', 'फूल', 'खेल'].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
        {
          prompt: bi('Match the word with the letter it shows.', 'शब्द को उसके अक्षर से मिलाओ।'),
          pairs: [
            { left: hi('गाय'), right: hi('य') },
            { left: hi('वन'), right: hi('व') },
            { left: hi('वर्षा'), right: hi('ष') },
          ],
        },
        {
          prompt: bi('Where does it live?', 'यह कहाँ रहता है?'),
          pairs: [
            { left: bi('Fish', 'मछली'), right: bi('In water', 'पानी में') },
            { left: bi('Bird', 'चिड़िया'), right: bi('In a tree', 'पेड़ पर') },
            { left: bi('Cow', 'गाय'), right: bi('On land', 'ज़मीन पर') },
          ],
        },
        {
          prompt: bi('Match the pairs from the piece.', 'पाठ की जोड़ियाँ मिलाओ।'),
          pairs: [
            { left: hi('माँ और'), right: hi('बापू') },
            { left: hi('भाई और'), right: hi('बहन') },
            { left: hi('फूल और'), right: hi('फल') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch18-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Starts with फ or ख?', 'फ से या ख से?'), bins: [hi('फ'), hi('ख')], items: byRule([...FIRST_WORDS.filter(w => firstLetter(w) !== 'ध'), 'खाना'], w => firstLetter(w) === 'फ') },
        { prompt: bi('Has ष or not?', 'ष है या नहीं?'), bins: [bi('Has ष', 'ष है'), bi('No ष', 'ष नहीं')], items: byRule(['धनुष', 'वर्षा', 'गाय', 'वन', 'षट्कोण'], w => hasLetter(w, 'ष')) },
        {
          prompt: bi('Sky or water?', 'आसमान में या पानी में?'),
          bins: [bi('In the sky', 'आसमान में'), bi('In water', 'पानी में')],
          items: [
            { text: hi('सूरज'), bin: 0 },
            { text: hi('बादल'), bin: 0 },
            { text: hi('चाँद'), bin: 0 },
            { text: hi('मछली'), bin: 1 },
            { text: hi('बत्तख'), bin: 1 },
          ],
        },
        {
          prompt: bi('Living thing or not?', 'जीव है या नहीं?'),
          bins: [bi('Living', 'जीव'), bi('Not living', 'जीव नहीं')],
          items: [
            { text: hi('मोर'), bin: 0 },
            { text: hi('भैंस'), bin: 0 },
            { text: hi('मछली'), bin: 0 },
            { text: hi('किताब'), bin: 1 },
            { text: hi('खिलौना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Family or thing?', 'परिवार या चीज़?'),
          bins: [bi('Family', 'परिवार'), bi('Thing', 'चीज़')],
          items: byRule([...LOVES[5], ...LOVES[4].slice(0, 2)], w => (LOVES[5] as readonly string[]).includes(w)),
        },
      ],
    },
    {
      id: 'c1-hindi-ch18-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('बच्चे को हवा, सूरज और ___ अच्छे लगते हैं।'), options: [hi('बारिश'), hi('पत्थर')], answer: 0, why: bi('Wind, sun and rain.', 'हवा, सूरज और बारिश।') },
        { sentence: hi('बगुला ___ की पीठ पर बैठा है।'), options: [hi('मोर'), hi('भैंस'), hi('तोते')], answer: 1, why: bi('The egret rides on the buffalo.', 'बगुला भैंस की पीठ पर बैठा है।') },
        { sentence: hi('चूज़े ___ के पीछे छिपे हैं।'), options: [hi('मुर्गी'), hi('खरगोश')], answer: 0, why: bi('They hide behind the hen.', 'चूज़े मुर्गी के पीछे छिपे हैं।') },
        { sentence: hi('धनु___'), options: [hi('ष'), hi('य'), hi('व')], answer: 0, why: bi('धनुष ends with ष.', 'धनुष के अंत में ष है।') },
        { sentence: hi('गा___'), options: [hi('व'), hi('य')], answer: 1, why: bi('गाय ends with य.', 'गाय के अंत में य है।') },
      ],
    },
  ],
};
