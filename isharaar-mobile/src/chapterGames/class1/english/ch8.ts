/**
 * Chapter games for Class 1 English, chapter 8: The Four Seasons (चार ऋतुएँ). Book: Mridang, aemr108.pdf.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { draw, pic } from '@/lineart/gen/class1/english/kit';

/** One thing, big. */
const one = (word: string) => picture(d => pic(d, word, [160, 110], 56, 0));

/** A small season picture. */
const seasonScene = (season: 'spring' | 'summer' | 'monsoon' | 'winter') =>
  picture(d => {
    ground(d);
    if (season === 'spring') {
      [90, 160, 230].forEach((x, i) => pic(d, 'flower', [x, 160], 26, i * 0.2));
    } else if (season === 'summer') {
      thing(d, 'sun', { at: [160, 90], size: 50 });
    } else if (season === 'monsoon') {
      thing(d, 'cloud', { at: [160, 70], size: 60 });
      [110, 140, 170, 200].forEach((x, i) => d.line([x, 120 + (i % 2) * 14], [x - 8, 140 + (i % 2) * 14], { role: 'primary', stroke: 3 }));
    } else {
      draw(d, 'woollenCap', { at: [100, 120], size: 40 });
      draw(d, 'sweater', { at: [220, 120], size: 46 });
    }
  });

