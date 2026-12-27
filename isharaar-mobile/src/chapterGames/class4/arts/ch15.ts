/**
 * Chapter games for Class 4 Arts, chapter 15: My Dance Tells Stories (मेरा नृत्य कहानी कहता है). Book: Bansuri,
 * debu115.pdf / dhbu115.pdf. Game ids start with `c4-arts-ch15-`. Test: __tests__/chapterGames/class4/arts/ch15.test.ts.
 * The games test the animal game and its hastas, Guess My Secret Animal, the story of The Hunter and the Birds,
 * bird movements in groups and flight formations.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal } from '@/lineart/gen/figures';
import { hasta, HASTA, nth } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { ANIMAL_HASTAS, BIRD_GROUPS, FIRST_STEP_OF, FORMATIONS, MORAL, SECRET_STEPS, STORY, SYNC_BEATS } from '@/lineart/lessons/class4/arts/ch15';

const AH = ANIMAL_HASTAS;
const HASTA_NAMES = [nth(AH, 0).hasta, nth(AH, 1).hasta, nth(AH, 2).hasta];

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 15,
  topicId: 'class4.arts.15',
  games: [
    {
      id: 'c4-arts-ch15-quiz',
      kind: 'quiz',
      title: bi('Dance stories quiz', 'नृत्य कहानी प्रश्नोत्तरी'),
      intro: bi('Look and choose the best answer.', 'देखो और सबसे सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('All fingertips pressed together: which hasta shows a monkey’s hands?', 'सारी उँगलियों के सिरे मिले: कौन-सा हस्त बंदर के हाथ दिखाता है?'),
          options: HASTA_NAMES,
          answer: 2,
          why: bi('Mukula: the fingertips meet like a bud.', 'मुकुल: उँगलियों के सिरे कली की तरह मिलते हैं।'),
          scene: picture(d => hasta(d, [160, 120], 36, HASTA.mukula.fingers, HASTA.mukula.thumb, { at: 0 })),
        },
        {
          question: bi('Which hasta shows this elephant’s trunk?', 'कौन-सा हस्त इस हाथी की सूँड दिखाता है?'),
          options: HASTA_NAMES,
          answer: 1,
          why: bi('Simhamukha shows the trunk; Sarpasheersha shows the ears.', 'सिंहमुख सूँड दिखाता है; सर्पशीर्ष कान।'),
          scene: picture(d => animal(d, 'elephant', { at: [160, 200], scale: 1.6 })),
        },
        {
          question: bi('What did the hunter scatter to trap the pigeons?', 'कबूतरों को फँसाने के लिए शिकारी ने क्या बिखेरा?'),
          options: [bi('Rice', 'चावल'), bi('Flowers', 'फूल'), bi('Stones', 'पत्थर')],
          answer: 0,
          why: bi('The pigeons came down to eat the rice.', 'कबूतर चावल खाने नीचे आए।'),
        },
        {
          question: bi('Who cut the net and set the pigeons free?', 'जाल काटकर कबूतरों को किसने आज़ाद किया?'),
          options: [bi('The hunter', 'शिकारी'), bi('A mouse', 'एक चूहा'), bi('An elephant', 'एक हाथी')],
          answer: 1,
          why: bi('A mouse friend bit through the net.', 'एक चूहे दोस्त ने जाल कुतर दिया।'),
        },
        {
          question: bi('What does the story of the hunter and the birds teach?', 'शिकारी और पक्षियों की कहानी क्या सिखाती है?'),
          options: [MORAL, bi('Never eat rice', 'चावल कभी मत खाओ'), bi('Hunters are kind', 'शिकारी दयालु हैं')],
          answer: 0,
          why: bi('Together, the birds lifted a net none could lift alone.', 'मिलकर पक्षियों ने वह जाल उठाया जो अकेले कोई न उठा पाता।'),
        },
        {
          question: bi('Making formations is the first step of…', 'आकार बनाना किसका पहला कदम है?'),
          options: [FIRST_STEP_OF, bi('Singing', 'गाना'), bi('Drawing', 'चित्र बनाना')],
          answer: 0,
          why: bi('Choreography is planning the steps and shapes of a dance.', 'नृत्य-रचना यानी नृत्य के कदमों और आकारों की योजना।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch15-true-false',
      kind: 'true_false',
      title: bi('True or false: dance stories', 'सही या गलत: नृत्य कहानियाँ'),
      rounds: [
        {
          statement: bi('In the animal game you get plenty of time to think.', 'जानवरों के खेल में सोचने के लिए खूब समय मिलता है।'),
          isTrue: false,
          why: bi('You must be quick: move as soon as the card goes up.', 'जल्दी करनी है: कार्ड उठते ही चलो।'),
        },
        {
          statement: bi('In Guess My Secret Animal, you keep your animal a secret.', '“मेरा छिपा जानवर पहचानो” में जानवर छिपाकर रखते हैं।'),
          isTrue: true,
          why: bi('The others must guess it from your dance.', 'बाकी को तुम्हारे नृत्य से पहचानना है।'),
        },
        {
          statement: bi('The pigeons escaped by flying away one by one.', 'कबूतर एक-एक करके उड़कर बचे।'),
          isTrue: false,
          why: bi('They flew up all together, lifting the net.', 'वे सब एक साथ जाल उठाकर उड़े।'),
        },
        {
          statement: bi('Birds often fly in a V formation.', 'पक्षी अक्सर V आकार में उड़ते हैं।'),
          isTrue: true,
          why: bi('Many flocks fly in a V shape.', 'कई झुंड V आकार में उड़ते हैं।'),
        },
        {
          statement: bi(`A group moves in time on ${SYNC_BEATS} beats.`, `समूह ${SYNC_BEATS} मात्राओं पर एक साथ चलता है।`),
          isTrue: true,
          why: bi('Moving together on the count is called synchronising.', 'गिनती पर साथ चलना तालमेल कहलाता है।'),
        },
        {
          statement: bi('The Hunter and the Birds is a story from the Panchatantra.', '“शिकारी और पक्षी” पंचतंत्र की कहानी है।'),
          isTrue: true,
          why: bi('Like The Lion and the Hare, it comes from the Panchatantra.', '“शेर और खरगोश” की तरह यह भी पंचतंत्र से है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch15-match',
      kind: 'match',
      title: bi('Match it up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each part to its hasta.', 'हर अंग को उसके हस्त से मिलाओ।'),
          pairs: [
            { left: bi('Elephant ears', 'हाथी के कान'), right: nth(AH, 0).hasta },
            { left: bi('Elephant trunk', 'हाथी की सूँड'), right: nth(AH, 1).hasta },
            { left: bi('Monkey hands', 'बंदर के हाथ'), right: nth(AH, 2).hasta },
          ],
        },
        {
          prompt: bi('Match each group to its bird movement.', 'हर समूह को पक्षी की गति से मिलाओ।'),
          pairs: BIRD_GROUPS.map((b, k) => ({ left: bi(`Group ${k + 1}`, `समूह ${k + 1}`), right: b })),
        },
        {
          prompt: bi('Match each character to what it did.', 'हर पात्र को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('The hunter', 'शिकारी'), right: bi('Spread a net', 'जाल बिछाया') },
            { left: bi('The leader', 'मुखिया'), right: bi('Said fly together', 'मिलकर उड़ने को कहा') },
            { left: bi('The mouse', 'चूहा'), right: bi('Cut the net', 'जाल काटा') },
          ],
        },
        {
          prompt: bi('Match each formation to its shape.', 'हर आकार को उसकी बनावट से मिलाओ।'),
          pairs: [
            { left: nth(FORMATIONS, 0), right: bi('Two lines meeting at a point', 'एक नोक पर मिलती दो पंक्तियाँ') },
            { left: nth(FORMATIONS, 1), right: bi('A circle', 'एक घेरा') },
            { left: bi('A line', 'पंक्ति'), right: bi('Side by side', 'कंधे से कंधा') },
          ],
        },
        {
          prompt: bi('Match each animal to a movement.', 'हर जानवर को एक गति से मिलाओ।'),
          pairs: [
            { left: bi('Elephant', 'हाथी'), right: bi('Swing the trunk', 'सूँड झुलाना') },
            { left: bi('Monkey', 'बंदर'), right: bi('Jump and scratch', 'कूदना और खुजाना') },
            { left: bi('Pigeon', 'कबूतर'), right: bi('Flap and peck', 'फड़फड़ाना और चुगना') },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch15-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Put the story in order.', 'कहानी क्रम से लगाओ।'), items: [...STORY] },
        { prompt: bi('Put the secret animal game in order.', 'छिपे जानवर का खेल क्रम से लगाओ।'), items: [...SECRET_STEPS] },
        {
          prompt: bi('Put the animal game in order.', 'जानवरों का खेल क्रम से लगाओ।'),
          items: [bi('Stand in a circle', 'घेरे में खड़े हो'), bi('The teacher shows a card', 'शिक्षक कार्ड दिखाते हैं'), bi('Move like that animal', 'उस जानवर की तरह चलो')],
        },
        {
          prompt: bi('Put the bird dance in order.', 'पक्षी नृत्य क्रम से लगाओ।'),
          items: [bi('Make three groups', 'तीन समूह बनाओ'), bi('Each group does its move', 'हर समूह अपनी गति करे'), bi('Swap the moves', 'गतियाँ बदलो')],
        },
        {
          prompt: bi('Put the formation work in order.', 'आकार बनाने का काम क्रम से लगाओ।'),
          items: [bi('Form groups', 'समूह बनाओ'), bi('Stand in a shape', 'एक आकार में खड़े हो'), bi('Add a 4-beat rhythm', '4 मात्राओं की लय जोड़ो'), bi('Move in time together', 'साथ में समय पर चलो')],
        },
      ],
    },
    {
      id: 'c4-arts-ch15-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Helped the pigeons, or tried to catch them?', 'कबूतरों की मदद की, या पकड़ना चाहा?'),
          bins: [bi('Helped', 'मदद की'), bi('Tried to catch', 'पकड़ना चाहा')],
          items: [
            { text: bi('The mouse', 'चूहा'), bin: 0 },
            { text: bi('The leader', 'मुखिया'), bin: 0 },
            { text: bi('The hunter', 'शिकारी'), bin: 1 },
            { text: bi('The net', 'जाल'), bin: 1 },
            { text: bi('The rice trap', 'चावल का जाल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Elephant or monkey?', 'हाथी या बंदर?'),
          bins: [bi('Elephant', 'हाथी'), bi('Monkey', 'बंदर')],
          items: [
            { text: bi('Big ears', 'बड़े कान'), bin: 0 },
            { text: bi('Trunk', 'सूँड'), bin: 0 },
            { text: bi('Heavy steps', 'भारी कदम'), bin: 0 },
            { text: bi('Jumps about', 'उछल-कूद'), bin: 1 },
            { text: bi('Mukula hands', 'मुकुल हाथ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Bird movement or not?', 'पक्षी की गति है या नहीं?'),
          bins: [bi('Bird', 'पक्षी'), bi('Not a bird', 'पक्षी नहीं')],
          items: [
            { text: nth(BIRD_GROUPS, 0), bin: 0 },
            { text: nth(BIRD_GROUPS, 1), bin: 0 },
            { text: bi('Flap the wings', 'पंख फड़फड़ाना'), bin: 0 },
            { text: bi('Swing a trunk', 'सूँड झुलाना'), bin: 1 },
            { text: bi('Crouch like a lion', 'शेर की तरह दुबकना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Happened before or after the net fell?', 'जाल गिरने से पहले या बाद में?'),
          bins: [bi('Before', 'पहले'), bi('After', 'बाद में')],
          items: [
            { text: nth(STORY, 0), bin: 0 },
            { text: nth(STORY, 1), bin: 0 },
            { text: nth(STORY, 3), bin: 1 },
            { text: nth(STORY, 4), bin: 1 },
          ],
        },
        {
          prompt: bi('Working alone or working together?', 'अकेले काम या मिलकर काम?'),
          bins: [bi('Alone', 'अकेले'), bi('Together', 'मिलकर')],
          items: [
            { text: bi('Dance your secret animal', 'अपना छिपा जानवर नाचो'), bin: 0 },
            { text: bi('Make a V formation', 'V आकार बनाओ'), bin: 1 },
            { text: bi('Lift the net', 'जाल उठाओ'), bin: 1 },
            { text: bi('Move in time as a group', 'समूह में समय पर चलो'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch15-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Sarpasheersha hands show an elephant’s big ___.', 'सर्पशीर्ष हाथ हाथी के बड़े ___ दिखाते हैं।'),
          options: [bi('ears', 'कान'), bi('feet', 'पैर'), bi('eyes', 'आँखें')],
          answer: 0,
          why: bi('Flat hands beside the head flap like ears.', 'सिर के पास सपाट हाथ कानों जैसे हिलते हैं।'),
        },
        {
          sentence: bi('The pigeons lifted the net by flying ___.', 'कबूतरों ने ___ उड़कर जाल उठाया।'),
          options: [bi('together', 'मिलकर'), bi('alone', 'अकेले'), bi('backwards', 'उल्टा')],
          answer: 0,
          why: bi('Unity is strength.', 'एकता में बल है।'),
        },
        {
          sentence: bi('Group 2 flaps its wings as if ___ at grains.', 'समूह 2 पंख ऐसे फड़फड़ाता है जैसे दाने ___।'),
          options: [bi('pecking', 'चुग रहा हो'), bi('sleeping', 'सो रहा हो'), bi('swimming', 'तैर रहा हो')],
          answer: 0,
          why: bi('Group 1 flies, group 2 pecks, group 3 walks.', 'समूह 1 उड़ता, समूह 2 चुगता, समूह 3 चलता है।'),
        },
        {
          sentence: bi('One group stands in a ___ formation, like a flock.', 'एक समूह झुंड की तरह ___ आकार में खड़ा होता है।'),
          options: [same('V'), bi('square', 'चौकोर'), bi('star', 'तारा')],
          answer: 0,
          why: bi('Flocks often fly in a V; another group makes a round.', 'झुंड अक्सर V में उड़ते हैं; दूसरा समूह गोल बनाता है।'),
        },
        {
          sentence: bi('In the secret animal game, the others ___ the animal.', 'छिपे जानवर के खेल में बाकी जानवर का ___ लगाते हैं।'),
          options: [bi('guess', 'अनुमान'), bi('draw', 'चित्र'), bi('feed', 'खाना')],
          answer: 0,
          why: bi('They watch the dance and guess.', 'वे नृत्य देखकर अनुमान लगाते हैं।'),
        },
      ],
    },
  ],
};
