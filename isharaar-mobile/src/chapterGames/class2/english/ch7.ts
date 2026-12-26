/**
 * Chapter games for Class 2 English (Mridang), chapter 7: This is My Town (यह मेरा शहर है).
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

/** A thing `inner` either in or on a container `outer`. */
const inOn = (inner: string, outer: string, where: 'in' | 'on') =>
  picture(d => {
    ground(d, 200);
    pic(d, outer, [160, 150], 50, 0);
    pic(d, inner, [160, where === 'in' ? 130 : 84], where === 'in' ? 20 : 22, 0.4);
  });

const where = (thing: string) => bi(`Where is the ${thing}?`, `${thing} कहाँ है?`);

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 7,
  topicId: 'class2.english.7',
  games: [
    {
      id: 'c2-english-ch7-in-on',
      kind: 'quiz',
      title: bi('in or on?', 'in या on?'),
      intro: bi('Look at the picture. Is it in or on?', 'चित्र देखो। अंदर (in) है या ऊपर (on)?'),
      rounds: [
        { question: where('basket'), options: [same('on the bed'), same('in the bed')], answer: 0, why: bi('Basket on the bed.', 'टोकरी पलंग के ऊपर (on) है।'), scene: inOn('basket', 'bed', 'on') },
        { question: where('flower'), options: [same('in the basket'), same('on the basket')], answer: 0, why: bi('Flowers in a basket.', 'फूल टोकरी के अंदर (in) हैं।'), scene: inOn('flower', 'basket', 'in') },
        { question: where('ball'), options: [same('on the box'), same('in the box')], answer: 0, why: bi('It is on top of the box.', 'वह डिब्बे के ऊपर (on) है।'), scene: inOn('ball', 'box', 'on') },
        { question: where('apple'), options: [same('in the bowl'), same('on the bowl')], answer: 0, why: bi('It is inside the bowl.', 'वह कटोरे के अंदर (in) है।'), scene: inOn('apple', 'bowl', 'in') },
        { question: where('book'), options: [same('on the table'), same('in the table')], answer: 0, why: bi('It is on top of the table.', 'किताब मेज़ के ऊपर (on) है।'), scene: inOn('book', 'table', 'on') },
      ],
    },
    {
      id: 'c2-english-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('In my town, there are ___.'), options: [same('streets'), same('flowers'), same('beds')], answer: 0, why: bi('A town has streets.', 'शहर में गलियाँ (streets) होती हैं।') },
        { sentence: same('In my house, there are ___.'), options: [same('rooms'), same('towns'), same('streets')], answer: 0, why: bi('A house has rooms.', 'घर में कमरे (rooms) होते हैं।') },
        { sentence: same('The basket is ___ the bed.'), options: [same('on'), same('in')], answer: 0, why: bi('Basket on the bed.', 'टोकरी पलंग के ऊपर (on)।') },
        { sentence: same('Some flowers are ___ the basket.'), options: [same('in'), same('on')], answer: 0, why: bi('Flowers in a basket.', 'फूल टोकरी के अंदर (in)।') },
        { sentence: same('Change one letter in fan: f___n is a fish part.'), options: [same('i'), same('u'), same('o')], answer: 0, why: bi('fin: a fish swims with its fins.', 'fin: मछली fin से तैरती है।') },
        { sentence: same('My uncle is polishing his ___.'), options: [same('shoes'), same('shells'), same('shawl')], answer: 0, why: bi('We polish shoes.', 'जूतों (shoes) पर पॉलिश करते हैं।') },
      ],
    },
    {
      id: 'c2-english-ch7-order',
      kind: 'order',
      title: bi('Big to small', 'बड़े से छोटा'),
      rounds: [
        { prompt: bi('Biggest first', 'सबसे बड़ा पहले'), items: [same('town'), same('street'), same('house'), same('room')], why: bi('A town has streets, a street has houses, a house has rooms.', 'शहर में गलियाँ, गली में घर, घर में कमरे।') },
        { prompt: bi('Biggest first', 'सबसे बड़ा पहले'), items: [same('room'), same('bed'), same('basket'), same('flowers')], why: bi('Room, bed, basket, flowers.', 'कमरा, पलंग, टोकरी, फूल।') },
        { prompt: bi('Make a word: e b d', 'शब्द बनाओ: e b d'), items: [same('b'), same('e'), same('d')], why: bi('b-e-d: bed.', 'b-e-d: bed।') },
        { prompt: bi('Make a word: m o r o', 'शब्द बनाओ: m o r o'), items: [same('r'), same('oo'), same('m')], why: bi('r-oo-m: room.', 'r-oo-m: room।') },
        { prompt: bi('Make a word: w o t n', 'शब्द बनाओ: w o t n'), items: [same('t'), same('o'), same('w'), same('n')], why: bi('t-o-w-n: town.', 't-o-w-n: town।') },
      ],
    },
    {
      id: 'c2-english-ch7-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Change one letter', 'एक अक्षर बदला'), pairs: [{ left: same('fan'), right: same('fin') }, { left: same('wall'), right: same('well') }, { left: same('lane'), right: same('line') }], why: bi('Only one letter changes: a to i, a to e.', 'सिर्फ़ एक अक्षर बदलता है।') },
        { prompt: bi('Change one letter', 'एक अक्षर बदला'), pairs: [{ left: same('house'), right: same('mouse') }, { left: same('bed'), right: same('red') }, { left: same('town'), right: same('gown') }], why: bi('h to m, b to r, t to g.', 'h से m, b से r, t से g।') },
        { prompt: bi('What is inside?', 'अंदर क्या है?'), pairs: [{ left: same('town'), right: same('streets') }, { left: same('house'), right: same('rooms') }, { left: same('basket'), right: same('flowers') }], why: bi('Streets in the town, rooms in the house, flowers in the basket.', 'शहर में गलियाँ, घर में कमरे, टोकरी में फूल।') },
        { prompt: bi('Letters and word', 'अक्षर और शब्द'), pairs: [{ left: same('e b d'), right: same('bed') }, { left: same('m o r o'), right: same('room') }, { left: same('w o t n'), right: same('town') }], why: bi('Put the letters in order.', 'अक्षर क्रम से लगाओ।') },
        { prompt: bi('Where do you wear it?', 'इसे कहाँ पहनते हैं?'), pairs: [{ left: same('shoe'), right: bi('on the foot', 'पैर में') }, { left: same('shirt'), right: bi('on the body', 'शरीर पर') }, { left: same('shawl'), right: bi('over the shoulders', 'कंधों पर') }], why: bi('sh words: clothes we wear.', 'sh वाले शब्द: पहनने की चीज़ें।') },
      ],
    },
    {
      id: 'c2-english-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('sh or ch?', 'sh या ch?'), bins: [same('sh'), same('ch')], items: [{ text: same('shirt'), bin: 0 }, { text: same('shell'), bin: 0 }, { text: same('shoe'), bin: 0 }, { text: same('chair'), bin: 1 }, { text: same('chalk'), bin: 1 }, { text: same('chart'), bin: 1 }], why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('In a room or in a street?', 'कमरे में या गली में?'), bins: [bi('room', 'कमरा (room)'), bi('street', 'गली (street)')], items: [{ text: same('bed'), bin: 0 }, { text: same('basket'), bin: 0 }, { text: same('fan'), bin: 0 }, { text: same('houses'), bin: 1 }, { text: same('cars'), bin: 1 }, { text: same('shops'), bin: 1 }], why: bi('A bed is in a room; houses are in a street.', 'पलंग कमरे में; घर गली में।') },
        { prompt: bi('Has the letter e or not?', 'e है या नहीं?'), bins: [bi('has e', 'e है'), bi('no e', 'e नहीं')], items: [{ text: same('street'), bin: 0 }, { text: same('house'), bin: 0 }, { text: same('basket'), bin: 0 }, { text: same('town'), bin: 1 }, { text: same('train'), bin: 1 }], why: bi('t-o-w-n and t-r-a-i-n have no e.', 't-o-w-n और t-r-a-i-n में e नहीं है।') },
        { prompt: bi('Clothes or not?', 'कपड़े हैं या नहीं?'), bins: [bi('clothes', 'कपड़े'), bi('not clothes', 'कपड़े नहीं')], items: [{ text: same('shirt'), bin: 0 }, { text: same('shorts'), bin: 0 }, { text: same('shawl'), bin: 0 }, { text: same('shell'), bin: 1 }, { text: same('ship'), bin: 1 }], why: bi('A shell and a ship are not clothes.', 'shell और ship कपड़े नहीं हैं।') },
        { prompt: bi('in or on?', 'in या on?'), bins: [bi('in', 'अंदर (in)'), bi('on', 'ऊपर (on)')], items: [{ text: same('flowers / basket'), bin: 0 }, { text: same('bed / room'), bin: 0 }, { text: same('basket / bed'), bin: 1 }, { text: same('book / table'), bin: 1 }], why: bi('The flowers are in the basket. The basket is on the bed.', 'फूल टोकरी में; टोकरी पलंग पर।') },
      ],
    },
    {
      id: 'c2-english-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('There is a basket on the bed.', 'There is a basket on the bed. (पलंग पर टोकरी है।)'), isTrue: true, why: bi('Basket on the bed.', 'टोकरी पलंग पर है।') },
        { statement: bi('The bed is in the street.', 'The bed is in the street. (पलंग गली में है।)'), isTrue: false, why: bi('Bed in the room.', 'पलंग कमरे में है।') },
        { statement: bi('There are flowers in the basket.', 'Flowers are in the basket. (टोकरी में फूल हैं।)'), isTrue: true, why: bi('Flowers in a basket.', 'फूल टोकरी में हैं।') },
        { statement: bi('A street is in a house.', 'A street is in a house. (गली घर में है।)'), isTrue: false, why: bi('A house is in a street.', 'घर गली में होता है।') },
        { statement: bi('fan and fin differ by one letter.', 'fan and fin differ by one letter. (एक अक्षर का अंतर।)'), isTrue: true, why: bi('a changes to i.', 'a की जगह i।') },
        { statement: bi('shoe begins with ch.', 'shoe begins with ch. (shoe, ch से शुरू होता है।)'), isTrue: false, why: bi('shoe begins with sh.', 'shoe, sh से शुरू होता है।') },
      ],
    },
    {
      id: 'c2-english-ch7-sh-quiz',
      kind: 'quiz',
      title: bi('Words with sh', 'sh वाले शब्द'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a shirt'), same('a shell'), same('a shoe')], answer: 0, why: bi('A shirt has buttons.', 'shirt में बटन होते हैं।'), scene: one('shirt') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a shell'), same('a shawl'), same('a shirt')], answer: 0, why: bi('We find shells by the sea.', 'shell समुद्र किनारे मिलती है।'), scene: one('shell') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a shoe'), same('a ship'), same('a shell')], answer: 0, why: bi('We wear a shoe on the foot.', 'shoe पैर में पहनते हैं।'), scene: one('shoe') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('shorts'), same('a shirt'), same('a shawl')], answer: 0, why: bi('Shorts are short pants.', 'shorts छोटी पैंट है।'), scene: one('shorts') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a shawl'), same('shorts'), same('a shoe')], answer: 0, why: bi('A warm shawl goes over the shoulders.', 'गरम shawl कंधों पर ओढ़ते हैं।'), scene: one('shawl') },
      ],
    },
  ],
};
