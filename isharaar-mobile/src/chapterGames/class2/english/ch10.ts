/**
 * Chapter games for Class 2 English (Mridang), chapter 10: The Crow (कौआ).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class2/english/kit';

/** A quiz picture of one thing. */
const one = (word: string, size = 40) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size * 1.1], size, 0);
  });

const which = bi('Which bird is this?', 'यह कौन-सा पक्षी है?');

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 10,
  topicId: 'class2.english.10',
  games: [
    {
      id: 'c2-english-ch10-poem-quiz',
      kind: 'quiz',
      title: bi('The poem', 'कविता'),
      rounds: [
        { question: bi('What colour was the crow?', 'कौआ किस रंग का था?'), options: [same('black'), same('green'), same('blue')], answer: 0, why: bi('He was black.', 'वह काला था।') },
        { question: bi('What did the crow want?', 'कौआ क्या चाहता था?'), options: [same('to be beautiful'), same('to swim'), same('to sleep')], answer: 0, why: bi('He wanted to be beautiful.', 'वह सुंदर बनना चाहता था।') },
        { question: bi('Whose feathers did he find?', 'उसे किसके पंख मिले?'), options: [same('a peacock\'s'), same('a hen\'s'), same('a duck\'s')], answer: 0, why: bi('He found peacock feathers.', 'उसे मोर के पंख मिले।'), scene: one('feather', 40) },
        { question: bi('What did the crow do then?', 'फिर कौए ने क्या किया?'), options: [same('He danced.'), same('He cried.'), same('He flew away.')], answer: 0, why: bi('He felt beautiful now, so he danced.', 'उसे लगा अब वह सुंदर है, इसलिए वह नाचा।') },
        { question: bi('The other crows said he was beautiful in...', 'दूसरे कौओं ने कहा वह किसमें सुंदर है?'), options: [same('black'), same('feathers'), same('red')], answer: 0, why: bi('You are beautiful in black.', 'तुम काले रंग में सुंदर हो।') },
      ],
    },
    {
      id: 'c2-english-ch10-birds-quiz',
      kind: 'quiz',
      title: bi('Name the bird', 'पक्षी का नाम'),
      intro: bi('Look at the bird. Choose its name.', 'पक्षी देखो। उसका नाम चुनो।'),
      rounds: [
        { question: which, options: [same('peacock'), same('crow'), same('hen')], answer: 0, why: bi('The peacock has a big tail with eyes on it.', 'मोर की बड़ी पूँछ पर आँख जैसे निशान होते हैं।'), scene: one('peacock', 50) },
        { question: which, options: [same('parrot'), same('sparrow'), same('duck')], answer: 0, why: bi('A parrot is green, with a hooked beak.', 'तोता हरा होता है, उसकी चोंच मुड़ी होती है।'), scene: one('parrot', 40) },
        { question: which, options: [same('crow'), same('parrot'), same('peacock')], answer: 0, why: bi('A crow is black.', 'कौआ काला होता है।'), scene: one('crow', 40) },
        { question: which, options: [same('sparrow'), same('crow'), same('hen')], answer: 0, why: bi('A sparrow is a small brown bird.', 'गौरैया छोटी भूरी चिड़िया है।'), scene: one('sparrow', 34) },
        { question: which, options: [same('duck'), same('hen'), same('parrot')], answer: 0, why: bi('A duck swims on water.', 'बत्तख पानी में तैरती है।'), scene: one('duck', 40) },
      ],
    },
    {
      id: 'c2-english-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('There once was a ___.'), options: [same('crow'), same('cow'), same('car')], answer: 0, why: bi('The poem is about a crow.', 'कविता एक कौए के बारे में है।') },
        { sentence: same('He found one peacock ___.'), options: [same('feather'), same('egg'), same('leaf')], answer: 0, why: bi('A peacock feather.', 'मोर का पंख।') },
        { sentence: same('He stuck it in his ___.'), options: [same('tail'), same('nest'), same('cup')], answer: 0, why: bi('The first feather went in his tail.', 'पहला पंख पूँछ में।') },
        { sentence: same('You are beautiful in ___.'), options: [same('black'), same('green'), same('red')], answer: 0, why: bi('The crows said so.', 'कौओं ने यही कहा।') },
        { sentence: same('Today Rajni will go to a ___.'), options: [same('park'), same('crow'), same('feather')], answer: 0, why: bi('We go to a place.', 'हम किसी जगह जाते हैं।') },
        { sentence: same('My favourite ___ is the parrot.'), options: [same('bird'), same('fruit'), same('colour')], answer: 0, why: bi('A parrot is a bird.', 'तोता एक पक्षी है।') },
      ],
    },
    {
      id: 'c2-english-ch10-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Where did the feathers go?', 'पंख कहाँ-कहाँ लगे?'), items: [same('tail'), same('wings'), same('head')], why: bi('Tail first, then wings, then one on his head.', 'पहले पूँछ, फिर पंख, फिर सिर।') },
        { prompt: bi('What happened?', 'क्या हुआ?'), items: [same('He wanted beauty.'), same('He found feathers.'), same('He danced.'), same('The crows laughed.')], why: bi('Wish, feathers, dance, laughter.', 'चाह, पंख, नाच, हँसी।') },
        { prompt: bi('Make the word colourful', 'colourful शब्द बनाओ'), items: [same('co'), same('lour'), same('ful')], why: bi('co + lour + ful.', 'co + lour + ful।') },
        { prompt: bi('Make the word beautiful', 'beautiful शब्द बनाओ'), items: [same('beau'), same('ti'), same('ful')], why: bi('beau + ti + ful.', 'beau + ti + ful।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('Today'), same('we'), same('will go'), same('to a farm.')], why: bi('Today we will go to a farm.', 'आज हम खेत जाएँगे।') },
      ],
    },
    {
      id: 'c2-english-ch10-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Same ending', 'एक जैसा अंत'), pairs: [{ left: same('grow'), right: same('crow') }, { left: same('pen'), right: same('hen') }, { left: same('carrot'), right: same('parrot') }], why: bi('ow, en, arrot.', 'ow, en, arrot।') },
        { prompt: bi('Same ending', 'एक जैसा अंत'), pairs: [{ left: same('arrow'), right: same('sparrow') }, { left: same('block'), right: same('peacock') }, { left: same('row'), right: same('crow') }], why: bi('arrow, ock, ow.', 'arrow, ock, ow।') },
        { prompt: bi('Word and its parts', 'शब्द और उसके टुकड़े'), pairs: [{ left: same('feather'), right: same('fea-ther') }, { left: same('another'), right: same('a-no-ther') }, { left: same('colourful'), right: same('co-lour-ful') }], why: bi('Break a word into parts.', 'शब्द को टुकड़ों में तोड़ो।') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('another'), right: bi('one more', 'एक और') }, { left: same('colourful'), right: bi('many colours', 'कई रंग') }, { left: same('fool'), right: bi('silly', 'मूर्ख') }], why: bi('New words from the poem.', 'कविता के नए शब्द।') },
        { prompt: bi('Who goes where?', 'कौन कहाँ?'), pairs: [{ left: same('a farmer'), right: same('farm') }, { left: same('a student'), right: same('school') }, { left: same('a child'), right: same('park') }], why: bi('A farmer works on a farm; a student goes to school.', 'किसान खेत में; विद्यार्थी स्कूल में।') },
      ],
    },
    {
      id: 'c2-english-ch10-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Bird or not a bird?', 'पक्षी या पक्षी नहीं?'), bins: [bi('bird', 'पक्षी (bird)'), bi('not a bird', 'पक्षी नहीं')], items: [{ text: same('crow'), bin: 0 }, { text: same('peacock'), bin: 0 }, { text: same('sparrow'), bin: 0 }, { text: same('cow'), bin: 1 }, { text: same('cat'), bin: 1 }, { text: same('fish'), bin: 1 }], why: bi('Birds have feathers and wings.', 'पक्षियों के पंख होते हैं।') },
        { prompt: bi('Two parts or three parts?', 'दो टुकड़े या तीन?'), bins: [bi('2 parts', '2 टुकड़े'), bi('3 parts', '3 टुकड़े')], items: [{ text: same('peacock'), bin: 0 }, { text: same('feather'), bin: 0 }, { text: same('parrot'), bin: 0 }, { text: same('beautiful'), bin: 1 }, { text: same('colourful'), bin: 1 }, { text: same('another'), bin: 1 }], why: bi('pea-cock; beau-ti-ful.', 'pea-cock; beau-ti-ful।') },
        { prompt: bi('Ends with ow or en?', 'अंत में ow या en?'), bins: [same('-ow'), same('-en')], items: [{ text: same('crow'), bin: 0 }, { text: same('grow'), bin: 0 }, { text: same('slow'), bin: 0 }, { text: same('hen'), bin: 1 }, { text: same('pen'), bin: 1 }, { text: same('ten'), bin: 1 }], why: bi('Look at the last two letters.', 'आख़िरी दो अक्षर देखो।') },
        { prompt: bi('Who or where?', 'कौन या कहाँ?'), bins: [bi('who', 'कौन (who)'), bi('where', 'कहाँ (where)')], items: [{ text: same('Rajni'), bin: 0 }, { text: same('Harish'), bin: 0 }, { text: same('We'), bin: 0 }, { text: same('village'), bin: 1 }, { text: same('park'), bin: 1 }, { text: same('theatre'), bin: 1 }], why: bi('Names are who; places are where.', 'नाम = कौन; जगह = कहाँ।') },
        { prompt: bi('Part of a bird?', 'पक्षी का अंग?'), bins: [bi('part of a bird', 'पक्षी का अंग'), bi('not a part', 'अंग नहीं')], items: [{ text: same('wings'), bin: 0 }, { text: same('tail'), bin: 0 }, { text: same('beak'), bin: 0 }, { text: same('wheel'), bin: 1 }, { text: same('door'), bin: 1 }], why: bi('A bird has wings, a tail and a beak.', 'पक्षी के पंख, पूँछ और चोंच होती है।') },
      ],
    },
    {
      id: 'c2-english-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The crow was black.', 'The crow was black. (कौआ काला था।)'), isTrue: true, why: bi('He was black, as you know.', 'वह काला था।') },
        { statement: bi('The crow found hen feathers.', 'He found hen feathers. (उसे मुर्गी के पंख मिले।)'), isTrue: false, why: bi('They were peacock feathers.', 'वे मोर के पंख थे।') },
        { statement: bi('The other crows laughed at him.', 'The crows laughed. (कौए हँसे।)'), isTrue: true, why: bi('They laughed at him.', 'वे उस पर हँसे।') },
        { statement: bi('The crows said: we love you as you are.', 'We love you as you are. (हम तुम्हें जैसे हो वैसे प्यार करते हैं।)'), isTrue: true, why: bi('You are beautiful in black.', 'तुम काले रंग में सुंदर हो।') },
        { statement: bi('Only fair people are beautiful.', 'Only fair people are beautiful. (सिर्फ़ गोरे लोग सुंदर हैं।)'), isTrue: false, why: bi('Real beauty is in being good and kind.', 'असली सुंदरता अच्छाई और दया में है।') },
        { statement: bi('peacock has three parts: pea-co-ck.', 'peacock has 3 parts. (peacock में 3 टुकड़े हैं।)'), isTrue: false, why: bi('Two parts: pea-cock.', 'दो टुकड़े: pea-cock।') },
      ],
    },
  ],
};
