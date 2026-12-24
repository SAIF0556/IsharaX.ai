/**
 * Chapter games for Class 2 Hindi, chapter 14: The Seed (बीज). Book: Sarangi, bhsr114.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch14-`. Test: __tests__/chapterGames/class2/hindi/ch14.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { flowerpot, sprout } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, hi, nth } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { shrub } from '@/lineart/gen/science/ch2-living';
import { CARE, MAY_HAVE, NEEDS } from '@/lineart/lessons/class2/hindi/ch14';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 14,
  topicId: 'class2.hindi.14',
  games: [
    {
      id: 'c2-hindi-ch14-quiz',
      kind: 'quiz',
      title: bi('The seed', 'बीज'),
      intro: bi('Look and choose.', 'देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: words(['गमला', 'बाल्टी', 'कटोरी']),
          answer: 0,
          why: bi('A pot with soil for a plant: गमला.', 'पौधे के लिए मिट्टी वाला बर्तन: गमला।'),
          scene: picture(d => glyph(d, flowerpot, { at: [160, 200], size: 70, standing: true })),
        },
        {
          question: bi('Is this a tree or a bush?', 'यह पेड़ है या झाड़ी?'),
          options: words(['झाड़ी', 'पेड़']),
          answer: 0,
          why: bi('Short, with many thin stems: a bush (झाड़ी).', 'छोटी और कई पतली डंडियाँ: झाड़ी।'),
          scene: picture(d => glyph(d, shrub, { at: [160, 200], size: 70, standing: true })),
        },
        {
          question: bi('Is this a tree or a bush?', 'यह पेड़ है या झाड़ी?'),
          options: words(['झाड़ी', 'पेड़']),
          answer: 1,
          why: bi('Tall, with one thick trunk: a tree (पेड़).', 'ऊँचा और एक मोटा तना: पेड़।'),
          scene: picture(d => thing(d, 'tree', { at: [160, 210], size: 90 })),
        },
        {
          question: bi('What is coming out of the soil?', 'मिट्टी से क्या निकल रहा है?'),
          options: words(['अंकुर', 'फल', 'पत्थर']),
          answer: 0,
          why: bi('A tiny new plant with two leaves is a sprout: अंकुर.', 'दो पत्तों वाला नन्हा पौधा अंकुर है।'),
          scene: picture(d => {
            glyph(d, flowerpot, { at: [160, 210], size: 50, standing: true });
            glyph(d, sprout, { at: [160, 150], size: 30, standing: true });
          }),
        },
        {
          question: bi('What did the child put in the pot?', 'बच्चे ने गमले में क्या डाला?'),
          options: words(['बीज', 'पत्थर', 'पैसा']),
          answer: 0,
          why: bi('The child found a seed and put it in the pot.', 'बच्चे को बीज मिला और उसने गमले में डाला।'),
        },
        {
          question: bi('Does the child know what the seed will be?', 'क्या बच्चे को पता है कि बीज क्या बनेगा?'),
          options: [bi('No', 'नहीं'), bi('Yes', 'हाँ')],
          answer: 0,
          why: bi('The child says, “I don’t know, and it doesn’t matter.”', 'बच्चा कहता है: पता नहीं, कोई बात नहीं।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child bought the seed from a shop.', 'बच्चे ने बीज दुकान से खरीदा।'), isTrue: false, why: bi('The child found it.', 'बच्चे को बीज मिला था।') },
        { statement: bi('The child gave the seed water.', 'बच्चे ने बीज को पानी दिया।'), isTrue: true, why: bi('Water, and lots of sun too.', 'पानी भी दिया और खूब धूप भी।') },
        { statement: bi('The child kept the pot in the dark.', 'बच्चे ने गमला अँधेरे में रखा।'), isTrue: false, why: bi('The pot got lots of sunshine.', 'गमले को खूब धूप मिली।') },
        { statement: bi('A bush is short and has many thin stems.', 'झाड़ी छोटी होती है, उसमें कई पतली डंडियाँ होती हैं।'), isTrue: true, why: bi('A tree is tall with one trunk.', 'पेड़ ऊँचा, एक तने वाला होता है।') },
        { statement: bi('The child is sad not to know.', 'न जानने से बच्चा दुखी है।'), isTrue: false, why: bi('The child says it does not matter.', 'बच्चा कहता है: कोई बात नहीं।') },
      ],
    },
    {
      id: 'c2-hindi-ch14-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('What did the child do?', 'बच्चे ने क्या-क्या किया?'),
          items: words(CARE),
          why: bi('Found the seed, put it in a pot, gave water, gave sun.', 'बीज मिला, गमले में डाला, पानी दिया, धूप दी।'),
        },
        {
          prompt: bi('How does chana grow?', 'चना कैसे उगता है?'),
          items: [bi('Sow the chana', 'चने बोए'), bi('Give water', 'पानी दिया'), bi('Small stems', 'छोटे डंठल'), bi('Green leaves', 'हरे पत्ते')],
          why: bi('Sow, water, then stems come up, then leaves.', 'बोओ, पानी दो, फिर डंठल, फिर पत्ते।'),
        },
        { prompt: bi('Make the word गमला.', 'शब्द बनाओ: गमला'), items: words(akshars('गमला')), why: bi('ग + म + ला = गमला.', 'ग + म + ला = गमला।') },
        { prompt: bi('Make the word अंकुर.', 'शब्द बनाओ: अंकुर'), items: words(akshars('अंकुर')), why: bi('अं + कु + र = अंकुर.', 'अं + कु + र = अंकुर।') },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: words(['मुझे', 'एक', 'बीज', 'मिला']), why: bi('मुझे एक बीज मिला.', 'मुझे एक बीज मिला।') },
      ],
    },
    {
      id: 'c2-hindi-ch14-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('What is it like?', 'यह कैसा है?'),
          pairs: [
            { left: hi('पेड़'), right: bi('tall, one trunk', 'ऊँचा, एक तना') },
            { left: hi('झाड़ी'), right: bi('short, many stems', 'छोटी, कई डंडियाँ') },
            { left: hi('अंकुर'), right: bi('a tiny new plant', 'नन्हा नया पौधा') },
          ],
        },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('गमला'), right: bi('a pot for plants', 'पौधे का बर्तन') },
            { left: hi('धूप'), right: bi('sunshine', 'सूरज की रोशनी') },
            { left: hi('बीज'), right: bi('a seed', 'जिससे पौधा उगे') },
          ],
        },
        {
          prompt: bi('Opposites', 'उल्टे शब्द'),
          pairs: [
            { left: hi('ऊँचा'), right: hi('नीचा') },
            { left: hi('बड़ा'), right: hi('छोटा') },
            { left: hi('मोटा'), right: hi('पतला') },
          ],
          why: bi('Each word goes with its opposite.', 'हर शब्द अपने उल्टे के साथ।'),
        },
        {
          prompt: bi('What does it give?', 'यह क्या देता है?'),
          pairs: [
            { left: hi('सूरज'), right: hi('धूप') },
            { left: hi('बादल'), right: hi('पानी') },
            { left: hi('पौधा'), right: bi('flowers, fruit', 'फूल, फल') },
          ],
        },
        {
          prompt: bi('Where does it go?', 'यह कहाँ जाता है?'),
          pairs: [
            { left: hi('बीज'), right: bi('in the soil', 'मिट्टी में') },
            { left: hi('पानी'), right: bi('in the pot', 'गमले में') },
            { left: hi('फल'), right: bi('on the plant', 'पौधे पर') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch14-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Does a seed need it to grow?', 'क्या बीज को उगने के लिए यह चाहिए?'), bins: [bi('Needs it', 'चाहिए'), bi('Does not need it', 'नहीं चाहिए')], items: sorted([[nth(NEEDS, 0), 0], ['खिलौना', 1], ['पानी', 0], ['चीनी', 1], ['धूप', 0]]) },
        { prompt: bi('Tall or short?', 'ऊँचा या छोटा?'), bins: [bi('Tall', 'ऊँचा'), bi('Short', 'छोटा')], items: sorted([['पेड़', 0], ['झाड़ी', 1], ['अंकुर', 1], ['पहाड़', 0]]) },
        { prompt: bi('Can a plant give it?', 'क्या पौधा यह दे सकता है?'), bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')], items: sorted([[MAY_HAVE[0], 0], ['पत्थर', 1], [MAY_HAVE[1], 0], ['दूध', 1], ['पत्ते', 0]]) },
        { prompt: bi('Is it a living plant or a thing?', 'यह पौधा है या चीज़?'), bins: [bi('Plant', 'पौधा'), bi('Thing', 'चीज़')], items: sorted([['पेड़', 0], ['गमला', 1], ['झाड़ी', 0], ['बाल्टी', 1]]) },
        { prompt: bi('Which word has ड़?', 'किस शब्द में ड़ है?'), bins: [bi('Has ड़', 'ड़ है'), bi('No ड़', 'ड़ नहीं')], items: sorted([['पेड़', 0], ['झाड़ी', 0], ['गमला', 1], ['पहाड़', 0], ['बीज', 1]]) },
      ],
    },
    {
      id: 'c2-hindi-ch14-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('बीज को ___ चाहिए। (soil)', 'बीज को ___ चाहिए।'), options: words(['मिट्टी', 'दूध', 'चीनी']), answer: 0, why: bi('A seed grows in soil.', 'बीज मिट्टी में उगता है।') },
        { sentence: bi('बीज को ___ भी चाहिए। (sunshine)', 'बीज को ___ भी चाहिए।'), options: words(['अँधेरा', 'धूप', 'बर्फ़']), answer: 1, why: bi('A seed needs sunshine.', 'बीज को धूप चाहिए।') },
        { sentence: bi('मैंने बीज को ___ में डाला। (a pot)', 'मैंने बीज को ___ में डाला।'), options: words(['जेब', 'थैले', 'गमले']), answer: 2, why: bi('The seed went into the pot.', 'बीज गमले में डाला।') },
        { sentence: bi('पौधे में ___ लग सकते हैं। (fruit)', 'पौधे में ___ लग सकते हैं।'), options: words(['फल', 'पहिए']), answer: 0, why: bi('A plant may give fruit.', 'पौधे में फल लग सकते हैं।') },
        { sentence: bi('मुझे नहीं ___। (know)', 'मुझे नहीं ___।'), options: words(['पता', 'पानी', 'पेड़']), answer: 0, why: bi('मुझे नहीं पता = I don’t know.', 'मुझे नहीं पता।') },
      ],
    },
  ],
};
