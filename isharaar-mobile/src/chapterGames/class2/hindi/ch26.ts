/**
 * Chapter games for Class 2 Hindi, chapter 26: Clouds (बादल). Book: Sarangi, bhsr126.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch26-`. Test: __tests__/chapterGames/class2/hindi/ch26.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { aeroplane, paperBoat, peacock } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, hi, lightning } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { CHILD_NAMES, JOINED, RIDDLE_ANSWERS, SAME, THINGS, halfBlocks } from '@/lineart/lessons/class2/hindi/ch26';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
const nameOrThing = (list: readonly string[]) => list.map(w => ({ text: hi(w), bin: ((CHILD_NAMES as readonly string[]).includes(w) ? 0 : 1) as 0 | 1 }));
const hasHalf = (list: readonly string[]) => list.map(w => ({ text: hi(w), bin: (halfBlocks(w).length > 0 ? 0 : 1) as 0 | 1 }));
const build = (w: string) => ({ prompt: bi(`Make the word ${w}.`, `शब्द बनाओ: ${w}`), items: words(akshars(w)), why: hi(`${akshars(w).join(' + ')} = ${w}`) });
const pairs = (list: ReadonlyArray<readonly [string, string]>) => list.map(([left, right]) => ({ left: hi(left), right: hi(right) }));

export const CHAPTER_26_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 26,
  topicId: 'class2.hindi.26',
  games: [
    {
      id: 'c2-hindi-ch26-quiz',
      kind: 'quiz',
      title: bi('Clouds and rain', 'बादल और बारिश'),
      intro: bi('Look and choose.', 'देखो और चुनो।'),
      rounds: [
        { question: bi('What does the peacock do in the rain?', 'बारिश में मोर क्या करता है?'), options: words(['नाचता है', 'सोता है', 'तैरता है']), answer: 0, why: bi('It dances happily.', 'मोर झूम-झूमकर नाचता है।'), scene: picture(d => glyph(d, peacock, { at: [160, 130], size: 80 })) },
        {
          question: bi('What lights up the clouds and shows the way?', 'बादलों को कौन चमकाती है, राह दिखाती है?'),
          options: words(['नैया', 'बिजली']),
          answer: 1,
          why: bi('Lightning flashes in the dark.', 'बिजली अँधेरे में चमकती है।'),
          scene: picture(d => {
            d.rect([0, 0], [320, 240], { role: 'grid', fill: 'grid', fillOpacity: 0.28, noStroke: true });
            lightning(d, [160, 40], 120, { role: 'accent', stroke: 4 });
          }),
        },
        { question: bi('What floats on the rain water?', 'बारिश के पानी में क्या तैरता है?'), options: words(['गैया', 'घोड़ा', 'कागज़ की नैया']), answer: 2, why: bi('A paper boat.', 'कागज़ की नैया।'), scene: picture(d => glyph(d, paperBoat, { at: [160, 120], size: 70 })) },
        { question: bi('Heat turns water into…', 'गरमी पानी को क्या बनाती है?'), options: words(['बर्फ़', 'भाप', 'मिट्टी']), answer: 1, why: bi('Vapour, which rises.', 'भाप, जो ऊपर उठती है।') },
        { question: bi('Keeps off rain and sun, opens over your head. What?', 'बारिश-धूप से बचाए, सिर पर तने। क्या?'), options: words([RIDDLE_ANSWERS[0], 'टोपी', 'पेड़']), answer: 0, why: bi('An umbrella.', 'छाता।') },
        { question: bi('Not a bird, but it flies: a big ride. What?', 'चिड़िया नहीं, फिर भी उड़े: बड़ी सवारी। क्या?'), options: words(['पतंग', 'बादल', RIDDLE_ANSWERS[1]]), answer: 2, why: bi('An aeroplane.', 'हवाई जहाज़।'), scene: picture(d => glyph(d, aeroplane, { at: [160, 110], size: 110 })) },
      ],
    },
    {
      id: 'c2-hindi-ch26-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Black clouds full of water came into the sky.', 'पानी से भरे काले बादल आसमान में आए।'), isTrue: true, why: bi('That is how the poem starts.', 'कविता ऐसे ही शुरू होती है।') },
        { statement: bi('The wind brings the clouds.', 'हवा बादलों को लाती है।'), isTrue: true, why: bi('It brings them along.', 'हवा उन्हें पकड़कर लाती है।') },
        { statement: bi('The cow danced in the rain.', 'बारिश में गैया नाची।'), isTrue: false, why: bi('The peacock danced; the cow ran off.', 'मोर नाचा, गैया भागी।') },
        { statement: bi('मेघ means पेड़.', 'मेघ का अर्थ पेड़ है।'), isTrue: false, why: bi('मेघ means बादल.', 'मेघ यानी बादल।') },
        { statement: bi('टिल्लू is a child’s name.', 'टिल्लू बच्चे का नाम है।'), isTrue: (CHILD_NAMES as readonly string[]).includes('टिल्लू'), why: bi('It is in the book’s list of names.', 'यह बच्चों के नामों में है।') },
        { statement: bi('Clouds are made from vapour.', 'बादल भाप से बनते हैं।'), isTrue: true, why: bi('Vapour rises, cools and makes clouds.', 'भाप ऊपर जाकर ठंडी होती है, बादल बनते हैं।') },
      ],
    },
    {
      id: 'c2-hindi-ch26-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('How rain happens', 'बारिश कैसे होती है'), items: [bi('Sun: it gets hot', 'सूरज से गरमी'), bi('Water turns to vapour', 'पानी बना भाप'), bi('Vapour makes clouds', 'भाप से बादल'), bi('Clouds rain drops', 'बादल से बूँदें')], why: bi('Heat, vapour, cloud, rain.', 'गरमी, भाप, बादल, बूँदें।') },
        { prompt: bi('The poem in order', 'कविता के क्रम में'), items: [bi('Black clouds come', 'काले बादल आए'), bi('The rain comes', 'बरसा आई'), bi('Lightning flashes', 'बिजली चमकी'), bi('A boat floats', 'नैया तैर चली')], why: bi('Clouds, rain, lightning, the boat.', 'बादल, बरसा, बिजली, नैया।') },
        build('बिजली'),
        build('मक्खन'),
        build('समाचार'),
      ],
    },
    {
      id: 'c2-hindi-ch26-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Join to make a new word', 'जोड़कर नया शब्द'), pairs: pairs(JOINED.slice(0, 4)), why: bi('मोरपंख, रातरानी, सूरजमुखी, नीलगाय.', 'मोरपंख, रातरानी, सूरजमुखी, नीलगाय।') },
        { prompt: bi('Join to make a new word', 'जोड़कर नया शब्द'), pairs: pairs(JOINED.slice(4)), why: bi('गुलाबजामुन, समाचारपत्र, सदाबहार.', 'गुलाबजामुन, समाचारपत्र, सदाबहार।') },
        { prompt: bi('Same meaning', 'एक जैसा अर्थ'), pairs: pairs(SAME) },
        {
          prompt: bi('In the poem: who does what?', 'कविता में कौन क्या करता है?'),
          pairs: [
            { left: hi('मोर'), right: bi('dances', 'नाचता') },
            { left: hi('गैया'), right: bi('runs off', 'भागी') },
            { left: hi('नैया'), right: bi('floats', 'तैरी') },
            { left: hi('बिजली'), right: bi('flashes', 'चमकी') },
          ],
        },
        {
          prompt: bi('Clue and answer', 'संकेत और उत्तर'),
          pairs: [
            { left: bi('Keeps off rain and sun', 'बारिश-धूप से बचाए'), right: hi(RIDDLE_ANSWERS[0]) },
            { left: bi('Not a bird, a big ride', 'चिड़िया नहीं, बड़ी सवारी'), right: hi(RIDDLE_ANSWERS[1]) },
            { left: bi('Made from vapour', 'भाप से बनता'), right: hi('बादल') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch26-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Child’s name or a thing?', 'बच्चे का नाम या चीज़?'), bins: [bi('Name', 'बच्चे का नाम'), bi('Thing', 'चीज़')], items: nameOrThing(['टिल्लू', 'शक्कर', 'मुन्ना', 'गन्ना', 'लड्डू', 'मुन्नी']) },
        { prompt: bi('Child’s name or a thing?', 'बच्चे का नाम या चीज़?'), bins: [bi('Name', 'बच्चे का नाम'), bi('Thing', 'चीज़')], items: nameOrThing(['रग्घू', 'हल्दी', 'मुन्नू', 'भुट्टा', 'मक्खन', 'पप्पू']) },
        { prompt: bi('Has a half letter or not?', 'आधा अक्षर है या नहीं?'), bins: [bi('Half letter', 'आधा अक्षर'), bi('None', 'नहीं')], items: hasHalf([THINGS[6], 'बादल', 'गन्ना', 'मोर', 'हल्दी', 'भाप']) },
        { prompt: bi('Up in the sky or on the ground?', 'आसमान में या धरती पर?'), bins: [bi('Sky', 'आसमान'), bi('Ground', 'धरती')], items: sorted([['बादल', 0], ['मोर', 1], ['बिजली', 0], ['गैया', 1], ['हवाई जहाज़', 0], ['पेड़', 1]]) },
        { prompt: bi('To do with water or not?', 'पानी से जुड़ा है या नहीं?'), bins: [bi('Water', 'पानी से'), bi('Not', 'नहीं')], items: sorted([['जल', 0], ['घोड़ा', 1], ['भाप', 0], ['हल्दी', 1], ['बूँदें', 0]]) },
      ],
    },
    {
      id: 'c2-hindi-ch26-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('सूरज से ___ बढ़ती है।', 'सूरज से ___ बढ़ती है।'), options: words(['गरमी', 'ठंडक']), answer: 0, why: bi('Sunlight makes it hot.', 'सूरज के प्रकाश से गरमी।') },
        { sentence: bi('गरमी पानी को ___ बनाती है।', 'गरमी पानी को ___ बनाती है।'), options: words(['बर्फ़', 'भाप']), answer: 1, why: bi('Heat makes vapour.', 'गरमी से भाप बनती है।') },
        { sentence: bi('भाप ऊपर जाकर ___ बनाती है।', 'भाप ऊपर जाकर ___ बनाती है।'), options: words(['बादल', 'नदी', 'पेड़']), answer: 0, why: bi('Vapour makes clouds.', 'भाप से बादल बनते हैं।') },
        { sentence: bi('बादल नन्ही-नन्ही ___ बरसाते हैं।', 'बादल नन्ही-नन्ही ___ बरसाते हैं।'), options: words(['पत्तियाँ', 'बूँदें']), answer: 1, why: bi('Clouds rain drops.', 'बादल बूँदें बरसाते हैं।') },
        { sentence: bi('नदी-नालों में ___ भर जाता है।', 'नदी-नालों में ___ भर जाता है।'), options: words(['रेत', 'धुआँ', 'पानी']), answer: 2, why: bi('Rain fills them with water.', 'बारिश से पानी भर जाता है।') },
        { sentence: bi('बारिश में ___ नाचता है।', 'बारिश में ___ नाचता है।'), options: words(['मोर', 'घोड़ा']), answer: 0, why: bi('The peacock dances.', 'मोर नाचता है।') },
      ],
    },
  ],
};
