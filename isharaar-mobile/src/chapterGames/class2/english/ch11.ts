/**
 * Chapter games for Class 2 English (Mridang), chapter 11: The Smart Monkey (होशियार बंदर).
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

const what = bi('What is this?', 'यह क्या है?');

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 11,
  topicId: 'class2.english.11',
  games: [
    {
      id: 'c2-english-ch11-story-quiz',
      kind: 'quiz',
      title: bi('The story', 'कहानी'),
      rounds: [
        { question: bi('Where did Anju and Farida go?', 'अंजू और फ़रीदा कहाँ गईं?'), options: [same('to the market'), same('to school'), same('to the river')], answer: 0, why: bi('They went to the market.', 'वे बाज़ार गईं।') },
        { question: bi('What did Farida buy?', 'फ़रीदा ने क्या ख़रीदा?'), options: [same('a water bottle'), same('a bag'), same('a banana')], answer: 0, why: bi('Farida bought a water bottle.', 'फ़रीदा ने पानी की बोतल ख़रीदी।'), scene: one('bottle', 40) },
        { question: bi('Where did they sit to rest?', 'वे आराम करने कहाँ बैठीं?'), options: [same('on a bench'), same('on a branch'), same('on a bus')], answer: 0, why: bi('On a bench under a tree.', 'पेड़ के नीचे बेंच पर।'), scene: one('bench', 50) },
        { question: bi('What did the monkey eat?', 'बंदर ने क्या खाया?'), options: [same('a banana'), same('groundnuts'), same('a mango')], answer: 0, why: bi('He peeled a banana and ate it.', 'उसने केला छीलकर खाया।') },
        { question: bi('Why were the girls ashamed?', 'लड़कियों को शर्म क्यों आई?'), options: [bi('The monkey was cleaner.', 'बंदर ज़्यादा साफ़ निकला।'), bi('They lost the bag.', 'उनका बैग खो गया।')], answer: 0, why: bi('The monkey kept the place clean; they had thrown things down.', 'बंदर ने जगह साफ़ रखी; उन्होंने चीज़ें फेंकी थीं।') },
      ],
    },
    {
      id: 'c2-english-ch11-right-wrong',
      kind: 'true_false',
      title: bi('Right or wrong', 'सही या गलत'),
      intro: bi('The book\'s tick-and-cross exercise.', 'किताब का सही-गलत अभ्यास।'),
      rounds: [
        { statement: bi('Anju and Farida went to their school.', 'They went to school. (वे स्कूल गईं।)'), isTrue: false, why: bi('They went to the market.', 'वे बाज़ार गईं।') },
        { statement: bi('Anju bought a bag and Farida bought a water bottle.', 'Anju: bag, Farida: bottle. (अंजू: बैग, फ़रीदा: बोतल।)'), isTrue: true, why: bi('Yes, that is what they bought.', 'हाँ, यही ख़रीदा।') },
        { statement: bi('There was a bird on the branch of the tree.', 'A bird was on the branch. (डाल पर चिड़िया थी।)'), isTrue: false, why: bi('It was a monkey.', 'वह बंदर था।') },
        { statement: bi('The monkey had a banana.', 'The monkey had a banana. (बंदर के पास केला था।)'), isTrue: true, why: bi('He peeled it and ate it.', 'उसने छीलकर खाया।') },
        { statement: bi('The monkey threw the banana peel in the dustbin.', 'Peel in the dustbin. (छिलका कूड़ेदान में।)'), isTrue: true, why: bi('He climbed down to do it.', 'वह नीचे उतरकर डालने आया।') },
        { statement: bi('It is fine to throw wrappers on the road.', 'Wrappers on the road are fine. (सड़क पर रैपर फेंकना ठीक है।)'), isTrue: false, why: bi('Put wrappers in a dustbin.', 'रैपर कूड़ेदान में डालो।') },
      ],
    },
    {
      id: 'c2-english-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('Farida and Anju sat on a ___ under the tree.'), options: [same('bench'), same('branch'), same('bottle')], answer: 0, why: bi('They sat on a bench to rest.', 'वे बेंच पर बैठीं।') },
        { sentence: same('A monkey was sitting on the ___ of the tree.'), options: [same('branch'), same('bench'), same('root')], answer: 0, why: bi('On the branch above them.', 'उनके ऊपर डाल पर।') },
        { sentence: same('The girls had a packet of ___.'), options: [same('groundnuts'), same('bananas'), same('pencils')], answer: 0, why: bi('A packet of groundnuts and a bottle of juice.', 'मूँगफली का पैकेट और जूस की बोतल।') },
        { sentence: same('The monkey threw the ___ into the dustbin.'), options: [same('banana peel'), same('bag'), same('bench')], answer: 0, why: bi('He put the banana peel in the dustbin.', 'उसने केले का छिलका कूड़ेदान में डाला।') },
        { sentence: same('They picked up the ___ bottle.'), options: [same('empty'), same('full'), same('big')], answer: 0, why: bi('They had drunk the juice, so it was empty.', 'जूस पी लिया था, तो बोतल ख़ाली थी।') },
      ],
    },
    {
      id: 'c2-english-ch11-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('What happened?', 'क्या हुआ?'), items: [same('They went shopping.'), same('They sat to rest.'), same('They threw things.'), same('They cleaned up.')], why: bi('Shopping, rest, littering, cleaning.', 'ख़रीदारी, आराम, कचरा, सफ़ाई।') },
        { prompt: bi('What did the monkey do?', 'बंदर ने क्या किया?'), items: [same('peeled the banana'), same('ate it'), same('climbed down'), same('used the dustbin')], why: bi('Peel, eat, climb down, dustbin.', 'छीला, खाया, उतरा, कूड़ेदान।') },
        { prompt: bi('Make the name Farida', 'Farida नाम बनाओ'), items: [same('Fa'), same('ri'), same('da')], why: bi('Fa + ri + da.', 'Fa + ri + da।') },
        { prompt: bi('Make the word dustbin', 'dustbin शब्द बनाओ'), items: [same('d'), same('ust'), same('bin')], why: bi('dust + bin.', 'dust + bin।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('Put'), same('the peel'), same('in the'), same('dustbin.')], why: bi('Put the peel in the dustbin.', 'छिलका कूड़ेदान में डालो।') },
      ],
    },
    {
      id: 'c2-english-ch11-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Who bought what?', 'किसने क्या ख़रीदा?'), pairs: [{ left: same('Anju'), right: same('a bag') }, { left: same('Farida'), right: same('a water bottle') }, { left: same('both girls'), right: same('groundnuts') }], why: bi('As in the story.', 'जैसा कहानी में।') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('groundnuts'), right: same('peanuts') }, { left: same('empty'), right: bi('nothing inside', 'अंदर कुछ नहीं') }, { left: same('peel'), right: bi('skin of a fruit', 'फल का छिलका') }], why: bi('New words of the story.', 'कहानी के नए शब्द।') },
        { prompt: bi('Same start', 'एक जैसा शुरू'), pairs: [{ left: same('flag'), right: same('flower') }, { left: same('cloud'), right: same('clock') }, { left: same('plum'), right: same('plate') }], why: bi('fl, cl, pl.', 'fl, cl, pl।') },
        { prompt: bi('Word and its parts', 'शब्द और टुकड़े'), pairs: [{ left: same('market'), right: same('mar-ket') }, { left: same('monkey'), right: same('mon-key') }, { left: same('packet'), right: same('pack-et') }], why: bi('Two parts each.', 'हर एक में दो टुकड़े।') },
        { prompt: bi('Thing and where it goes', 'चीज़ और उसकी जगह'), pairs: [{ left: same('wrapper'), right: same('dustbin') }, { left: same('juice'), right: same('bottle') }, { left: same('groundnuts'), right: same('packet') }], why: bi('Rubbish goes in a dustbin.', 'कचरा कूड़ेदान में।') },
      ],
    },
    {
      id: 'c2-english-ch11-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('fl or cl?', 'fl या cl?'), bins: [same('fl'), same('cl')], items: [{ text: same('flag'), bin: 0 }, { text: same('flower'), bin: 0 }, { text: same('floor'), bin: 0 }, { text: same('cloud'), bin: 1 }, { text: same('clap'), bin: 1 }, { text: same('clock'), bin: 1 }], why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('Good habit or bad habit?', 'अच्छी आदत या बुरी?'), bins: [bi('good', 'अच्छी'), bi('bad', 'बुरी')], items: [{ text: bi('use a dustbin', 'कूड़ेदान इस्तेमाल करो'), bin: 0 }, { text: bi('pick up litter', 'कचरा उठाओ'), bin: 0 }, { text: bi('throw on road', 'सड़क पर फेंको'), bin: 1 }, { text: bi('drop wrappers', 'रैपर गिराओ'), bin: 1 }], why: bi('Keep places clean.', 'जगहें साफ़ रखो।') },
        { prompt: bi('Food or not food?', 'खाना या नहीं?'), bins: [bi('food', 'खाना'), bi('not food', 'खाना नहीं')], items: [{ text: same('banana'), bin: 0 }, { text: same('groundnuts'), bin: 0 }, { text: same('juice'), bin: 0 }, { text: same('bag'), bin: 1 }, { text: same('bench'), bin: 1 }, { text: same('dustbin'), bin: 1 }], why: bi('We eat bananas and groundnuts and drink juice.', 'केला, मूँगफली खाते हैं; जूस पीते हैं।') },
        { prompt: bi('Two parts or three parts?', 'दो टुकड़े या तीन?'), bins: [bi('2 parts', '2 टुकड़े'), bi('3 parts', '3 टुकड़े')], items: [{ text: same('market'), bin: 0 }, { text: same('monkey'), bin: 0 }, { text: same('Anju'), bin: 0 }, { text: same('banana'), bin: 1 }, { text: same('Farida'), bin: 1 }], why: bi('ba-na-na and Fa-ri-da have three.', 'ba-na-na और Fa-ri-da में तीन।') },
        { prompt: bi('Used for cleaning?', 'सफ़ाई के काम का?'), bins: [bi('cleaning', 'सफ़ाई'), bi('not cleaning', 'सफ़ाई नहीं')], items: [{ text: same('broom'), bin: 0 }, { text: same('duster'), bin: 0 }, { text: same('bucket'), bin: 0 }, { text: same('kite'), bin: 1 }, { text: same('ball'), bin: 1 }], why: bi('A broom, a duster and a bucket help us clean.', 'झाड़ू, झाड़न, बाल्टी सफ़ाई में काम आते हैं।') },
      ],
    },
    {
      id: 'c2-english-ch11-picture-quiz',
      kind: 'quiz',
      title: bi('Name the picture', 'चित्र का नाम'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('a dustbin'), same('a bucket'), same('a bag')], answer: 0, why: bi('Rubbish goes in a dustbin.', 'कचरा कूड़ेदान में।'), scene: one('dustbin', 40) },
        { question: what, options: [same('a flag'), same('a flower'), same('a floor')], answer: 0, why: bi('f-l-a-g.', 'f-l-a-g।'), scene: one('flag', 50) },
        { question: what, options: [same('a clock'), same('a cloud'), same('a flag')], answer: 0, why: bi('A clock shows the time.', 'घड़ी समय बताती है।'), scene: one('clock', 40) },
        { question: what, options: [same('a banana peel'), same('a flower'), same('a leaf')], answer: 0, why: bi('The skin of a banana.', 'केले का छिलका।'), scene: one('peel', 40) },
        { question: what, options: [same('a broom'), same('a bench'), same('a branch')], answer: 0, why: bi('We sweep with a broom.', 'झाड़ू से सफ़ाई करते हैं।'), scene: one('broom', 50) },
      ],
    },
  ],
};
