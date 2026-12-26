/**
 * Chapter games for Class 3 Arts, chapter 14: Dance with Nature (प्रकृति के साथ नृत्य). Book: Bansuri – I, cebu114.pdf / chbu114.pdf.
 * Game ids start with `c3-arts-ch14-`. Test: __tests__/chapterGames/class3/arts/ch14.test.ts.
 * The games test copying animals and nature, the peacock dance, the seasons story and solo, duet and group dances.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { peacock, rainLines, roundArrow, windLines } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { ANIMAL_MOVES, PEACOCK_BEATS, PEACOCK_MOVES, PERFORM, SEASON_MOVES } from '@/lineart/lessons/class3/arts/ch14';

const [SUMMER, WINTER, MONSOON, SPRING] = SEASON_MOVES;
const { elephant: ELEPHANT, monkey: MONKEY, butterfly: BUTTERFLY } = ANIMAL_MOVES;
const PEACOCK = bi('Peacock', 'मोर');
const SEASONS = [SUMMER.season, WINTER.season, MONSOON.season, SPRING.season];

/** A dancer in a pose with the sign of a season around them. */
const seasonScene = (pose: FrontPose, extra: Parameters<typeof picture>[0]) =>
  picture(d => {
    ground(d);
    extra(d);
    front(d, { at: [160, 196], pose, look: 'girl', height: 140, start: 0.4 });
  });

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 14,
  topicId: 'class3.arts.14',
  games: [
    {
      id: 'c3-arts-ch14-season-quiz',
      kind: 'quiz',
      title: bi('Which season is the dance?', 'नृत्य कौन-सी ऋतु का है?'),
      intro: bi('Look at the dancer and what is around. Choose the season.', 'नर्तक और आस-पास देखो। ऋतु चुनो।'),
      rounds: [
        {
          question: bi('Which season does this dance show?', 'यह नृत्य कौन-सी ऋतु दिखाता है?'),
          options: [WINTER.season, SUMMER.season, MONSOON.season],
          answer: 1,
          why: bi('The sun and a big circle of the arms show summer.', 'सूर्य और हाथों का बड़ा घेरा गर्मी दिखाते हैं।'),
          scene: seasonScene({ arms: [[160, 0], [160, 0]], legs: [[3, 0], [3, 0]] }, d => {
            thing(d, 'sun', { at: [270, 50], size: 24 });
            roundArrow(d, [160, 80], 64, { at: 0.8 });
          }),
        },
        {
          question: bi('Which season does this dance show?', 'यह नृत्य कौन-सी ऋतु दिखाता है?'),
          options: [SPRING.season, MONSOON.season, WINTER.season],
          answer: 2,
          why: bi('Cold wind blows, and the hands swing to one side.', 'ठंडी हवा चलती है और हाथ एक ओर घूमते हैं।'),
          scene: seasonScene({ arms: [[85, 10], [-40, -40]], legs: [[6, 0], [6, 0]], tilt: -4 }, d => windLines(d, 20, 50, 80, { at: 0.2 })),
        },
        {
          question: bi('Which season does this dance show?', 'यह नृत्य कौन-सी ऋतु दिखाता है?'),
          options: [MONSOON.season, SUMMER.season, SPRING.season],
          answer: 0,
          why: bi('Rain falls, and the dancer takes big steps and spins.', 'बारिश हो रही है और नर्तक बड़े कदम लेकर घूमता है।'),
          scene: seasonScene({ arms: [[120, -10], [70, 20]], legs: [[26, 0], [26, 0]], hipY: 54 }, d => {
            thing(d, 'cloud', { at: [80, 36], size: 28 });
            rainLines(d, 30, 60, 300, 160, { at: 0.2 });
          }),
        },
        {
          question: bi('Which season does this dance show?', 'यह नृत्य कौन-सी ऋतु दिखाता है?'),
          options: [WINTER.season, SPRING.season, SUMMER.season],
          answer: 1,
          why: bi('Throwing colour for Holi shows spring.', 'होली का रंग फेंकना वसंत दिखाता है।'),
          scene: seasonScene({ arms: [[14, 4], [130, -30]], legs: [[4, 0], [14, -10]] }, d => {
            for (let i = 0; i < 12; i++) d.circle([206 + (i % 4) * 9, 60 + Math.floor(i / 4) * 9], 3, { fill: 'accent', fillOpacity: 0.6, noStroke: true, at: 0.8 + i * 0.05 });
            thing(d, 'flower', { at: [40, 196], size: 18 });
            thing(d, 'flower', { at: [280, 196], size: 18 });
          }),
        },
        {
          question: bi('Which animal is this? Copy its walk.', 'यह कौन-सा पशु है? उसकी चाल की नकल करो।'),
          options: [MONKEY.name, BUTTERFLY.name, ELEPHANT.name],
          answer: 2,
          why: bi('An elephant walks with slow, heavy, long steps.', 'हाथी धीमे, भारी, लंबे कदमों से चलता है।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'elephant', { at: [160, 196], scale: 2.6 });
          }),
        },
        {
          question: bi('Which bird spreads its tail like a fan?', 'कौन-सा पक्षी पूँछ पंखे की तरह फैलाता है?'),
          options: [PEACOCK, BUTTERFLY.name, ELEPHANT.name],
          answer: 0,
          why: bi('The peacock spreads its tail feathers and dances.', 'मोर अपने पंख फैलाकर नाचता है।'),
          scene: picture(d => {
            ground(d);
            peacock(d, [170, 196], 170, { fan: true });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: dance with nature', 'सही या गलत: प्रकृति के साथ नृत्य'),
      rounds: [
        { statement: bi('Nature has its own dance, like trees swaying in the wind.', 'प्रकृति का अपना नृत्य है, जैसे हवा में झूमते पेड़।'), isTrue: true, why: bi('Trees, flowers, birds and animals all move in their own way.', 'पेड़, फूल, पक्षी और पशु सब अपने ढंग से चलते हैं।') },
        { statement: bi('An elephant walks with tiny, quick steps.', 'हाथी छोटे, तेज़ कदमों से चलता है।'), isTrue: false, why: bi('Its steps are slow, heavy and long.', 'उसके कदम धीमे, भारी और लंबे होते हैं।') },
        { statement: bi('In the peacock dance you walk on your toes.', 'मोर नृत्य में अँगूठों के बल चलते हैं।'), isTrue: true, why: bi('Head front and back, hands spread, walk on the toes.', 'सिर आगे-पीछे, हाथ फैले, अँगूठों के बल चलना।') },
        { statement: bi('Winter wind is shown with big spins.', 'सर्दी की हवा बड़े घुमाव से दिखाते हैं।'), isTrue: false, why: bi('Winter wind: hands swing side to side. Spins are for the monsoon storm.', 'सर्दी की हवा: हाथ अगल-बगल। घूमना बरसात के तूफ़ान के लिए है।') },
        { statement: bi('A duet is a dance by two people.', 'जोड़ी नृत्य दो लोगों का नृत्य है।'), isTrue: true, why: bi('Solo is one, duet is two, a group is many.', 'अकेले एक, जोड़ी दो, समूह कई।') },
        { statement: bi('Most folk dances are done alone.', 'अधिकतर लोक नृत्य अकेले किए जाते हैं।'), isTrue: false, why: bi('Most folk dances are done in a group, by everyone together.', 'अधिकतर लोक नृत्य समूह में, सब मिलकर करते हैं।') },
      ],
    },
    {
      id: 'c3-arts-ch14-match',
      kind: 'match',
      title: bi('Match nature and moves', 'प्रकृति और चाल मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the season to the part of nature that shows it.', 'ऋतु को उसे दिखाने वाली प्रकृति से मिलाओ।'),
          pairs: SEASON_MOVES.map(s => ({ left: s.season, right: s.nature })),
          why: bi('Sun for summer, wind for winter, rain for the monsoon, Holi for spring.', 'गर्मी के लिए सूर्य, सर्दी के लिए हवा, बरसात के लिए बारिश, वसंत के लिए होली।'),
        },
        {
          prompt: bi('Match the season to its dance move.', 'ऋतु को उसकी नृत्य चाल से मिलाओ।'),
          pairs: SEASON_MOVES.map(s => ({ left: s.season, right: s.move })),
          why: bi('Each season moves in its own way.', 'हर ऋतु अपने ढंग से चलती है।'),
        },
        {
          prompt: bi('Match the animal to how it moves.', 'पशु को उसकी चाल से मिलाओ।'),
          pairs: [
            { left: ELEPHANT.name, right: ELEPHANT.move },
            { left: MONKEY.name, right: MONKEY.move },
            { left: BUTTERFLY.name, right: BUTTERFLY.move },
          ],
          why: bi('Watch each animal, then copy it with your body.', 'हर पशु को देखो, फिर शरीर से नकल करो।'),
        },
        {
          prompt: bi('Match the body part to its peacock move.', 'अंग को मोर की चाल से मिलाओ।'),
          pairs: [
            { left: bi('Head', 'सिर'), right: bi('Front and back', 'आगे-पीछे') },
            { left: bi('Hands', 'हाथ'), right: bi('Spread out wide', 'चौड़े फैले') },
            { left: bi('Feet', 'पैर'), right: bi('On the toes', 'अँगूठों के बल') },
          ],
          why: bi(`The peacock dance uses large and tiny parts, in ${PEACOCK_BEATS} beats.`, `मोर नृत्य में बड़े और छोटे अंग, ${PEACOCK_BEATS} मात्रा में।`),
        },
        {
          prompt: bi('Match the dance to how many dance it.', 'नृत्य को नाचने वालों की संख्या से मिलाओ।'),
          pairs: [
            { left: PERFORM.solo.name, right: bi('One dancer', 'एक नर्तक') },
            { left: PERFORM.duet.name, right: bi('Two dancers', 'दो नर्तक') },
            { left: PERFORM.group.name, right: bi('Many dancers', 'कई नर्तक') },
          ],
          why: bi('A regional dance can be solo, duet or group.', 'स्थानीय नृत्य अकेले, जोड़ी या समूह में हो सकता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch14-sort',
      kind: 'sort',
      title: bi('Sort the moves', 'चालें छाँटो'),
      rounds: [
        {
          prompt: bi('Is it part of the peacock dance?', 'क्या यह मोर नृत्य का हिस्सा है?'),
          bins: [bi('Peacock move', 'मोर की चाल'), bi('Not peacock', 'मोर की नहीं')],
          items: [
            { text: PEACOCK_MOVES[0], bin: 0 },
            { text: bi('Scratch your head', 'सिर खुजाओ'), bin: 1 },
            { text: PEACOCK_MOVES[1], bin: 0 },
            { text: bi('Big heavy steps', 'बड़े भारी कदम'), bin: 1 },
            { text: PEACOCK_MOVES[2], bin: 0 },
          ],
          why: bi('The peacock: head front and back, hands spread, on the toes.', 'मोर: सिर आगे-पीछे, हाथ फैले, अँगूठों के बल।'),
        },
        {
          prompt: bi('Is the move slow and heavy, or light and quick?', 'चाल धीमी और भारी है या हल्की और तेज़?'),
          bins: [bi('Slow and heavy', 'धीमी, भारी'), bi('Light and quick', 'हल्की, तेज़')],
          items: [
            { text: bi('Elephant walk', 'हाथी की चाल'), bin: 0 },
            { text: bi('Butterfly wings', 'तितली के पंख'), bin: 1 },
            { text: bi('Tired summer body', 'गर्मी में थका शरीर'), bin: 0 },
            { text: bi('Monkey jumps', 'बंदर की उछल'), bin: 1 },
          ],
          why: bi('Big, tired or heavy things move slowly; small, light things move quickly.', 'बड़ी, थकी या भारी चीज़ें धीरे चलती हैं; छोटी, हल्की चीज़ें तेज़।'),
        },
        {
          prompt: bi('Hot weather or cold weather?', 'गरम मौसम या ठंडा मौसम?'),
          bins: [bi('Summer', 'गर्मी'), bi('Winter', 'सर्दी')],
          items: [
            { text: bi('The sun', 'सूर्य'), bin: 0 },
            { text: bi('Cold wind', 'ठंडी हवा'), bin: 1 },
            { text: bi('A tired, hot body', 'थका, गरम शरीर'), bin: 0 },
            { text: bi('Hands swing side to side', 'हाथ अगल-बगल'), bin: 1 },
          ],
          why: bi('Summer is the sun and a tired body; winter is wind and swinging hands.', 'गर्मी में सूर्य और थका शरीर; सर्दी में हवा और झूलते हाथ।'),
        },
        {
          prompt: bi('One dancer, or more than one?', 'एक नर्तक या एक से ज़्यादा?'),
          bins: [bi('One', 'एक'), bi('More than one', 'एक से ज़्यादा')],
          items: [
            { text: PERFORM.solo.name, bin: 0 },
            { text: PERFORM.duet.name, bin: 1 },
            { text: PERFORM.group.name, bin: 1 },
            { text: bi('Most folk dances', 'अधिकतर लोक नृत्य'), bin: 1 },
          ],
          why: bi('Only a solo has one dancer. Folk dances are mostly in groups.', 'केवल अकेले नृत्य में एक नर्तक होता है। लोक नृत्य ज़्यादातर समूह में।'),
        },
        {
          prompt: bi('Is it a time for folk dances?', 'क्या यह लोक नृत्य का अवसर है?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            { text: bi('A festival', 'त्योहार'), bin: 0 },
            { text: bi('A get-together', 'मिलन-समारोह'), bin: 0 },
            { text: bi('A celebration', 'उत्सव'), bin: 0 },
            { text: bi('During a test', 'परीक्षा के समय'), bin: 1 },
          ],
          why: bi('Folk dances are done at rituals, get-togethers and celebrations.', 'लोक नृत्य अनुष्ठानों, मिलन-समारोहों और उत्सवों में होते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch14-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Put the peacock moves in the book’s order.', 'मोर की चालें किताब के क्रम में लगाओ।'),
          items: [PEACOCK_MOVES[0], PEACOCK_MOVES[1], PEACOCK_MOVES[2]],
          why: bi('Head first, then the hands, then the feet.', 'पहले सिर, फिर हाथ, फिर पैर।'),
        },
        {
          prompt: bi('Put the seasons in the order the book shows them.', 'ऋतुओं को किताब के क्रम में लगाओ।'),
          items: SEASONS,
          why: bi('Summer, winter, monsoon, then spring.', 'गर्मी, सर्दी, बरसात, फिर वसंत।'),
        },
        {
          prompt: bi('Make a regional dance. Put the steps in order.', 'स्थानीय नृत्य बनाओ। कदम क्रम से लगाओ।'),
          items: [
            bi('Pick a song with an adult', 'बड़ों के साथ गीत चुनो'),
            bi('Find its beat', 'उसकी ताल पहचानो'),
            bi('Make your own steps', 'अपने कदम बनाओ'),
            bi('Practise again and again', 'बार-बार अभ्यास करो'),
            bi('Perform in the assembly', 'प्रार्थना सभा में प्रस्तुत करो'),
          ],
          why: bi('Choose, find the beat, make steps, practise, then perform.', 'चुनो, ताल पहचानो, कदम बनाओ, अभ्यास करो, फिर प्रस्तुत करो।'),
        },
        {
          prompt: bi('Put them in order, from the fewest dancers to the most.', 'कम नर्तकों से ज़्यादा के क्रम में लगाओ।'),
          items: [PERFORM.solo.name, PERFORM.duet.name, PERFORM.group.name],
          why: bi('Solo is one, duet is two, a group is many.', 'अकेले एक, जोड़ी दो, समूह कई।'),
        },
        {
          prompt: bi('Tell a nature story in dance. Put the steps in order.', 'नृत्य में प्रकृति की कहानी। कदम क्रम से लगाओ।'),
          items: [
            bi('Choose a theme', 'विषय चुनो'),
            bi('Watch nature closely', 'प्रकृति को ध्यान से देखो'),
            bi('Plan moves together', 'मिलकर चालें सोचो'),
            bi('Dance the story', 'कहानी नाचो'),
          ],
          why: bi('First the theme, then watching, planning and dancing.', 'पहले विषय, फिर देखना, सोचना और नाचना।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Trees sway in the ___.', 'पेड़ ___ में झूमते हैं।'),
          options: [bi('wind', 'हवा'), bi('house', 'घर')],
          answer: 0,
          why: bi('The wind makes trees move smoothly.', 'हवा पेड़ों को धीरे-धीरे हिलाती है।'),
        },
        {
          sentence: bi('The peacock dance is done in ___ beats.', 'मोर नृत्य ___ मात्रा में किया जाता है।'),
          options: [bi('2', '2'), bi(String(PEACOCK_BEATS), String(PEACOCK_BEATS)), bi('7', '7')],
          answer: 1,
          why: bi('The book shows the peacock dance in 4 beats.', 'किताब मोर नृत्य 4 मात्रा में दिखाती है।'),
        },
        {
          sentence: bi('For the monsoon, take big steps, turn and ___.', 'बरसात के लिए बड़े कदम लो, मुड़ो और ___।'),
          options: [bi('sit', 'बैठो'), bi('sleep', 'सो जाओ'), bi('spin', 'घूमो')],
          answer: 2,
          why: bi('Rain and storm: big steps, turns and spins.', 'बारिश और तूफ़ान: बड़े कदम, मुड़ना, घूमना।'),
        },
        {
          sentence: bi('To show the sun in summer, move the arms in a ___.', 'गर्मी में सूर्य दिखाने के लिए हाथ ___ में घुमाओ।'),
          options: [bi('circle', 'घेरे'), bi('line', 'रेखा')],
          answer: 0,
          why: bi('The sun is round, so the move is circular.', 'सूर्य गोल है, इसलिए चाल गोलाकार है।'),
        },
        {
          sentence: bi('A dance by many people together is a ___ dance.', 'कई लोगों का साथ में नृत्य ___ नृत्य है।'),
          options: [PERFORM.solo.name, PERFORM.group.name, PERFORM.duet.name],
          answer: 1,
          why: bi('Many dancers make a group.', 'कई नर्तक मिलकर समूह बनाते हैं।'),
        },
      ],
    },
  ],
};
