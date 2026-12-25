/**
 * Chapter games for Class 3 English, chapter 3: Best Friends (सबसे अच्छे दोस्त). Book: Santoor, cesa103.pdf.
 * English words stay English in both languages; titles, questions about meaning and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class3/english/kit';
import { article, corners, RHYME, type ShapeName } from '@/lineart/lessons/class3/english/ch3';

const words = (list: readonly string[]) => list.map(x => same(x));

/** One shape, big, with its corners marked. */
const shape = (kind: ShapeName) =>
  picture(d => {
    if (kind === 'circle') {
      d.circle([160, 120], 70, { stroke: 4 });
      return;
    }
    const pts = corners(kind, [160, 125], kind === 'rectangle' ? 55 : 70);
    d.poly(pts, { stroke: 4 });
    pts.forEach((p, i) => d.circle(p, 6, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.6 + i * 0.3 }));
  });

const one = (word: string, size = 50) => picture(d => pic(d, word, [160, 120], size, 0));

const aOrAn = (word: string, shown = word) => ({ text: same(shown), bin: article(word) === 'an' ? 1 : 0 });
const ABINS = [bi('a', 'a'), bi('an', 'an')];

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 3,
  topicId: 'class3.english.3',
  games: [
    {
      id: 'c3-english-ch3-story-quiz',
      kind: 'quiz',
      title: bi('Best Friends: story quiz', 'सबसे अच्छे दोस्त: कहानी प्रश्नोत्तरी'),
      intro: bi('Think about the four shape friends.', 'चार आकृति-दोस्तों के बारे में सोचो।'),
      rounds: [
        { question: bi('Who were the four friends?', 'चार दोस्त कौन थे?'), options: words(['Circle, Square, Triangle, Rectangle', 'Sun, Moon, Star, Cloud', 'Hen, Duck, Cow, Cat']), answer: 0, why: bi('The friends were four shapes.', 'चारों दोस्त आकृतियाँ थीं।') },
        { question: bi('Why were they fighting?', 'वे क्यों झगड़ रहे थे?'), options: words(['Each said it was the best.', 'They lost a ball.', 'They were hungry.']), answer: 0, why: bi('Each shape said, "I am the best!"', 'हर आकृति ने कहा, "मैं सबसे अच्छी हूँ!"') },
        { question: bi('Who helped them end the fight?', 'झगड़ा ख़त्म करने में किसने मदद की?'), options: words(['a star', 'the moon', 'a teacher']), answer: 0, why: bi('They met a wise star.', 'वे एक समझदार तारे से मिले।'), scene: one('star', 60) },
        { question: bi('Children draw mountains with which shape?', 'बच्चे पहाड़ किस आकृति से बनाते हैं?'), options: words(['triangle', 'circle', 'square']), answer: 0, why: bi('Triangle said children draw mountains with it.', 'Triangle ने कहा कि बच्चे उससे पहाड़ बनाते हैं।'), scene: one('mountain', 60) },
        { question: bi('What did the star say they can do together?', 'तारे ने कहा वे मिलकर क्या कर सकते हैं?'), options: words(['make beautiful pictures', 'win a race', 'eat sweets']), answer: 0, why: bi('Together, shapes make pictures and patterns.', 'मिलकर आकृतियाँ चित्र और नमूने बनाती हैं।') },
      ],
    },
    {
      id: 'c3-english-ch3-shape-quiz',
      kind: 'quiz',
      title: bi('Which shape is it?', 'यह कौन-सी आकृति है?'),
      intro: bi('Look at the shape. Count its corners.', 'आकृति देखो। उसके कोने गिनो।'),
      rounds: [
        { question: bi('Which shape is this?', 'यह कौन-सी आकृति है?'), options: words(['triangle', 'square', 'circle']), answer: 0, why: bi('It has 3 sides and 3 corners.', 'इसकी 3 भुजाएँ और 3 कोने हैं।'), scene: shape('triangle') },
        { question: bi('Which shape is this?', 'यह कौन-सी आकृति है?'), options: words(['square', 'rectangle', 'triangle']), answer: 0, why: bi('All 4 sides are the same length.', 'चारों भुजाएँ बराबर हैं।'), scene: shape('square') },
        { question: bi('Which shape is this?', 'यह कौन-सी आकृति है?'), options: words(['rectangle', 'square', 'circle']), answer: 0, why: bi('2 sides are long and 2 are short.', '2 भुजाएँ लंबी और 2 छोटी हैं।'), scene: shape('rectangle') },
        { question: bi('Which shape is this?', 'यह कौन-सी आकृति है?'), options: words(['circle', 'triangle', 'rectangle']), answer: 0, why: bi('It is round. It has no corners.', 'यह गोल है। इसका कोई कोना नहीं।'), scene: shape('circle') },
        { question: bi('This sweet is square. How many sides does it have?', 'यह मिठाई square है। इसकी कितनी भुजाएँ हैं?'), options: words(['4', '3', '5']), answer: 0, why: bi('A square has 4 equal sides.', 'square की 4 बराबर भुजाएँ होती हैं।'), scene: shape('square') },
      ],
    },
    {
      id: 'c3-english-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('A circle has no sharp edges.', 'A circle has no sharp edges. (circle का कोई नुकीला किनारा नहीं।)'), isTrue: true, why: bi('A circle is round all the way.', 'circle पूरा गोल होता है।') },
        { statement: bi('The sides of a square are not equal.', 'The sides of a square are not equal. (square की भुजाएँ बराबर नहीं।)'), isTrue: false, why: bi('All four sides of a square are equal.', 'square की चारों भुजाएँ बराबर होती हैं।') },
        { statement: bi('A triangle has two sides.', 'A triangle has two sides. (triangle की दो भुजाएँ हैं।)'), isTrue: false, why: bi('A triangle has three sides.', 'triangle की तीन भुजाएँ होती हैं।') },
        { statement: bi('The friends decided who was the best.', 'The friends decided who was the best. (दोस्तों ने तय कर लिया।)'), isTrue: false, why: bi('They could not decide, so they asked the star.', 'वे तय नहीं कर पाए, इसलिए तारे से पूछा।') },
        { statement: bi('In the end, they stayed best friends.', 'In the end, they stayed best friends. (अंत में वे पक्के दोस्त रहे।)'), isTrue: true, why: bi('They promised never to fight again.', 'उन्होंने फिर कभी न झगड़ने का वादा किया।') },
        { statement: bi('We say "an egg".', 'We say "an egg". (हम "an egg" कहते हैं।)'), isTrue: true, why: bi('egg starts with e, a vowel.', 'egg, e (स्वर) से शुरू होता है।') },
      ],
    },
    {
      id: 'c3-english-ch3-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Shape and what it says', 'आकृति और उसकी बात'), pairs: [{ left: same('circle'), right: same('no sharp edges') }, { left: same('square'), right: same('4 equal sides') }, { left: same('triangle'), right: same('3 sides') }, { left: same('rectangle'), right: same('2 long, 2 short sides') }], why: bi('Each shape told what is special about it.', 'हर आकृति ने अपनी ख़ास बात बताई।') },
        { prompt: bi('Shape and thing', 'आकृति और चीज़'), pairs: [{ left: same('circle'), right: same('wheel') }, { left: same('square'), right: same('barfi') }, { left: same('triangle'), right: same('samosa') }, { left: same('rectangle'), right: same('biscuit') }], why: bi('Look at the shape of each thing.', 'हर चीज़ का आकार देखो।') },
        { prompt: bi('Animal and what it does', 'जानवर और उसका काम'), pairs: RHYME.slice(0, 3).map(r => ({ left: same(r.who), right: same(r.does) })), why: bi('These lines are from the rhyme.', 'ये पंक्तियाँ कविता से हैं।') },
        { prompt: bi('More animals from the rhyme', 'कविता के और जानवर'), pairs: RHYME.slice(3).map(r => ({ left: same(r.who), right: same(r.does) })), why: bi('Cats, elephants and lions do these things.', 'बिल्लियाँ, हाथी और शेर ये काम करते हैं।') },
        { prompt: bi('Capital and small vowel', 'बड़ा और छोटा स्वर'), pairs: [{ left: same('A'), right: same('a') }, { left: same('E'), right: same('e') }, { left: same('I'), right: same('i') }, { left: same('O'), right: same('o') }, { left: same('U'), right: same('u') }], why: bi('a, e, i, o, u are the vowels.', 'a, e, i, o, u स्वर हैं।') },
      ],
    },
    {
      id: 'c3-english-ch3-a-an-sort',
      kind: 'sort',
      title: bi('a or an?', 'a या an?'),
      intro: bi('Look at the first letter. A vowel needs an.', 'पहला अक्षर देखो। स्वर हो तो an।'),
      rounds: [
        { prompt: bi('Which one goes before the word?', 'शब्द से पहले क्या आएगा?'), bins: ABINS, items: [aOrAn('dog'), aOrAn('cow'), aOrAn('eagle'), aOrAn('umbrella')], why: bi('eagle and umbrella start with vowels.', 'eagle और umbrella स्वर से शुरू होते हैं।') },
        { prompt: bi('Which one goes before the word?', 'शब्द से पहले क्या आएगा?'), bins: ABINS, items: [aOrAn('hen'), aOrAn('egg'), aOrAn('building'), aOrAn('apple')], why: bi('egg and apple start with vowels.', 'egg और apple स्वर से शुरू होते हैं।') },
        { prompt: bi('Which one goes before the word?', 'शब्द से पहले क्या आएगा?'), bins: ABINS, items: [aOrAn('apricot'), aOrAn('chikoo'), aOrAn('orange'), aOrAn('sparrow')], why: bi('apricot and orange start with vowels.', 'apricot और orange स्वर से शुरू होते हैं।') },
        { prompt: bi('Which one goes before the word?', 'शब्द से पहले क्या आएगा?'), bins: ABINS, items: [aOrAn('icecream', 'ice-cream'), aOrAn('star'), aOrAn('circle'), aOrAn('elephant')], why: bi('ice-cream and elephant start with vowels.', 'ice-cream और elephant स्वर से शुरू होते हैं।') },
        { prompt: bi('Which one goes before the word?', 'शब्द से पहले क्या आएगा?'), bins: ABINS, items: [aOrAn('square'), aOrAn('ant'), aOrAn('owl'), aOrAn('monkey'), aOrAn('ink')], why: bi('ant, owl and ink start with vowels.', 'ant, owl और ink स्वर से शुरू होते हैं।') },
      ],
    },
    {
      id: 'c3-english-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in a or an', 'a या an भरो'),
      rounds: [
        { sentence: same('___ dog is barking at the postman.'), options: words(['A', 'An']), answer: 0, why: bi('dog starts with d, a consonant.', 'dog, d (व्यंजन) से शुरू होता है।') },
        { sentence: same('I saw ___ eagle yesterday.'), options: words(['an', 'a']), answer: 0, why: bi('eagle starts with e, a vowel.', 'eagle, e (स्वर) से शुरू होता है।') },
        { sentence: same('Maya bought ___ umbrella.'), options: words(['an', 'a']), answer: 0, why: bi('umbrella starts with u, a vowel.', 'umbrella, u (स्वर) से शुरू होता है।') },
        { sentence: same('A sparrow builds its nest on ___ mango tree.'), options: words(['a', 'an']), answer: 0, why: bi('mango starts with m, a consonant.', 'mango, m (व्यंजन) से शुरू होता है।') },
        { sentence: same('A brown hen laid ___ egg.'), options: words(['an', 'a']), answer: 0, why: bi('egg starts with e, a vowel.', 'egg, e (स्वर) से शुरू होता है।') },
        { sentence: same('A triangle has ___ sides.'), options: words(['three', 'four', 'two']), answer: 0, why: bi('Count them: 1, 2, 3.', 'गिनो: 1, 2, 3।') },
      ],
    },
    {
      id: 'c3-english-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The story', 'कहानी'), items: [bi('The friends fight', 'दोस्त झगड़ते हैं'), bi('They cannot decide', 'वे तय नहीं कर पाते'), bi('They ask a star', 'वे तारे से पूछते हैं'), bi('They make pictures together', 'वे मिलकर चित्र बनाते हैं')], why: bi('Fight, ask the star, then work together.', 'झगड़ा, तारे से पूछना, फिर मिलकर काम।') },
        { prompt: bi('Animals in the rhyme', 'कविता के जानवर'), items: RHYME.slice(0, 5).map(r => same(r.who)), why: bi('Birds come first, then monkeys, dogs, cats, elephants.', 'पहले birds, फिर monkeys, dogs, cats, elephants।') },
        { prompt: bi('The vowels in ABC order', 'स्वर ABC क्रम में'), items: words(['a', 'e', 'i', 'o', 'u']), why: bi('a, e, i, o, u.', 'a, e, i, o, u।') },
        { prompt: bi('Fewest sides first', 'सबसे कम भुजाओं वाली पहले'), items: words(['circle', 'triangle', 'square']), why: bi('circle 0, triangle 3, square 4.', 'circle 0, triangle 3, square 4।') },
        { prompt: bi('Build a house', 'घर बनाओ'), items: [bi('a square for the walls', 'दीवारों के लिए square'), bi('a triangle for the roof', 'छत के लिए triangle'), bi('a circle for the window', 'खिड़की के लिए circle')], why: bi('First the walls, then the roof, then a window.', 'पहले दीवारें, फिर छत, फिर खिड़की।') },
      ],
    },
  ],
};
