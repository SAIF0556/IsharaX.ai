/**
 * Chapter games for Class 2 English (Mridang), chapter 13: We are all Indians (हम सब भारतीय हैं).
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

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 13,
  topicId: 'class2.english.13',
  games: [
    {
      id: 'c2-english-ch13-kids-quiz',
      kind: 'quiz',
      title: bi('Who is who?', 'कौन क्या?'),
      rounds: [
        { question: bi('Which language does Ramu speak?', 'रामू कौन-सी भाषा बोलता है?'), options: [same('Gujarati'), same('Tamil'), same('Odia')], answer: 0, why: bi('Ramu is from Gujarat.', 'रामू गुजरात से है।') },
        { question: bi('How does Gulabo travel?', 'गुलाबो कैसे जाती है?'), options: [same('by camel'), same('by boat'), same('by train')], answer: 0, why: bi('She travels by camel in Rajasthan.', 'राजस्थान में वह ऊँट से जाती है।'), scene: one('camel', 44) },
        { question: bi('What has Neerja seen?', 'नीरजा ने क्या देखा है?'), options: [same('the Taj Mahal'), same('the sea'), same('Ellora caves')], answer: 0, why: bi('Neerja from Uttar Pradesh has seen the Taj Mahal.', 'उत्तर प्रदेश की नीरजा ने ताजमहल देखा है।'), scene: one('taj', 44) },
        { question: bi('Who plays the Mridang?', 'मृदंग कौन बजाती है?'), options: [same('Kamala'), same('Vibha'), same('Bharti')], answer: 0, why: bi('Kamala from Karnataka plays the Mridang.', 'कर्नाटक की कमला मृदंग बजाती है।'), scene: one('mridang', 44) },
        { question: bi('What is Unni\'s favourite tree?', 'उन्नी का पसंदीदा पेड़?'), options: [same('coconut tree'), same('mango tree'), same('apple tree')], answer: 0, why: bi('Unni from Kerala likes the coconut tree.', 'केरल के उन्नी को नारियल का पेड़ पसंद है।'), scene: one('coconut', 50) },
      ],
    },
    {
      id: 'c2-english-ch13-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('State and language', 'राज्य और भाषा'), pairs: [{ left: same('Tamil Nadu'), right: same('Tamil') }, { left: same('Punjab'), right: same('Punjabi') }, { left: same('Kerala'), right: same('Malayalam') }, { left: same('Odisha'), right: same('Odia') }], why: bi('As the children told us.', 'जैसा बच्चों ने बताया।') },
        { prompt: bi('State and language', 'राज्य और भाषा'), pairs: [{ left: same('Karnataka'), right: same('Kannada') }, { left: same('Maharashtra'), right: same('Marathi') }, { left: same('Bengal'), right: same('Bengali') }, { left: same('Andhra Pradesh'), right: same('Telugu') }], why: bi('As the children told us.', 'जैसा बच्चों ने बताया।') },
        { prompt: bi('Fruit and its tree', 'फल और उसका पेड़'), pairs: [{ left: same('banana'), right: same('banana tree') }, { left: same('grapes'), right: same('grapevine') }, { left: same('coconut'), right: same('coconut tree') }, { left: same('mango'), right: same('mango tree') }], why: bi('Grapes grow on a vine; the others on trees.', 'अंगूर बेल पर; बाक़ी पेड़ों पर।') },
        { prompt: bi('What do you say?', 'क्या कहोगे?'), pairs: [{ left: bi('to enter class', 'कक्षा में आना'), right: same('May I come in?') }, { left: bi('a friend helps', 'दोस्त मदद करे'), right: same('Thank you!') }, { left: bi('you hurt someone', 'किसी को चोट लगे'), right: same('Sorry!') }], why: bi('Polite words.', 'विनम्र शब्द।') },
        { prompt: bi('Festival and what it is about', 'त्योहार और उसकी बात'), pairs: [{ left: same('Phool Dei'), right: same('flowers') }, { left: same('Sharad Poornima'), right: same('full moon') }, { left: same('Aadi Perukku'), right: same('river Cauvery') }, { left: same('Pang Lhabsol'), right: same('Mt Kanchenjunga') }], why: bi('From the festival pages.', 'त्योहारों वाले पन्नों से।') },
      ],
    },
    {
      id: 'c2-english-ch13-unjumble',
      kind: 'order',
      title: bi('Unjumble the language', 'भाषा का नाम सही करो'),
      rounds: [
        { prompt: bi('INHDI', 'INHDI'), items: [same('H'), same('I'), same('N'), same('DI')], why: bi('HINDI.', 'HINDI (हिंदी)।') },
        { prompt: bi('RUUD', 'RUUD'), items: [same('U'), same('R'), same('DU')], why: bi('URDU.', 'URDU (उर्दू)।') },
        { prompt: bi('ELUTGU', 'ELUTGU'), items: [same('TE'), same('LU'), same('GU')], why: bi('TELUGU.', 'TELUGU (तेलुगु)।') },
        { prompt: bi('GNIELHS', 'GNIELHS'), items: [same('EN'), same('GL'), same('ISH')], why: bi('ENGLISH.', 'ENGLISH (अंग्रेज़ी)।') },
        { prompt: bi('Join with but', 'but से जोड़ो'), items: [same('I like milk'), same('but'), same('I don\'t like tea.')], why: bi('I like milk but I don\'t like tea.', 'मुझे दूध पसंद है पर चाय नहीं।') },
      ],
    },
    {
      id: 'c2-english-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('We are all ___.'), options: [same('Indians'), same('sisters'), same('festivals')], answer: 0, why: bi('But we are all Indians.', 'पर हम सब भारतीय हैं।') },
        { sentence: same('Each of us is ___.'), options: [same('unique'), same('the same'), same('a tree')], answer: 0, why: bi('No two people are the same.', 'कोई दो लोग एक जैसे नहीं।') },
        { sentence: same('My grandfather is old ___ he is strong.'), options: [same('but'), same('and'), same('so')], answer: 0, why: bi('"but" joins two different ideas.', '"but" दो अलग बातें जोड़ता है।') },
        { sentence: same('Holi is the festival of ___.'), options: [same('colours'), same('flowers'), same('lamps')], answer: 0, why: bi('Holi is the festival of colours.', 'होली रंगों का त्योहार है।') },
        { sentence: same('Gandhiji spun ___ on the charkha.'), options: [same('thread'), same('rice'), same('paper')], answer: 0, why: bi('A charkha spins thread.', 'चरखे से धागा काता जाता है।') },
        { sentence: same('May I ___ in?'), options: [same('come'), same('eat'), same('sleep')], answer: 0, why: bi('We ask this to enter a classroom.', 'कक्षा में आने के लिए पूछते हैं।') },
      ],
    },
    {
      id: 'c2-english-ch13-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('br or fr?', 'br या fr?'), bins: [same('br'), same('fr')], items: [{ text: same('bread'), bin: 0 }, { text: same('bridge'), bin: 0 }, { text: same('brown'), bin: 0 }, { text: same('frock'), bin: 1 }, { text: same('frame'), bin: 1 }, { text: same('frog'), bin: 1 }], why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('Language or state?', 'भाषा या राज्य?'), bins: [bi('language', 'भाषा'), bi('state', 'राज्य')], items: [{ text: same('Tamil'), bin: 0 }, { text: same('Marathi'), bin: 0 }, { text: same('Odia'), bin: 0 }, { text: same('Kerala'), bin: 1 }, { text: same('Punjab'), bin: 1 }, { text: same('Gujarat'), bin: 1 }], why: bi('Tamil is spoken in Tamil Nadu, a state.', 'तमिल भाषा, तमिलनाडु राज्य।') },
        { prompt: bi('Grows on a tree or a vine?', 'पेड़ पर या बेल पर?'), bins: [bi('tree', 'पेड़'), bi('vine', 'बेल')], items: [{ text: same('mango'), bin: 0 }, { text: same('apple'), bin: 0 }, { text: same('coconut'), bin: 0 }, { text: same('grapes'), bin: 1 }], why: bi('Grapes grow on a vine.', 'अंगूर बेल पर उगते हैं।') },
        { prompt: bi('Polite or not polite?', 'विनम्र या नहीं?'), bins: [bi('polite', 'विनम्र'), bi('not polite', 'विनम्र नहीं')], items: [{ text: same('Please'), bin: 0 }, { text: same('Thank you'), bin: 0 }, { text: same('Sorry'), bin: 0 }, { text: same('Give it!'), bin: 1 }, { text: same('Move!'), bin: 1 }], why: bi('Please, thank you and sorry are polite words.', 'Please, thank you, sorry विनम्र शब्द हैं।') },
        { prompt: bi('Dance or instrument?', 'नाच या वाद्य?'), bins: [bi('dance', 'नाच'), bi('instrument', 'वाद्य')], items: [{ text: same('Garba'), bin: 0 }, { text: same('Bhangra'), bin: 0 }, { text: same('Mridang'), bin: 1 }, { text: same('drum'), bin: 1 }], why: bi('Garba and Bhangra are dances; a Mridang is a drum.', 'गरबा, भांगड़ा नाच; मृदंग ढोल है।') },
      ],
    },
    {
      id: 'c2-english-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Meenakshi\'s favourite festival is Pongal.', 'Meenakshi likes Pongal. (मीनाक्षी को पोंगल पसंद है।)'), isTrue: true, why: bi('She is from Tamil Nadu.', 'वह तमिलनाडु से है।') },
        { statement: bi('Surinder does the Bhangra.', 'Surinder does Bhangra. (सुरिंदर भांगड़ा करता है।)'), isTrue: false, why: bi('His neighbour Mallika likes Bhangra.', 'उसकी पड़ोसी मल्लिका को भांगड़ा पसंद है।') },
        { statement: bi('Bharti goes to Kashmir in the holidays.', 'Bharti goes to Kashmir. (भारती कश्मीर जाती है।)'), isTrue: true, why: bi('She stays with her friends Salma and Suresh.', 'वह दोस्त सलमा और सुरेश के पास रहती है।') },
        { statement: bi('A charkha has pedals and a handle.', 'A charkha has pedals. (चरखे में पैडल होते हैं।)'), isTrue: false, why: bi('It has one wheel, no handle, no pedals.', 'एक पहिया, न हैंडल, न पैडल।') },
        { statement: bi('We can know more than one language.', 'More than one language. (एक से ज़्यादा भाषाएँ।)'), isTrue: true, why: bi('Many people use two or three languages.', 'कई लोग दो-तीन भाषाएँ जानते हैं।') },
        { statement: bi('Everyone has the same fingerprints.', 'Same fingerprints. (सबके निशान एक जैसे।)'), isTrue: false, why: bi('Each of us is unique.', 'हर कोई अनोखा है।') },
      ],
    },
    {
      id: 'c2-english-ch13-picture-quiz',
      kind: 'quiz',
      title: bi('Name the picture', 'चित्र का नाम'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('a charkha'), same('a bicycle'), same('a clock')], answer: 0, why: bi('A spinning wheel for thread.', 'धागा कातने का चरखा।'), scene: one('charkha', 50) },
        { question: what, options: [same('a bridge'), same('a bench'), same('a boat')], answer: 0, why: bi('b-r-i-d-g-e starts with br.', 'b-r-i-d-g-e के शुरू में br।'), scene: one('bridge', 60) },
        { question: what, options: [same('a frame'), same('a frog'), same('a frock')], answer: 0, why: bi('A photo frame.', 'फ़ोटो फ़्रेम।'), scene: one('frame', 44) },
        { question: what, options: [same('a camel'), same('a horse'), same('a cow')], answer: 0, why: bi('A camel has humps.', 'ऊँट की कूबड़ होती है।'), scene: one('camel', 44) },
        { question: what, options: [same('a puppet'), same('a kite'), same('a flag')], answer: 0, why: bi('A puppet moves on strings.', 'कठपुतली धागों से चलती है।'), scene: one('puppet', 44) },
      ],
    },
  ],
};
