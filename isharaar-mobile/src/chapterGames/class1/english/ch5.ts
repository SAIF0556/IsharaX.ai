/**
 * Chapter games for Class 1 English, chapter 5: A Farm (एक खेत). Book: Mridang, aemr105.pdf.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic, say } from '@/lineart/gen/class1/english/kit';
import { CALLS, lastLetter } from '@/lineart/lessons/class1/english/ch5';

/** One animal or thing, big, in the middle. */
const one = (word: string, size = 46) =>
  picture(d => {
    ground(d);
    pic(d, word, [160, 196 - size], size, 0);
  });

/** One thing with its word under it. */
const named = (word: string) =>
  picture(d => {
    pic(d, word, [160, 90], 40, 0);
    d.text([160, 190], word, { size: 28 });
  });

const callOf = (animalName: string): string => CALLS.find(([a]) => a === animalName)?.[1] ?? '';
const CALL_WORDS = CALLS.map(([, call]) => call);

/** "What does the ... say?" round: the right call and the next two. */
const callRound = (k: number) => {
  const [name, call] = CALLS[k] ?? ['cow', 'moo-moo'];
  const others = [1, 2].map(j => CALL_WORDS[(k + j) % CALL_WORDS.length] ?? '');
  return {
    question: bi(`What does the ${name} say?`, `${name} क्या कहता है?`),
    options: [same(call), ...others.map(same)],
    answer: 0,
    why: bi(`The ${name} says ${call}.`, `${name} कहता है ${call}।`),
    scene: one(name, name === 'cow' ? 50 : 40),
  };
};

