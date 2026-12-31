/**
 * Chapter games for Class 2 English (Mridang), chapter 5: Come Back Soon (जल्दी लौट आना).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class2/english/kit';

/** A quiz picture of one vehicle or thing. Land things stand on the ground; the rest float in the middle. */
const one = (word: string, size = 44) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size * 1.1], size, 0);
  });

const what = bi('What is this?', 'यह क्या है?');

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 5,
  topicId: 'class2.english.5',
  games: [
    {
      id: 'c2-english-ch5-vehicle-quiz',
      kind: 'quiz',
      title: bi('Which vehicle?', 'कौन-सी सवारी?'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('a bus'), same('a train'), same('a boat')], answer: 0, why: bi('A bus carries many people on the road.', 'bus सड़क पर बहुत लोगों को ले जाती है।'), scene: one('bus') },
        { question: what, options: [same('a train'), same('a truck'), same('a taxi')], answer: 0, why: bi('A train runs on rails.', 'train पटरी पर चलती है।'), scene: one('train') },
        { question: what, options: [same('a plane'), same('a car'), same('a raft')], answer: 0, why: bi('A plane flies in the sky.', 'plane आसमान में उड़ता है।'), scene: one('plane') },
        { question: what, options: [same('a rocket'), same('a helicopter'), same('a jeep')], answer: 0, why: bi('In the poem, a rocket goes to the moon.', 'कविता में rocket चाँद तक जाता है।'), scene: one('rocket', 40) },
        { question: what, options: [same('a boat'), same('a bus'), same('a cart')], answer: 0, why: bi('A boat goes on water.', 'boat पानी पर चलती है।'), scene: one('boat') },
        { question: what, options: [same('a helicopter'), same('a ship'), same('a tractor')], answer: 0, why: bi('A helicopter flies. It has a fan on top.', 'helicopter उड़ता है। उसके ऊपर पंखा होता है।'), scene: one('helicopter') },
      ],
    },
    {
      id: 'c2-english-ch5-sort',
      kind: 'sort',
      title: bi('Land, air or water?', 'ज़मीन, हवा या पानी?'),
      rounds: [
        { prompt: bi('Land or water?', 'ज़मीन या पानी?'), bins: [bi('land', 'ज़मीन (land)'), bi('water', 'पानी (water)')], items: [{ text: same('bus'), bin: 0 }, { text: same('car'), bin: 0 }, { text: same('jeep'), bin: 0 }, { text: same('ship'), bin: 1 }, { text: same('boat'), bin: 1 }, { text: same('yacht'), bin: 1 }], why: bi('Ships, boats and yachts go on water.', 'ship, boat और yacht पानी पर चलते हैं।') },
        { prompt: bi('Land or air?', 'ज़मीन या हवा?'), bins: [bi('land', 'ज़मीन (land)'), bi('air', 'हवा (air)')], items: [{ text: same('truck'), bin: 0 }, { text: same('tractor'), bin: 0 }, { text: same('bicycle'), bin: 0 }, { text: same('aeroplane'), bin: 1 }, { text: same('helicopter'), bin: 1 }], why: bi('Aeroplanes and helicopters fly in the air.', 'aeroplane और helicopter हवा में उड़ते हैं।') },
        { prompt: bi('Air or water?', 'हवा या पानी?'), bins: [bi('air', 'हवा (air)'), bi('water', 'पानी (water)')], items: [{ text: same('aeroplane'), bin: 0 }, { text: same('helicopter'), bin: 0 }, { text: same('rocket'), bin: 0 }, { text: same('raft'), bin: 1 }, { text: same('ship'), bin: 1 }, { text: same('boat'), bin: 1 }], why: bi('A raft floats on water. A rocket goes up into the sky.', 'raft पानी पर तैरता है। rocket आसमान में जाता है।') },
        { prompt: bi('Land or water?', 'ज़मीन या पानी?'), bins: [bi('land', 'ज़मीन (land)'), bi('water', 'पानी (water)')], items: [{ text: same('cart'), bin: 0 }, { text: same('taxi'), bin: 0 }, { text: same('train'), bin: 0 }, { text: same('raft'), bin: 1 }, { text: same('yacht'), bin: 1 }], why: bi('Carts, taxis and trains go on land.', 'cart, taxi और train ज़मीन पर चलते हैं।') },
        { prompt: bi('a or an?', 'a या an?'), bins: [same('an'), same('a')], items: [{ text: same('umbrella'), bin: 0 }, { text: same('aeroplane'), bin: 0 }, { text: same('truck'), bin: 1 }, { text: same('duck'), bin: 1 }, { text: same('bus'), bin: 1 }], why: bi('umbrella and aeroplane begin with a vowel, so an.', 'umbrella और aeroplane स्वर से शुरू होते हैं, इसलिए an।') },
      ],
    },
    {
      id: 'c2-english-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('Take a bus or take a ___.'), options: [same('train'), same('moon'), same('hut')], answer: 0, why: bi('A bus or a train, as in the poem.', 'कविता में: bus या train।') },
        { sentence: same('Take a ___ to the moon.'), options: [same('rocket'), same('cart'), same('boat')], answer: 0, why: bi('Only a rocket can go to the moon.', 'चाँद तक सिर्फ़ rocket जा सकता है।') },
        { sentence: same('Be sure to come back ___.'), options: [same('soon'), same('never'), same('late')], answer: 0, why: bi('Come back soon.', 'जल्दी (soon) लौट आना।') },
        { sentence: same('A boat goes on ___.'), options: [same('water'), same('a road'), same('rails')], answer: 0, why: bi('Boats float on water.', 'नाव पानी पर चलती है।') },
        { sentence: same('Maybe near or maybe ___.'), options: [same('far'), same('fast'), same('fun')], answer: 0, why: bi('near and far are opposites.', 'near और far उल्टे शब्द हैं।') },
        { sentence: same('This is ___ umbrella.'), options: [same('an'), same('a')], answer: 0, why: bi('umbrella begins with u, so an.', 'umbrella, u से शुरू होता है, इसलिए an।') },
      ],
    },
    {
      id: 'c2-english-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('A plane flies in the sky.', 'A plane flies in the sky. (हवाई जहाज़ आसमान में उड़ता है।)'), isTrue: true, why: bi('Planes fly.', 'हवाई जहाज़ उड़ता है।') },
        { statement: bi('A train goes on water.', 'A train goes on water. (रेल पानी पर चलती है।)'), isTrue: false, why: bi('A train runs on rails on land.', 'रेल ज़मीन पर पटरी पर चलती है।') },
        { statement: bi('The poem says: come back soon.', 'The poem says: come back soon. (कविता कहती है: जल्दी लौट आना।)'), isTrue: true, why: bi('Be sure to come back soon.', 'पक्का, जल्दी लौट आना (come back soon)।') },
        { statement: bi('A raft is a vehicle on land.', 'A raft goes on land. (बेड़ा ज़मीन पर चलता है।)'), isTrue: false, why: bi('A raft floats on water.', 'raft पानी पर तैरता है।') },
        { statement: bi('A tractor goes on land.', 'A tractor goes on land. (ट्रैक्टर ज़मीन पर चलता है।)'), isTrue: true, why: bi('Farmers drive tractors in fields.', 'किसान खेतों में ट्रैक्टर चलाते हैं।') },
        { statement: bi('A helicopter goes on water.', 'A helicopter goes on water. (हेलिकॉप्टर पानी पर चलता है।)'), isTrue: false, why: bi('A helicopter flies in the air.', 'हेलिकॉप्टर हवा में उड़ता है।') },
      ],
    },
    {
      id: 'c2-english-ch5-match',
      kind: 'match',
      title: bi('Where does it go?', 'यह कहाँ चलता है?'),
      rounds: [
        { pairs: [{ left: same('train'), right: same('rails') }, { left: same('boat'), right: same('water') }, { left: same('plane'), right: same('sky') }], why: bi('Each vehicle has its own path.', 'हर सवारी का अपना रास्ता है।') },
        { pairs: [{ left: same('rocket'), right: same('moon') }, { left: same('bus'), right: same('road') }, { left: same('ship'), right: same('sea') }], why: bi('A rocket goes to the moon.', 'rocket चाँद तक जाता है।') },
        { prompt: bi('Opposites', 'उल्टे शब्द'), pairs: [{ left: same('near'), right: same('far') }, { left: same('stop'), right: same('go') }, { left: same('sit'), right: same('stand') }], why: bi('near-far, stop-go, sit-stand.', 'पास-दूर, रुको-चलो, बैठो-खड़े हो।') },
        { prompt: bi('Word and action', 'शब्द और काम'), pairs: [{ left: same('jump'), right: bi('go up off the ground', 'ज़मीन से ऊपर कूदना') }, { left: same('run'), right: bi('move very fast', 'तेज़ दौड़ना') }, { left: same('sit'), right: bi('sit down', 'बैठ जाना') }], why: bi('Words from the action rhyme.', 'action rhyme के शब्द।') },
        { prompt: bi('Same ending', 'एक जैसा अंत'), pairs: [{ left: same('jug'), right: same('mug') }, { left: same('duck'), right: same('truck') }, { left: same('hut'), right: same('nut') }], why: bi('jug-mug end with ug; duck-truck with uck.', 'jug-mug में ug; duck-truck में uck।') },
      ],
    },
    {
      id: 'c2-english-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The poem: which comes first?', 'कविता: पहले कौन?'), items: [same('bus'), same('train'), same('boat'), same('plane')], why: bi('Bus, train, boat, plane; then taxi, car, rocket.', 'bus, train, boat, plane; फिर taxi, car, rocket।') },
        { prompt: bi('Action rhyme: in order', 'action rhyme: क्रम से'), items: [same('stop'), same('stand'), same('sit'), same('raise your hand')], why: bi('Stop, stand, sit, raise your hand; then jump, run.', 'stop, stand, sit, raise your hand; फिर jump, run।') },
        { prompt: bi('Make the word truck', 'truck शब्द बनाओ'), items: [same('t'), same('r'), same('u'), same('ck')], why: bi('t-r-u-ck spells truck.', 't-r-u-ck से truck बनता है।') },
        { prompt: bi('Make the word rocket', 'rocket शब्द बनाओ'), items: [same('r'), same('o'), same('ck'), same('et')], why: bi('r-o-ck-et spells rocket.', 'r-o-ck-et से rocket बनता है।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('Come'), same('back'), same('soon.')], why: bi('Come back soon.', 'Come back soon. (जल्दी लौट आना।)') },
      ],
    },
    {
      id: 'c2-english-ch5-u-quiz',
      kind: 'quiz',
      title: bi('Words with u', 'u वाले शब्द'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: what, options: [same('an umbrella'), same('a jug'), same('a rug')], answer: 0, why: bi('An umbrella keeps off the rain.', 'umbrella (छाता) बारिश से बचाता है।'), scene: one('umbrella', 40) },
        { question: what, options: [same('a truck'), same('a bus'), same('a duck')], answer: 0, why: bi('A truck carries goods.', 'truck सामान ढोता है।'), scene: one('truck') },
        { question: what, options: [same('a jug'), same('a mug'), same('a cup')], answer: 0, why: bi('A jug has a spout to pour.', 'jug में डालने के लिए टोंटी होती है।'), scene: one('jug', 36) },
        { question: what, options: [same('a rug'), same('a hut'), same('a bus')], answer: 0, why: bi('A rug is a small carpet.', 'rug एक छोटी दरी है।'), scene: one('rug', 40) },
        { question: what, options: [same('a hut'), same('a rug'), same('a truck')], answer: 0, why: bi('A hut is a small house.', 'hut (झोपड़ी) एक छोटा घर है।'), scene: one('hut', 40) },
        { question: what, options: [same('a mug'), same('a jug'), same('a duck')], answer: 0, why: bi('A mug has a handle. We drink from it.', 'mug में हैंडल होता है। उसमें पीते हैं।'), scene: one('mug', 36) },
      ],
    },
  ],
};
