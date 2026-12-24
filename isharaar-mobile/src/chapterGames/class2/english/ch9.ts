/**
 * Chapter games for Class 2 English (Mridang), chapter 9: My Name (मेरा नाम).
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

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 9,
  topicId: 'class2.english.9',
  games: [
    {
      id: 'c2-english-ch9-story-quiz',
      kind: 'quiz',
      title: bi('The story', 'कहानी'),
      rounds: [
        { question: bi('Who forgot his name?', 'कौन अपना नाम भूल गया?'), options: [same('the fly'), same('the ant'), same('the cow')], answer: 0, why: bi('A little fly forgot his name.', 'एक छोटी मक्खी अपना नाम भूल गई।'), scene: one('fly', 30) },
        { question: bi('Whom did the fly ask first?', 'मक्खी ने पहले किससे पूछा?'), options: [same('an ant'), same('a leaf'), same('the grass')], answer: 0, why: bi('First he asked an ant.', 'पहले उसने चींटी से पूछा।') },
        { question: bi('Where was the cow sleeping?', 'गाय कहाँ सो रही थी?'), options: [same('in the tree\'s shade'), same('on a bed'), same('in the water')], answer: 0, why: bi('The cow was sleeping in the shade of the tree.', 'गाय पेड़ की छाया में सो रही थी।') },
        { question: bi('What blew the leaf away?', 'पत्ते को किसने उड़ाया?'), options: [same('the wind'), same('the cow'), same('the fly')], answer: 0, why: bi('The wind blew and the leaf began to fly.', 'हवा चली और पत्ता उड़ने लगा।') },
        { question: bi('What is the fly\'s name?', 'मक्खी का नाम क्या है?'), options: [same('Fly'), same('Leaf'), same('Ant')], answer: 0, why: bi('My name is Fly!', 'मेरा नाम Fly है!') },
      ],
    },
    {
      id: 'c2-english-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Words to use: leaf, tree, grass, cow, fly.', 'इन शब्दों से भरो: leaf, tree, grass, cow, fly।'),
      rounds: [
        { sentence: same('The ant said, "You may ask the ___ I climb."'), options: [same('tree'), same('cow'), same('leaf')], answer: 0, why: bi('An ant climbs a tree.', 'चींटी पेड़ पर चढ़ती है।') },
        { sentence: same('The tree said, "Ask the ___ sleeping in my shade."'), options: [same('cow'), same('grass'), same('fly')], answer: 0, why: bi('The cow sleeps in the shade.', 'गाय छाया में सोती है।') },
        { sentence: same('The cow said, "You may ask the ___ I eat."'), options: [same('grass'), same('tree'), same('leaf')], answer: 0, why: bi('A cow eats grass.', 'गाय घास खाती है।') },
        { sentence: same('The grass said, "Ask the leaves ___ on me."'), options: [same('fallen'), same('sleeping'), same('climbing')], answer: 0, why: bi('Leaves fall from trees onto the grass.', 'पत्ते पेड़ से घास पर गिरते हैं।') },
        { sentence: same('Seeing the leaf ___, the fly remembered his name.'), options: [same('fly'), same('eat'), same('sleep')], answer: 0, why: bi('The leaf began to fly.', 'पत्ता उड़ने (fly) लगा।') },
        { sentence: same('A cat said to a cow, "Please ___ some milk."'), options: [same('give me'), same('eat'), same('fly')], answer: 0, why: bi('Please give me some milk.', 'कृपया मुझे दूध दो।') },
      ],
    },
    {
      id: 'c2-english-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Whom did the fly ask?', 'मक्खी ने किससे पूछा?'), items: [same('ant'), same('tree'), same('cow'), same('grass')], why: bi('ant, tree, cow, grass, then leaf.', 'चींटी, पेड़, गाय, घास, फिर पत्ता।') },
        { prompt: bi('What happened?', 'क्या हुआ?'), items: [same('The fly forgot.'), same('He asked.'), same('The wind blew.'), same('He remembered.')], why: bi('He forgot, asked, saw the leaf fly, remembered.', 'भूला, पूछा, पत्ता उड़ा, याद आया।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('My'), same('name'), same('is'), same('Fly!')], why: bi('My name is Fly!', 'मेरा नाम Fly है!') },
        { prompt: bi('Make the word blue', 'blue शब्द बनाओ'), items: [same('bl'), same('u'), same('e')], why: bi('bl-u-e.', 'bl-u-e।') },
        { prompt: bi('Make the word plate', 'plate शब्द बनाओ'), items: [same('pl'), same('a'), same('t'), same('e')], why: bi('pl-a-t-e.', 'pl-a-t-e।') },
      ],
    },
    {
      id: 'c2-english-ch9-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Animal and its sound word', 'जानवर और उसकी आवाज़ का शब्द'), pairs: [{ left: same('crow'), right: same('caw') }, { left: same('sparrow'), right: same('chirp') }, { left: same('lion'), right: same('roar') }], why: bi('A crow caws, a sparrow chirps, a lion roars.', 'कौआ caw, गौरैया chirp, शेर roar।') },
        { prompt: bi('Animal and its sound word', 'जानवर और उसकी आवाज़ का शब्द'), pairs: [{ left: same('cat'), right: same('meow') }, { left: same('bee'), right: same('buzz') }, { left: same('duck'), right: same('quack') }], why: bi('A cat meows, a bee buzzes, a duck quacks.', 'बिल्ली meow, मधुमक्खी buzz, बत्तख quack।') },
        { prompt: bi('Who said "Ask the..."?', 'किसने कहा "उससे पूछो..."?'), pairs: [{ left: same('ant'), right: same('the tree I climb') }, { left: same('cow'), right: same('the grass I eat') }, { left: same('grass'), right: same('the leaves on me') }], why: bi('Each one sent the fly on.', 'हर एक ने मक्खी को आगे भेजा।') },
        { prompt: bi('Opposites', 'उल्टे शब्द'), pairs: [{ left: same('remember'), right: same('forget') }, { left: same('little'), right: same('big') }, { left: same('give'), right: same('take') }], why: bi('remember / forget; little / big.', 'याद / भूलना; छोटा / बड़ा।') },
        { prompt: bi('Same start', 'एक जैसा शुरू'), pairs: [{ left: same('blue'), right: same('black') }, { left: same('plum'), right: same('plant') }, { left: same('fly'), right: same('flag') }], why: bi('bl, pl, fl.', 'bl, pl, fl।') },
      ],
    },
    {
      id: 'c2-english-ch9-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('bl or pl?', 'bl या pl?'), bins: [same('bl'), same('pl')], items: [{ text: same('blue'), bin: 0 }, { text: same('black'), bin: 0 }, { text: same('blanket'), bin: 0 }, { text: same('plum'), bin: 1 }, { text: same('plate'), bin: 1 }, { text: same('plant'), bin: 1 }], why: bi('Look at the first two letters.', 'पहले दो अक्षर देखो।') },
        { prompt: bi('bl or pl?', 'bl या pl?'), bins: [same('bl'), same('pl')], items: [{ text: same('block'), bin: 0 }, { text: same('blow'), bin: 0 }, { text: same('play'), bin: 1 }, { text: same('please'), bin: 1 }], why: bi('block, blow: bl. play, please: pl.', 'block, blow में bl; play, please में pl।') },
        { prompt: bi('Animal or plant?', 'जानवर या पौधा?'), bins: [bi('animal', 'जानवर (animal)'), bi('plant', 'पौधा (plant)')], items: [{ text: same('ant'), bin: 0 }, { text: same('cow'), bin: 0 }, { text: same('fly'), bin: 0 }, { text: same('tree'), bin: 1 }, { text: same('grass'), bin: 1 }, { text: same('leaf'), bin: 1 }], why: bi('Ants, cows and flies are animals; trees and grass are plants.', 'चींटी, गाय, मक्खी जानवर; पेड़, घास पौधे।') },
        { prompt: bi('Can it fly?', 'क्या यह उड़ सकता है?'), bins: [bi('can fly', 'उड़ सकता है'), bi('cannot fly', 'नहीं उड़ सकता')], items: [{ text: same('fly'), bin: 0 }, { text: same('crow'), bin: 0 }, { text: same('bee'), bin: 0 }, { text: same('cow'), bin: 1 }, { text: same('ant'), bin: 1 }, { text: same('cat'), bin: 1 }], why: bi('Flies, crows and bees have wings.', 'मक्खी, कौआ, मधुमक्खी के पंख होते हैं।') },
        { prompt: bi('Little or big?', 'छोटा या बड़ा?'), bins: [bi('little', 'छोटा (little)'), bi('big', 'बड़ा (big)')], items: [{ text: same('fly'), bin: 0 }, { text: same('ant'), bin: 0 }, { text: same('bee'), bin: 0 }, { text: same('cow'), bin: 1 }, { text: same('tree'), bin: 1 }, { text: same('lion'), bin: 1 }], why: bi('A fly is little; a cow is big.', 'मक्खी छोटी; गाय बड़ी।') },
      ],
    },
    {
      id: 'c2-english-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The fly forgot his name.', 'The fly forgot his name. (मक्खी अपना नाम भूल गई।)'), isTrue: true, why: bi('He could not remember it.', 'उसे याद नहीं आया।') },
        { statement: bi('The ant knew the fly\'s name.', 'The ant knew the name. (चींटी को नाम पता था।)'), isTrue: false, why: bi('The ant said: I don\'t know.', 'चींटी बोली: पता नहीं।') },
        { statement: bi('The cow eats grass.', 'The cow eats grass. (गाय घास खाती है।)'), isTrue: true, why: bi('Ask the grass I eat.', 'उस घास से पूछो जो मैं खाती हूँ।') },
        { statement: bi('The leaf told the fly his name.', 'The leaf told him. (पत्ते ने नाम बताया।)'), isTrue: false, why: bi('The wind blew first; seeing the leaf fly, he remembered.', 'हवा पहले चली; पत्ता उड़ता देखकर याद आया।') },
        { statement: bi('plum starts with pl.', 'plum starts with pl. (plum के शुरू में pl है।)'), isTrue: true, why: bi('p-l-u-m.', 'p-l-u-m।') },
        { statement: bi('A lion goes "buzz".', 'A lion goes buzz. (शेर buzz करता है।)'), isTrue: false, why: bi('A lion roars; a bee buzzes.', 'शेर roar; मधुमक्खी buzz।') },
      ],
    },
    {
      id: 'c2-english-ch9-picture-quiz',
      kind: 'quiz',
      title: bi('Name the picture', 'चित्र का नाम'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('a plum'), same('a plate'), same('a blanket')], answer: 0, why: bi('A plum is a small round fruit.', 'plum एक छोटा गोल फल है।'), scene: one('plum', 34) },
        { question: what, options: [same('a plate'), same('a plant'), same('a plum')], answer: 0, why: bi('We eat food from a plate.', 'हम प्लेट में खाना खाते हैं।'), scene: one('plate', 50) },
        { question: what, options: [same('a blanket'), same('a plate'), same('a leaf')], answer: 0, why: bi('A blanket keeps us warm.', 'कंबल हमें गर्म रखता है।'), scene: one('blanket', 50) },
        { question: what, options: [same('a bee'), same('a fly'), same('a crow')], answer: 0, why: bi('A bee has stripes; it buzzes.', 'मधुमक्खी पर धारियाँ होती हैं।'), scene: one('bee', 36) },
        { question: what, options: [same('a lion'), same('a cat'), same('a cow')], answer: 0, why: bi('A lion has a big mane; it roars.', 'शेर के बड़े बाल (mane) होते हैं।'), scene: one('lion', 40) },
      ],
    },
  ],
};
