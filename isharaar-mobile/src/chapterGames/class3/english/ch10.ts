/**
 * Chapter games for Class 3 English, chapter 10: Night (रात). Book: Santoor, cesa110.pdf.
 * "I spy" uses shape and use clues, not colour clues. The blends sp, st and sk are read as letters.
 * English words stay English in both languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { draw } from '@/lineart/gen/class3/english/kit';
import { thing } from '@/lineart/gen/figures';
import { clock } from '@/lineart/lessons/class3/english/ch2';
import { BLEND_WORDS, blendOf, IN_SKY, NEEDS_SUN, SKY_WORDS, sunWord } from '@/lineart/lessons/class3/english/ch10';

const words = (list: readonly string[]) => list.map(x => same(x));

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 10,
  topicId: 'class3.english.10',
  games: [
    {
      id: 'c3-english-ch10-poem-quiz',
      kind: 'quiz',
      title: bi('Night: poem quiz', 'रात: कविता प्रश्नोत्तरी'),
      intro: bi('Think about the poem Night.', 'कविता "रात" के बारे में सोचो।'),
      rounds: [
        { question: bi('What does the child wonder about?', 'बच्चा किस बारे में सोचता है?'), options: words(['where the Sun goes', 'where the Moon sleeps', 'why it rains']), answer: 0, why: bi('The child wonders where the Sun goes at night.', 'बच्चा सोचता है कि रात में सूरज कहाँ जाता है।') },
        { question: bi('Where does the Sun sink?', 'सूरज कहाँ डूबता है?'), options: words(['behind a distant hill', 'into a river', 'under a tree']), answer: 0, why: bi('It sinks behind a hill far away.', 'वह दूर की पहाड़ी के पीछे डूबता है।') },
        { question: bi('How does the world feel at night?', 'रात में दुनिया कैसी लगती है?'), options: words(['dark and still', 'bright and loud', 'hot and busy']), answer: 0, why: bi('It grows dark and quiet.', 'अँधेरा और शांत हो जाता है।') },
        { question: bi('What does the child do at night?', 'रात में बच्चा क्या करता है?'), options: words(['goes to bed and sleeps', 'plays outside', 'goes to school']), answer: 0, why: bi('The child sleeps until the day peeps in.', 'बच्चा तब तक सोता है जब तक दिन न झाँके।') },
        { question: bi('What does the child see on waking?', 'जागने पर बच्चा क्या देखता है?'), options: words(['the Sun shining', 'the Moon', 'rain']), answer: 0, why: bi('The Sun is shining down again.', 'सूरज फिर से चमक रहा है।') },
      ],
    },
    {
      id: 'c3-english-ch10-i-spy',
      kind: 'quiz',
      title: bi('I spy', 'आई स्पाई'),
      intro: bi('Read the clue. Choose the thing the Spy can see.', 'इशारा पढ़ो। चुनो स्पाई को क्या दिख रहा है।'),
      rounds: [
        { question: bi('I spy something round that you can kick.', 'मुझे कुछ गोल दिखा जिसे लात मारते हैं।'), options: words(['a ball', 'a book', 'a spoon']), answer: 0, why: bi('A ball is round and you kick it.', 'गेंद गोल होती है, उसे लात मारते हैं।'), scene: picture(d => { thing(d, 'ball', { at: [160, 120], size: 50, start: 0 }); }) },
        { question: bi('I spy something that shows the time.', 'मुझे कुछ दिखा जो समय बताता है।'), options: words(['a clock', 'a kite', 'a chair']), answer: 0, why: bi('A clock shows the time.', 'घड़ी समय बताती है।'), scene: picture(d => { clock(d, [160, 120], 70, 9, 0); }) },
        { question: bi('I spy something you sit on.', 'मुझे कुछ दिखा जिस पर बैठते हैं।'), options: words(['a chair', 'a spoon', 'a star']), answer: 0, why: bi('We sit on a chair.', 'हम कुर्सी पर बैठते हैं।'), scene: picture(d => { draw(d, 'chair', { at: [160, 210], size: 80, start: 0 }); }) },
        { question: bi('I spy something that flies on a string.', 'मुझे कुछ दिखा जो धागे से उड़ता है।'), options: words(['a kite', 'a ball', 'a book']), answer: 0, why: bi('A kite flies on a string.', 'पतंग धागे से उड़ती है।'), scene: picture(d => { thing(d, 'kite', { at: [160, 110], size: 70, start: 0 }); }) },
        { question: bi('I spy something you eat with.', 'मुझे कुछ दिखा जिससे खाते हैं।'), options: words(['a spoon', 'a clock', 'a kite']), answer: 0, why: bi('We eat with a spoon.', 'हम चम्मच से खाते हैं।'), scene: picture(d => { thing(d, 'spoon', { at: [160, 120], size: 70, start: 0 }); }) },
      ],
    },
    {
      id: 'c3-english-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Plants need the Sun to grow.', 'Plants need the Sun to grow. (पौधों को बढ़ने के लिए सूरज चाहिए।)'), isTrue: true, why: bi('Plants are alive and need sunlight.', 'पौधे जीवित हैं, उन्हें धूप चाहिए।') },
        { statement: bi('A table needs the Sun.', 'A table needs the Sun. (मेज़ को सूरज चाहिए।)'), isTrue: false, why: bi('A table is not alive.', 'मेज़ जीवित नहीं है।') },
        { statement: bi('Distant means very near.', 'Distant means very near. (distant यानी बहुत पास।)'), isTrue: false, why: bi('Distant means far away.', 'distant यानी बहुत दूर।') },
        { statement: bi('A store is found in the sky.', 'A store is found in the sky. (दुकान आसमान में होती है।)'), isTrue: false, why: bi('A store is on the ground.', 'दुकान ज़मीन पर होती है।') },
        { statement: bi('The word skate starts with sk.', 'skate शब्द sk से शुरू होता है।'), isTrue: true, why: bi('s, k, a, t, e.', 's, k, a, t, e।') },
        { statement: bi('sun + rise makes sunrise.', 'sun + rise से sunrise बनता है।'), isTrue: true, why: bi(`sun and rise join: ${sunWord('rise')}.`, `sun और rise मिलकर: ${sunWord('rise')}।`) },
      ],
    },
    {
      id: 'c3-english-ch10-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Sun word and meaning', 'sun शब्द और अर्थ'), pairs: [{ left: same('sunrise'), right: same('the Sun comes up') }, { left: same('sunset'), right: same('the Sun goes down') }, { left: same('sunglasses'), right: same('dark glasses') }, { left: same('Sunday'), right: same('a day of the week') }], why: bi('Each word starts with sun.', 'हर शब्द sun से शुरू होता है।') },
        { prompt: bi('New word and meaning', 'नया शब्द और अर्थ'), pairs: [{ left: same('wonder'), right: same('want to know') }, { left: same('distant'), right: same('far away') }, { left: same('peep'), right: same('look out a little') }], why: bi('These are the poem’s new words.', 'ये कविता के नए शब्द हैं।') },
        { prompt: bi('Blend and word', 'मिले अक्षर और शब्द'), pairs: [{ left: same('sp'), right: same('spoon') }, { left: same('st'), right: same('star') }, { left: same('sk'), right: same('skate') }], why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('Make a sun word', 'sun शब्द बनाओ'), pairs: [{ left: same('sun + light'), right: same(sunWord('light')) }, { left: same('sun + flower'), right: same(sunWord('flower')) }, { left: same('sun + rays'), right: same(sunWord('rays')) }, { left: same('sun + set'), right: same(sunWord('set')) }], why: bi('Put sun in front of the word.', 'शब्द के आगे sun लगाओ।') },
        { prompt: bi('Clue and thing', 'इशारा और चीज़'), pairs: [{ left: same('something round'), right: same('ball') }, { left: same('something to sit on'), right: same('chair') }, { left: same('something that shows time'), right: same('clock') }], why: bi('Clues can be about shape or use.', 'इशारा आकार या काम के बारे में हो सकता है।') },
      ],
    },
    {
      id: 'c3-english-ch10-blends',
      kind: 'fill_blank',
      title: bi('sp, st or sk?', 'sp, st या sk?'),
      intro: bi('Choose the two letters that start the word.', 'शब्द की शुरुआत वाले दो अक्षर चुनो।'),
      rounds: [
        { sentence: bi('We eat with a ___oon.', 'We eat with a ___oon. (हम इससे खाते हैं।)'), options: words(['sp', 'st', 'sk']), answer: 0, why: bi('spoon starts with sp.', 'spoon की शुरुआत sp से।') },
        { sentence: bi('At night I see a ___ar.', 'At night I see a ___ar. (रात में आसमान में।)'), options: words(['st', 'sp', 'sk']), answer: 0, why: bi('star starts with st.', 'star की शुरुआत st से।') },
        { sentence: bi('Birds fly in the ___y.', 'Birds fly in the ___y. (पक्षी यहाँ उड़ते हैं।)'), options: words(['sk', 'st', 'sp']), answer: 0, why: bi('sky starts with sk.', 'sky की शुरुआत sk से।') },
        { sentence: bi('I can ___ate on wheels.', 'I can ___ate on wheels. (पहियों पर फिसलना।)'), options: words(['sk', 'sp', 'st']), answer: 0, why: bi('skate starts with sk.', 'skate की शुरुआत sk से।') },
        { sentence: bi('A top can ___in round.', 'A top can ___in round. (लट्टू घूमता है।)'), options: words(['sp', 'sk', 'st']), answer: 0, why: bi('spin starts with sp.', 'spin की शुरुआत sp से।') },
        { sentence: bi('The old man walks with a ___ick.', 'The old man walks with a ___ick. (छड़ी।)'), options: words(['st', 'sk', 'sp']), answer: 0, why: bi('stick starts with st.', 'stick की शुरुआत st से।') },
      ],
    },
    {
      id: 'c3-english-ch10-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each word in the right group.', 'हर शब्द को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('In the sky or not?', 'आसमान में या नहीं?'), bins: [bi('in the sky', 'आसमान में'), bi('not in the sky', 'आसमान में नहीं')], items: SKY_WORDS.slice(0, 8).map(x => ({ text: same(x), bin: IN_SKY.has(x) ? 0 : 1 })), why: bi('Stars, storms, the Sun, the Moon and rain are in the sky.', 'तारे, तूफ़ान, सूरज, चाँद और बारिश आसमान में हैं।') },
        { prompt: bi('Needs the Sun or not?', 'सूरज चाहिए या नहीं?'), bins: [bi('needs the Sun', 'सूरज चाहिए'), bi('does not', 'नहीं चाहिए')], items: NEEDS_SUN.map(([x, needs]) => ({ text: same(x), bin: needs ? 0 : 1 })), why: bi('Living things need the Sun.', 'जीवित चीज़ों को सूरज चाहिए।') },
        { prompt: bi('Starts with sp, st or sk?', 'sp, st या sk से?'), bins: [same('sp'), same('st'), same('sk')], items: ['spoon', 'spin', 'star', 'stick', 'skin', 'sky'].map(x => ({ text: same(x), bin: ['sp', 'st', 'sk'].indexOf(blendOf(x) ?? '') })), why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('Day or night?', 'दिन या रात?'), bins: [bi('day', 'दिन'), bi('night', 'रात')], items: [{ text: same('Sun shining'), bin: 0 }, { text: same('sunrise'), bin: 0 }, { text: same('going to school'), bin: 0 }, { text: same('stars'), bin: 1 }, { text: same('Moon'), bin: 1 }, { text: same('sleeping in bed'), bin: 1 }], why: bi('We see stars and sleep at night.', 'रात में तारे दिखते हैं और हम सोते हैं।') },
        { prompt: bi('Wet waste or dry waste?', 'गीला कचरा या सूखा कचरा?'), bins: [bi('wet', 'गीला'), bi('dry', 'सूखा')], items: [{ text: same('banana peel'), bin: 0 }, { text: same('leftover food'), bin: 0 }, { text: same('tea leaves'), bin: 0 }, { text: same('paper'), bin: 1 }, { text: same('plastic bottle'), bin: 1 }, { text: same('old pen'), bin: 1 }], why: bi('Peels and food are wet; paper and plastic are dry.', 'छिलके और खाना गीले; काग़ज़ और प्लास्टिक सूखे।') },
      ],
    },
    {
      id: 'c3-english-ch10-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('From morning to night', 'सुबह से रात तक'), items: words(['sunrise', 'noon', 'sunset', 'night']), why: bi('The Sun comes up, is high, goes down, then night.', 'सूरज निकलता है, ऊपर होता है, डूबता है, फिर रात।') },
        { prompt: bi('The poem', 'कविता'), items: words(['the Sun shines all day', 'it sinks behind a hill', 'the child goes to sleep', 'the Sun shines again']), why: bi('This is the order of the poem.', 'कविता का यही क्रम है।') },
        { prompt: bi('Play I spy', 'आई स्पाई खेलो'), items: words(['the Spy picks a thing', 'the Spy gives a clue', 'everyone guesses', 'the winner is the new Spy']), why: bi('These are the steps of the game.', 'ये खेल के क़दम हैं।') },
        { prompt: bi('Make the word', 'शब्द बनाओ'), items: words(['s', 'k', 'a', 't', 'e']), why: bi('s, k, a, t, e spells skate.', 's, k, a, t, e से skate।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: words(['I spy', 'stars', 'in the sky.']), why: bi(`${BLEND_WORDS.length} blend words in this chapter; this line has three.`, `इस अध्याय में ${BLEND_WORDS.length} ऐसे शब्द हैं; इस पंक्ति में तीन।`) },
      ],
    },
  ],
};
