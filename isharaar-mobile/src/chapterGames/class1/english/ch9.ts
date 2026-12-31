/**
 * Chapter games for Class 1 English, chapter 9: Anandi's Rainbow (आनंदी का इंद्रधनुष). Book: Mridang,
 * aemr109.pdf. English words stay English in both languages; questions, titles and reasons are explained in
 * Hindi. Pictures never rely on drawn colour (role colours change with the theme): colour is asked about
 * things everyone knows, shown in outline.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, thing } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class1/english/kit';

/** One thing, big. */
const one = (word: string) => picture(d => pic(d, word, [160, 110], 56, 0));

/** "What colour is it?" round about a well-known thing. */
const colourRound = (word: string, colour: string, others: [string, string], why: string, whyHi: string) => ({
  question: bi(`What colour is the ${word}?`, `${word} किस रंग का होता है?`),
  options: [same(colour), same(others[0]), same(others[1])],
  answer: 0,
  why: bi(why, whyHi),
  scene: one(word),
});

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 9,
  topicId: 'class1.english.9',
  games: [
    {
      id: 'c1-english-ch9-story-quiz',
      kind: 'quiz',
      title: bi("Anandi's story", 'आनंदी की कहानी'),
      intro: bi('Look at the picture. Answer about the story.', 'चित्र देखो। कहानी के बारे में बताओ।'),
      rounds: [
        { question: bi('What did Anandi dream of?', 'आनंदी ने किसका सपना देखा?'), options: [same('rainbows'), same('kites'), same('cats')], answer: 0, why: bi('She was dreaming of rainbows.', 'वह इंद्रधनुष का सपना देख रही थी।'), scene: one('rainbow') },
        { question: bi('Who went to the garden with Anandi?', 'आनंदी के साथ बगीचे में कौन गया?'), options: [same('Milli, her cat'), same('her dog'), same('a crow')], answer: 0, why: bi('Milli is her favourite cat.', 'मिली उसकी प्यारी बिल्ली है।'), scene: picture(d => { ground(d); animal(d, 'cat', { at: [160, 196], scale: 1.4 }); }) },
        { question: bi('What did Anandi paint?', 'आनंदी ने क्या रंगा?'), options: [same('flowers'), same('a house'), same('a boat')], answer: 0, why: bi('She painted the garden flowers.', 'उसने बगीचे के फूल रंगे।'), scene: one('flower') },
        { question: bi('Which colour did she keep for the Sun?', 'सूरज के लिए कौन-सा रंग छोड़ा?'), options: [same('yellow'), same('blue'), same('violet')], answer: 0, why: bi('So the Sun could shine bright.', 'ताकि सूरज चमक सके।'), scene: one('sun') },
        { question: bi('Where did Anandi look out from?', 'आनंदी ने कहाँ से बाहर देखा?'), options: [same('her window'), same('a tree'), same('a bus')], answer: 0, why: bi('She looked out of her window.', 'उसने खिड़की से बाहर देखा।'), scene: one('window') },
      ],
    },
    {
      id: 'c1-english-ch9-colours',
      kind: 'quiz',
      title: bi('What colour is it?', 'यह किस रंग का है?'),
      intro: bi('Name the colour of each thing.', 'हर चीज़ का रंग बताओ।'),
      rounds: [
        colourRound('sun', 'yellow', ['blue', 'violet'], 'The sun is yellow.', 'सूरज पीला होता है।'),
        colourRound('leaf', 'green', ['red', 'indigo'], 'A leaf is green.', 'पत्ती हरी होती है।'),
        colourRound('tomato', 'red', ['blue', 'green'], 'A ripe tomato is red.', 'पका टमाटर लाल होता है।'),
        colourRound('orange', 'orange', ['blue', 'violet'], 'An orange is orange.', 'संतरा नारंगी होता है।'),
        { question: bi('What colour is the sky in the day?', 'दिन में आसमान किस रंग का होता है?'), options: [same('blue'), same('red'), same('green')], answer: 0, why: bi('A clear day sky is blue.', 'साफ़ दिन में आसमान नीला होता है।'), scene: picture(d => { thing(d, 'sun', { at: [250, 60], size: 30 }); thing(d, 'cloud', { at: [120, 100], size: 50 }); }) },
      ],
    },
    {
      id: 'c1-english-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('A huge rainbow was in the blue ___.'), options: [same('sky'), same('pond'), same('box')], answer: 0, why: bi('A rainbow is in the sky.', 'इंद्रधनुष आसमान में होता है।') },
        { sentence: same('Milli is her favourite ___.'), options: [same('cat'), same('dog'), same('hen')], answer: 0, why: bi('Milli is a cat.', 'मिली एक बिल्ली है।') },
        { sentence: same('Anandi loves to draw and ___.'), options: [same('paint'), same('swim'), same('cook')], answer: 0, why: bi('She loves to draw and paint.', 'उसे चित्र बनाना और रंग भरना पसंद है।') },
        { sentence: same('My ___ is Anandi.'), options: [same('name'), same('school'), same('colour')], answer: 0, why: bi('My name is ...', 'My name is ... से नाम बताते हैं।') },
        { sentence: same('I am six years ___.'), options: [same('old'), same('big'), same('new')], answer: 0, why: bi('We say years old for age.', 'उम्र के लिए years old कहते हैं।') },
        { sentence: same('At night we see the ___.'), options: [same('moon'), same('rainbow'), same('sun')], answer: 0, why: bi('The moon shines at night.', 'चाँद रात में चमकता है।') },
      ],
    },
    {
      id: 'c1-english-ch9-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Thing and its colour', 'चीज़ और उसका रंग'), pairs: [{ left: same('sun'), right: same('yellow') }, { left: same('leaf'), right: same('green') }, { left: same('sky'), right: same('blue') }, { left: same('tomato'), right: same('red') }], why: bi('Each thing has its colour.', 'हर चीज़ का अपना रंग है।') },
        { prompt: bi('Time and what we see', 'समय और जो दिखता है'), pairs: [{ left: same('night'), right: same('moon') }, { left: same('day'), right: same('clouds') }, { left: same('sunrise'), right: same('morning') }, { left: same('sunset'), right: same('evening') }], why: bi('The sky changes through the day.', 'दिन भर आसमान बदलता है।') },
        { prompt: bi('Flag band and place', 'झंडे की पट्टी और जगह'), pairs: [{ left: same('saffron'), right: same('top') }, { left: same('white'), right: same('middle') }, { left: same('green'), right: same('bottom') }], why: bi('Saffron, white, green from the top.', 'ऊपर से: केसरिया, सफ़ेद, हरा।') },
        { prompt: bi('Capital and small letter', 'बड़ा और छोटा अक्षर'), pairs: [{ left: same('R'), right: same('r') }, { left: same('G'), right: same('g') }, { left: same('B'), right: same('b') }, { left: same('Y'), right: same('y') }], why: bi('Red, green, blue, yellow.', 'R r, G g, B b, Y y।') },
        { prompt: bi('Start and end of a sentence', 'वाक्य का शुरू और अंत'), pairs: [{ left: same('My name'), right: same('is Anandi.') }, { left: same('I am six'), right: same('years old.') }, { left: same('I like'), right: same('to paint.') }], why: bi('Each pair makes a sentence.', 'हर जोड़ी से एक वाक्य बनता है।') },
      ],
    },
    {
      id: 'c1-english-ch9-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('In the rainbow or not?', 'इंद्रधनुष में है या नहीं?'), bins: [bi('In the rainbow', 'इंद्रधनुष में'), bi('Not in it', 'इसमें नहीं')], items: [{ text: same('violet'), bin: 0 }, { text: same('indigo'), bin: 0 }, { text: same('orange'), bin: 0 }, { text: same('black'), bin: 1 }, { text: same('brown'), bin: 1 }, { text: same('pink'), bin: 1 }], why: bi('Black, brown and pink are not rainbow colours.', 'black, brown, pink इंद्रधनुष में नहीं हैं।') },
        { prompt: bi('Day sky or night sky?', 'दिन का आसमान या रात का?'), bins: [bi('Day', 'दिन'), bi('Night', 'रात')], items: [{ text: same('sun'), bin: 0 }, { text: same('rainbow'), bin: 0 }, { text: same('blue sky'), bin: 0 }, { text: same('moon'), bin: 1 }, { text: same('stars'), bin: 1 }, { text: same('dark sky'), bin: 1 }], why: bi('We see a rainbow in the day, stars at night.', 'इंद्रधनुष दिन में, तारे रात में।') },
        { prompt: bi('In the story or not?', 'कहानी में है या नहीं?'), bins: [bi('In the story', 'कहानी में'), bi('Not in it', 'इसमें नहीं')], items: [{ text: same('rainbow'), bin: 0 }, { text: same('Milli'), bin: 0 }, { text: same('garden'), bin: 0 }, { text: same('kite'), bin: 1 }, { text: same('school bus'), bin: 1 }, { text: same('elephant'), bin: 1 }], why: bi('The story has a rainbow, a cat and a garden.', 'कहानी में इंद्रधनुष, बिल्ली और बगीचा है।') },
        { prompt: bi('Colour or thing?', 'रंग या चीज़?'), bins: [bi('Colour', 'रंग'), bi('Thing', 'चीज़')], items: [{ text: same('red'), bin: 0 }, { text: same('blue'), bin: 0 }, { text: same('yellow'), bin: 0 }, { text: same('window'), bin: 1 }, { text: same('flower'), bin: 1 }, { text: same('cat'), bin: 1 }], why: bi('Red, blue and yellow are colours.', 'red, blue, yellow रंग हैं।') },
        { prompt: bi('Morning or evening?', 'सुबह या शाम?'), bins: [bi('Morning', 'सुबह'), bi('Evening', 'शाम')], items: [{ text: same('sunrise'), bin: 0 }, { text: same('wake up'), bin: 0 }, { text: same('sun comes up'), bin: 0 }, { text: same('sunset'), bin: 1 }, { text: same('sun goes down'), bin: 1 }, { text: same('it gets dark'), bin: 1 }], why: bi('The sun rises in the morning and sets in the evening.', 'सूरज सुबह उगता है, शाम को डूबता है।') },
      ],
    },
    {
      id: 'c1-english-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The story', 'कहानी का क्रम'), items: [bi('Anandi sleeps', 'आनंदी सोती है'), bi('She sees a rainbow', 'इंद्रधनुष देखती है'), bi('She paints flowers', 'फूल रंगती है'), bi('The rainbow is gone', 'इंद्रधनुष चला जाता है')], why: bi('Sleep, rainbow, painting, rainbow gone.', 'सोना, इंद्रधनुष, रंग भरना, इंद्रधनुष गायब।') },
        { prompt: bi('Rainbow from the top', 'ऊपर से इंद्रधनुष'), items: [same('red'), same('orange'), same('yellow'), same('green')], why: bi('Red, orange, yellow, green come first.', 'पहले red, orange, yellow, green।') },
        { prompt: bi('The rest of the rainbow', 'इंद्रधनुष के बाकी रंग'), items: [same('blue'), same('indigo'), same('violet')], why: bi('Then blue, indigo, violet.', 'फिर blue, indigo, violet।') },
        { prompt: bi('Through the day', 'दिन भर का क्रम'), items: [same('sunrise'), same('day'), same('sunset'), same('night')], why: bi('Sunrise, day, sunset, night.', 'सूर्योदय, दिन, सूर्यास्त, रात।') },
        { prompt: bi('Make the word red', 'red शब्द बनाओ'), items: [same('r'), same('e'), same('d')], why: bi('r-e-d spells red.', 'r-e-d से red बनता है।') },
      ],
    },
    {
      id: 'c1-english-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('It was raining when Anandi was asleep.', 'It was raining. (आनंदी सो रही थी तब बारिश हो रही थी।)'), isTrue: true, why: bi('The story starts with rain.', 'कहानी बारिश से शुरू होती है।') },
        { statement: bi('Milli is a dog.', 'Milli is a dog. (मिली एक कुत्ता है।)'), isTrue: false, why: bi('Milli is a cat.', 'मिली एक बिल्ली है।') },
        { statement: bi('Anandi painted the Sun blue.', 'The Sun is blue. (सूरज नीला रंगा।)'), isTrue: false, why: bi('She kept yellow for the Sun.', 'सूरज के लिए पीला छोड़ा।') },
        { statement: bi('A rainbow has seven colours.', 'A rainbow has seven colours. (इंद्रधनुष में सात रंग।)'), isTrue: true, why: bi('Red to violet: seven colours.', 'red से violet: सात रंग।') },
        { statement: bi('Green is at the top of our flag.', 'Green is at the top. (झंडे में सबसे ऊपर हरा।)'), isTrue: false, why: bi('Saffron is at the top; green is at the bottom.', 'ऊपर केसरिया, नीचे हरा।') },
        { statement: bi('We see stars at night.', 'We see stars at night. (रात में तारे दिखते हैं।)'), isTrue: true, why: bi('Stars shine in the night sky.', 'तारे रात के आसमान में चमकते हैं।') },
      ],
    },
  ],
};
