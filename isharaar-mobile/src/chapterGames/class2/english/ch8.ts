/**
 * Chapter games for Class 2 English (Mridang), chapter 8: A Show of Clouds (बादलों का खेल).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground } from '@/lineart/gen/figures';
import { cloud, pic } from '@/lineart/gen/class2/english/kit';

/** A quiz picture of one thing. */
const one = (word: string, size = 40) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size * 1.1], size, 0);
  });

/** A cloud with a shape inside it. */
const inCloud = (shape: 'bear' | 'ship' | 'elephant') =>
  picture(d => {
    cloud(d, [160, 100], 220, { role: 'ink', stroke: 3 });
    if (shape === 'elephant') {
      animal(d, 'elephant', { at: [160, 136], scale: 1.6, start: 0.6, role: 'accent', far: 'accent' });
    } else {
      pic(d, shape, [160, 94], 40, 0.6, { role: 'accent' });
    }
  });

const what = bi('What is this?', 'यह क्या है?');
const shape = bi('What shape does the child see in this cloud?', 'बच्चे को इस बादल में क्या दिखता है?');

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 8,
  topicId: 'class2.english.8',
  games: [
    {
      id: 'c2-english-ch8-cloud-quiz',
      kind: 'quiz',
      title: bi('Shapes in the clouds', 'बादलों में आकार'),
      rounds: [
        { question: shape, options: [same('a big white bear'), same('a cat'), same('a truck')], answer: 0, why: bi('I see a big white bear, looking down at me.', 'एक बड़ा सफ़ेद भालू।'), scene: inCloud('bear') },
        { question: shape, options: [same('a ship sailing'), same('a bus'), same('a duck')], answer: 0, why: bi('A ship sailing on a white sea.', 'सफ़ेद समुद्र पर चलता जहाज़।'), scene: inCloud('ship') },
        { question: shape, options: [same('an elephant'), same('a horse'), same('a frog')], answer: 0, why: bi('An elephant waving its trunk.', 'सूँड हिलाता हाथी।'), scene: inCloud('elephant') },
        { question: bi('How is the child lying?', 'बच्चा कैसे लेटा है?'), options: [same('on my back'), same('on a bed'), same('in a tree')], answer: 0, why: bi('As I lie on my back, looking up at the sky.', 'पीठ के बल लेटकर, ऊपर आसमान देखते हुए।') },
        { question: bi('What does the elephant wave?', 'हाथी क्या हिलाता है?'), options: [same('its trunk'), same('its tail'), same('a flag')], answer: 0, why: bi('Waving its trunk at me.', 'अपनी सूँड (trunk) हिलाता है।') },
      ],
    },
    {
      id: 'c2-english-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Can a cloud be this colour?', 'क्या बादल इस रंग का हो सकता है?'), bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')], items: [{ text: same('white'), bin: 0 }, { text: same('grey'), bin: 0 }, { text: same('black'), bin: 0 }, { text: same('green'), bin: 1 }], why: bi('Clouds are white, grey or black; red at sunset.', 'बादल सफ़ेद, स्लेटी, काले; सूर्यास्त पर लाल।') },
        { prompt: bi('Day sky or night sky?', 'दिन का आसमान या रात का?'), bins: [bi('day', 'दिन (day)'), bi('night', 'रात (night)')], items: [{ text: same('sun'), bin: 0 }, { text: same('birds'), bin: 0 }, { text: same('rainbow'), bin: 0 }, { text: same('moon'), bin: 1 }, { text: same('stars'), bin: 1 }], why: bi('The sun shines by day; the moon and stars at night.', 'दिन में सूरज; रात में चाँद-तारे।') },
        { prompt: bi('Ends with ck or not?', 'अंत में ck है या नहीं?'), bins: [bi('ck', 'ck'), bi('no ck', 'ck नहीं')], items: [{ text: same('back'), bin: 0 }, { text: same('duck'), bin: 0 }, { text: same('tick'), bin: 0 }, { text: same('bear'), bin: 1 }, { text: same('sky'), bin: 1 }, { text: same('sea'), bin: 1 }], why: bi('back, duck and tick end with ck.', 'back, duck, tick के अंत में ck है।') },
        { prompt: bi('ack, ick or uck?', 'ack, ick या uck?'), bins: [same('-ack'), same('-uck')], items: [{ text: same('pack'), bin: 0 }, { text: same('rack'), bin: 0 }, { text: same('jack'), bin: 0 }, { text: same('truck'), bin: 1 }, { text: same('pluck'), bin: 1 }, { text: same('muck'), bin: 1 }], why: bi('Look at the letter before ck.', 'ck से पहले का अक्षर देखो।') },
        { prompt: bi('Up in the sky or down on the ground?', 'ऊपर आसमान में या नीचे ज़मीन पर?'), bins: [bi('up', 'ऊपर (up)'), bi('down', 'नीचे (down)')], items: [{ text: same('clouds'), bin: 0 }, { text: same('sun'), bin: 0 }, { text: same('kite'), bin: 0 }, { text: same('grass'), bin: 1 }, { text: same('ants'), bin: 1 }, { text: same('stones'), bin: 1 }], why: bi('Look up for clouds; look down for grass.', 'ऊपर बादल; नीचे घास।') },
      ],
    },
    {
      id: 'c2-english-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('As I lie on my ___, looking up at the sky.'), options: [same('back'), same('bed'), same('bag')], answer: 0, why: bi('On my back: lying face up.', 'पीठ के बल (on my back)।') },
        { sentence: same('I see a big white ___.'), options: [same('bear'), same('bus'), same('ball')], answer: 0, why: bi('A big white bear, looking down at me.', 'बड़ा सफ़ेद भालू।') },
        { sentence: same('I see a ship sailing on a white ___.'), options: [same('sea'), same('sky'), same('road')], answer: 0, why: bi('A ship sails on the sea.', 'जहाज़ समुद्र (sea) पर चलता है।') },
        { sentence: same('An elephant waving its ___ at me.'), options: [same('trunk'), same('wing'), same('hand')], answer: 0, why: bi('An elephant has a trunk.', 'हाथी की सूँड (trunk) होती है।') },
        { sentence: same('When I look up, I see the ___.'), options: [same('sky'), same('grass'), same('floor')], answer: 0, why: bi('The sky is up above.', 'आसमान ऊपर है।') },
        { sentence: same('At night I see the ___.'), options: [same('moon'), same('sun'), same('rainbow')], answer: 0, why: bi('The moon shines at night.', 'चाँद रात को चमकता है।') },
      ],
    },
    {
      id: 'c2-english-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child lies on the back to watch the clouds.', 'The child lies on the back. (बच्चा पीठ के बल लेटा है।)'), isTrue: true, why: bi('As I lie on my back.', 'पीठ के बल लेटकर।') },
        { statement: bi('The child sees a green cloud.', 'The child sees a green cloud. (बच्चे को हरा बादल दिखता है।)'), isTrue: false, why: bi('The bear is white; clouds are not green.', 'भालू सफ़ेद है; बादल हरे नहीं होते।') },
        { statement: bi('Clouds can be grey.', 'Clouds can be grey. (बादल स्लेटी हो सकते हैं।)'), isTrue: true, why: bi('Grey and black clouds often bring rain.', 'स्लेटी और काले बादल बारिश लाते हैं।') },
        { statement: bi('We see the sun at night.', 'We see the sun at night. (रात को सूरज दिखता है।)'), isTrue: false, why: bi('At night we see the moon and stars.', 'रात को चाँद-तारे दिखते हैं।') },
        { statement: bi('duck ends with ck.', 'duck ends with ck. (duck के अंत में ck है।)'), isTrue: true, why: bi('d-u-c-k.', 'd-u-c-k।') },
        { statement: bi('In the poem, the elephant waves its tail.', 'The elephant waves its tail. (हाथी पूँछ हिलाता है।)'), isTrue: false, why: bi('It waves its trunk.', 'वह सूँड हिलाता है।') },
      ],
    },
    {
      id: 'c2-english-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('What the child sees, in order', 'बच्चे ने क्रम से क्या देखा'), items: [same('a bear'), same('a ship'), same('an elephant')], why: bi('Bear, then ship, then elephant.', 'भालू, फिर जहाज़, फिर हाथी।') },
        { prompt: bi('Alphabet order', 'वर्णमाला का क्रम'), items: [same('A'), same('B'), same('C'), same('D')], why: bi('A B C D.', 'A B C D।') },
        { prompt: bi('Alphabet order', 'वर्णमाला का क्रम'), items: [same('E'), same('F'), same('G'), same('H')], why: bi('E F G H.', 'E F G H।') },
        { prompt: bi('Make the word truck', 'truck शब्द बनाओ'), items: [same('t'), same('r'), same('u'), same('ck')], why: bi('t-r-u-ck.', 't-r-u-ck।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('I'), same('look'), same('up'), same('at the sky.')], why: bi('I look up at the sky.', 'I look up at the sky. (मैं ऊपर आसमान देखता हूँ।)') },
      ],
    },
    {
      id: 'c2-english-ch8-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Day or night?', 'दिन या रात?'), pairs: [{ left: same('sun'), right: same('day') }, { left: same('moon'), right: same('night') }, { left: same('stars'), right: same('night sky') }], why: bi('The sun by day; the moon and stars by night.', 'दिन में सूरज; रात में चाँद-तारे।') },
        { prompt: bi('Opposites', 'उल्टे शब्द'), pairs: [{ left: same('up'), right: same('down') }, { left: same('open'), right: same('close') }, { left: same('day'), right: same('night') }], why: bi('look up / look down; open / close your eyes.', 'ऊपर-नीचे; खोलो-बंद करो।') },
        { prompt: bi('Cloud shape and what it does', 'आकार और उसका काम'), pairs: [{ left: same('bear'), right: same('looking down') }, { left: same('ship'), right: same('sailing') }, { left: same('elephant'), right: same('waving its trunk') }], why: bi('As in the poem.', 'जैसा कविता में है।') },
        { prompt: bi('Same ending', 'एक जैसा अंत'), pairs: [{ left: same('back'), right: same('pack') }, { left: same('pick'), right: same('tick') }, { left: same('duck'), right: same('truck') }], why: bi('ack, ick, uck.', 'ack, ick, uck।') },
        { prompt: bi('Capital and small', 'capital और small'), pairs: [{ left: same('A'), right: same('a') }, { left: same('E'), right: same('e') }, { left: same('H'), right: same('h') }], why: bi('Each capital has a small letter.', 'हर capital का एक small अक्षर।') },
      ],
    },
    {
      id: 'c2-english-ch8-sky-quiz',
      kind: 'quiz',
      title: bi('In the sky', 'आसमान में'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('a cloud'), same('a ship'), same('a bear')], answer: 0, why: bi('Clouds float in the sky.', 'बादल आसमान में तैरते हैं।'), scene: one('cloud', 36) },
        { question: what, options: [same('the moon'), same('the sun'), same('a star')], answer: 0, why: bi('We see the moon at night.', 'चाँद रात को दिखता है।'), scene: one('moon', 34) },
        { question: what, options: [same('a star'), same('the moon'), same('a cloud')], answer: 0, why: bi('Stars shine at night.', 'तारे रात को चमकते हैं।'), scene: one('star', 30) },
        { question: what, options: [same('a duck'), same('a bear'), same('a truck')], answer: 0, why: bi('d-u-c-k ends with ck.', 'd-u-c-k के अंत में ck।'), scene: one('duck') },
        { question: what, options: [same('a bear'), same('a duck'), same('an elephant')], answer: 0, why: bi('A bear has small round ears.', 'भालू के छोटे गोल कान होते हैं।'), scene: one('bear') },
      ],
    },
  ],
};
