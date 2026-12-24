/**
 * Chapter games for Class 1 English, chapter 3: Picture Time (चित्रों का समय). Book: Mridang, aemr103.pdf.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { draw, pic, spread } from '@/lineart/gen/class1/english/kit';
import { countOptions } from '@/lineart/lessons/class1/english/ch3';

/** A tree with `n` monkeys on its branch. */
const monkeysOnTree = (n: number) =>
  picture(d => {
    ground(d);
    d.path([[230, 196], [230, 60]], { stroke: 4 });
    d.path([[248, 196], [248, 60]], { stroke: 4 });
    d.path([[230, 112], [40, 110]], { stroke: 5 });
    d.circle([240, 44], 30, { role: 'primary', stroke: 3 });
    spread(n, 42, 118).forEach((x, i) => draw(d, 'monkey', { at: [x, 108], size: 18, start: 0.3 + i * 0.2 }));
  });

/** One animal, big, on the ground. */
const one = (word: string, size = 50) =>
  picture(d => {
    ground(d);
    pic(d, word, [160, 196 - size], size, 0);
  });

/** "How many monkeys" round for `n` monkeys. */
const countRound = (n: number) => {
  const { options, answer } = countOptions(n);
  return {
    question: bi('How many monkeys are on the tree?', 'पेड़ पर कितने बंदर हैं?'),
    options: options.map(x => same(String(x))),
    answer,
    why: bi(`Count them: ${n}.`, `गिनो: ${n}।`),
    scene: monkeysOnTree(n),
  };
};

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 3,
  topicId: 'class1.english.3',
  games: [
    {
      id: 'c1-english-ch3-monkey-count',
      kind: 'quiz',
      title: bi('Count the monkeys', 'बंदर गिनो'),
      intro: bi('One monkey falls each time. Count the rest.', 'हर बार एक बंदर गिरता है। बाकी गिनो।'),
      rounds: [countRound(5), countRound(4), countRound(3), countRound(2), countRound(1)],
    },
    {
      id: 'c1-english-ch3-animal-quiz',
      kind: 'quiz',
      title: bi('Name the animal', 'जानवर का नाम बताओ'),
      intro: bi('Look at the picture. Choose its name.', 'चित्र देखो। उसका नाम चुनो।'),
      rounds: [
        { question: bi('What is this animal?', 'यह कौन-सा जानवर है?'), options: [same('lion'), same('rabbit'), same('frog')], answer: 0, why: bi('A lion has a big mane round its face.', 'शेर (lion) के चेहरे के चारों ओर बाल होते हैं।'), scene: one('lion') },
        { question: bi('What is this animal?', 'यह कौन-सा जानवर है?'), options: [same('monkey'), same('fish'), same('elephant')], answer: 0, why: bi('A monkey has a long tail and climbs trees.', 'बंदर (monkey) की लंबी पूँछ होती है।'), scene: one('monkey') },
        { question: bi('What is this animal?', 'यह कौन-सा जानवर है?'), options: [same('fish'), same('frog'), same('lion')], answer: 0, why: bi('A fish swims in water.', 'मछली (fish) पानी में तैरती है।'), scene: one('fish', 56) },
        { question: bi('What is this animal?', 'यह कौन-सा जानवर है?'), options: [same('elephant'), same('rabbit'), same('monkey')], answer: 0, why: bi('An elephant has a long trunk.', 'हाथी (elephant) की लंबी सूँड होती है।'), scene: one('elephant', 56) },
        { question: bi('What is this animal?', 'यह कौन-सा जानवर है?'), options: [same('frog'), same('fish'), same('rabbit')], answer: 0, why: bi('A frog is green and jumps.', 'मेंढक (frog) हरा होता है और कूदता है।'), scene: one('frog', 56) },
        { question: bi('What is this animal?', 'यह कौन-सा जानवर है?'), options: [same('rabbit'), same('lion'), same('elephant')], answer: 0, why: bi('A rabbit has long ears.', 'ख़रगोश (rabbit) के लंबे कान होते हैं।'), scene: one('rabbit') },
      ],
    },
    {
      id: 'c1-english-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('Five little monkeys jumping on a ___.'), options: [same('tree'), same('knee'), same('ten')], answer: 0, why: bi('The monkeys jump on a tree.', 'बंदर पेड़ (tree) पर कूद रहे थे।') },
        { sentence: same('One fell down and bumped his ___.'), options: [same('knee'), same('tree'), same('hen')], answer: 0, why: bi('He bumped his knee.', 'उसका घुटना (knee) टकराया।') },
        { sentence: same('One, two, three, four, ___.'), options: [same('five'), same('six'), same('ten')], answer: 0, why: bi('five comes after four.', 'four के बाद five आता है।') },
        { sentence: same('A ___ lays eggs.'), options: [same('hen'), same('pen'), same('den')], answer: 0, why: bi('A hen is a bird. It lays eggs.', 'मुर्गी (hen) अंडे देती है।') },
        { sentence: same('I write with a ___.'), options: [same('pen'), same('hen'), same('men')], answer: 0, why: bi('We write with a pen.', 'हम pen (कलम) से लिखते हैं।') },
        { sentence: same('A lion lives in a ___.'), options: [same('den'), same('pen'), same('ten')], answer: 0, why: bi('A den is a lion’s home.', 'den शेर का घर (गुफा) है।') },
      ],
    },
    {
      id: 'c1-english-ch3-number-match',
      kind: 'match',
      title: bi('Match the numbers', 'संख्या मिलाओ'),
      intro: bi('Match each number with its word.', 'हर संख्या को उसके शब्द से मिलाओ।'),
      rounds: [
        { pairs: [{ left: same('1'), right: same('one') }, { left: same('2'), right: same('two') }, { left: same('3'), right: same('three') }, { left: same('4'), right: same('four') }], why: bi('1 one, 2 two, 3 three, 4 four.', '1 one, 2 two, 3 three, 4 four।') },
        { pairs: [{ left: same('5'), right: same('five') }, { left: same('6'), right: same('six') }, { left: same('7'), right: same('seven') }, { left: same('8'), right: same('eight') }], why: bi('5 five, 6 six, 7 seven, 8 eight.', '5 five, 6 six, 7 seven, 8 eight।') },
        { pairs: [{ left: same('9'), right: same('nine') }, { left: same('10'), right: same('ten') }, { left: same('2'), right: same('two') }, { left: same('6'), right: same('six') }], why: bi('9 nine, 10 ten, 2 two, 6 six.', '9 nine, 10 ten, 2 two, 6 six।') },
        { prompt: bi('Words that end the same', 'एक जैसे अंत वाले शब्द'), pairs: [{ left: same('five'), right: same('alive') }, { left: same('tree'), right: same('knee') }, { left: same('ten'), right: same('hen') }], why: bi('five-alive, tree-knee, ten-hen end the same.', 'five-alive, tree-knee, ten-hen एक जैसे ख़त्म होते हैं।') },
        { pairs: [{ left: same('3'), right: same('three') }, { left: same('7'), right: same('seven') }, { left: same('9'), right: same('nine') }, { left: same('5'), right: same('five') }], why: bi('3 three, 7 seven, 9 nine, 5 five.', '3 three, 7 seven, 9 nine, 5 five।') },
      ],
    },
    {
      id: 'c1-english-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Small to big', 'छोटे से बड़ा'), items: [same('one'), same('two'), same('three'), same('four')], why: bi('one, two, three, four.', 'one, two, three, four: एक, दो, तीन, चार।') },
        { prompt: bi('Small to big', 'छोटे से बड़ा'), items: [same('seven'), same('eight'), same('nine'), same('ten')], why: bi('seven, eight, nine, ten.', 'seven, eight, nine, ten: सात, आठ, नौ, दस।') },
        { prompt: bi('Count down, like the monkeys', 'बंदरों की तरह उल्टी गिनती'), items: [same('five'), same('four'), same('three'), same('two')], why: bi('One monkey falls each time.', 'हर बार एक बंदर गिरता है, गिनती घटती है।') },
        { prompt: bi('The fish rhyme: first to last', 'मछली वाली कविता: पहले से आख़िर'), items: [bi('Count 1 to 5', '1 से 5 गिनो'), bi('Catch a fish', 'मछली पकड़ो'), bi('Count 6 to 10', '6 से 10 गिनो'), bi('Let it go', 'उसे छोड़ दो')], why: bi('Count, catch, count, let it go.', 'गिनो, पकड़ो, गिनो, छोड़ दो।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: [same('J'), same('K'), same('L'), same('M')], why: bi('J, K, L, M come one after another.', 'J, K, L, M एक के बाद एक आते हैं।') },
      ],
    },
    {
      id: 'c1-english-ch3-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('Ends like ten or like tree?', 'ten जैसा अंत या tree जैसा?'), bins: [bi('-en, like ten', '-en, ten जैसा'), bi('-ee, like tree', '-ee, tree जैसा')], items: [{ text: same('hen'), bin: 0 }, { text: same('pen'), bin: 0 }, { text: same('den'), bin: 0 }, { text: same('knee'), bin: 1 }, { text: same('three'), bin: 1 }, { text: same('bee'), bin: 1 }], why: bi('Look at the last letters.', 'आख़िरी अक्षर देखो।') },
        { prompt: bi('Animal or number?', 'जानवर या संख्या?'), bins: [bi('Animal', 'जानवर'), bi('Number', 'संख्या')], items: [{ text: same('lion'), bin: 0 }, { text: same('frog'), bin: 0 }, { text: same('rabbit'), bin: 0 }, { text: same('six'), bin: 1 }, { text: same('two'), bin: 1 }, { text: same('nine'), bin: 1 }], why: bi('lion, frog and rabbit are animals.', 'lion, frog और rabbit जानवर हैं।') },
        { prompt: bi('Five or less, or more than five?', 'पाँच या कम, या पाँच से ज़्यादा?'), bins: [bi('1 to 5', '1 से 5'), bi('6 to 10', '6 से 10')], items: [{ text: same('one'), bin: 0 }, { text: same('four'), bin: 0 }, { text: same('three'), bin: 0 }, { text: same('seven'), bin: 1 }, { text: same('ten'), bin: 1 }, { text: same('eight'), bin: 1 }], why: bi('one, three, four are 5 or less.', 'one, three, four पाँच या कम हैं।') },
        { prompt: bi('Has legs or no legs?', 'पैर हैं या नहीं?'), bins: [bi('Has legs', 'पैर हैं'), bi('No legs', 'पैर नहीं')], items: [{ text: same('lion'), bin: 0 }, { text: same('monkey'), bin: 0 }, { text: same('elephant'), bin: 0 }, { text: same('fish'), bin: 1 }, { text: same('snake'), bin: 1 }], why: bi('A fish and a snake have no legs.', 'मछली और साँप के पैर नहीं होते।') },
        { prompt: bi('Before M or after M?', 'M से पहले या M के बाद?'), bins: [bi('Before M', 'M से पहले'), bi('After M', 'M के बाद')], items: [{ text: same('C'), bin: 0 }, { text: same('F'), bin: 0 }, { text: same('J'), bin: 0 }, { text: same('P'), bin: 1 }, { text: same('T'), bin: 1 }, { text: same('X'), bin: 1 }], why: bi('A to L come before M.', 'A से L तक के अक्षर M से पहले आते हैं।') },
      ],
    },
    {
      id: 'c1-english-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child let the fish go.', 'The child let the fish go. (बच्चे ने मछली छोड़ दी।)'), isTrue: true, why: bi('After ten, the fish goes back.', 'दस के बाद मछली छोड़ दी।') },
        { statement: bi('The monkeys sat still on the tree.', 'The monkeys sat still. (बंदर चुपचाप बैठे रहे।)'), isTrue: false, why: bi('The monkeys were jumping.', 'बंदर कूद रहे थे।') },
        { statement: bi('One monkey fell and bumped his knee.', 'One monkey bumped his knee. (एक बंदर का घुटना टकराया।)'), isTrue: true, why: bi('Each time, one fell down.', 'हर बार एक बंदर गिरा।') },
        { statement: bi('At the end, five monkeys are on the tree.', 'At the end, five monkeys are on the tree. (आख़िर में पेड़ पर पाँच बंदर हैं।)'), isTrue: false, why: bi('At the end, no monkeys are on the tree.', 'आख़िर में पेड़ पर कोई बंदर नहीं।') },
        { statement: bi('hen ends like ten.', 'hen, ten की तरह ख़त्म होता है।'), isTrue: true, why: bi('Both end with -en.', 'दोनों -en पर ख़त्म होते हैं।') },
        { statement: bi('knee ends like five.', 'knee, five की तरह ख़त्म होता है।'), isTrue: false, why: bi('knee ends with -ee, like tree.', 'knee, tree की तरह -ee पर ख़त्म होता है।') },
      ],
    },
  ],
};
