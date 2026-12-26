/**
 * Chapter games for Class 2 English (Mridang), chapter 3: It is Fun (यह मज़ेदार है).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class2/english/kit';

/** A quiz picture of one animal or thing standing on the ground. */
const one = (word: string, size = 50) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size], size, 0);
  });

const action = (word: string) => bi(`What does a ${word} do in the poem?`, `कविता में ${word} क्या करता है?`);

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 3,
  topicId: 'class2.english.3',
  games: [
    {
      id: 'c2-english-ch3-action-quiz',
      kind: 'quiz',
      title: bi('What does it do?', 'यह क्या करता है?'),
      intro: bi('Look at the animal. Choose its action.', 'जानवर को देखो। उसका काम चुनो।'),
      rounds: [
        { question: action('lamb'), options: [same('leap'), same('swim'), same('fly')], answer: 0, why: bi('To leap like a lamb.', 'मेमना (lamb) उछलता (leap) है।'), scene: one('lamb', 40) },
        { question: action('cat'), options: [same('climb'), same('trot'), same('swim')], answer: 0, why: bi('To climb like a cat.', 'बिल्ली (cat) चढ़ती (climb) है।'), scene: one('cat', 40) },
        { question: action('frog'), options: [same('hop'), same('fly'), same('trot')], answer: 0, why: bi('To hop like a frog.', 'मेंढक (frog) फुदकता (hop) है।'), scene: one('frog', 40) },
        { question: action('fish'), options: [same('swim'), same('climb'), same('leap')], answer: 0, why: bi('To swim like a fish.', 'मछली (fish) तैरती (swim) है।'), scene: one('fish', 40) },
        { question: action('horse'), options: [same('trot'), same('hop'), same('fly')], answer: 0, why: bi('To trot like a horse.', 'घोड़ा (horse) दुलकी चाल (trot) चलता है।'), scene: one('horse', 40) },
        { question: action('bird'), options: [same('fly'), same('swim'), same('climb')], answer: 0, why: bi('To fly like a bird.', 'चिड़िया (bird) उड़ती (fly) है।'), scene: one('bird', 40) },
      ],
    },
    {
      id: 'c2-english-ch3-match',
      kind: 'match',
      title: bi('Animal and action', 'जानवर और उसका काम'),
      intro: bi('Match each animal with what it does.', 'हर जानवर को उसके काम से मिलाओ।'),
      rounds: [
        { pairs: [{ left: same('lamb'), right: same('leaps') }, { left: same('cat'), right: same('climbs') }, { left: same('frog'), right: same('hops') }], why: bi('Leap like a lamb, climb like a cat, hop like a frog.', 'मेमना उछलता, बिल्ली चढ़ती, मेंढक फुदकता है।') },
        { pairs: [{ left: same('fish'), right: same('swims') }, { left: same('horse'), right: same('trots') }, { left: same('bird'), right: same('flies') }], why: bi('Swim like a fish, trot like a horse, fly like a bird.', 'मछली तैरती, घोड़ा दुलकी चलता, चिड़िया उड़ती है।') },
        { pairs: [{ left: same('snake'), right: same('crawls') }, { left: same('squirrel'), right: same('runs') }, { left: same('monkey'), right: same('swings') }], why: bi('These are from Let us think.', 'ये Let us think वाले काम हैं।') },
        { pairs: [{ left: same('horse'), right: same('trots') }, { left: same('lamb'), right: same('leaps') }, { left: same('snake'), right: same('crawls') }, { left: same('monkey'), right: same('swings') }], why: bi('Each animal moves in its own way.', 'हर जानवर अपने ढंग से चलता है।') },
        { prompt: bi('Capital and small', 'capital और small'), pairs: [{ left: same('I'), right: same('i') }, { left: same('F'), right: same('f') }, { left: same('L'), right: same('l') }], why: bi('Each capital letter has a small letter.', 'हर capital अक्षर का एक small अक्षर होता है।') },
      ],
    },
    {
      id: 'c2-english-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('To hop like a ___.'), options: [same('frog'), same('fish'), same('bird')], answer: 0, why: bi('A frog hops.', 'मेंढक (frog) फुदकता है।') },
        { sentence: same('To swim like a ___.'), options: [same('fish'), same('cat'), same('horse')], answer: 0, why: bi('A fish swims.', 'मछली (fish) तैरती है।') },
        { sentence: same('To trot like a ___.'), options: [same('horse'), same('frog'), same('lamb')], answer: 0, why: bi('A horse trots.', 'घोड़ा (horse) दुलकी चलता है।') },
        { sentence: same('Monkeys ___ trees.'), options: [same('climb'), same('swim'), same('fly')], answer: 0, why: bi('Monkeys climb trees.', 'बंदर पेड़ों पर चढ़ते (climb) हैं।') },
        { sentence: same('___ is both a letter and a word.'), options: [same('I'), same('A'), same('B')], answer: 0, why: bi('I is a letter. I is also a word: me.', 'I एक अक्षर है और एक शब्द भी: "मैं"।') },
        { sentence: same('This is ___ igloo.'), options: [same('an'), same('a')], answer: 0, why: bi('igloo begins with i, so an.', 'igloo, i से शुरू होता है, इसलिए an।') },
      ],
    },
    {
      id: 'c2-english-ch3-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Lives in water or on land?', 'पानी में या ज़मीन पर?'), bins: [bi('water', 'पानी (water)'), bi('land', 'ज़मीन (land)')], items: [{ text: same('fish'), bin: 0 }, { text: same('octopus'), bin: 0 }, { text: same('starfish'), bin: 0 }, { text: same('horse'), bin: 1 }, { text: same('cat'), bin: 1 }, { text: same('lamb'), bin: 1 }], why: bi('Fish, octopus and starfish live in the sea.', 'मछली, ऑक्टोपस और तारामछली समुद्र में रहते हैं।') },
        { prompt: bi('Lives on trees or not?', 'पेड़ पर रहता है या नहीं?'), bins: [bi('on trees', 'पेड़ पर'), bi('not on trees', 'पेड़ पर नहीं')], items: [{ text: same('monkey'), bin: 0 }, { text: same('squirrel'), bin: 0 }, { text: same('fish'), bin: 1 }, { text: same('horse'), bin: 1 }], why: bi('Monkeys and squirrels live on trees.', 'बंदर और गिलहरी पेड़ों पर रहते हैं।') },
        { prompt: bi('a or an?', 'a या an?'), bins: [same('an'), same('a')], items: [{ text: same('inch'), bin: 0 }, { text: same('inkpot'), bin: 0 }, { text: same('igloo'), bin: 0 }, { text: same('pin'), bin: 1 }, { text: same('ring'), bin: 1 }, { text: same('ship'), bin: 1 }], why: bi('Words that begin with i take an.', 'i से शुरू होने वाले शब्दों से पहले an।') },
        { prompt: bi('Ends with in or ip?', 'अंत में in या ip?'), bins: [same('-in'), same('-ip')], items: [{ text: same('pin'), bin: 0 }, { text: same('bin'), bin: 0 }, { text: same('tin'), bin: 0 }, { text: same('ship'), bin: 1 }, { text: same('lip'), bin: 1 }, { text: same('dip'), bin: 1 }], why: bi('Look at the last two letters.', 'आख़िरी दो अक्षर देखो।') },
        { prompt: bi('Can it fly?', 'क्या यह उड़ सकता है?'), bins: [bi('flies', 'उड़ता है'), bi('does not fly', 'नहीं उड़ता')], items: [{ text: same('bird'), bin: 0 }, { text: same('butterfly'), bin: 0 }, { text: same('frog'), bin: 1 }, { text: same('lamb'), bin: 1 }, { text: same('snake'), bin: 1 }], why: bi('Birds and butterflies have wings.', 'चिड़िया और तितली के पंख होते हैं।') },
      ],
    },
    {
      id: 'c2-english-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('A lamb leaps.', 'A lamb leaps. (मेमना उछलता है।)'), isTrue: true, why: bi('To leap like a lamb.', 'मेमना उछलता (leap) है।') },
        { statement: bi('A frog flies.', 'A frog flies. (मेंढक उड़ता है।)'), isTrue: false, why: bi('A frog hops. A bird flies.', 'मेंढक फुदकता है। चिड़िया उड़ती है।') },
        { statement: bi('A horse trots.', 'A horse trots. (घोड़ा दुलकी चलता है।)'), isTrue: true, why: bi('To trot like a horse.', 'घोड़ा दुलकी चाल (trot) चलता है।') },
        { statement: bi('A snake swings.', 'A snake swings. (साँप झूलता है।)'), isTrue: false, why: bi('A snake crawls. A monkey swings.', 'साँप रेंगता है। बंदर झूलता है।') },
        { statement: bi('A monkey swings.', 'A monkey swings. (बंदर झूलता है।)'), isTrue: true, why: bi('A monkey swings from branches.', 'बंदर डालों से झूलता है।') },
        { statement: bi('The child in the poem can act like the animals.', 'The child can act like the animals. (बच्चा जानवरों जैसा कर सकता है।)'), isTrue: true, why: bi('I can act just like them all.', 'I can act just like them all: वह सब जैसा कर सकता है।') },
        { statement: bi('A fish climbs trees.', 'A fish climbs trees. (मछली पेड़ पर चढ़ती है।)'), isTrue: false, why: bi('A fish swims in water.', 'मछली पानी में तैरती है।') },
      ],
    },
    {
      id: 'c2-english-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The poem: which animal comes first?', 'कविता: पहले कौन-सा जानवर?'), items: [same('lamb'), same('cat'), same('frog'), same('fish')], why: bi('Lamb, cat, frog, fish, then horse and bird.', 'मेमना, बिल्ली, मेंढक, मछली, फिर घोड़ा और चिड़िया।') },
        { prompt: bi('Make the word fish', 'fish शब्द बनाओ'), items: [same('f'), same('i'), same('s'), same('h')], why: bi('f-i-s-h spells fish.', 'f-i-s-h से fish बनता है।') },
        { prompt: bi('Make the word frog', 'frog शब्द बनाओ'), items: [same('f'), same('r'), same('o'), same('g')], why: bi('f-r-o-g spells frog.', 'f-r-o-g से frog बनता है।') },
        { prompt: bi('Make the word ship', 'ship शब्द बनाओ'), items: [same('s'), same('h'), same('i'), same('p')], why: bi('s-h-i-p spells ship.', 's-h-i-p से ship बनता है।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('Monkeys'), same('climb'), same('trees.')], why: bi('Monkeys climb trees.', 'Monkeys climb trees. (बंदर पेड़ों पर चढ़ते हैं।)') },
      ],
    },
    {
      id: 'c2-english-ch3-i-quiz',
      kind: 'quiz',
      title: bi('What is it?', 'यह क्या है?'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('an igloo'), same('an inkpot'), same('a ship')], answer: 0, why: bi('An igloo is a house of ice.', 'igloo बर्फ़ का घर है।'), scene: one('igloo', 60) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a ring'), same('a pin'), same('a bin')], answer: 0, why: bi('A ring goes on a finger.', 'ring (अँगूठी) उँगली में पहनते हैं।'), scene: one('ring', 40) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a ship'), same('a fish'), same('a list')], answer: 0, why: bi('A ship sails on water.', 'ship (जहाज़) पानी पर चलता है।'), scene: one('ship', 60) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('an inkpot'), same('an igloo'), same('a bin')], answer: 0, why: bi('An inkpot holds ink.', 'inkpot (दवात) में स्याही होती है।'), scene: one('inkpot', 40) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a bin'), same('a pin'), same('a ring')], answer: 0, why: bi('We put waste in a bin.', 'bin (कूड़ेदान) में कचरा डालते हैं।'), scene: one('bin', 50) },
      ],
    },
  ],
};
