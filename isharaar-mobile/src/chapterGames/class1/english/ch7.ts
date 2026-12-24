/**
 * Chapter games for Class 1 English, chapter 7: The Food we Eat (हमारा भोजन). Book: Mridang, aemr107.pdf.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class1/english/kit';
import { RIDDLES } from '@/lineart/lessons/class1/english/ch7';

/** One food, big. */
const one = (word: string) => picture(d => pic(d, word, [160, 110], 56, 0));

/** "Who am I?" round from the chapter's riddles; `wrong` are the other options. */
const riddleRound = (k: number, wrong: [string, string]) => {
  const [clue, answer] = RIDDLES[k] ?? [bi('', ''), ''];
  return {
    question: bi(`${clue.en} Who am I?`, `${clue.hi} मैं कौन हूँ?`),
    options: [same(answer), same(wrong[0]), same(wrong[1])],
    answer: 0,
    why: bi(`It is ${answer}.`, `उत्तर: ${answer}।`),
  };
};

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 7,
  topicId: 'class1.english.7',
  games: [
    {
      id: 'c1-english-ch7-food-name',
      kind: 'quiz',
      title: bi('Name the food', 'भोजन का नाम बताओ'),
      intro: bi('Look at the picture. Choose its name.', 'चित्र देखो। उसका नाम चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('samosa'), same('roti'), same('idli')], answer: 0, why: bi('A samosa is a triangle.', 'समोसा तिकोना होता है।'), scene: one('samosa') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('idli'), same('poori'), same('bread')], answer: 0, why: bi('Idlis are soft, white and round.', 'idli सफ़ेद, नरम और गोल होती है।'), scene: one('idli') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('honey'), same('milk'), same('curd')], answer: 0, why: bi('Honey comes from bees.', 'शहद (honey) मधुमक्खियों से मिलता है।'), scene: one('honey') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('coconut'), same('onion'), same('orange')], answer: 0, why: bi('A coconut is brown and hard.', 'नारियल (coconut) भूरा और सख़्त होता है।'), scene: one('coconut') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('butter'), same('bread'), same('biscuit')], answer: 0, why: bi('We make butter from milk.', 'मक्खन (butter) दूध से बनता है।'), scene: one('butter') },
      ],
    },
    {
      id: 'c1-english-ch7-riddles',
      kind: 'quiz',
      title: bi('Riddles', 'पहेलियाँ'),
      intro: bi('Read the clue. Who am I?', 'सुराग पढ़ो। मैं कौन हूँ?'),
      rounds: [
        riddleRound(0, ['mango', 'grapes']),
        riddleRound(1, ['onion', 'apple']),
        riddleRound(2, ['potato', 'carrot']),
        riddleRound(3, ['coconut', 'banana']),
        { question: bi('I am round and flat. You eat me with sabzi.', 'मैं गोल और चपटी हूँ। मुझे सब्ज़ी के साथ खाते हैं।'), options: [same('roti'), same('samosa'), same('honey')], answer: 0, why: bi('A roti is round and flat.', 'roti गोल और चपटी होती है।'), scene: one('roti') },
      ],
    },
    {
      id: 'c1-english-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('We get honey from ___.'), options: [same('bees'), same('cows'), same('trees')], answer: 0, why: bi('Bees make honey.', 'मधुमक्खियाँ शहद बनाती हैं।') },
        { sentence: same('We get milk from ___.'), options: [same('cows'), same('bees'), same('hens')], answer: 0, why: bi('Cows give milk.', 'गाय दूध देती है।') },
        { sentence: same('We make curd from ___.'), options: [same('milk'), same('honey'), same('bread')], answer: 0, why: bi('Curd and butter come from milk.', 'दही दूध से बनता है।') },
        { sentence: same('My mother is sick. No ___ for me.'), options: [same('lunch'), same('honey'), same('jeep')], answer: 0, why: bi('She had no lunch that day.', 'उस दिन उसके पास खाना नहीं था।') },
        { sentence: same('Have my ___.'), options: [same('paratha'), same('sick'), same('farmer')], answer: 0, why: bi('A friend shares his paratha.', 'दोस्त अपना paratha बाँटता है।') },
        { sentence: same('Say ___ to farmers.'), options: [same('thank you'), same('go away'), same('no lunch')], answer: 0, why: bi('Farmers grow our food.', 'किसान हमारा भोजन उगाते हैं।') },
      ],
    },
    {
      id: 'c1-english-ch7-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Food and its shape', 'भोजन और उसका आकार'), pairs: [{ left: same('roti'), right: same('circle') }, { left: same('samosa'), right: same('triangle') }, { left: same('bread'), right: same('square') }, { left: same('biscuit'), right: same('rectangle') }], why: bi('Look at the edges of each food.', 'हर भोजन के किनारे देखो।') },
        { prompt: bi('Where does it come from?', 'यह कहाँ से आता है?'), pairs: [{ left: same('honey'), right: same('bees') }, { left: same('milk'), right: same('cows') }, { left: same('butter'), right: same('milk') }], why: bi('Bees give honey, cows give milk.', 'मधुमक्खी से शहद, गाय से दूध।') },
        { prompt: bi('Join the two parts', 'दोनों हिस्से जोड़ो'), pairs: [{ left: same('far'), right: same('mer') }, { left: same('car'), right: same('rot') }, { left: same('brin'), right: same('jal') }, { left: same('din'), right: same('ner') }], why: bi('farmer, carrot, brinjal, dinner.', 'farmer, carrot, brinjal, dinner।') },
        { prompt: bi('Food and what goes with it', 'भोजन और उसका साथी'), pairs: [{ left: same('idli'), right: same('chutney') }, { left: same('poori'), right: same('aloo sabzi') }, { left: same('roti'), right: same('sabzi') }], why: bi('As the children said at lunch.', 'जैसा बच्चों ने बताया।') },
        { prompt: bi('Thing and colour', 'चीज़ और रंग'), pairs: [{ left: same('cow'), right: same('brown') }, { left: same('cap'), right: same('purple') }, { left: same('jeep'), right: same('green') }], why: bi('This cow is brown, the cap purple, the jeep green.', 'गाय भूरी, टोपी बैंगनी, जीप हरी।') },
      ],
    },
    {
      id: 'c1-english-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('One part or two parts?', 'एक हिस्सा या दो?'), bins: [bi('One part', 'एक हिस्सा'), bi('Two parts', 'दो हिस्से')], items: [{ text: same('cat'), bin: 0 }, { text: same('food'), bin: 0 }, { text: same('sit'), bin: 0 }, { text: same('farmer'), bin: 1 }, { text: same('mango'), bin: 1 }, { text: same('dinner'), bin: 1 }], why: bi('far-mer, man-go, din-ner have two parts.', 'far-mer, man-go, din-ner के दो हिस्से हैं।') },
        { prompt: bi('From animals or from plants?', 'जानवरों से या पौधों से?'), bins: [bi('Animals', 'जानवर'), bi('Plants', 'पौधे')], items: [{ text: same('milk'), bin: 0 }, { text: same('honey'), bin: 0 }, { text: same('butter'), bin: 0 }, { text: same('mango'), bin: 1 }, { text: same('carrot'), bin: 1 }, { text: same('coconut'), bin: 1 }], why: bi('Milk, honey and butter come from cows and bees.', 'दूध, शहद, मक्खन गाय और मधुमक्खी से।') },
        { prompt: bi('Round or not round?', 'गोल या नहीं?'), bins: [bi('Round', 'गोल'), bi('Not round', 'गोल नहीं')], items: [{ text: same('roti'), bin: 0 }, { text: same('idli'), bin: 0 }, { text: same('orange'), bin: 0 }, { text: same('samosa'), bin: 1 }, { text: same('bread'), bin: 1 }, { text: same('biscuit'), bin: 1 }], why: bi('A samosa is a triangle; bread is a square.', 'समोसा तिकोना, ब्रेड चौकोर।') },
        { prompt: bi('this (one) or these (many)?', 'this (एक) या these (कई)?'), bins: [bi('this', 'this: एक'), bi('these', 'these: कई')], items: [{ text: same('cow'), bin: 0 }, { text: same('cap'), bin: 0 }, { text: same('jeep'), bin: 0 }, { text: same('oranges'), bin: 1 }, { text: same('grapes'), bin: 1 }, { text: same('idlis'), bin: 1 }], why: bi('Words for many end in s.', 'कई के शब्द s पर ख़त्म होते हैं।') },
        { prompt: bi('Fruit or vegetable?', 'फल या सब्ज़ी?'), bins: [bi('Fruit', 'फल'), bi('Vegetable', 'सब्ज़ी')], items: [{ text: same('orange'), bin: 0 }, { text: same('grapes'), bin: 0 }, { text: same('coconut'), bin: 0 }, { text: same('onion'), bin: 1 }, { text: same('brinjal'), bin: 1 }, { text: same('carrot'), bin: 1 }], why: bi('The riddles say which is a fruit.', 'पहेलियों में बताया है कि कौन फल है।') },
      ],
    },
    {
      id: 'c1-english-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The sharing story', 'बाँटने की कहानी'), items: [bi('No lunch for me', 'मेरे लिए खाना नहीं'), bi('Have my paratha', 'मेरा paratha लो'), bi('Take my chilla', 'मेरा chilla लो'), bi('Thank you!', 'धन्यवाद!')], why: bi('She had none, friends shared, she said thanks.', 'खाना नहीं था, दोस्तों ने बाँटा, उसने धन्यवाद कहा।') },
        { prompt: bi('From cow to butter', 'गाय से मक्खन तक'), items: [same('cow'), same('milk'), same('butter')], why: bi('The cow gives milk; we make butter from it.', 'गाय से दूध, दूध से मक्खन।') },
        { prompt: bi('Meals of the day', 'दिन के खाने'), items: [same('breakfast'), same('lunch'), same('dinner')], why: bi('Morning, midday, night.', 'सुबह, दोपहर, रात।') },
        { prompt: bi('Make the word food', 'food शब्द बनाओ'), items: [same('f'), same('oo'), same('d')], why: bi('f-oo-d spells food.', 'f-oo-d से food बनता है।') },
        { prompt: bi('Make the word milk', 'milk शब्द बनाओ'), items: [same('m'), same('i'), same('l'), same('k')], why: bi('m-i-l-k spells milk.', 'm-i-l-k से milk बनता है।') },
      ],
    },
    {
      id: 'c1-english-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The friends shared their lunch.', 'The friends shared. (दोस्तों ने खाना बाँटा।)'), isTrue: true, why: bi('They gave paratha and chilla.', 'उन्होंने paratha और chilla दिया।') },
        { statement: bi('We get honey from cows.', 'We get honey from cows. (शहद गाय से मिलता है।)'), isTrue: false, why: bi('Honey comes from bees.', 'शहद मधुमक्खियों से मिलता है।') },
        { statement: bi('A samosa is a triangle.', 'A samosa is a triangle. (समोसा तिकोना है।)'), isTrue: true, why: bi('It has three sides.', 'उसकी तीन भुजाएँ हैं।') },
        { statement: bi('cat has two parts.', 'cat के दो हिस्से हैं।'), isTrue: false, why: bi('cat is one part.', 'cat एक हिस्सा है।') },
        { statement: bi('An onion can make you cry.', 'An onion can make you cry. (प्याज़ से आँसू आते हैं।)'), isTrue: true, why: bi('Cutting an onion makes our eyes water.', 'प्याज़ काटने पर आँखों में पानी आता है।') },
        { statement: bi('We should waste food.', 'We should waste food. (खाना बर्बाद करना चाहिए।)'), isTrue: false, why: bi('Farmers work hard. Do not waste food.', 'किसान मेहनत करते हैं। खाना बर्बाद मत करो।') },
      ],
    },
  ],
};
