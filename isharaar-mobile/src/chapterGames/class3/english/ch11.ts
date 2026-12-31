/**
 * Chapter games for Class 3 English, chapter 11: Chanda Mama Counts the Stars (चंदा मामा तारे गिनते हैं).
 * Book: Santoor, cesa111.pdf. The listening task becomes the "count easily or too many" sort. English words
 * stay English in both languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { COUNT_ITEMS, hereOrThere } from '@/lineart/lessons/class3/english/ch11';

const words = (list: readonly string[]) => list.map(x => same(x));

/** A picture of `n` stars in a row (or two rows), for the counting quiz. */
const stars = (n: number) =>
  picture(d => {
    for (let i = 0; i < n; i++) {
      const row = i < 5 ? 0 : 1;
      const col = row ? i - 5 : i;
      thing(d, 'star', { at: [60 + col * 50, 80 + row * 80], size: 18, start: i * 0.1 });
    }
  });

/** Round answers for "how many stars", with the right one first. */
const countRound = (n: number) => ({
  question: bi('Count the stars. How many are there?', 'तारे गिनो। कितने हैं?'),
  options: words([String(n), String(n + 1), String(n - 1)]),
  answer: 0,
  why: bi(`Count one by one: there are ${n}.`, `एक-एक करके गिनो: ${n} हैं।`),
  scene: stars(n),
});

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 11,
  topicId: 'class3.english.11',
  games: [
    {
      id: 'c3-english-ch11-story-quiz',
      kind: 'quiz',
      title: bi('Chanda Mama: story quiz', 'चंदा मामा: कहानी प्रश्नोत्तरी'),
      intro: bi('Think about Chanda Mama and the stars.', 'चंदा मामा और तारों के बारे में सोचो।'),
      rounds: [
        { question: bi('What did Chanda Mama try to count?', 'चंदा मामा ने क्या गिनने की कोशिश की?'), options: words(['the stars', 'the clouds', 'the children']), answer: 0, why: bi('He tried to count all the stars.', 'उन्होंने सारे तारे गिनने की कोशिश की।') },
        { question: bi('What happened after he counted to 999?', '999 तक गिनने के बाद क्या हुआ?'), options: words(['He fell asleep.', 'He went home.', 'He found the answer.']), answer: 0, why: bi('He yawned and fell asleep.', 'उन्हें जम्हाई आई और वे सो गए।') },
        { question: bi('Why could he never finish?', 'वे कभी पूरा क्यों नहीं कर पाए?'), options: words(['He forgot where he stopped.', 'The stars ran away.', 'It rained.']), answer: 0, why: bi('Each evening he forgot his count.', 'हर शाम वे गिनती भूल जाते थे।') },
        { question: bi('Who helped Chanda Mama?', 'चंदा मामा की मदद किसने की?'), options: words(['the Sun', 'a cloud', 'a bird']), answer: 0, why: bi('The Sun smiled and told him the answer.', 'सूरज ने मुस्कुराकर जवाब बताया।') },
        { question: bi('The stars are as many as the ___.', 'तारे उतने हैं जितने ___।'), options: words(['children', 'trees', 'clouds']), answer: 0, why: bi('The Sun said stars and lovely children are the same in number.', 'सूरज ने कहा, तारे और प्यारे बच्चे गिनती में बराबर हैं।') },
      ],
    },
    {
      id: 'c3-english-ch11-count-stars',
      kind: 'quiz',
      title: bi('Count the stars', 'तारे गिनो'),
      intro: bi('Help Chanda Mama. Count the stars in each picture.', 'चंदा मामा की मदद करो। हर चित्र में तारे गिनो।'),
      rounds: [countRound(3), countRound(5), countRound(4), countRound(7), countRound(9)],
    },
    {
      id: 'c3-english-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The Moon looks the same every night.', 'The Moon looks the same every night. (चाँद हर रात एक जैसा दिखता है।)'), isTrue: false, why: bi('Sometimes it is thin, sometimes round.', 'कभी पतला, कभी गोल।') },
        { statement: bi('Chanda Mama cried because he could not finish counting.', 'Chanda Mama cried because he could not finish counting. (गिनती पूरी न होने से चंदा मामा रोए।)'), isTrue: true, why: bi('He was upset and cried.', 'वे दुखी होकर रोए।') },
        { statement: bi('We use here for things far away.', 'We use here for things far away. (दूर की चीज़ों के लिए here।)'), isTrue: false, why: bi('Far things are there; near things are here.', 'दूर के लिए there, पास के लिए here।') },
        { statement: bi('The fingers on one hand are easy to count.', 'The fingers on one hand are easy to count. (एक हाथ की उँगलियाँ गिनना आसान है।)'), isTrue: true, why: bi('There are only five.', 'सिर्फ़ पाँच हैं।') },
        { statement: bi('A full moon is round like a circle.', 'A full moon is round like a circle. (पूरा चाँद गोल घेरे जैसा है।)'), isTrue: true, why: bi('A full moon is a full circle.', 'पूरा चाँद पूरा घेरा है।') },
        { statement: bi('Wind chimes move when the wind blows.', 'Wind chimes move when the wind blows. (हवा चलने पर विंड चाइम हिलते हैं।)'), isTrue: true, why: bi('The wind pushes the shapes.', 'हवा आकारों को धकेलती है।') },
      ],
    },
    {
      id: 'c3-english-ch11-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('round'), right: same('shaped like a circle') }, { left: same('count'), right: same('find how many') }, { left: same('tears'), right: same('drops from our eyes') }], why: bi('These are the new words.', 'ये नए शब्द हैं।') },
        { prompt: bi('Moon shape and name', 'चाँद का आकार और नाम'), pairs: [{ left: same('a full circle'), right: same('full moon') }, { left: same('thin and curved'), right: same('crescent') }, { left: same('one side round'), right: same('half moon') }], why: bi('The Moon looks different on different nights.', 'चाँद अलग-अलग रातों में अलग दिखता है।') },
        { prompt: bi('Word and where', 'शब्द और जगह'), pairs: [{ left: same('here'), right: same('near me') }, { left: same('there'), right: same('far from me') }, { left: same('the Earth'), right: same('where we live') }, { left: same('the sky'), right: same('where the Moon is') }], why: bi('Near is here; far is there.', 'पास here, दूर there।') },
        { prompt: bi('Friend and what they said', 'दोस्त और उसकी बात'), pairs: [{ left: same('Govind'), right: same('Wow, look!') }, { left: same('Safura'), right: same('big and bright') }, { left: same('Sukanya'), right: same('very beautiful') }, { left: same('Ramani'), right: same('take a picture') }], why: bi('Four friends talk about the full moon.', 'चार दोस्त पूरे चाँद की बात करते हैं।') },
        { prompt: bi('Thing and what you do with it', 'चीज़ और उसका काम'), pairs: [{ left: same('scissors'), right: same('cut shapes') }, { left: same('thread'), right: same('hang shapes') }, { left: same('glue'), right: same('stick paper') }, { left: same('camera'), right: same('take a picture') }], why: bi('Each thing has a use.', 'हर चीज़ का एक काम है।') },
      ],
    },
    {
      id: 'c3-english-ch11-here-there',
      kind: 'fill_blank',
      title: bi('here or there?', 'here या there?'),
      intro: bi('Near you: here. Far from you: there.', 'तुम्हारे पास: here। तुमसे दूर: there।'),
      rounds: [
        { sentence: same('We are ___ on the Earth.'), options: words([hereOrThere(true), hereOrThere(false)]), answer: 0, why: bi('We stand on the Earth, so it is near.', 'हम धरती पर खड़े हैं, वह पास है।') },
        { sentence: same('The Moon is ___ in the sky.'), options: words([hereOrThere(false), hereOrThere(true)]), answer: 0, why: bi('The Moon is far away.', 'चाँद बहुत दूर है।') },
        { sentence: same('My sharpener is ___ in my pencil box.'), options: words(['here', 'there']), answer: 0, why: bi('The pencil box is with me.', 'पेंसिल बॉक्स मेरे पास है।') },
        { sentence: same('The students are playing kabaddi ___.'), options: words(['there', 'here']), answer: 0, why: bi('They are far across the field.', 'वे मैदान के उस पार हैं।') },
        { sentence: same('Come ___ and sit next to me.'), options: words(['here', 'there']), answer: 0, why: bi('Next to me is near.', 'मेरे बगल में यानी पास।') },
        { sentence: same('Look at the birds over ___!'), options: words(['there', 'here']), answer: 0, why: bi('Over there means far away.', 'over there यानी दूर।') },
      ],
    },
    {
      id: 'c3-english-ch11-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each one in the right group.', 'हर एक को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('Easy to count, or too many?', 'गिनना आसान या बहुत ज़्यादा?'), bins: [bi('easy to count', 'गिनना आसान'), bi('too many', 'बहुत ज़्यादा')], items: COUNT_ITEMS.map(x => ({ text: same(x.item.replace('your ', '')), bin: x.easy ? 0 : 1 })), why: bi('A few things are easy; stars and hairs are too many.', 'थोड़ी चीज़ें आसान; तारे और बाल बहुत ज़्यादा।') },
        { prompt: bi('Easy to count, or too many?', 'गिनना आसान या बहुत ज़्यादा?'), bins: [bi('easy to count', 'गिनना आसान'), bi('too many', 'बहुत ज़्यादा')], items: [{ text: same('wheels on a bicycle'), bin: 0 }, { text: same('legs of a chair'), bin: 0 }, { text: same('days in a week'), bin: 0 }, { text: same('grains of sand'), bin: 1 }, { text: same('leaves on a big tree'), bin: 1 }, { text: same('drops of rain'), bin: 1 }], why: bi('Wheels, legs and days are few; sand, leaves and raindrops are too many.', 'पहिए, पैर और दिन थोड़े; रेत, पत्ते और बूँदें बहुत।') },
        { prompt: bi('Near (here) or far (there)?', 'पास (here) या दूर (there)?'), bins: [same('here'), same('there')], items: [{ text: same('my bag on my desk'), bin: 0 }, { text: same('the book in my hand'), bin: 0 }, { text: same('my shoes on my feet'), bin: 0 }, { text: same('the Moon'), bin: 1 }, { text: same('a plane in the sky'), bin: 1 }, { text: same('a hill far away'), bin: 1 }], why: bi('Things with me are here; far things are there.', 'मेरे पास की चीज़ें here; दूर की there।') },
        { prompt: bi('Day or night?', 'दिन या रात?'), bins: [bi('day', 'दिन'), bi('night', 'रात')], items: [{ text: same('the Sun peeps out'), bin: 0 }, { text: same('Chanda Mama sleeps'), bin: 0 }, { text: same('stars shine'), bin: 1 }, { text: same('Chanda Mama counts'), bin: 1 }, { text: same('full moon'), bin: 1 }], why: bi('The Moon counts stars at night and sleeps by day.', 'चाँद रात में तारे गिनता है और दिन में सोता है।') },
        { prompt: bi('Wind chimes: what do you need?', 'विंड चाइम: क्या चाहिए?'), bins: [bi('need', 'चाहिए'), bi('do not need', 'नहीं चाहिए')], items: [{ text: same('cardboard'), bin: 0 }, { text: same('thread'), bin: 0 }, { text: same('glue'), bin: 0 }, { text: same('scissors'), bin: 0 }, { text: same('water'), bin: 1 }, { text: same('a ball'), bin: 1 }], why: bi('Cut cardboard shapes and hang them with thread and glue.', 'गत्ते के आकार काटो और धागे-गोंद से टाँगो।') },
      ],
    },
    {
      id: 'c3-english-ch11-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The story', 'कहानी'), items: words(['the Moon counts stars', 'he falls asleep', 'he forgets the count', 'he cries', 'the Sun helps him']), why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('Smallest number to biggest', 'सबसे छोटी संख्या से सबसे बड़ी'), items: words(['3', '45', '100', '516', '999']), why: bi('Count up: 3, 45, 100, 516, 999.', 'ऊपर गिनो: 3, 45, 100, 516, 999।') },
        { prompt: bi('Moon shapes, thin to full', 'चाँद के आकार, पतले से पूरे तक'), items: words(['crescent', 'half moon', 'full moon']), why: bi('The Moon grows from thin to round.', 'चाँद पतले से गोल होता जाता है।') },
        { prompt: bi('Make wind chimes', 'विंड चाइम बनाओ'), items: words(['cut a moon and stars', 'decorate a sun', 'tie them with thread', 'hang them up']), why: bi('Cut, decorate, tie, then hang.', 'काटो, सजाओ, बाँधो, फिर टाँगो।') },
        { prompt: bi('A full moon night', 'पूर्णिमा की रात'), items: words(['Wow, look!', 'It is big and bright.', 'It is very beautiful.', 'Let us take a picture.']), why: bi('See it, describe it, then take a picture.', 'देखो, बताओ, फिर फ़ोटो लो।') },
      ],
    },
  ],
};