/** "What is the last letter?" round for a word. */
const lastRound = (word: string, others: [string, string]) => ({
  question: bi(`What is the last letter of ${word}?`, `${word} का आख़िरी अक्षर कौन-सा है?`),
  options: [same(lastLetter(word)), same(others[0]), same(others[1])],
  answer: 0,
  why: bi(`${[...word].join('-')}: the last letter is ${lastLetter(word)}.`, `${[...word].join('-')}: आख़िरी अक्षर ${lastLetter(word)} है।`),
  scene: named(word),
});

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 5,
  topicId: 'class1.english.5',
  games: [
    {
      id: 'c1-english-ch5-calls',
      kind: 'quiz',
      title: bi('What does it say?', 'यह क्या कहता है?'),
      intro: bi('Each farm animal has its own call word.', 'हर जानवर की आवाज़ का अपना शब्द है।'),
      rounds: [
        callRound(0),
        callRound(1),
        callRound(2),
        callRound(3),
        {
          question: bi('Who says cluck-cluck?', 'cluck-cluck कौन कहता है?'),
          options: [same('hen'), same('cow'), same('dog')],
          answer: 0,
          why: bi('The hen says cluck-cluck.', 'मुर्गी (hen) cluck-cluck कहती है।'),
          scene: picture(d => say(d, [160, 110], callOf('hen'), [120, 190], { size: 28 })),
        },
      ],
    },
    {
      id: 'c1-english-ch5-last-letter',
      kind: 'quiz',
      title: bi('The last letter', 'आख़िरी अक्षर'),
      intro: bi('Look at the end of each word.', 'हर शब्द का आख़िरी हिस्सा देखो।'),
      rounds: [lastRound('rat', ['r', 'a']), lastRound('cap', ['c', 'a']), lastRound('jam', ['j', 'n']), lastRound('pen', ['p', 'm']), lastRound('bell', ['b', 'e'])],
    },
    {
      id: 'c1-english-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('A parrot is ___.'), options: [same('green'), same('black'), same('grey')], answer: 0, why: bi('A parrot is green with a red beak.', 'तोता हरा (green) होता है।') },
        { sentence: same('A crow is ___.'), options: [same('black'), same('green'), same('pink')], answer: 0, why: bi('A crow is black.', 'कौआ काला (black) होता है।') },
        { sentence: same('The cat chases the ___.'), options: [same('rat'), same('cow'), same('tree')], answer: 0, why: bi('In Jaggu’s story the cat chases the rat.', 'जग्गू की कहानी में बिल्ली चूहे का पीछा करती है।') },
        { sentence: same('The cow eats ___.'), options: [same('grass'), same('rats'), same('caps')], answer: 0, why: bi('A cow eats grass.', 'गाय घास (grass) खाती है।') },
        { sentence: same('The dog lives near the ___.'), options: [same('gate'), same('field'), same('jungle')], answer: 0, why: bi('Jaggu’s dog lives near the gate.', 'जग्गू का कुत्ता गेट (gate) के पास रहता है।') },
        { sentence: same('Monkeys swing in the ___.'), options: [same('trees'), same('verandah'), same('field')], answer: 0, why: bi('They swing and jump in the trees.', 'बंदर पेड़ों (trees) पर झूलते हैं।') },
      ],
    },
    {
      id: 'c1-english-ch5-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Where is it in Jaggu’s story?', 'जग्गू की कहानी में कहाँ?'), pairs: [{ left: same('dog'), right: same('near the gate') }, { left: same('cats'), right: same('in the verandah') }, { left: same('monkeys'), right: same('in the trees') }, { left: same('snakes'), right: same('in the field') }], why: bi('This is where Jaggu sees them.', 'जग्गू इन्हें यहीं देखता है।') },
        { prompt: bi('Bird and colour', 'पक्षी और रंग'), pairs: [{ left: same('crow'), right: same('black') }, { left: same('pigeon'), right: same('grey') }, { left: same('parrot'), right: same('green') }, { left: same('peacock'), right: same('many colours') }], why: bi('crow black, pigeon grey, parrot green.', 'crow काला, pigeon स्लेटी, parrot हरा।') },
        { prompt: bi('Animal and its call', 'जानवर और उसकी आवाज़'), pairs: [{ left: same('cow'), right: same(callOf('cow')) }, { left: same('hen'), right: same(callOf('hen')) }, { left: same('cat'), right: same(callOf('cat')) }, { left: same('dog'), right: same(callOf('dog')) }], why: bi('Each animal has its own call.', 'हर जानवर की अपनी आवाज़ होती है।') },
        { prompt: bi('Word and last letter', 'शब्द और आख़िरी अक्षर'), pairs: [{ left: same('rat'), right: same('t') }, { left: same('jam'), right: same('m') }, { left: same('pen'), right: same('n') }, { left: same('bell'), right: same('l') }], why: bi('Look at the last letter.', 'आख़िरी अक्षर देखो।') },
        { prompt: bi('Capital and small letter', 'बड़ा और छोटा अक्षर'), pairs: [{ left: same('C'), right: same('c') }, { left: same('G'), right: same('g') }, { left: same('P'), right: same('p') }, { left: same('H'), right: same('h') }], why: bi('cow, goat, pig, hen: C c, G g, P p, H h.', 'C c, G g, P p, H h।') },
      ],
    },
    {
      id: 'c1-english-ch5-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Near us or in the jungle?', 'हमारे पास या जंगल में?'), bins: [bi('Near us', 'हमारे पास'), bi('Jungle', 'जंगल')], items: [{ text: same('cow'), bin: 0 }, { text: same('dog'), bin: 0 }, { text: same('hen'), bin: 0 }, { text: same('tiger'), bin: 1 }, { text: same('lion'), bin: 1 }, { text: same('elephant'), bin: 1 }], why: bi('Tigers and lions live in the jungle.', 'बाघ और शेर जंगल में रहते हैं।') },
        { prompt: bi('Bird or animal?', 'पक्षी या जानवर?'), bins: [bi('Bird', 'पक्षी'), bi('Animal', 'जानवर')], items: [{ text: same('crow'), bin: 0 }, { text: same('sparrow'), bin: 0 }, { text: same('peacock'), bin: 0 }, { text: same('goat'), bin: 1 }, { text: same('pig'), bin: 1 }, { text: same('rat'), bin: 1 }], why: bi('Birds have wings and a beak.', 'पक्षियों के पंख और चोंच होती है।') },
        { prompt: bi('Ends with t or with n?', 't पर ख़त्म या n पर?'), bins: [bi('Ends with t', 't पर ख़त्म'), bi('Ends with n', 'n पर ख़त्म')], items: [{ text: same('rat'), bin: 0 }, { text: same('cat'), bin: 0 }, { text: same('goat'), bin: 0 }, { text: same('pen'), bin: 1 }, { text: same('hen'), bin: 1 }, { text: same('ten'), bin: 1 }], why: bi('Look at the last letter.', 'आख़िरी अक्षर देखो।') },
        { prompt: bi('Ends with p or with m?', 'p पर ख़त्म या m पर?'), bins: [bi('Ends with p', 'p पर ख़त्म'), bi('Ends with m', 'm पर ख़त्म')], items: [{ text: same('cap'), bin: 0 }, { text: same('tap'), bin: 0 }, { text: same('map'), bin: 0 }, { text: same('jam'), bin: 1 }, { text: same('ham'), bin: 1 }, { text: same('drum'), bin: 1 }], why: bi('cap ends with p. jam ends with m.', 'cap का आख़िरी अक्षर p, jam का m।') },
        { prompt: bi('Has legs or no legs?', 'पैर हैं या नहीं?'), bins: [bi('Has legs', 'पैर हैं'), bi('No legs', 'पैर नहीं')], items: [{ text: same('cow'), bin: 0 }, { text: same('dog'), bin: 0 }, { text: same('crow'), bin: 0 }, { text: same('snake'), bin: 1 }, { text: same('fish'), bin: 1 }], why: bi('A snake and a fish have no legs.', 'साँप और मछली के पैर नहीं होते।') },
      ],
    },
    {
      id: 'c1-english-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Jaggu’s animals, as he shows them', 'जग्गू के जानवर, उसी क्रम में'), items: [same('dog'), same('cats'), same('cow'), same('rat')], why: bi('dog, cats, cow, then the rat.', 'पहले dog, फिर cats, cow, फिर rat।') },
        { prompt: bi('Jaggu’s birds, as he shows them', 'जग्गू के पक्षी, उसी क्रम में'), items: [same('crow'), same('pigeon'), same('sparrow'), same('parrot')], why: bi('crow, pigeon, sparrow, parrot, then the peacock.', 'crow, pigeon, sparrow, parrot, फिर peacock।') },
        { prompt: bi('Make the word cow', 'cow शब्द बनाओ'), items: [same('c'), same('o'), same('w')], why: bi('c-o-w spells cow.', 'c-o-w से cow बनता है।') },
        { prompt: bi('Make the word pig', 'pig शब्द बनाओ'), items: [same('p'), same('i'), same('g')], why: bi('p-i-g spells pig.', 'p-i-g से pig बनता है।') },
        { prompt: bi('Make the word hen', 'hen शब्द बनाओ'), items: [same('h'), same('e'), same('n')], why: bi('h-e-n spells hen.', 'h-e-n से hen बनता है।') },
      ],
    },
    {
      id: 'c1-english-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Jaggu lives in Nagpur.', 'Jaggu lives in Nagpur. (जग्गू नागपुर में रहता है।)'), isTrue: true, why: bi('Jaggu says so.', 'जग्गू ख़ुद यह बताता है।') },
        { statement: bi('A crow is green.', 'A crow is green. (कौआ हरा होता है।)'), isTrue: false, why: bi('A crow is black.', 'कौआ काला (black) होता है।') },
        { statement: bi('The rat is very big.', 'The rat is very big. (चूहा बहुत बड़ा है।)'), isTrue: false, why: bi('The rat is very small.', 'चूहा बहुत छोटा (small) है।') },
        { statement: bi('There are snakes in the field.', 'There are snakes in the field. (खेत में साँप हैं।)'), isTrue: true, why: bi('So we walk carefully there.', 'इसलिए वहाँ ध्यान से चलते हैं।') },
        { statement: bi('A peacock has many colours.', 'A peacock has many colours. (मोर में कई रंग हैं।)'), isTrue: true, why: bi('Its tail has many colours.', 'मोर की पूँछ में कई रंग हैं।') },
        { statement: bi('A tiger lives near the gate.', 'A tiger lives near the gate. (बाघ गेट के पास रहता है।)'), isTrue: false, why: bi('A tiger lives in the jungle.', 'बाघ जंगल (jungle) में रहता है।') },
      ],
    },
  ],
};
