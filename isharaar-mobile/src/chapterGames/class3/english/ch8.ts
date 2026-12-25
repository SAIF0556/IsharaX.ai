/**
 * Chapter games for Class 3 English, chapter 8: Thank God! (भगवान का शुक्र है!). Book: Santoor, cesa108.pdf.
 * English words stay English in both languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { draw } from '@/lineart/gen/class3/english/kit';
import type { G3Name } from '@/lineart/gen/class3/english/glyphs';
import { thing } from '@/lineart/gen/figures';
import { FRUITS, IS_ARE, isAre, OPPOSITES, SALAD_STEPS } from '@/lineart/lessons/class3/english/ch8';

const words = (list: readonly string[]) => list.map(x => same(x));
const fruit = (name: G3Name | 'banana' | 'apple') =>
  picture(d => {
    if (name === 'banana' || name === 'apple') {
      thing(d, name, { at: [160, 120], size: 60, start: 0 });
    } else {
      draw(d, name, { at: [160, 120], size: 70, start: 0 });
    }
  });

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 8,
  topicId: 'class3.english.8',
  games: [
    {
      id: 'c3-english-ch8-story-quiz',
      kind: 'quiz',
      title: bi('Thank God!: story quiz', 'भगवान का शुक्र है!: कहानी प्रश्नोत्तरी'),
      intro: bi('Think about the farmer and the King.', 'किसान और राजा के बारे में सोचो।'),
      rounds: [
        { question: bi('What did the farmer love to grow?', 'किसान को क्या उगाना पसंद था?'), options: words(['fruits', 'flowers', 'rice']), answer: 0, why: bi('He grew many kinds of fruit.', 'उसने कई तरह के फल उगाए।') },
        { question: bi('Who said the watermelons and grapes were the best?', 'किसने कहा कि तरबूज़ और अंगूर सबसे अच्छे हैं?'), options: words(['his wife', 'the King', 'the guard']), answer: 0, why: bi('The farmer’s wife said so.', 'किसान की पत्नी ने कहा।') },
        { question: bi('Why did he take grapes to the palace?', 'वह महल अंगूर क्यों ले गया?'), options: words(['Watermelons were too heavy.', 'Grapes were cheaper.', 'The King asked for grapes.']), answer: 0, why: bi('It was a long journey and watermelons are heavy.', 'रास्ता लंबा था और तरबूज़ भारी होते हैं।') },
        { question: bi('What did the King do playfully?', 'राजा ने खेल-खेल में क्या किया?'), options: words(['threw grapes at the farmer', 'hid the basket', 'ran away']), answer: 0, why: bi('He threw grapes at the farmer for fun.', 'उसने मज़े में किसान पर अंगूर फेंके।') },
        { question: bi('Why did the farmer thank God?', 'किसान ने भगवान का शुक्र क्यों किया?'), options: words(['He had not brought watermelons.', 'He got a reward.', 'The grapes tasted sweet.']), answer: 0, why: bi('Being hit by a watermelon would hurt a lot!', 'तरबूज़ लगता तो बहुत चोट लगती!') },
      ],
    },
    {
      id: 'c3-english-ch8-fruit-quiz',
      kind: 'quiz',
      title: bi('Name the fruit', 'फल का नाम बताओ'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और नाम चुनो।'),
      rounds: [
        { question: bi('Which fruit is this?', 'यह कौन-सा फल है?'), options: words(['watermelon', 'papaya', 'lemon']), answer: 0, why: bi('A big round fruit with stripes.', 'धारियों वाला बड़ा गोल फल।'), scene: fruit('watermelon') },
        { question: bi('Which fruit is this?', 'यह कौन-सा फल है?'), options: words(['grapes', 'plum', 'banana']), answer: 0, why: bi('Many small fruits in a bunch.', 'गुच्छे में कई छोटे फल।'), scene: fruit('grapes') },
        { question: bi('Which fruit is this?', 'यह कौन-सा फल है?'), options: words(['papaya', 'watermelon', 'apple']), answer: 0, why: bi('A long fruit with black seeds inside.', 'अंदर काले बीजों वाला लंबा फल।'), scene: fruit('papaya') },
        { question: bi('Which fruit is this?', 'यह कौन-सा फल है?'), options: words(['lemon', 'grapes', 'papaya']), answer: 0, why: bi('Half a lemon shows its parts.', 'आधा नींबू अपने हिस्से दिखाता है।'), scene: fruit('lemon') },
        { question: bi('Which fruit is this?', 'यह कौन-सा फल है?'), options: words(['banana', 'lemon', 'grapes']), answer: 0, why: bi('A long curved fruit.', 'लंबा मुड़ा हुआ फल।'), scene: fruit('banana') },
      ],
    },
    {
      id: 'c3-english-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The farmer took watermelons to the King.', 'The farmer took watermelons to the King. (किसान राजा के पास तरबूज़ ले गया।)'), isTrue: false, why: bi('He took grapes.', 'वह अंगूर ले गया।') },
        { statement: bi('A guard took the farmer to the royal garden.', 'A guard took the farmer to the royal garden. (पहरेदार किसान को शाही बगीचे में ले गया।)'), isTrue: true, why: bi('The palace guard led him there.', 'महल का पहरेदार उसे वहाँ ले गया।') },
        { statement: bi('The farmer was angry when the grape hit him.', 'The farmer was angry when the grape hit him. (अंगूर लगने पर किसान नाराज़ हुआ।)'), isTrue: false, why: bi('He smiled and said, "Thank God!"', 'वह मुस्कुराया और बोला, "भगवान का शुक्र है!"') },
        { statement: bi('In the poem, the elephant asks for a sheet.', 'In the poem, the elephant asks for a sheet. (कविता में हाथी चादर माँगता है।)'), isTrue: true, why: bi('No hanky was big enough.', 'कोई रुमाल इतना बड़ा नहीं था।') },
        { statement: bi('The opposite of slow is fast.', 'The opposite of slow is fast. (slow का उलटा fast है।)'), isTrue: true, why: bi('A slow tortoise, a fast rabbit.', 'धीमा कछुआ, तेज़ ख़रगोश।') },
        { statement: bi('We say "The toys is on the shelf."', 'We say "The toys is on the shelf." (हम "toys is" कहते हैं।)'), isTrue: false, why: bi('Toys are many, so we say are.', 'toys कई हैं, इसलिए are।') },
      ],
    },
    {
      id: 'c3-english-ch8-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Word and its opposite', 'शब्द और उसका उलटा'), pairs: OPPOSITES.slice(0, 4).map(([a, , b]) => ({ left: same(a), right: same(b) })), why: bi('heavy-light, thick-thin, long-short, soft-hard.', 'heavy-light, thick-thin, long-short, soft-hard (उलटे अर्थ)।') },
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('journey'), right: same('a long trip') }, { left: same('guard'), right: same('keeps a place safe') }, { left: same('royal'), right: same('of a king or queen') }, { left: same('wise'), right: same('clever and sensible') }], why: bi('These are the new words of the story.', 'ये कहानी के नए शब्द हैं।') },
        { prompt: bi('Person and what they did', 'व्यक्ति और उसका काम'), pairs: [{ left: same('farmer'), right: same('grew fruits') }, { left: same('wife'), right: same('picked the best fruits') }, { left: same('guard'), right: same('led him in') }, { left: same('King'), right: same('threw grapes') }], why: bi('Remember who did what in the story.', 'याद करो कहानी में किसने क्या किया।') },
        { prompt: bi('Thing and size', 'चीज़ और नाप'), pairs: [{ left: same('watermelon'), right: same('heavy') }, { left: same('grape'), right: same('light') }, { left: same('hanky'), right: same('too small') }], why: bi('The poem and the story both talk about size.', 'कविता और कहानी दोनों नाप की बात करते हैं।') },
        { prompt: bi('Animal and how it moves', 'जानवर और उसकी चाल'), pairs: [{ left: same('tortoise'), right: same('slow') }, { left: same('rabbit'), right: same('fast') }, { left: same('elephant'), right: same('big and heavy') }], why: bi('A tortoise is slow and a rabbit is fast.', 'कछुआ धीमा, ख़रगोश तेज़।') },
      ],
    },
    {
      id: 'c3-english-ch8-is-are',
      kind: 'fill_blank',
      title: bi('is or are?', 'is या are?'),
      rounds: [
        ...IS_ARE.slice(0, 5).map(r => ({
          sentence: same(r.sentence),
          options: words(isAre(r.count) === 'is' ? ['is', 'are'] : ['are', 'is']),
          answer: 0,
          why: r.count === 1 ? bi('One person or thing takes is.', 'एक के लिए is।') : bi('More than one takes are.', 'एक से ज़्यादा के लिए are।'),
        })),
        { sentence: same('The girls ___ at the shop.'), options: words(['are', 'is']), answer: 0, why: bi('girls means more than one.', 'girls एक से ज़्यादा हैं।') },
      ],
    },
    {
      id: 'c3-english-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each word in the right group.', 'हर शब्द को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('Heavy or light?', 'भारी या हल्का?'), bins: [bi('heavy', 'भारी'), bi('light', 'हल्का')], items: [{ text: same('watermelon'), bin: 0 }, { text: same('rock'), bin: 0 }, { text: same('elephant'), bin: 0 }, { text: same('grape'), bin: 1 }, { text: same('feather'), bin: 1 }, { text: same('paper'), bin: 1 }], why: bi('Watermelons, rocks and elephants are heavy.', 'तरबूज़, चट्टान और हाथी भारी हैं।') },
        { prompt: bi('is or are?', 'is या are?'), bins: [same('is'), same('are')], items: [{ text: same('the ball'), bin: 0 }, { text: same('Raghuram'), bin: 0 }, { text: same('the car'), bin: 0 }, { text: same('the tables'), bin: 1 }, { text: same('these mangoes'), bin: 1 }, { text: same('the toys'), bin: 1 }], why: bi('One takes is; many take are.', 'एक के लिए is, कई के लिए are।') },
        { prompt: bi('Fruit or not a fruit?', 'फल या फल नहीं?'), bins: [bi('fruit', 'फल'), bi('not a fruit', 'फल नहीं')], items: [...FRUITS.slice(0, 4).map(f => ({ text: same(f.toLowerCase()), bin: 0 })), { text: same('potato'), bin: 1 }, { text: same('rice'), bin: 1 }], why: bi('Potatoes and rice are food, but not fruits.', 'आलू और चावल खाना हैं, पर फल नहीं।') },
        { prompt: bi('Story or poem?', 'कहानी या कविता?'), bins: [bi('the story', 'कहानी'), bi('the poem Aachoo!', 'कविता आछू!')], items: [{ text: same('farmer'), bin: 0 }, { text: same('King'), bin: 0 }, { text: same('grapes'), bin: 0 }, { text: same('elephant'), bin: 1 }, { text: same('hanky'), bin: 1 }, { text: same('sheet'), bin: 1 }], why: bi('The elephant with a cold is in the poem.', 'ज़ुकाम वाला हाथी कविता में है।') },
        { prompt: bi('Opposite pairs: first or second word?', 'उलटे जोड़े: पहला या दूसरा शब्द?'), bins: [bi('heavy, thick, long', 'heavy, thick, long वाले'), bi('light, thin, short', 'light, thin, short वाले')], items: [{ text: same('heavy'), bin: 0 }, { text: same('thick'), bin: 0 }, { text: same('long'), bin: 0 }, { text: same('light'), bin: 1 }, { text: same('thin'), bin: 1 }, { text: same('short'), bin: 1 }], why: bi('Each word in the first group has its opposite in the second.', 'पहले समूह के हर शब्द का उलटा दूसरे में है।') },
      ],
    },
    {
      id: 'c3-english-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Chandu’s fruit salad', 'चंदू का फ्रूट सलाद'), items: words(SALAD_STEPS.slice(0, 5)), why: bi('Cut, then banana, papaya, apple and grapes.', 'काटो, फिर केला, पपीता, सेब और अंगूर।') },
        { prompt: bi('Finish the salad', 'सलाद पूरा करो'), items: words(SALAD_STEPS.slice(4)), why: bi('Grapes, mix, then lemon and salt.', 'अंगूर, मिलाओ, फिर नींबू और नमक।') },
        { prompt: bi('The story', 'कहानी'), items: [bi('the farmer grows fruit', 'किसान फल उगाता है'), bi('he picks grapes, not melons', 'वह तरबूज़ नहीं, अंगूर चुनता है'), bi('he walks to the palace', 'वह महल तक चलता है'), bi('the King throws grapes', 'राजा अंगूर फेंकते हैं'), bi('he says "Thank God!"', 'वह कहता है "भगवान का शुक्र है!"')], why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('The poem Aachoo!', 'कविता आछू!'), items: words(['the elephant gets a cold', 'it goes to buy a hanky', 'no hanky is big enough', 'it asks for a sheet']), why: bi('This is the order of the poem.', 'कविता का यही क्रम है।') },
        { prompt: bi('Lightest to heaviest', 'सबसे हल्के से सबसे भारी'), items: words(['a grape', 'a mango', 'a watermelon']), why: bi('A grape is light; a watermelon is heavy.', 'अंगूर हल्का, तरबूज़ भारी।') },
      ],
    },
  ],
};
