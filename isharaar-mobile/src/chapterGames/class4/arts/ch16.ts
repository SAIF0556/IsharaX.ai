/**
 * Chapter games for Class 4 Arts, chapter 16: Creating My Dance (मेरा नृत्य बनाना). Book: Bansuri, debu116.pdf /
 * dhbu116.pdf. Game ids start with `c4-arts-ch16-`. Test: __tests__/chapterGames/class4/arts/ch16.test.ts.
 * The games test foot positions, step combinations and their mirror, circular movements, making dance sticks
 * and the vigorous and gentle qualities of movement.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { footprint, nth } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { ANIMAL_TABLE, GENTLE, LEVEL1, LEVEL2, LEVEL3_COUNT, MATERIALS, NATURE, POSITIONS, QUALITIES, STICK_STEPS, VIGOROUS } from '@/lineart/lessons/class4/arts/ch16';

const Q = QUALITIES;
const P = POSITIONS;

export const CHAPTER_16_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 16,
  topicId: 'class4.arts.16',
  games: [
    {
      id: 'c4-arts-ch16-quiz',
      kind: 'quiz',
      title: bi('Creating my dance quiz', 'मेरा नृत्य प्रश्नोत्तरी'),
      intro: bi('Look and choose the best answer.', 'देखो और सबसे सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Both feet side by side, in balance. Which position is this?', 'दोनों पैर साथ-साथ, संतुलन में। यह कौन-सी स्थिति है?'),
          options: [nth(P, 0).name, nth(P, 2).name, nth(P, 4).name],
          answer: 0,
          why: bi('Sama means feet together, standing balanced.', 'सम यानी पैर साथ, संतुलन में खड़े।'),
          scene: picture(d => {
            footprint(d, [140, 120], 'L', 24, { at: 0 });
            footprint(d, [180, 120], 'R', 24, { at: 0 });
          }),
        },
        {
          question: bi('In Table 1, which count goes with the right foot?', 'तालिका 1 में दाएँ पैर के साथ कौन-सी गिनती है?'),
          options: [same('1'), same('2'), same('3')],
          answer: 0,
          why: bi('Count 1 for the right foot, 2 for the left.', 'दाएँ पैर पर 1, बाएँ पर 2।'),
        },
        {
          question: bi('What do you do on beat 1 in Level 3?', 'स्तर 3 में मात्रा 1 पर क्या करते हो?'),
          options: [nth(LEVEL3_COUNT, 0), nth(LEVEL3_COUNT, 1), bi('Jump', 'कूदो')],
          answer: 0,
          why: bi('Clap on 1, circles on 2, 3 and 4.', '1 पर ताली, 2, 3, 4 पर घेरे।'),
        },
        {
          question: bi('What do you roll the paper around to make a dance stick?', 'नृत्य की डंडी बनाने के लिए कागज़ किस पर लपेटते हो?'),
          options: [nth(MATERIALS, 0), nth(MATERIALS, 4), nth(MATERIALS, 2)],
          answer: 0,
          why: bi('A pencil or small ruler shapes the tube.', 'पेंसिल या छोटा स्केल नली को आकार देता है।'),
        },
        {
          question: bi('A lion chasing a deer moves in a … way.', 'हिरन का पीछा करता शेर … ढंग से चलता है।'),
          options: [nth(Q, VIGOROUS), nth(Q, GENTLE)],
          answer: 0,
          why: bi('Chasing is fast and forceful: vigorous.', 'पीछा करना तेज़ और ताकतवर है: ज़ोरदार।'),
        },
        {
          question: bi('Which animal was seen spinning after its own tail?', 'कौन-सा जानवर अपनी पूँछ के पीछे घूमता दिखा?'),
          options: [bi('A dog', 'कुत्ता'), bi('A fish', 'मछली'), bi('A snail', 'घोंघा')],
          answer: 0,
          why: bi('A dog chasing its tail spins in circles, like a dance.', 'पूँछ के पीछे कुत्ता नृत्य जैसा गोल घूमता है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch16-true-false',
      kind: 'true_false',
      title: bi('True or false: creating my dance', 'सही या गलत: मेरा नृत्य बनाना'),
      rounds: [
        {
          statement: bi('In “heel front”, only the heel touches the floor.', '“आगे एड़ी” में केवल एड़ी ज़मीन छूती है।'),
          isTrue: true,
          why: bi('The toes are lifted; the heel rests in front.', 'पंजा उठा रहता है; एड़ी आगे टिकी रहती है।'),
        },
        {
          statement: bi('A combination done on the right is never done on the left.', 'दाईं ओर किया मेल बाईं ओर कभी नहीं किया जाता।'),
          isTrue: false,
          why: bi('It is mirrored: repeat it starting with the left.', 'उसे उल्टा दोहराते हैं: बाएँ से शुरू करके।'),
        },
        {
          statement: bi('You can spin in a circle with a friend, holding hands.', 'दोस्त का हाथ पकड़कर घेरे में घूम सकते हो।'),
          isTrue: true,
          why: bi('It is one of the Level 1 spins.', 'यह स्तर 1 का एक चक्कर है।'),
        },
        {
          statement: bi('You should use the glue while it is still wet to dance.', 'गीले गोंद के साथ ही डंडी से नाचना चाहिए।'),
          isTrue: false,
          why: bi('Let the glue dry fully before the next step.', 'अगले चरण से पहले गोंद पूरा सूखने दो।'),
        },
        {
          statement: bi('Tiptoeing while someone sleeps is a gentle movement.', 'किसी के सोते समय पंजों पर चलना कोमल गति है।'),
          isTrue: true,
          why: bi('It is soft and quiet: gentle.', 'यह नरम और धीमा है: कोमल।'),
        },
        {
          statement: bi('A diya flame is a vigorous movement.', 'दीये की लौ ज़ोरदार गति है।'),
          isTrue: false,
          why: bi('A diya glows calmly; leaping flames are vigorous.', 'दीया शांत जलता है; उछलती लपटें ज़ोरदार हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch16-match',
      kind: 'match',
      title: bi('Match it up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each position to how you stand.', 'हर स्थिति को खड़े होने के ढंग से मिलाओ।'),
          pairs: [0, 1, 2, 3].map(i => ({ left: nth(P, i).name, right: nth(P, i).how })),
        },
        {
          prompt: bi('Match each vigorous thing to its gentle partner.', 'हर ज़ोरदार को उसके कोमल साथी से मिलाओ।'),
          pairs: NATURE.map(n => ({ left: n.vigorous, right: n.gentle })),
        },
        {
          prompt: bi('Match each animal moment to its quality.', 'जानवर के हर पल को उसकी गति से मिलाओ।'),
          pairs: [
            { left: nth(ANIMAL_TABLE, 0).what, right: bi('Vigorous chase', 'ज़ोरदार पीछा') },
            { left: nth(ANIMAL_TABLE, 1).what, right: bi('Gentle care', 'कोमल देखभाल') },
            { left: nth(ANIMAL_TABLE, 2).what, right: bi('Gentle eating', 'कोमल चरना') },
          ],
        },
        {
          prompt: bi('Match each level to what it adds.', 'हर स्तर को उसकी नई चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Level 1', 'स्तर 1'), right: bi('Spins with the feet', 'पैरों से चक्कर') },
            { left: bi('Level 2', 'स्तर 2'), right: bi('Arm movements', 'बाँहों की गति') },
            { left: bi('Level 3', 'स्तर 3'), right: bi('Beats and formations', 'मात्राएँ और आकार') },
          ],
        },
        {
          prompt: bi('Match each material to its job.', 'हर सामान को उसके काम से मिलाओ।'),
          pairs: [
            { left: nth(MATERIALS, 0), right: bi('Shapes the tube', 'नली को आकार') },
            { left: nth(MATERIALS, 2), right: bi('Holds the edge', 'किनारा चिपकाए') },
            { left: nth(MATERIALS, 4), right: bi('Wraps round to decorate', 'लपेटकर सजाए') },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch16-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Put the stick-making steps in order.', 'डंडी बनाने के चरण क्रम से लगाओ।'), items: [...STICK_STEPS] },
        {
          prompt: bi('Put combination 1 in order.', 'मेल 1 क्रम से लगाओ।'),
          items: [bi('Right stomp', 'दायाँ ठप'), bi('Right stomp again', 'फिर दायाँ ठप'), bi('Left toe cross', 'बायाँ पंजा क्रॉस'), bi('Right stomp to end', 'अंत में दायाँ ठप')],
        },
        {
          prompt: bi('Put the circle levels in order.', 'घेरे के स्तर क्रम से लगाओ।'),
          items: [bi('Spin with the feet', 'पैरों से घूमो'), bi('Add arm movements', 'बाँहों की गति जोड़ो'), bi('Add beats and formations', 'मात्राएँ और आकार जोड़ो')],
        },
        {
          prompt: bi('Put the Level 3 count in order.', 'स्तर 3 की गिनती क्रम से लगाओ।'),
          items: [bi('Beat 1: clap', 'मात्रा 1: ताली'), bi('Beat 2: circle', 'मात्रा 2: घेरा'), bi('Beat 3: circle', 'मात्रा 3: घेरा'), bi('Beat 4: circle', 'मात्रा 4: घेरा')],
        },
        {
          prompt: bi('Put Table 1 in order.', 'तालिका 1 क्रम से लगाओ।'),
          items: [bi('Right', 'दायाँ'), bi('Right again', 'फिर दायाँ'), bi('Left', 'बायाँ'), bi('Left again', 'फिर बायाँ')],
        },
      ],
    },
    {
      id: 'c4-arts-ch16-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Vigorous or gentle?', 'ज़ोरदार या कोमल?'),
          bins: [nth(Q, VIGOROUS), nth(Q, GENTLE)],
          items: [
            { text: bi('Stomping hard', 'ज़ोर से ठप'), bin: 0 },
            { text: bi('Jumping high', 'ऊँचा कूदना'), bin: 0 },
            { text: bi('Beating a big drum', 'बड़ा ढोल बजाना'), bin: 0 },
            { text: bi('Tiptoeing', 'पंजों पर चलना'), bin: 1 },
            { text: bi('Smelling a flower', 'फूल सूँघना'), bin: 1 },
            { text: bi('Sliding the feet', 'पैर सरकाना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Vigorous or gentle in nature?', 'प्रकृति में ज़ोरदार या कोमल?'),
          bins: [nth(Q, VIGOROUS), nth(Q, GENTLE)],
          items: [...NATURE.map(n => ({ text: n.vigorous, bin: 0 })), ...NATURE.map(n => ({ text: n.gentle, bin: 1 }))],
        },
        {
          prompt: bi('Animals: vigorous or gentle?', 'जानवर: ज़ोरदार या कोमल?'),
          bins: [nth(Q, VIGOROUS), nth(Q, GENTLE)],
          items: ANIMAL_TABLE.map(a => ({ text: a.what, bin: a.quality })),
        },
        {
          prompt: bi('Feet or arms?', 'पैर या बाँहें?'),
          bins: [bi('Feet', 'पैर'), bi('Arms', 'बाँहें')],
          items: [
            { text: nth(LEVEL1, 0), bin: 0 },
            { text: nth(LEVEL1, 2), bin: 0 },
            { text: nth(P, 2).name, bin: 0 },
            { text: nth(LEVEL2, 0), bin: 1 },
            { text: nth(LEVEL2, 1), bin: 1 },
            { text: nth(LEVEL2, 2), bin: 1 },
          ],
        },
        {
          prompt: bi('Toe touches or heel touches?', 'पंजा टिके या एड़ी टिके?'),
          bins: [bi('Toe', 'पंजा'), bi('Heel', 'एड़ी')],
          items: P.filter(p => p.touch !== 'flat').map(p => ({ text: p.name, bin: p.touch === 'toe' ? 0 : 1 })),
        },
      ],
    },
    {
      id: 'c4-arts-ch16-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Sama means feet ___, standing in balance.', 'सम यानी पैर ___, संतुलन में खड़े।'),
          options: [bi('together', 'साथ'), bi('crossed', 'क्रॉस'), bi('lifted', 'उठे')],
          answer: 0,
          why: bi('Both feet side by side.', 'दोनों पैर साथ-साथ।'),
        },
        {
          sentence: bi('Count 1 for the right foot and ___ for the left.', 'दाएँ पैर पर 1 और बाएँ पर ___ गिनो।'),
          options: [same('2'), same('3'), same('4')],
          answer: 0,
          why: bi('Right, right, left, left: 1, 1, 2, 2.', 'दायाँ, दायाँ, बायाँ, बायाँ: 1, 1, 2, 2।'),
        },
        {
          sentence: bi('Forceful moves are called ___.', 'ताकत वाली गति को ___ कहते हैं।'),
          options: [bi('vigorous', 'ज़ोरदार'), bi('gentle', 'कोमल'), bi('calm', 'शांत')],
          answer: 0,
          why: bi('Vigorous means forceful; gentle means soft.', 'ज़ोरदार यानी ताकत से; कोमल यानी नरम।'),
        },
        {
          sentence: bi('Let the ___ dry fully before decorating.', 'सजाने से पहले ___ पूरा सूखने दो।'),
          options: [bi('glue', 'गोंद'), bi('ribbon', 'रिबन'), bi('pencil', 'पेंसिल')],
          answer: 0,
          why: bi('Wet glue would let the tube come undone.', 'गीले गोंद से नली खुल सकती है।'),
        },
        {
          sentence: bi('Movement with formation is the next step in ___.', 'आकार के साथ गति ___ का अगला कदम है।'),
          options: [bi('choreography', 'नृत्य-रचना'), bi('painting', 'चित्रकारी'), bi('cooking', 'खाना पकाना')],
          answer: 0,
          why: bi('Choreography plans steps, shapes and timing.', 'नृत्य-रचना कदम, आकार और समय की योजना है।'),
        },
      ],
    },
  ],
};
