/**
 * Chapter games for Class 3 English, chapter 12: Chandrayaan (चंद्रयान). Book: Santoor, cesa112.pdf.
 * a and an follow the first-letter rule here (see the lessons file). English words stay English in both
 * languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { draw } from '@/lineart/gen/class3/english/kit';
import { thing } from '@/lineart/gen/figures';
import { article } from '@/lineart/lessons/class3/english/ch3';
import { DAYS, daysBetween, LANDING, LAUNCH, ORDINALS, positionOf } from '@/lineart/lessons/class3/english/ch12';

const words = (list: readonly string[]) => list.map(x => same(x));

/** A fill-blank round for a or an, with the right answer first. */
const aAn = (word: string, rest: string) => ({
  sentence: same(`I saw ___ ${word}${rest}`),
  options: words(article(word) === 'a' ? ['a', 'an'] : ['an', 'a']),
  answer: 0,
  why: article(word) === 'an' ? bi(`${word} begins with a, e, i, o or u, so: an.`, `${word} a, e, i, o या u से शुरू होता है, इसलिए an।`) : bi(`${word} does not begin with a, e, i, o or u, so: a.`, `${word} a, e, i, o, u से शुरू नहीं होता, इसलिए a।`),
});

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 12,
  topicId: 'class3.english.12',
  games: [
    {
      id: 'c3-english-ch12-story-quiz',
      kind: 'quiz',
      title: bi('Chandrayaan: story quiz', 'चंद्रयान: कहानी प्रश्नोत्तरी'),
      intro: bi('Think about Rani and the Moon.', 'रानी और चाँद के बारे में सोचो।'),
      rounds: [
        { question: bi('How do we know Rani is curious?', 'हमें कैसे पता कि रानी जिज्ञासु है?'), options: words(['She asks many questions.', 'She sleeps a lot.', 'She plays all day.']), answer: 0, why: bi('Curious children ask questions.', 'जिज्ञासु बच्चे सवाल पूछते हैं।') },
        { question: bi('What did Pratik shout in excitement?', 'प्रतीक ने जोश में क्या चिल्लाया?'), options: words(['India is on the Moon!', 'The TV is broken!', 'It is Sunday!']), answer: 0, why: bi('He saw the landing on TV.', 'उसने टीवी पर उतरना देखा।') },
        { question: bi('Who is Nandini?', 'नंदिनी कौन हैं?'), options: words(['a scientist', 'a teacher', 'a farmer']), answer: 0, why: bi('Vivaan’s mother is a scientist.', 'विवान की माँ वैज्ञानिक हैं।') },
        { question: bi('Which vehicle takes us to the Moon?', 'कौन-सा वाहन चाँद तक ले जाता है?'), options: words(['a rocket', 'a bus', 'a boat']), answer: 0, why: bi('A rocket flies into space.', 'रॉकेट अंतरिक्ष में उड़ता है।') },
        { question: bi('What does yaan mean?', 'यान का मतलब क्या है?'), options: words(['vehicle', 'Moon', 'star']), answer: 0, why: bi('Chandra is Moon; yaan is vehicle.', 'चंद्र चाँद; यान वाहन।') },
      ],
    },
    {
      id: 'c3-english-ch12-what-is-it',
      kind: 'quiz',
      title: bi('What is it?', 'यह क्या है?'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और नाम चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: words(['a rocket', 'a pencil', 'a tree']), answer: 0, why: bi('A rocket has fins and flies into space.', 'रॉकेट के पंख होते हैं, वह अंतरिक्ष में उड़ता है।'), scene: picture(d => { draw(d, 'rocket', { at: [160, 210], size: 90, start: 0 }); }) },
        { question: bi('What is this?', 'यह क्या है?'), options: words(['a Moon lander', 'a chair', 'a table']), answer: 0, why: bi('A lander stands on the Moon on its legs.', 'लैंडर अपने पैरों पर चाँद पर खड़ा होता है।'), scene: picture(d => { draw(d, 'lander', { at: [160, 200], size: 70, start: 0 }); }) },
        { question: bi('What is this?', 'यह क्या है?'), options: words(['the Earth', 'the Moon', 'a ball']), answer: 0, why: bi('A globe shows the Earth.', 'ग्लोब धरती दिखाता है।'), scene: picture(d => { thing(d, 'globe', { at: [160, 120], size: 80, start: 0 }); }) },
        { question: bi('What is this?', 'यह क्या है?'), options: words(['a television', 'a window', 'a book']), answer: 0, why: bi('Pratik saw the news on TV.', 'प्रतीक ने टीवी पर ख़बर देखी।'), scene: picture(d => { draw(d, 'tv', { at: [160, 120], size: 90, start: 0 }); }) },
        { question: bi('What is this?', 'यह क्या है?'), options: words(['a crescent moon', 'a banana', 'a boat']), answer: 0, why: bi('A thin curved Moon is a crescent.', 'पतला मुड़ा चाँद crescent है।'), scene: picture(d => { draw(d, 'crescent', { at: [160, 120], size: 80, start: 0 }); }) },
      ],
    },
    {
      id: 'c3-english-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi(`Chandrayaan landed on the Moon on ${LANDING.day} ${LANDING.month} ${LANDING.year}.`, `चंद्रयान ${LANDING.day} ${LANDING.month} ${LANDING.year} को चाँद पर उतरा।`), isTrue: true, why: bi('That is the landing date.', 'यही उतरने की तारीख़ है।') },
        { statement: bi(`The trip took ${daysBetween(LAUNCH, LANDING)} days.`, `यात्रा में ${daysBetween(LAUNCH, LANDING)} दिन लगे।`), isTrue: true, why: bi(`From ${LAUNCH.day} ${LAUNCH.month} to ${LANDING.day} ${LANDING.month}.`, `${LAUNCH.day} ${LAUNCH.month} से ${LANDING.day} ${LANDING.month} तक।`) },
        { statement: bi('Rani lived in a big city.', 'Rani lived in a big city. (रानी बड़े शहर में रहती थी।)'), isTrue: false, why: bi('She lived in a village.', 'वह गाँव में रहती थी।') },
        { statement: bi('There is air to breathe on the Moon.', 'There is air to breathe on the Moon. (चाँद पर साँस लेने की हवा है।)'), isTrue: false, why: bi('The Moon has no air.', 'चाँद पर हवा नहीं है।') },
        { statement: bi('We say "an elephant".', 'हम "an elephant" कहते हैं।'), isTrue: true, why: bi('elephant begins with e.', 'elephant e से शुरू होता है।') },
        { statement: bi('Friday is the fifth day of the week.', 'Friday सप्ताह का पाँचवाँ दिन है।'), isTrue: false, why: bi(`Friday is the ${positionOf('Friday')} day.`, `Friday ${positionOf('Friday')} (छठा) दिन है।`) },
      ],
    },
    {
      id: 'c3-english-ch12-a-an',
      kind: 'fill_blank',
      title: bi('a or an?', 'a या an?'),
      intro: bi('Look at the first letter of the word.', 'शब्द का पहला अक्षर देखो।'),
      rounds: [aAn('cow', ' in the field.'), aAn('umbrella', ' in the rain.'), aAn('nest', ' in the mango tree.'), aAn('orange', ' on the table.'), aAn('elephant', ' at the zoo.'), aAn('rocket', ' on TV.')],
    },
    {
      id: 'c3-english-ch12-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Person and who they are', 'व्यक्ति और परिचय'), pairs: [{ left: same('Rani'), right: same('a curious girl') }, { left: same('Pratik'), right: same('her elder brother') }, { left: same('Nandini'), right: same('a scientist') }, { left: same('Vivaan'), right: same('Pratik’s friend') }], why: bi('These are the people in the story.', 'ये कहानी के लोग हैं।') },
        { prompt: bi('Word and meaning', 'शब्द और अर्थ'), pairs: [{ left: same('curious'), right: same('wanting to know') }, { left: same('confused'), right: same('not sure') }, { left: same('Chandra'), right: same('Moon') }, { left: same('yaan'), right: same('vehicle') }], why: bi('These are new words from the story.', 'ये कहानी के नए शब्द हैं।') },
        { prompt: bi('Day and position', 'दिन और स्थान'), pairs: DAYS.slice(0, 4).map((day, i) => ({ left: same(day), right: same(ORDINALS[i] ?? '') })), why: bi('Sunday is first, then Monday, Tuesday, Wednesday.', 'Sunday पहला, फिर Monday, Tuesday, Wednesday।') },
        { prompt: bi('Day and position', 'दिन और स्थान'), pairs: DAYS.slice(4).map((day, i) => ({ left: same(day), right: same(ORDINALS[i + 4] ?? '') })), why: bi('Thursday fifth, Friday sixth, Saturday seventh.', 'Thursday पाँचवाँ, Friday छठा, Saturday सातवाँ।') },
        { prompt: bi('Two letters and word', 'दो अक्षर और शब्द'), pairs: [{ left: same('sw'), right: same('swings') }, { left: same('sk'), right: same('sky') }, { left: same('sp'), right: same('spoon') }, { left: same('st'), right: same('stars') }], why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
      ],
    },
    {
      id: 'c3-english-ch12-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each one in the right group.', 'हर एक को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('a or an?', 'a या an?'), bins: [same('a'), same('an')], items: ['girl', 'village', 'hanky', 'elephant', 'egg', 'umbrella'].map(x => ({ text: same(x), bin: article(x) === 'a' ? 0 : 1 })), why: bi('an comes before a, e, i, o, u.', 'a, e, i, o, u से पहले an।') },
        { prompt: bi('a or an?', 'a या an?'), bins: [same('a'), same('an')], items: ['rocket', 'moon', 'scientist', 'orange', 'ant', 'eagle'].map(x => ({ text: same(x), bin: article(x) === 'a' ? 0 : 1 })), why: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।') },
        { prompt: bi('Starts with sw, sk or st?', 'sw, sk या st से?'), bins: [same('sw'), same('sk'), same('st')], items: ['swings', 'sweet', 'sky', 'skate', 'stars', 'stick'].map(x => ({ text: same(x), bin: ['sw', 'sk', 'st'].indexOf(x.slice(0, 2)) })), why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('On the Moon or on the Earth?', 'चाँद पर या धरती पर?'), bins: [bi('Moon', 'चाँद'), bi('Earth', 'धरती')], items: [{ text: same('craters'), bin: 0 }, { text: same('the lander'), bin: 0 }, { text: same('no air'), bin: 0 }, { text: same('rivers'), bin: 1 }, { text: same('trees'), bin: 1 }, { text: same('Rani’s village'), bin: 1 }], why: bi('The Moon has craters and no air; the Earth has rivers and trees.', 'चाँद पर गड्ढे हैं और हवा नहीं; धरती पर नदियाँ और पेड़।') },
        { prompt: bi('Question or answer?', 'सवाल या जवाब?'), bins: [bi('question', 'सवाल'), bi('answer', 'जवाब')], items: [{ text: same('How far is the Moon?'), bin: 0 }, { text: same('Why is the sky blue?'), bin: 0 }, { text: same('Can I go to the Moon?'), bin: 0 }, { text: same('It is very far.'), bin: 1 }, { text: same('A rocket takes us.'), bin: 1 }, { text: same('Maybe, one day.'), bin: 1 }], why: bi('A question ends with a question mark.', 'सवाल के अंत में प्रश्नचिह्न (?) होता है।') },
      ],
    },
    {
      id: 'c3-english-ch12-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The story', 'कहानी'), items: words(['Rani asks how far the Moon is', 'Pratik sees the news on TV', 'they visit Nandini', 'Nandini explains Chandrayaan']), why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('The trip', 'यात्रा'), items: words(['the rocket is launched', 'it travels through space', 'the lander reaches the Moon', 'it lands softly']), why: bi('Launch, travel, reach, land.', 'भेजना, यात्रा, पहुँचना, उतरना।') },
        { prompt: bi('Days of the week (start)', 'सप्ताह के दिन (शुरुआत)'), items: words(DAYS.slice(0, 4)), why: bi('Sunday, Monday, Tuesday, Wednesday.', 'Sunday, Monday, Tuesday, Wednesday।') },
        { prompt: bi('Days of the week (end)', 'सप्ताह के दिन (अंत)'), items: words(DAYS.slice(3)), why: bi('Wednesday, Thursday, Friday, Saturday.', 'Wednesday, Thursday, Friday, Saturday।') },
        { prompt: bi('First to fifth', 'पहले से पाँचवें तक'), items: words(ORDINALS.slice(0, 5)), why: bi('first, second, third, fourth, fifth.', 'first, second, third, fourth, fifth।') },
      ],
    },
  ],
};
