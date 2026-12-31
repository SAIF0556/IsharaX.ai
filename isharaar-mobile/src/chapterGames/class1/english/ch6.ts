/**
 * Chapter games for Class 1 English, chapter 6: Fun with Pictures (चित्रों के साथ मज़ा). Book: Mridang, aemr106.pdf.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class1/english/kit';

/** One fruit or vegetable, big. */
const one = (word: string) => picture(d => pic(d, word, [160, 110], 56, 0));

/** "What is this?" round. */
const nameRound = (word: string, others: [string, string], why: string, whyHi: string) => ({
  question: bi('What is this?', 'यह क्या है?'),
  options: [same(word), same(others[0]), same(others[1])],
  answer: 0,
  why: bi(why, whyHi),
  scene: one(word),
});

/** "Many of them" round: three of a thing. */
const manyRound = (word: string, plural: string, wrong: [string, string]) => ({
  question: bi('Three of them. Which word?', 'तीन हैं। कौन-सा शब्द?'),
  options: [same(plural), same(wrong[0]), same(wrong[1])],
  answer: 0,
  why: bi(`One ${word}, many ${plural}.`, `एक ${word}, कई ${plural}।`),
  scene: picture(d => [90, 160, 230].forEach((x, i) => pic(d, word, [x, 110], 30, i * 0.2))),
});

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 6,
  topicId: 'class1.english.6',
  games: [
    {
      id: 'c1-english-ch6-name-it',
      kind: 'quiz',
      title: bi('Name the fruit or vegetable', 'फल या सब्ज़ी का नाम'),
      intro: bi('Look at the picture. Choose its name.', 'चित्र देखो। उसका नाम चुनो।'),
      rounds: [
        nameRound('pineapple', ['watermelon', 'guava'], 'A pineapple has spiky leaves on top.', 'अनानास (pineapple) के ऊपर नुकीली पत्तियाँ होती हैं।'),
        nameRound('carrot', ['radish', 'potato'], 'A carrot is long and orange.', 'गाजर (carrot) लंबी और नारंगी होती है।'),
        nameRound('cabbage', ['cauliflower', 'onion'], 'A cabbage is a round ball of leaves.', 'पत्ता गोभी (cabbage) पत्तों की गोल गेंद है।'),
        nameRound('brinjal', ['tomato', 'peas'], 'A brinjal is purple.', 'बैंगन (brinjal) बैंगनी होता है।'),
        nameRound('watermelon', ['mango', 'pumpkin'], 'A watermelon is big, green and striped.', 'तरबूज़ (watermelon) बड़ा, हरा और धारीदार होता है।'),
        nameRound('marigold', ['rose', 'jasmine'], 'A marigold is a round orange flower.', 'गेंदा (marigold) गोल नारंगी फूल है।'),
      ],
    },
    {
      id: 'c1-english-ch6-many',
      kind: 'quiz',
      title: bi('One or many?', 'एक या कई?'),
      intro: bi('Many of a thing: add s or es.', 'कई चीज़ें: s या es लगाओ।'),
      rounds: [
        manyRound('tomato', 'tomatoes', ['tomato', 'tomatos']),
        manyRound('onion', 'onions', ['onion', 'oniones']),
        manyRound('mango', 'mangoes', ['mango', 'mangos']),
        manyRound('carrot', 'carrots', ['carrot', 'carrotes']),
        manyRound('potato', 'potatoes', ['potato', 'potatos']),
      ],
    },
    {
      id: 'c1-english-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('One mango ___ the bird.'), options: [same('for'), same('on'), same('in')], answer: 0, why: bi('The mango is for the bird.', 'आम चिड़िया के लिए (for) है।') },
        { sentence: same('The nest is ___ the tree.'), options: [same('on'), same('for'), same('of')], answer: 0, why: bi('The nest sits on the tree.', 'घोंसला पेड़ के ऊपर (on) है।') },
        { sentence: same("Mini's father is a ___."), options: [same('farmer'), same('doctor'), same('driver')], answer: 0, why: bi('He grows vegetables.', 'वे सब्ज़ियाँ उगाते हैं, किसान (farmer) हैं।') },
        { sentence: same('A brinjal is ___.'), options: [same('purple'), same('white'), same('yellow')], answer: 0, why: bi('purple brinjal.', 'बैंगन बैंगनी (purple) होता है।') },
        { sentence: same('Are these onions? Yes, they ___.'), options: [same('are'), same('is'), same('not')], answer: 0, why: bi('Yes, they are.', 'Yes, they are: हाँ, ये हैं।') },
        { sentence: same('Are these roses? No, they are ___.'), options: [same('not'), same('yes'), same('are')], answer: 0, why: bi('No, they are not.', 'No, they are not: नहीं, ये नहीं हैं।') },
      ],
    },
    {
      id: 'c1-english-ch6-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Colour and name', 'रंग और नाम'), pairs: [{ left: same('purple'), right: same('brinjal') }, { left: same('white'), right: same('radish') }, { left: same('brown'), right: same('potato') }, { left: same('green'), right: same('guava') }], why: bi('purple brinjal, white radish, brown potato, green guava.', 'purple brinjal, white radish, brown potato, green guava।') },
        { prompt: bi('One and many', 'एक और कई'), pairs: [{ left: same('tomato'), right: same('tomatoes') }, { left: same('onion'), right: same('onions') }, { left: same('mango'), right: same('mangoes') }, { left: same('cabbage'), right: same('cabbages') }], why: bi('Add s or es for many.', 'कई के लिए s या es लगाओ।') },
        { prompt: bi('Who gets a mango?', 'आम किसे मिलता है?'), pairs: [{ left: same('traveller'), right: same('rests under the tree') }, { left: same('bird'), right: same('nests on the tree') }, { left: same('squirrel'), right: same('runs up the tree') }, { left: same('rabbit'), right: same('lives under the tree') }], why: bi('The tree shares with all of them.', 'पेड़ सबके साथ बाँटता है।') },
        { prompt: bi('Where on the stall?', 'दुकान पर कहाँ?'), pairs: [{ left: same('pineapples'), right: same('behind the apples') }, { left: same('oranges'), right: same('on the right') }, { left: same('watermelon'), right: same('on the left') }], why: bi('That is what Father tells Mini.', 'पिता मिनी को यही बताते हैं।') },
        { prompt: bi('Capital and small letter', 'बड़ा और छोटा अक्षर'), pairs: [{ left: same('M'), right: same('m') }, { left: same('R'), right: same('r') }, { left: same('G'), right: same('g') }, { left: same('B'), right: same('b') }], why: bi('mango, radish, guava, brinjal.', 'M m, R r, G g, B b।') },
      ],
    },
    {
      id: 'c1-english-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Fruit or vegetable?', 'फल या सब्ज़ी?'), bins: [bi('Fruit', 'फल'), bi('Vegetable', 'सब्ज़ी')], items: [{ text: same('mango'), bin: 0 }, { text: same('banana'), bin: 0 }, { text: same('guava'), bin: 0 }, { text: same('potato'), bin: 1 }, { text: same('carrot'), bin: 1 }, { text: same('cabbage'), bin: 1 }], why: bi('We eat mango, banana and guava as fruits.', 'mango, banana, guava फल हैं।') },
        { prompt: bi('Flower or fruit?', 'फूल या फल?'), bins: [bi('Flower', 'फूल'), bi('Fruit', 'फल')], items: [{ text: same('rose'), bin: 0 }, { text: same('marigold'), bin: 0 }, { text: same('jasmine'), bin: 0 }, { text: same('apple'), bin: 1 }, { text: same('orange'), bin: 1 }, { text: same('pineapple'), bin: 1 }], why: bi('Rose, marigold and jasmine are flowers.', 'rose, marigold, jasmine फूल हैं।') },
        { prompt: bi('Many with es or with s?', 'कई: es से या s से?'), bins: [bi('Add es', 'es लगाओ'), bi('Add s', 's लगाओ')], items: [{ text: same('tomato'), bin: 0 }, { text: same('potato'), bin: 0 }, { text: same('mango'), bin: 0 }, { text: same('onion'), bin: 1 }, { text: same('carrot'), bin: 1 }, { text: same('brinjal'), bin: 1 }], why: bi('tomatoes, potatoes, mangoes; onions, carrots.', 'tomatoes, potatoes, mangoes; onions, carrots।') },
        { prompt: bi('Near me or far away?', 'पास या दूर?'), bins: [bi('Near: these', 'पास: these'), bi('Far: those', 'दूर: those')], items: [{ text: bi('in my hand', 'मेरे हाथ में'), bin: 0 }, { text: bi('on my table', 'मेरी मेज़ पर'), bin: 0 }, { text: bi('in my bag', 'मेरे बस्ते में'), bin: 0 }, { text: bi('across the road', 'सड़क के उस पार'), bin: 1 }, { text: bi('far in the field', 'दूर खेत में'), bin: 1 }, { text: bi('up in the sky', 'ऊपर आसमान में'), bin: 1 }], why: bi('Near things are these, far things are those.', 'पास की चीज़ें these, दूर की those।') },
        { prompt: bi('Red or green?', 'लाल या हरा?'), bins: [bi('Red', 'लाल'), bi('Green', 'हरा')], items: [{ text: same('apple'), bin: 0 }, { text: same('tomato'), bin: 0 }, { text: same('rose'), bin: 0 }, { text: same('peas'), bin: 1 }, { text: same('cabbage'), bin: 1 }, { text: same('guava'), bin: 1 }], why: bi('Apples and tomatoes are red; peas are green.', 'सेब, टमाटर लाल; मटर हरी।') },
      ],
    },
    {
      id: 'c1-english-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Who gets a mango first?', 'पहले आम किसे मिला?'), items: [same('traveller'), same('bird'), same('squirrel'), same('rabbit')], why: bi('Then the last one is for you and me.', 'फिर आख़िरी आम तुम्हारा और मेरा।') },
        { prompt: bi("Mini's day at the market", 'बाज़ार में मिनी का दिन'), items: [bi('Go to the market', 'बाज़ार जाना'), bi('Father sells vegetables', 'पिता सब्ज़ी बेचते हैं'), bi('See flowers and fruits', 'फूल और फल देखना'), bi('Go back home', 'घर लौटना')], why: bi('They go, sell, look around, and go home.', 'जाना, बेचना, घूमना, घर लौटना।') },
        { prompt: bi('Make the word pea', 'pea शब्द बनाओ'), items: [same('p'), same('e'), same('a')], why: bi('p-e-a spells pea.', 'p-e-a से pea बनता है।') },
        { prompt: bi('Make the word jam', 'jam शब्द बनाओ'), items: [same('j'), same('a'), same('m')], why: bi('j-a-m spells jam.', 'j-a-m से jam बनता है।') },
        { prompt: bi('Ask, answer, then say', 'पूछो, जवाब दो, फिर बताओ'), items: [same('Are these onions?'), same('Yes, they are.'), same('These are onions.')], why: bi('Question, answer, then the full sentence.', 'सवाल, जवाब, फिर पूरा वाक्य।') },
      ],
    },
    {
      id: 'c1-english-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The tree had five mangoes.', 'The tree had five mangoes. (पेड़ पर पाँच आम थे।)'), isTrue: true, why: bi('Five yellow mangoes hung on it.', 'उस पर पाँच पीले आम थे।') },
        { statement: bi('Mini goes to the market every Monday.', 'Mini goes every Monday. (मिनी हर सोमवार जाती है।)'), isTrue: false, why: bi('She goes every Saturday.', 'वह हर शनिवार (Saturday) जाती है।') },
        { statement: bi('The watermelon is on the left of the apples.', 'Watermelon is on the left. (तरबूज़ बाईं ओर है।)'), isTrue: true, why: bi('Father says so.', 'पिता यही बताते हैं।') },
        { statement: bi('A radish is purple.', 'A radish is purple. (मूली बैंगनी होती है।)'), isTrue: false, why: bi('A radish is white.', 'मूली सफ़ेद (white) होती है।') },
        { statement: bi('Vegetables are good for health.', 'Vegetables are good for health. (सब्ज़ियाँ सेहत के लिए अच्छी हैं।)'), isTrue: true, why: bi('We should eat them every day.', 'हमें इन्हें रोज़ खाना चाहिए।') },
        { statement: bi('Mini carries home a bag of fruits.', 'Mini carries a bag of fruits. (मिनी फलों का थैला ले जाती है।)'), isTrue: false, why: bi('Mini has flowers; Father has the fruits.', 'मिनी के पास फूल हैं, फल पिता के पास।') },
      ],
    },
  ],
};