/** "Which season is it?" round. */
const seasonRound = (season: 'spring' | 'summer' | 'monsoon' | 'winter', others: [string, string], why: string, whyHi: string) => ({
  question: bi('Which season is it?', 'यह कौन-सी ऋतु है?'),
  options: [same(season), same(others[0]), same(others[1])],
  answer: 0,
  why: bi(why, whyHi),
  scene: seasonScene(season),
});

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 8,
  topicId: 'class1.english.8',
  games: [
    {
      id: 'c1-english-ch8-which-season',
      kind: 'quiz',
      title: bi('Which season?', 'कौन-सी ऋतु?'),
      intro: bi('Look at the picture. Name the season.', 'चित्र देखो। ऋतु का नाम बताओ।'),
      rounds: [
        seasonRound('summer', ['winter', 'monsoon'], 'A big hot sun: summer.', 'तेज़ गर्म सूरज: summer (गर्मी)।'),
        seasonRound('monsoon', ['summer', 'spring'], 'Clouds and rain: monsoon.', 'बादल और बारिश: monsoon (बरसात)।'),
        seasonRound('winter', ['spring', 'summer'], 'A sweater and a woollen cap: winter.', 'स्वेटर और ऊनी टोपी: winter (सर्दी)।'),
        seasonRound('spring', ['winter', 'monsoon'], 'Flowers bloom in spring.', 'spring (वसंत) में फूल खिलते हैं।'),
        { question: bi('When do we take a dip in the pool?', 'पूल में डुबकी कब लगाते हैं?'), options: [same('summer'), same('winter'), same('monsoon')], answer: 0, why: bi('A dip keeps us cool when it is hot.', 'गर्मी में डुबकी से ठंडक मिलती है।'), scene: one('pool') },
      ],
    },
    {
      id: 'c1-english-ch8-clothes',
      kind: 'quiz',
      title: bi('Name the clothes', 'कपड़ों के नाम'),
      intro: bi('Look at the picture. Choose its name.', 'चित्र देखो। उसका नाम चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('sweater'), same('frock'), same('cap')], answer: 0, why: bi('A sweater has long sleeves and keeps us warm.', 'स्वेटर की लंबी बाँहें होती हैं, यह गर्म रखता है।'), scene: one('sweater') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('frock'), same('pants'), same('t-shirt')], answer: 0, why: bi('A frock is a dress for girls.', 'फ़्रॉक लड़कियों की पोशाक है।'), scene: one('frock') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('t-shirt'), same('sari'), same('sweater')], answer: 0, why: bi('A t-shirt has short sleeves.', 't-shirt की छोटी बाँहें होती हैं।'), scene: one('t-shirt') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('woollen cap'), same('umbrella'), same('frock')], answer: 0, why: bi('A woollen cap keeps the head warm.', 'ऊनी टोपी सिर को गर्म रखती है।'), scene: one('woollen cap') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('sari'), same('shirt'), same('pants')], answer: 0, why: bi('A sari is one long cloth.', 'साड़ी एक लंबा कपड़ा है।'), scene: one('sari') },
      ],
    },
    {
      id: 'c1-english-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('Summer is ___.'), options: [same('hot'), same('cold'), same('wet')], answer: 0, why: bi('Summer is hot.', 'गर्मी गर्म होती है।') },
        { sentence: same('Winter is ___.'), options: [same('cold'), same('hot'), same('green')], answer: 0, why: bi('Winter is cold.', 'सर्दी ठंडी होती है।') },
        { sentence: same('In spring, flowers ___.'), options: [same('bloom'), same('melt'), same('fly')], answer: 0, why: bi('Flowers bloom in spring.', 'वसंत में फूल खिलते हैं।') },
        { sentence: same('Monsoon clouds are full of ___.'), options: [same('rain'), same('sun'), same('mud')], answer: 0, why: bi('They bring rain.', 'बादल बारिश लाते हैं।') },
        { sentence: same('In Shimla, Prithvi wears a ___.'), options: [same('sweater'), same('frock'), same('t-shirt')], answer: 0, why: bi('Shimla is cold.', 'शिमला ठंडा है।') },
        { sentence: same('Rain on the green ___.'), options: [same('grass'), same('sun'), same('cap')], answer: 0, why: bi('The rain falls on the grass.', 'बारिश घास पर गिरती है।') },
      ],
    },
    {
      id: 'c1-english-ch8-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Season and word', 'ऋतु और शब्द'), pairs: [{ left: same('summer'), right: same('hot') }, { left: same('winter'), right: same('cold') }, { left: same('monsoon'), right: same('umbrella') }, { left: same('spring'), right: same('new leaves') }], why: bi('Each season has its own words.', 'हर ऋतु के अपने शब्द हैं।') },
        { prompt: bi('Place and what to wear', 'जगह और पहनावा'), pairs: [{ left: same('Hyderabad'), right: same('cotton frock') }, { left: same('Shimla'), right: same('sweater') }, { left: same('rainy day'), right: same('umbrella') }], why: bi('Hyderabad is hot, Shimla is cold, rain makes us wet.', 'हैदराबाद गर्म, शिमला ठंडा, बारिश में भीगते हैं।') },
        { prompt: bi('Weather and clothes', 'मौसम और कपड़े'), pairs: [{ left: same('hot'), right: same('cotton frock') }, { left: same('cold'), right: same('sweater') }, { left: same('rain'), right: same('umbrella') }], why: bi('We dress for the weather.', 'हम मौसम के अनुसार कपड़े पहनते हैं।') },
        { prompt: bi('Where the rain falls', 'बारिश कहाँ गिरती है'), pairs: [{ left: same('green'), right: same('grass') }, { left: same('tall'), right: same('trees') }, { left: same('house'), right: same('rooftops') }], why: bi('Rain on the grass, trees and rooftops.', 'घास, पेड़ों और छतों पर बारिश।') },
        { prompt: bi('Capital and small letter', 'बड़ा और छोटा अक्षर'), pairs: [{ left: same('S'), right: same('s') }, { left: same('W'), right: same('w') }, { left: same('M'), right: same('m') }, { left: same('R'), right: same('r') }], why: bi('summer, winter, monsoon, rain.', 'S s, W w, M m, R r।') },
      ],
    },
    {
      id: 'c1-english-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('For hot days or cold days?', 'गर्म दिन या ठंडे दिन?'), bins: [bi('Hot days', 'गर्म दिन'), bi('Cold days', 'ठंडे दिन')], items: [{ text: same('cotton frock'), bin: 0 }, { text: same('t-shirt'), bin: 0 }, { text: same('pool'), bin: 0 }, { text: same('sweater'), bin: 1 }, { text: same('woollen cap'), bin: 1 }, { text: same('warm sun'), bin: 1 }], why: bi('Cotton for heat, wool for cold.', 'गर्मी में सूती, ठंड में ऊनी।') },
        { prompt: bi('In the rain picture or not?', 'बारिश के चित्र में है या नहीं?'), bins: [bi('In it', 'चित्र में'), bi('Not in it', 'चित्र में नहीं')], items: [{ text: same('puddle'), bin: 0 }, { text: same('boat'), bin: 0 }, { text: same('umbrella'), bin: 0 }, { text: same('sun'), bin: 1 }, { text: same('mat'), bin: 1 }, { text: same('pot'), bin: 1 }], why: bi('There is no sun on a rainy day.', 'बारिश वाले दिन सूरज नहीं दिखता।') },
        { prompt: bi('Season or clothes?', 'ऋतु या कपड़े?'), bins: [bi('Season', 'ऋतु'), bi('Clothes', 'कपड़े')], items: [{ text: same('spring'), bin: 0 }, { text: same('winter'), bin: 0 }, { text: same('monsoon'), bin: 0 }, { text: same('sari'), bin: 1 }, { text: same('shirt'), bin: 1 }, { text: same('frock'), bin: 1 }], why: bi('Spring, winter, monsoon are seasons.', 'spring, winter, monsoon ऋतुएँ हैं।') },
        { prompt: bi('Summer words or winter words?', 'गर्मी के शब्द या सर्दी के?'), bins: [bi('Summer', 'गर्मी'), bi('Winter', 'सर्दी')], items: [{ text: same('hot'), bin: 0 }, { text: same('holidays'), bin: 0 }, { text: same('dip'), bin: 0 }, { text: same('cold'), bin: 1 }, { text: same('shivering'), bin: 1 }, { text: same('wool'), bin: 1 }], why: bi('Summer is hot; winter is cold.', 'गर्मी गर्म, सर्दी ठंडी।') },
        { prompt: bi('Worn on top or below?', 'ऊपर पहनते या नीचे?'), bins: [bi('On top', 'ऊपर'), bi('Below', 'नीचे')], items: [{ text: same('shirt'), bin: 0 }, { text: same('t-shirt'), bin: 0 }, { text: same('sweater'), bin: 0 }, { text: same('pants'), bin: 1 }, { text: same('lungi'), bin: 1 }, { text: same('salwar'), bin: 1 }], why: bi('Pants, lungi and salwar go on the legs.', 'pants, lungi, salwar पैरों पर पहनते हैं।') },
      ],
    },
    {
      id: 'c1-english-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Seasons, as the poem goes', 'कविता के क्रम में ऋतुएँ'), items: [same('spring'), same('summer'), same('monsoon'), same('winter')], why: bi('spring, summer, monsoon, winter.', 'वसंत, गर्मी, बरसात, सर्दी।') },
        { prompt: bi('The umbrella story', 'छाते की कहानी'), items: [bi('Walk in the rain', 'बारिश में चलना'), bi('Wind blows it away', 'हवा उसे उड़ाती है'), bi('It lands in a tree', 'पेड़ पर अटकता है'), bi('Crows make a nest', 'कौए घोंसला बनाते हैं')], why: bi('Rain, wind, tree, nest.', 'बारिश, हवा, पेड़, घोंसला।') },
        { prompt: bi('Rain falls on ...', 'बारिश गिरती है ...'), items: [same('grass'), same('trees'), same('rooftops'), same('me')], why: bi('The song goes grass, trees, rooftops, me.', 'गीत में: घास, पेड़, छतें, मैं।') },
        { prompt: bi('Make the word sun', 'sun शब्द बनाओ'), items: [same('s'), same('u'), same('n')], why: bi('s-u-n spells sun.', 's-u-n से sun बनता है।') },
        { prompt: bi('Make the word cold', 'cold शब्द बनाओ'), items: [same('c'), same('o'), same('l'), same('d')], why: bi('c-o-l-d spells cold.', 'c-o-l-d से cold बनता है।') },
      ],
    },
    {
      id: 'c1-english-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('It is hot in Hyderabad.', 'It is hot in Hyderabad. (हैदराबाद में गर्मी है।)'), isTrue: true, why: bi('Brinda wears a cotton frock there.', 'बृंदा वहाँ सूती फ़्रॉक पहनती है।') },
        { statement: bi('Prithvi wears a t-shirt in Shimla.', 'Prithvi wears a t-shirt in Shimla. (पृथ्वी शिमला में टी-शर्ट पहनता है।)'), isTrue: false, why: bi('Shimla is cold; he wears a sweater.', 'शिमला ठंडा है; वह स्वेटर पहनता है।') },
        { statement: bi('Monsoon clouds bring rain.', 'Monsoon clouds bring rain. (बरसात के बादल बारिश लाते हैं।)'), isTrue: true, why: bi('The rain cools us again.', 'बारिश से फिर ठंडक आती है।') },
        { statement: bi('Winter is the hottest season.', 'Winter is the hottest season. (सर्दी सबसे गर्म ऋतु है।)'), isTrue: false, why: bi('Winter is cold. Summer is hot.', 'सर्दी ठंडी है, गर्मी गर्म।') },
        { statement: bi('The crows made a nest in the umbrella.', 'The crows made a nest. (कौओं ने घोंसला बनाया।)'), isTrue: true, why: bi('The umbrella landed in their tree.', 'छाता उनके पेड़ पर अटक गया।') },
        { statement: bi('We need an umbrella on a sunny winter day.', 'Umbrella on a sunny winter day. (धूप वाले दिन छाता।)'), isTrue: false, why: bi('On sunny winter days we enjoy the sun.', 'सर्दी की धूप में हम धूप सेंकते हैं।') },
      ],
    },
  ],
};
