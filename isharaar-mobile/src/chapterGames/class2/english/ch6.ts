/**
 * Chapter games for Class 2 English (Mridang), chapter 6: Between Home and School (घर और स्कूल के बीच).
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

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 6,
  topicId: 'class2.english.6',
  games: [
    {
      id: 'c2-english-ch6-story-quiz',
      kind: 'quiz',
      title: bi("Ravi's way to school", 'रवि का स्कूल का रास्ता'),
      rounds: [
        { question: bi('Which class is Ravi in?', 'रवि किस कक्षा में है?'), options: [same('Class 2'), same('Class 5'), same('Class 1')], answer: 0, why: bi('I study in Class 2.', 'मैं कक्षा 2 में पढ़ता हूँ।') },
        { question: bi('How do Ravi and his friend go to school?', 'वे स्कूल कैसे जाते हैं?'), options: [same('on foot'), same('by bus'), same('by train')], answer: 0, why: bi('They go on foot.', 'वे पैदल जाते हैं।') },
        { question: bi('What do they pass first?', 'वे पहले किससे गुज़रते हैं?'), options: [same('the paddy fields'), same('the main road'), same('the bank')], answer: 0, why: bi('Paddy fields, then the mango grove, then the main road.', 'पहले धान के खेत, फिर आम का बाग, फिर सड़क।'), scene: one('paddy') },
        { question: bi('What do they jump over?', 'वे किसके ऊपर से कूदते हैं?'), options: [same('the canals'), same('the cars'), same('the school')], answer: 0, why: bi('Jumping over the canals!', 'नहरों के ऊपर से कूदना!') },
        { question: bi('What do they watch?', 'वे क्या देखते हैं?'), options: [same('garden lizards'), same('a film'), same('trains')], answer: 0, why: bi('Watching garden lizards!', 'बगीचे की छिपकलियाँ देखना!'), scene: one('lizard', 44) },
        { question: bi('Do they reach school late?', 'क्या वे देर से पहुँचते हैं?'), options: [bi('No, on time.', 'नहीं, समय पर (on time)।'), bi('Yes, very late.', 'हाँ, बहुत देर से।')], answer: 0, why: bi('Yet we reach school on time.', 'फिर भी वे समय पर पहुँचते हैं।'), scene: one('clock') },
      ],
    },
    {
      id: 'c2-english-ch6-seen-sort',
      kind: 'sort',
      title: bi('Seen on the way?', 'रास्ते में दिखा?'),
      rounds: [
        { prompt: bi('Do Ravi and his friend see it?', 'क्या रवि और दोस्त इसे देखते हैं?'), bins: [bi('seen', 'देखा'), bi('not seen', 'नहीं देखा')], items: [{ text: same('canals'), bin: 0 }, { text: same('mango grove'), bin: 0 }, { text: same('lizards'), bin: 0 }, { text: same('bank'), bin: 1 }, { text: same('hospital'), bin: 1 }, { text: same('water park'), bin: 1 }], why: bi('The story has canals, a mango grove and lizards.', 'कहानी में नहरें, आम का बाग और छिपकलियाँ हैं।') },
        { prompt: bi('Do Ravi and his friend see it?', 'क्या रवि और दोस्त इसे देखते हैं?'), bins: [bi('seen', 'देखा'), bi('not seen', 'नहीं देखा')], items: [{ text: same('paddy fields'), bin: 0 }, { text: same('main road'), bin: 0 }, { text: same('trees'), bin: 0 }, { text: same('park'), bin: 1 }, { text: same('train'), bin: 1 }, { text: same('cars'), bin: 1 }], why: bi('Paddy fields, the main road and trees are in the story.', 'धान के खेत, सड़क और पेड़ कहानी में हैं।') },
        { prompt: bi('Begins with ch or not?', 'ch से शुरू या नहीं?'), bins: [bi('begins with ch', 'ch से शुरू'), bi('does not', 'ch से नहीं')], items: [{ text: same('chart'), bin: 0 }, { text: same('chalk'), bin: 0 }, { text: same('chair'), bin: 0 }, { text: same('lunch'), bin: 1 }, { text: same('teacher'), bin: 1 }, { text: same('road'), bin: 1 }], why: bi('lunch and teacher have ch, but not at the start.', 'lunch और teacher में ch है, पर शुरू में नहीं।') },
        { prompt: bi('In the classroom or on the way?', 'कक्षा में या रास्ते में?'), bins: [bi('classroom', 'कक्षा (classroom)'), bi('on the way', 'रास्ते में')], items: [{ text: same('chalk'), bin: 0 }, { text: same('chart'), bin: 0 }, { text: same('chair'), bin: 0 }, { text: same('canal'), bin: 1 }, { text: same('paddy field'), bin: 1 }, { text: same('mango tree'), bin: 1 }], why: bi('Chalk and charts are in a classroom.', 'chalk और chart कक्षा में होते हैं।') },
        { prompt: bi('Can you eat it?', 'क्या इसे खा सकते हैं?'), bins: [bi('food', 'खाना (food)'), bi('not food', 'खाना नहीं')], items: [{ text: same('banana chips'), bin: 0 }, { text: same('upma'), bin: 0 }, { text: same('mango'), bin: 0 }, { text: same('chalk'), bin: 1 }, { text: same('chair'), bin: 1 }], why: bi('Upma for lunch, banana chips and mangoes are food.', 'upma, banana chips और आम खाने की चीज़ें हैं।') },
      ],
    },
    {
      id: 'c2-english-ch6-ch-fill',
      kind: 'fill_blank',
      title: bi('Fill in with words', 'शब्द भरो'),
      intro: bi('Words from page 44 and the story.', 'पेज 44 और कहानी के शब्द।'),
      rounds: [
        { sentence: same('Today I have brought upma for ___.'), options: [same('lunch'), same('chalk'), same('chart')], answer: 0, why: bi('We eat lunch.', 'lunch (दोपहर का खाना) खाते हैं।') },
        { sentence: same('Unni loves to eat banana ___.'), options: [same('chips'), same('chairs'), same('charts')], answer: 0, why: bi('Banana chips are a snack.', 'banana chips एक नाश्ता है।') },
        { sentence: same('Our ___ put up a new chart.'), options: [same('teacher'), same('lizard'), same('canal')], answer: 0, why: bi('The teacher put up the chart.', 'टीचर ने chart लगाया।') },
        { sentence: same('It is on the wall behind her ___.'), options: [same('chair'), same('chips'), same('lunch')], answer: 0, why: bi('A chair is something we sit on.', 'chair (कुर्सी) पर बैठते हैं।') },
        { sentence: same('We go to school on ___.'), options: [same('foot'), same('boat'), same('rocket')], answer: 0, why: bi('Ravi and his friend walk.', 'रवि और दोस्त पैदल जाते हैं।') },
        { sentence: same('Yet we reach school on ___.'), options: [same('time'), same('foot'), same('road')], answer: 0, why: bi('They are never late.', 'वे देर नहीं करते।') },
      ],
    },
    {
      id: 'c2-english-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The route to school', 'स्कूल का रास्ता'), items: [same('paddy fields'), same('mango grove'), same('main road'), same('school')], why: bi('That is the shortest route.', 'यही सबसे छोटा रास्ता है।') },
        { prompt: bi('Unjumble: o h m e', 'सही करो: o h m e'), items: [same('h'), same('o'), same('m'), same('e')], why: bi('h-o-m-e: home.', 'h-o-m-e: home।') },
        { prompt: bi('Unjumble: a n c a l', 'सही करो: a n c a l'), items: [same('c'), same('a'), same('n'), same('al')], why: bi('c-a-n-al: canal.', 'c-a-n-al: canal।') },
        { prompt: bi('Unjumble: o n m g a', 'सही करो: o n m g a'), items: [same('m'), same('a'), same('n'), same('go')], why: bi('m-a-n-go: mango.', 'm-a-n-go: mango।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('I'), same('study'), same('in'), same('Class 2.')], why: bi('I study in Class 2.', 'I study in Class 2. (मैं कक्षा 2 में पढ़ता हूँ।)') },
      ],
    },
    {
      id: 'c2-english-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Ravi goes to school by bus.', 'Ravi goes to school by bus. (रवि बस से स्कूल जाता है।)'), isTrue: false, why: bi('He goes on foot with his friend.', 'वह दोस्त के साथ पैदल जाता है।') },
        { statement: bi('They pass through a mango grove.', 'They pass a mango grove. (वे आम के बाग से गुज़रते हैं।)'), isTrue: true, why: bi('Paddy fields, the mango grove, then the main road.', 'धान के खेत, आम का बाग, फिर सड़क।') },
        { statement: bi('They swing from the branches.', 'They swing from branches. (वे डालियों से झूलते हैं।)'), isTrue: true, why: bi('Swinging from the branches!', 'डालियों से झूलना!') },
        { statement: bi('They are late for school every day.', 'They are late every day. (वे रोज़ देर से पहुँचते हैं।)'), isTrue: false, why: bi('Yet we reach school on time.', 'फिर भी वे समय पर पहुँचते हैं।') },
        { statement: bi('They see a hospital on the way.', 'They see a hospital. (वे रास्ते में अस्पताल देखते हैं।)'), isTrue: false, why: bi('A hospital is not in the story.', 'कहानी में अस्पताल नहीं है।') },
        { statement: bi('chair begins with ch.', 'chair begins with ch. (chair, ch से शुरू होता है।)'), isTrue: true, why: bi('ch-air.', 'ch-air।') },
      ],
    },
    {
      id: 'c2-english-ch6-ch-quiz',
      kind: 'quiz',
      title: bi('Words with ch', 'ch वाले शब्द'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('a chair'), same('a chart'), same('chalk')], answer: 0, why: bi('We sit on a chair.', 'chair (कुर्सी) पर बैठते हैं।'), scene: one('chair') },
        { question: what, options: [same('a chart'), same('a chair'), same('chips')], answer: 0, why: bi('A chart hangs on the wall.', 'chart दीवार पर लगता है।'), scene: one('chart') },
        { question: what, options: [same('chalk'), same('a chair'), same('lunch')], answer: 0, why: bi('We write on the board with chalk.', 'chalk से बोर्ड पर लिखते हैं।'), scene: one('chalk') },
        { question: what, options: [same('chips'), same('chalk'), same('a chart')], answer: 0, why: bi('Banana chips are a snack.', 'banana chips एक नाश्ता है।'), scene: one('chips') },
        { question: what, options: [same('a lunch box'), same('a chair'), same('a gate')], answer: 0, why: bi('We carry lunch in a lunch box.', 'lunch box में दोपहर का खाना ले जाते हैं।'), scene: one('lunch') },
      ],
    },
  ],
};
