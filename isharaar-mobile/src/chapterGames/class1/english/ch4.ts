/**
 * Chapter games for Class 1 English, chapter 4: The Cap-seller and the Monkeys (टोपीवाला और बंदर). Book: Mridang,
 * aemr104.pdf. English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { draw, pic } from '@/lineart/gen/class1/english/kit';

/** One thing, big, in the middle. */
const one = (word: string, size = 50) =>
  picture(d => {
    ground(d);
    pic(d, word, [160, 196 - size], size, 0);
  });

/** A monkey wearing a cap. */
const capMonkey = picture(d => {
  ground(d);
  draw(d, 'monkey', { at: [160, 196], size: 40, start: 0 });
  draw(d, 'cap', { at: [160, 124], size: 18, start: 0.4 });
});

/** A basket full of caps. */
const capBasket = picture(d => {
  ground(d);
  thing(d, 'basket', { at: [160, 160], size: 44, start: 0 });
  [0, 1, 2].forEach(i => draw(d, 'cap', { at: [134 + i * 26, 112], size: 14, start: 0.4 }));
});

/** One big letter, to compare with the options. */
const letter = (l: string) =>
  picture(d => {
    d.text([160, 150], l, { size: 90 });
  });

/** "Which letter is the same as ...?" round. */
const sameLetter = (l: string, others: [string, string], why: string, whyHi: string) => ({
  question: bi(`Which letter is the same as ${l}?`, `कौन-सा अक्षर ${l} जैसा है?`),
  options: [same(l), same(others[0]), same(others[1])],
  answer: 0,
  why: bi(why, whyHi),
  scene: letter(l),
});

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 1,
  subject: 'english',
  chapter: 4,
  topicId: 'class1.english.4',
  games: [
    {
      id: 'c1-english-ch4-story-quiz',
      kind: 'quiz',
      title: bi('The cap-seller story', 'टोपीवाले की कहानी'),
      intro: bi('Look at the picture. Answer about the story.', 'चित्र देखो। कहानी के बारे में जवाब दो।'),
      rounds: [
        { question: bi('What did the man sell?', 'वह आदमी क्या बेचता था?'), options: [same('caps'), same('mangoes'), same('kites')], answer: 0, why: bi('He was a cap-seller.', 'वह टोपीवाला (cap-seller) था।'), scene: capBasket },
        { question: bi('Where did the man sleep?', 'आदमी कहाँ सोया?'), options: [same('under a tree'), same('in a boat'), same('on a bus')], answer: 0, why: bi('He slept under a tree.', 'वह पेड़ (tree) के नीचे सोया।'), scene: one('tree', 70) },
        { question: bi('Who took the caps?', 'टोपियाँ कौन ले गया?'), options: [same('the monkeys'), same('a cat'), same('a rat')], answer: 0, why: bi('The monkeys came down and took them.', 'बंदर नीचे आए और टोपियाँ ले गए।'), scene: capMonkey },
        { question: bi('What did the monkeys do?', 'बंदरों ने क्या किया?'), options: [same('copied the man'), same('slept'), same('sold caps')], answer: 0, why: bi('They did what the man did.', 'आदमी ने जो किया, बंदरों ने वही किया।'), scene: capMonkey },
        { question: bi('What did the man throw down first?', 'आदमी ने पहले क्या फेंका?'), options: [same('his cap'), same('his basket'), same('a mango')], answer: 0, why: bi('He threw his own cap. The monkeys copied.', 'उसने अपनी टोपी फेंकी। बंदरों ने नकल की।'), scene: one('cap', 40) },
      ],
    },
    {
      id: 'c1-english-ch4-same-letter',
      kind: 'quiz',
      title: bi('Find the same letter', 'एक जैसा अक्षर ढूँढो'),
      intro: bi('Some letters look alike. Look carefully.', 'कुछ अक्षर एक जैसे दिखते हैं। ध्यान से देखो।'),
      rounds: [
        sameLetter('b', ['d', 'q'], 'd faces the other way. q hangs down.', 'd दूसरी ओर मुड़ा है। q नीचे लटकता है।'),
        sameLetter('F', ['E', 'T'], 'E has three arms. T has a roof.', 'E की तीन भुजाएँ हैं। T की छत है।'),
        sameLetter('o', ['q', 'a'], 'o is a plain ring.', 'o एक सादा गोला है।'),
        sameLetter('W', ['M', 'V'], 'M is like W upside down.', 'M उल्टे W जैसा दिखता है।'),
        sameLetter('p', ['q', 'b'], 'q faces the other way. b goes up.', 'q दूसरी ओर मुड़ा है। b ऊपर जाता है।'),
        sameLetter('n', ['m', 'u'], 'm has two humps. u is n upside down.', 'm के दो कूबड़ हैं। u उल्टा n है।'),
      ],
    },
    {
      id: 'c1-english-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('The monkeys took the ___.'), options: [same('caps'), same('mangoes'), same('basket')], answer: 0, why: bi('They took the caps.', 'बंदर टोपियाँ (caps) ले गए।') },
        { sentence: same('A fat cat sat on a ___.'), options: [same('mat'), same('box'), same('tree')], answer: 0, why: bi('cat, sat, mat all end with at.', 'cat, sat, mat सब at पर ख़त्म होते हैं।') },
        { sentence: same('The little rat hid in a ___.'), options: [same('hat'), same('cup'), same('web')], answer: 0, why: bi('First the rat hid in a hat.', 'पहले चूहा टोपी (hat) में छिपा।') },
        { sentence: same('A bee lives in a ___.'), options: [same('hive'), same('den'), same('web')], answer: 0, why: bi('Bees live in a hive.', 'मधुमक्खी छत्ते (hive) में रहती है।') },
        { sentence: same('A spider lives in a ___.'), options: [same('web'), same('hive'), same('burrow')], answer: 0, why: bi('A spider makes a web.', 'मकड़ी जाला (web) बनाती है।') },
        { sentence: same('Butterflies go up, and then ___.'), options: [same('down'), same('cap'), same('rat')], answer: 0, why: bi('up and down go together.', 'up (ऊपर) और down (नीचे)।') },
      ],
    },
    {
      id: 'c1-english-ch4-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Animal and its home', 'जानवर और उसका घर'), pairs: [{ left: same('rabbit'), right: same('burrow') }, { left: same('spider'), right: same('web') }, { left: same('bee'), right: same('hive') }, { left: same('lion'), right: same('den') }], why: bi('Each animal has its own home.', 'हर जानवर का अपना घर होता है।') },
        { prompt: bi('Same first letter', 'एक जैसा पहला अक्षर'), pairs: [{ left: same('hop'), right: same('hide') }, { left: same('sand'), right: same('socks') }, { left: same('jump'), right: same('jet') }, { left: same('run'), right: same('rat') }], why: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।') },
        { prompt: bi('Join the two parts', 'दोनों हिस्से जोड़ो'), pairs: [{ left: same('mon'), right: same('key') }, { left: same('bas'), right: same('ket') }, { left: same('sell'), right: same('er') }, { left: same('rab'), right: same('bit') }], why: bi('monkey, basket, seller, rabbit.', 'monkey, basket, seller, rabbit।') },
        { prompt: bi('Capital and small letter', 'बड़ा और छोटा अक्षर'), pairs: [{ left: same('B'), right: same('b') }, { left: same('D'), right: same('d') }, { left: same('Q'), right: same('q') }, { left: same('P'), right: same('p') }], why: bi('B b, D d, Q q, P p.', 'B b, D d, Q q, P p।') },
        { prompt: bi('Letter and word', 'अक्षर और शब्द'), pairs: [{ left: same('W'), right: same('whale') }, { left: same('Y'), right: same('yak') }, { left: same('Q'), right: same('quill') }, { left: same('U'), right: same('uniform') }], why: bi('Each word starts with its letter.', 'हर शब्द अपने अक्षर से शुरू होता है।') },
      ],
    },
    {
      id: 'c1-english-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The cap-seller story', 'टोपीवाले की कहानी'), items: [bi('He sleeps', 'वह सोता है'), bi('Monkeys take caps', 'बंदर टोपियाँ लेते हैं'), bi('He throws his cap', 'वह टोपी फेंकता है'), bi('He gets caps back', 'टोपियाँ वापस मिलती हैं')], why: bi('Sleep, caps taken, cap thrown, caps back.', 'सोया, टोपियाँ गईं, टोपी फेंकी, टोपियाँ वापस।') },
        { prompt: bi('The cat and the rat', 'बिल्ली और चूहा'), items: [bi('Cat sits on a mat', 'बिल्ली चटाई पर बैठी'), bi('Rat hides in a hat', 'चूहा टोपी में छिपा'), bi('Rat hides in a box', 'चूहा डिब्बे में छिपा'), bi('Rat gets home', 'चूहा घर पहुँचा')], why: bi('The rat hid two times, then went home.', 'चूहा दो बार छिपा, फिर घर गया।') },
        { prompt: bi('The butterfly song', 'तितली वाला गीत'), items: [same('up'), same('down'), same('in'), same('out')], why: bi('up, down, in, out.', 'up, down, in, out: ऊपर, नीचे, अंदर, बाहर।') },
        { prompt: bi('Letters in order', 'अक्षर क्रम में'), items: [same('W'), same('X'), same('Y'), same('Z')], why: bi('W, X, Y, Z end the alphabet.', 'W, X, Y, Z वर्णमाला के आख़िरी अक्षर हैं।') },
        { prompt: bi('Make the word cap', 'cap शब्द बनाओ'), items: [same('c'), same('a'), same('p')], why: bi('c-a-p spells cap.', 'c-a-p से cap बनता है।') },
      ],
    },
    {
      id: 'c1-english-ch4-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('Starts with c or with m?', 'c से शुरू या m से?'), bins: [bi('Starts with c', 'c से शुरू'), bi('Starts with m', 'm से शुरू')], items: [{ text: same('cap'), bin: 0 }, { text: same('cow'), bin: 0 }, { text: same('car'), bin: 0 }, { text: same('man'), bin: 1 }, { text: same('mug'), bin: 1 }, { text: same('mango'), bin: 1 }], why: bi('Look at the first letter.', 'पहला अक्षर देखो।') },
        { prompt: bi('Has p or no p?', 'p है या नहीं?'), bins: [bi('Has p', 'p है'), bi('No p', 'p नहीं')], items: [{ text: same('cap'), bin: 0 }, { text: same('top'), bin: 0 }, { text: same('pink'), bin: 0 }, { text: same('mat'), bin: 1 }, { text: same('fan'), bin: 1 }, { text: same('sat'), bin: 1 }], why: bi('cap, top and pink have p.', 'cap, top और pink में p है।') },
        { prompt: bi('Ends with at or not?', 'at पर ख़त्म या नहीं?'), bins: [bi('Ends with at', 'at पर ख़त्म'), bi('Other', 'दूसरे')], items: [{ text: same('bat'), bin: 0 }, { text: same('hat'), bin: 0 }, { text: same('rat'), bin: 0 }, { text: same('cap'), bin: 1 }, { text: same('box'), bin: 1 }, { text: same('web'), bin: 1 }], why: bi('bat, hat, rat end with at.', 'bat, hat, rat, at पर ख़त्म होते हैं।') },
        { prompt: bi('Animal or home?', 'जानवर या घर?'), bins: [bi('Animal', 'जानवर'), bi('Home', 'घर')], items: [{ text: same('rabbit'), bin: 0 }, { text: same('spider'), bin: 0 }, { text: same('ant'), bin: 0 }, { text: same('burrow'), bin: 1 }, { text: same('web'), bin: 1 }, { text: same('anthill'), bin: 1 }], why: bi('A rabbit lives in a burrow.', 'rabbit का घर burrow है।') },
        { prompt: bi('Starts with b or with d?', 'b से शुरू या d से?'), bins: [bi('Starts with b', 'b से शुरू'), bi('Starts with d', 'd से शुरू')], items: [{ text: same('bat'), bin: 0 }, { text: same('bee'), bin: 0 }, { text: same('ball'), bin: 0 }, { text: same('dog'), bin: 1 }, { text: same('dance'), bin: 1 }, { text: same('den'), bin: 1 }], why: bi('b and d face different ways.', 'b और d अलग-अलग ओर मुड़े हैं।') },
      ],
    },
    {
      id: 'c1-english-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The monkeys copied the cap-seller.', 'The monkeys copied the man. (बंदरों ने नकल की।)'), isTrue: true, why: bi('They did what he did.', 'उसने जो किया, उन्होंने वही किया।') },
        { statement: bi('The cap-seller sold mangoes.', 'The cap-seller sold mangoes. (वह आम बेचता था।)'), isTrue: false, why: bi('He sold caps.', 'वह टोपियाँ (caps) बेचता था।') },
        { statement: bi('The cat caught the rat.', 'The cat caught the rat. (बिल्ली ने चूहा पकड़ा।)'), isTrue: false, why: bi('The rat hid and got home.', 'चूहा छिप गया और घर पहुँचा।') },
        { statement: bi('A lion lives in a den.', 'A lion lives in a den. (शेर गुफा में रहता है।)'), isTrue: true, why: bi('A den is a lion’s home.', 'den शेर का घर है।') },
        { statement: bi('cat and cow start with the same letter.', 'cat और cow एक ही अक्षर से शुरू होते हैं।'), isTrue: true, why: bi('Both start with c.', 'दोनों c से शुरू होते हैं।') },
        { statement: bi('monkey has three parts.', 'monkey के तीन हिस्से हैं।'), isTrue: false, why: bi('mon-key: two parts.', 'mon-key: दो हिस्से।') },
      ],
    },
  ],
};
