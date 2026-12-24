/**
 * Chapter games for Class 2 English (Mridang), chapter 4: Seeing without Seeing (बिना देखे देखना).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class2/english/kit';

/** A quiz picture of one thing, centred above the ground. */
const one = (word: string, size = 40) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size * 1.2], size, 0);
  });

/** Onshangla with a scarf over her eyes, a thing held out to her. */
const game = (word: string) =>
  picture(d => {
    ground(d, 200);
    front(d, { at: [210, 200], pose: { arms: [[70, 20], [70, 20]], legs: [[4, 0], [4, 0]] }, look: 'girl', height: 105 });
    d.rect([195, 99], [225, 106], { role: 'accent', stroke: 3, fill: 'accent' });
    pic(d, word, [150, 110], 22, 0.4);
  });

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 4,
  topicId: 'class2.english.4',
  games: [
    {
      id: 'c2-english-ch4-story-quiz',
      kind: 'quiz',
      title: bi('The scarf game', 'scarf वाला खेल'),
      intro: bi('Onshangla cannot see. How does she find out?', 'ओनशांगला देख नहीं सकती। वह कैसे पता करती है?'),
      rounds: [
        { question: bi('Ava held this. How did Onshangla know it was a rose?', 'आवा के हाथ में यह था। ओनशांगला ने गुलाब कैसे पहचाना?'), options: [bi('She smelled it.', 'सूँघकर (smell)'), bi('She tasted it.', 'चखकर (taste)'), bi('She saw it.', 'देखकर (see)')], answer: 0, why: bi('She sniffed it: "It is a rose!"', 'उसने सूँघा: "यह गुलाब है!"'), scene: game('rose') },
        { question: bi('How did she know the glass had orange juice?', 'उसे कैसे पता चला कि गिलास में संतरे का जूस है?'), options: [bi('She tasted it.', 'चखकर (taste)'), bi('She smelled it.', 'सूँघकर (smell)'), bi('She saw it.', 'देखकर (see)')], answer: 0, why: bi('She tasted it: not water, orange juice.', 'उसने चखा: पानी नहीं, orange juice।'), scene: game('glass') },
        { question: bi('What did Ava shake next?', 'फिर आवा ने क्या हिलाया?'), options: [same('a small bell'), same('a glass'), same('a rose')], answer: 0, why: bi('Ava shook a small bell.', 'आवा ने एक छोटी घंटी (bell) हिलाई।'), scene: game('bell') },
        { question: bi('What did Ava tie over her eyes?', 'आवा ने उसकी आँखों पर क्या बाँधा?'), options: [same('a scarf'), same('a cap'), same('a rope')], answer: 0, why: bi('She tied a scarf over her eyes.', 'उसने आँखों पर scarf बाँधा।'), scene: one('scarf') },
        { question: bi('What does the new boy wear?', 'नया लड़का क्या पहनता है?'), options: [same('black glasses'), same('a helmet'), same('a frock')], answer: 0, why: bi('He wears black glasses. He cannot see.', 'वह काला चश्मा पहनता है। वह देख नहीं सकता।'), scene: one('glasses', 30) },
        { question: bi('What did Ava put on the table?', 'आवा ने मेज़ पर क्या रखा?'), options: [same('biscuits and milk'), same('rice and dal'), same('a rose')], answer: 0, why: bi('Ava placed biscuits and milk on the table.', 'आवा ने मेज़ पर biscuits और milk रखे।'), scene: one('biscuits', 30) },
      ],
    },
    {
      id: 'c2-english-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Words from the box: game, milk, quiet, boy, orange.', 'बॉक्स के शब्द: game, milk, quiet, boy, orange।'),
      rounds: [
        { sentence: same('Onshangla was very ___ one day.'), options: [same('quiet'), same('noisy'), same('angry')], answer: 0, why: bi('She came home quietly.', 'वह चुपचाप (quiet) घर आई।') },
        { sentence: same("A new ___ came to Onshangla's school."), options: [same('boy'), same('girl'), same('teacher')], answer: 0, why: bi('A new boy came. He cannot see.', 'एक नया लड़का (boy) आया।') },
        { sentence: same('Ava placed biscuits and ___ on the table.'), options: [same('milk'), same('water'), same('tea')], answer: 0, why: bi('Biscuits and milk.', 'biscuits और milk।') },
        { sentence: same('Ava played a new ___ with Onshangla.'), options: [same('game'), same('song'), same('drum')], answer: 0, why: bi('The scarf game.', 'scarf वाला नया खेल (game)।') },
        { sentence: same('"It is not water, it is ___ juice."'), options: [same('orange'), same('mango'), same('apple')], answer: 0, why: bi('She tasted orange juice.', 'उसने orange juice चखा।') },
        { sentence: same('This is ___ ox.'), options: [same('an'), same('a')], answer: 0, why: bi('ox begins with o, so an ox.', 'ox, o से शुरू होता है, इसलिए an ox।') },
      ],
    },
    {
      id: 'c2-english-ch4-eye-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Good or not good for our eyes?', 'आँखों के लिए अच्छा या नहीं?'), bins: [bi('good', 'अच्छा (good)'), bi('not good', 'अच्छा नहीं')], items: [{ text: same('sit straight'), bin: 0 }, { text: same('read in good light'), bin: 0 }, { text: same('eat carrots'), bin: 0 }, { text: same('sit close to the TV'), bin: 1 }, { text: same('stare at the sun'), bin: 1 }, { text: same('play long on mobile'), bin: 1 }], why: bi('Good light, carrots and sitting straight help our eyes.', 'अच्छी रोशनी, गाजर और सीधे बैठना आँखों के लिए अच्छे हैं।') },
        { prompt: bi('Find out by smell or by taste?', 'सूँघकर या चखकर पहचानें?'), bins: [bi('smell', 'सूँघकर (smell)'), bi('taste', 'चखकर (taste)')], items: [{ text: same('rose'), bin: 0 }, { text: same('jasmine'), bin: 0 }, { text: same('sugar'), bin: 1 }, { text: same('orange juice'), bin: 1 }, { text: same('salt'), bin: 1 }], why: bi('Flowers have a smell. Sugar and juice have a taste.', 'फूलों की खुशबू होती है। चीनी और जूस का स्वाद।') },
        { prompt: bi('a or an?', 'a या an?'), bins: [same('an'), same('a')], items: [{ text: same('ox'), bin: 0 }, { text: same('otter'), bin: 0 }, { text: same('orange'), bin: 0 }, { text: same('fox'), bin: 1 }, { text: same('dot'), bin: 1 }, { text: same('top'), bin: 1 }], why: bi('Words that begin with o take an.', 'o से शुरू होने वाले शब्दों से पहले an।') },
        { prompt: bi('Ends with ock or ot?', 'अंत में ock या ot?'), bins: [same('-ock'), same('-ot')], items: [{ text: same('clock'), bin: 0 }, { text: same('lock'), bin: 0 }, { text: same('frock'), bin: 0 }, { text: same('dot'), bin: 1 }, { text: same('pot'), bin: 1 }, { text: same('hot'), bin: 1 }], why: bi('Look at the last letters.', 'आख़िरी अक्षर देखो।') },
        { prompt: bi('Soft or hard?', 'मुलायम या सख़्त?'), bins: [bi('soft', 'मुलायम (soft)'), bi('hard', 'सख़्त (hard)')], items: [{ text: same('rose'), bin: 0 }, { text: same('scarf'), bin: 0 }, { text: same('cotton'), bin: 0 }, { text: same('glass'), bin: 1 }, { text: same('bell'), bin: 1 }, { text: same('stone'), bin: 1 }], why: bi('Onshangla touched the rose: something soft.', 'ओनशांगला ने गुलाब छुआ: कुछ मुलायम।') },
      ],
    },
    {
      id: 'c2-english-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Onshangla was very quiet that day.', 'Onshangla was very quiet. (ओनशांगला बहुत चुप थी।)'), isTrue: true, why: bi('She opened the door quietly.', 'उसने चुपचाप दरवाज़ा खोला।') },
        { statement: bi('The new boy cannot see.', 'The new boy cannot see. (नया लड़का देख नहीं सकता।)'), isTrue: true, why: bi('He wears black glasses. He cannot see.', 'वह काला चश्मा पहनता है।') },
        { statement: bi('The flower was a lotus.', 'The flower was a lotus. (फूल कमल था।)'), isTrue: false, why: bi('It was a rose.', 'वह गुलाब (rose) था।') },
        { statement: bi('The glass had water.', 'The glass had water. (गिलास में पानी था।)'), isTrue: false, why: bi('It was orange juice.', 'उसमें orange juice था।') },
        { statement: bi('It is good to stare at the sun.', 'Stare at the sun. (सूरज को घूरना अच्छा है।)'), isTrue: false, why: bi('Never stare at the sun. It hurts the eyes.', 'सूरज को कभी मत घूरो।') },
        { statement: bi('Eating carrots is good for our eyes.', 'Eat carrots. (गाजर खाना आँखों के लिए अच्छा है।)'), isTrue: true, why: bi('Carrots and vegetables are good for eyes.', 'गाजर और सब्ज़ियाँ आँखों के लिए अच्छी हैं।') },
        { statement: bi('Ava is the teacher.', 'Ava is the teacher. (आवा टीचर है।)'), isTrue: false, why: bi("Ava is Onshangla's mother.", 'आवा ओनशांगला की माँ है।') },
      ],
    },
    {
      id: 'c2-english-ch4-meanings',
      kind: 'match',
      title: bi('Words and meanings', 'शब्द और अर्थ'),
      intro: bi('Match the new word with its meaning.', 'नए शब्द को उसके अर्थ से मिलाओ।'),
      rounds: [
        { pairs: [{ left: same('quiet'), right: bi('silent', 'चुप') }, { left: same('sniff'), right: bi('smell', 'सूँघना') }, { left: same('remove'), right: bi('take off', 'हटाना') }], why: bi('New words from the story.', 'कहानी के नए शब्द।') },
        { pairs: [{ left: same('joy'), right: bi('happiness', 'खुशी') }, { left: same('blink'), right: bi('shut and open eyes', 'पलक झपकाना') }, { left: same('front'), right: bi('ahead', 'आगे') }], why: bi('"with joy" means happily.', '"with joy" यानी खुशी से।') },
        { prompt: bi('Thing and how she found it', 'चीज़ और पहचानने का तरीका'), pairs: [{ left: same('rose'), right: same('smell') }, { left: same('orange juice'), right: same('taste') }, { left: same('soft flower'), right: same('touch') }], why: bi('Touch, smell and taste helped her.', 'छूना, सूँघना और चखना काम आए।') },
        { prompt: bi('Body part and what it does', 'अंग और उसका काम'), pairs: [{ left: same('eyes'), right: same('see') }, { left: same('nose'), right: same('smell') }, { left: same('tongue'), right: same('taste') }, { left: same('hand'), right: same('touch') }], why: bi('We find out things with all of these.', 'इन सबसे हम चीज़ें जानते हैं।') },
        { prompt: bi('Opposites', 'उल्टे शब्द'), pairs: [{ left: same('up'), right: same('down') }, { left: same('right'), right: same('left') }, { left: same('quiet'), right: same('noisy') }], why: bi('Up and down, right and left, quiet and noisy: opposites.', 'ऊपर-नीचे, दाएँ-बाएँ।') },
      ],
    },
    {
      id: 'c2-english-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The story, from the start', 'कहानी, शुरू से'), items: [same('Onshangla came home.'), same('She told Ava about the boy.'), same('She had biscuits and milk.'), same('Ava tied a scarf.')], why: bi('Home, the new boy, the snack, then the game.', 'घर, नया लड़का, नाश्ता, फिर खेल।') },
        { prompt: bi('The game, in order', 'खेल, क्रम से'), items: [same('a rose'), same('a bell'), same('a glass of juice'), same('"I see you!"')], why: bi('Rose, bell, orange juice, then the scarf came off.', 'गुलाब, घंटी, जूस, फिर scarf हटा।') },
        { prompt: bi('Make the word clock', 'clock शब्द बनाओ'), items: [same('c'), same('l'), same('o'), same('ck')], why: bi('c-l-o-ck spells clock.', 'c-l-o-ck से clock बनता है।') },
        { prompt: bi('Make the word frock', 'frock शब्द बनाओ'), items: [same('f'), same('r'), same('o'), same('ck')], why: bi('f-r-o-ck spells frock.', 'f-r-o-ck से frock बनता है।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('I'), same('see'), same('you!')], why: bi('"I see you!" said Onshangla.', '"I see you!" ओनशांगला ने कहा।') },
      ],
    },
    {
      id: 'c2-english-ch4-o-quiz',
      kind: 'quiz',
      title: bi('What is it?', 'यह क्या है?'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('an orange'), same('an otter'), same('a top')], answer: 0, why: bi('An orange is a fruit.', 'orange (संतरा) एक फल है।'), scene: one('orange') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a clock'), same('a lock'), same('a dot')], answer: 0, why: bi('A clock shows the time.', 'clock (घड़ी) समय बताती है।'), scene: one('clock') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a frock'), same('a fox'), same('a clock')], answer: 0, why: bi('A frock is a dress.', 'frock एक पोशाक है।'), scene: one('frock') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a fox'), same('an ox'), same('an otter')], answer: 0, why: bi('A fox has a long bushy tail.', 'fox (लोमड़ी) की पूँछ घनी होती है।'), scene: one('fox', 36) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a top'), same('a lock'), same('a frock')], answer: 0, why: bi('A top spins.', 'top (लट्टू) घूमता है।'), scene: one('top') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a lock'), same('a clock'), same('a top')], answer: 0, why: bi('A lock keeps a door shut.', 'lock (ताला) दरवाज़ा बंद रखता है।'), scene: one('lock') },
      ],
    },
  ],
};
