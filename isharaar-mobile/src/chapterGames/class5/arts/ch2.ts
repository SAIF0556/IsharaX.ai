/**
 * Chapter games for Class 5 Arts, chapter 2: Peeping Out of the Window (खिड़की से बाहर झाँकना). Book: Bansuri,
 * eebu102.pdf / ehbu102.pdf. Game ids start with `c5-arts-ch2-`. Test: __tests__/chapterGames/class5/arts/ch2.test.ts.
 * The games test climbers and their lines, mehndi and raised-line painting, primary and secondary colours, warm and
 * cool colours, the three spaces of a picture, and shadows through the day.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { COLOURS, SECONDARY_OF, label, type ColourName, type SecondaryName } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { COOL, SPACES, WARM, swatch, threeSpaces } from '@/lineart/lessons/class5/arts/ch2';

const name = (c: ColourName) => COLOURS[c].name;
const space = (i: 0 | 1 | 2) => SPACES[i].name;

/** A quiz picture: two primary colour swatches, a plus, and a question mark where the mix goes. */
const mixScene = (s: SecondaryName) =>
  picture(d => {
    const [a, b] = SECONDARY_OF[s];
    swatch(d, [60, 110], a, 0.2, 26);
    label(d, [115, 118], '+', { at: 0.6, size: 22 });
    swatch(d, [170, 110], b, 0.8, 26);
    label(d, [222, 118], '=', { at: 1.2, size: 22 });
    d.circle([272, 110], 28, { stroke: 2.5, dash: true, at: 1.4 });
    label(d, [272, 120], '?', { at: 1.6, size: 26 });
  });

/** A quiz picture: the three-space scene with one part ringed thick. */
const spaceScene = (mark: 0 | 1 | 2) =>
  picture(d => {
    threeSpaces(d, 0, 0.5, false);
    if (mark === 0) d.rect([20, 62], [132, 232], { role: 'accent', stroke: 4, at: 1.8 });
    if (mark === 1) d.rect([158, 104], [244, 168], { role: 'accent', stroke: 4, at: 1.8 });
    if (mark === 2) d.rect([134, 22], [288, 86], { role: 'accent', stroke: 4, at: 1.8 });
  });

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 2,
  topicId: 'class5.arts.2',
  games: [
    {
      id: 'c5-arts-ch2-colour-quiz',
      kind: 'quiz',
      title: bi('Colours and spaces', 'रंग और स्थान'),
      intro: bi('Look at each picture. Choose the right answer.', 'हर चित्र देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Red and yellow are mixed. Which colour do you get?', 'लाल और पीला मिलाया। कौन-सा रंग बनेगा?'),
          options: [name('green'), name('orange'), name('purple')],
          answer: 1,
          why: bi('Red and yellow make orange, like the fruit.', 'लाल और पीला मिलकर नारंगी बनाते हैं, संतरे जैसा।'),
          scene: mixScene('orange'),
        },
        {
          question: bi('Yellow and blue are mixed. Which colour do you get?', 'पीला और नीला मिलाया। कौन-सा रंग बनेगा?'),
          options: [name('green'), name('red'), name('orange')],
          answer: 0,
          why: bi('Yellow and blue make green, like a leaf.', 'पीला और नीला मिलकर हरा बनाते हैं, पत्ते जैसा।'),
          scene: mixScene('green'),
        },
        {
          question: bi('Red and blue are mixed. Which colour do you get?', 'लाल और नीला मिलाया। कौन-सा रंग बनेगा?'),
          options: [name('yellow'), name('orange'), name('purple')],
          answer: 2,
          why: bi('Red and blue make purple, like a brinjal.', 'लाल और नीला मिलकर बैंगनी बनाते हैं, बैंगन जैसा।'),
          scene: mixScene('purple'),
        },
        {
          question: bi('The big tree is ringed. Which space of the picture is it in?', 'बड़े पेड़ पर घेरा है। यह चित्र के किस स्थान में है?'),
          options: [space(0), space(1), space(2)],
          answer: 0,
          why: bi('It is nearest to us, so it looks big with clear details.', 'यह हमारे सबसे पास है, इसलिए बड़ा और साफ़ दिखता है।'),
          scene: spaceScene(0),
        },
        {
          question: bi('The house is ringed. Which space of the picture is it in?', 'घर पर घेरा है। यह चित्र के किस स्थान में है?'),
          options: [space(2), space(0), space(1)],
          answer: 2,
          why: bi('It is behind the tree but nearer than the mountains.', 'यह पेड़ के पीछे है, पर पहाड़ों से पास है।'),
          scene: spaceScene(1),
        },
        {
          question: bi('The mountains are ringed. Which space of the picture are they in?', 'पहाड़ों पर घेरा है। वे चित्र के किस स्थान में हैं?'),
          options: [space(1), space(2), space(0)],
          answer: 1,
          why: bi('They are farthest away: small, light and with few details.', 'वे सबसे दूर हैं: छोटे, हल्के और कम विवरण वाले।'),
          scene: spaceScene(2),
        },
        {
          question: bi('The sun is high and the tree’s shadow is very short. When is it?', 'सूरज ऊपर है और पेड़ की परछाईं बहुत छोटी है। यह कब है?'),
          options: [bi('Morning', 'सुबह'), bi('Midday', 'दोपहर'), bi('Evening', 'शाम')],
          answer: 1,
          why: bi('At midday the sun is high, so shadows are shortest.', 'दोपहर में सूरज ऊपर होता है, इसलिए परछाईं सबसे छोटी होती है।'),
          scene: picture(d => {
            ground(d, 200);
            thing(d, 'sun', { at: [160, 36], size: 24, start: 0 });
            thing(d, 'tree', { at: [160, 200], size: 56, start: 0.4 });
            d.line([150, 201], [172, 201], { role: 'primary', stroke: 6, at: 1.2 });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: climbers and colours', 'सही या गलत: बेलें और रंग'),
      rounds: [
        {
          statement: bi('Climbers hold on to poles and trees with thin, curly tendrils.', 'बेलें पतले, घुमावदार तंतुओं से खंभों और पेड़ों को पकड़ती हैं।'),
          isTrue: true,
          why: bi('In the heavy rain the climbers bent, but their tendrils held on.', 'तेज़ बारिश में बेलें झुकीं, पर उनके तंतुओं ने पकड़े रखा।'),
        },
        {
          statement: bi('Climber stems are thick and stiff, like a tree trunk.', 'बेलों के तने पेड़ के तने जैसे मोटे और कड़े होते हैं।'),
          isTrue: false,
          why: bi('Their stems are thin and bend easily. That is why they need support.', 'उनके तने पतले होते हैं और आसानी से मुड़ते हैं। इसलिए उन्हें सहारा चाहिए।'),
        },
        {
          statement: bi('Dry mehndi lines stand up from the skin. This is called low relief.', 'सूखी मेहंदी की रेखाएँ त्वचा से उभरी रहती हैं। इसे उत्कीर्ण कहते हैं।'),
          isTrue: true,
          why: bi('Lines raised a little from a flat surface make a low relief.', 'सपाट सतह से थोड़ी उभरी रेखाएँ उत्कीर्ण बनाती हैं।'),
        },
        {
          statement: bi('You can make red by mixing two other colours.', 'दो दूसरे रंग मिलाकर लाल बनाया जा सकता है।'),
          isTrue: false,
          why: bi('Red is a primary colour. No mix of other colours makes it.', 'लाल प्राथमिक रंग है। इसे दूसरे रंग मिलाकर नहीं बना सकते।'),
        },
        {
          statement: bi('Orange, green and purple are secondary colours.', 'नारंगी, हरा और बैंगनी द्वितीयक रंग हैं।'),
          isTrue: true,
          why: bi('Each one is made by mixing two primary colours.', 'हर एक दो प्राथमिक रंगों को मिलाकर बनता है।'),
        },
        {
          statement: bi('Things far away in a picture look big, with many details.', 'चित्र में दूर की चीज़ें बड़ी और बहुत विवरण वाली दिखती हैं।'),
          isTrue: false,
          why: bi('Far things look small, with few details and light colours.', 'दूर की चीज़ें छोटी, कम विवरण वाली और हल्के रंग की दिखती हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch2-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match the two primary colours to the colour they make.', 'दो प्राथमिक रंगों को उनसे बने रंग से मिलाओ।'),
          pairs: (['orange', 'green', 'purple'] as const).map(s => {
            const [a, b] = SECONDARY_OF[s];
            return { left: bi(`${name(a).en} + ${name(b).en}`, `${name(a).hi} + ${name(b).hi}`), right: name(s) };
          }),
          why: bi('Two primary colours mixed make a secondary colour.', 'दो प्राथमिक रंग मिलकर द्वितीयक रंग बनाते हैं।'),
        },
        {
          prompt: bi('Match each space to how it looks.', 'हर स्थान को उसके रूप से मिलाओ।'),
          pairs: SPACES.map(s => ({ left: s.name, right: s.what })),
          why: bi('Near things are big and clear. Far things are small and light.', 'पास की चीज़ें बड़ी और साफ़, दूर की छोटी और हल्की।'),
        },
        {
          prompt: bi('Match each colour to a thing of that colour.', 'हर रंग को उसी रंग की चीज़ से मिलाओ।'),
          pairs: (['red', 'yellow', 'green', 'purple'] as const).map(c => ({ left: name(c), right: COLOURS[c].like })),
          why: bi('Tying a colour to a thing helps us remember it.', 'रंग को किसी चीज़ से जोड़ने पर वह याद रहता है।'),
        },
        {
          prompt: bi('Match each time of day to the tree’s shadow.', 'दिन के हर समय को पेड़ की परछाईं से मिलाओ।'),
          pairs: [
            { left: bi('Morning', 'सुबह'), right: bi('Long, on one side', 'लंबी, एक ओर') },
            { left: bi('Midday', 'दोपहर'), right: bi('Very short', 'बहुत छोटी') },
            { left: bi('Evening', 'शाम'), right: bi('Long, on the other side', 'लंबी, दूसरी ओर') },
          ],
          why: bi('As the sun moves across the sky, the shadow changes.', 'सूरज के आकाश में चलने से परछाईं बदलती है।'),
        },
        {
          prompt: bi('Match each thing to what it is used for.', 'हर चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Henna leaves', 'हिना की पत्तियाँ'), right: bi('Making mehndi paste', 'मेहंदी का लेप बनाना') },
            { left: bi('Cone', 'शंकु'), right: bi('Drawing thin lines', 'पतली रेखाएँ बनाना') },
            { left: bi('Glue in the mix', 'मिश्रण में गोंद'), right: bi('Makes lines stand up', 'रेखाएँ उभारना') },
            { left: bi('Pole', 'खंभा'), right: bi('Holds up a climber', 'बेल को सहारा देना') },
          ],
          why: bi('Each thing has its own job in the activities.', 'गतिविधियों में हर चीज़ का अपना काम है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch2-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [
            bi('The class gets ready to draw outside', 'कक्षा बाहर चित्र बनाने को तैयार'),
            bi('Heavy rain begins', 'तेज़ बारिश शुरू होती है'),
            bi('Everyone peeks out of the window', 'सब खिड़की से बाहर झाँकते हैं'),
            bi('They see the climbers holding on', 'वे बेलों को टिके हुए देखते हैं'),
          ],
          why: bi('The rain stopped the outdoor class, so they looked out of the window.', 'बारिश से बाहर की कक्षा रुकी, इसलिए उन्होंने खिड़की से बाहर देखा।'),
        },
        {
          prompt: bi('Put the mehndi steps in order.', 'मेहंदी के चरण क्रम में लगाओ।'),
          items: [
            bi('Pick henna leaves', 'हिना की पत्तियाँ तोड़ो'),
            bi('Grind them into a thick paste', 'पीसकर गाढ़ा लेप बनाओ'),
            bi('Fill the paste into a cone', 'लेप को शंकु में भरो'),
            bi('Draw a design on the palm', 'हथेली पर डिज़ाइन बनाओ'),
            bi('Let it dry: the lines stand up', 'सूखने दो: रेखाएँ उभर आती हैं'),
          ],
          why: bi('Leaves become paste, paste goes in a cone, then you draw and let it dry.', 'पत्तियों से लेप, लेप शंकु में, फिर डिज़ाइन बनाकर सुखाओ।'),
        },
        {
          prompt: bi('Put the raised-line painting steps in order.', 'उभरी रेखा वाली चित्रकारी के चरण क्रम में लगाओ।'),
          items: [
            bi('Fill a cone with a glue mix', 'शंकु में गोंद का मिश्रण भरो'),
            bi('Draw a pattern on cardboard', 'गत्ते पर डिज़ाइन बनाओ'),
            bi('Let the lines dry', 'रेखाएँ सूखने दो'),
            bi('Your partner feels the lines', 'साथी रेखाएँ छूकर पहचाने'),
            bi('Paint inside the shapes together', 'मिलकर आकारों में रंग भरो'),
          ],
          why: bi('The lines must dry and stand up before your partner can feel them.', 'साथी के छूने से पहले रेखाएँ सूखकर उभरनी चाहिए।'),
        },
        {
          prompt: bi('Put the colour wheel steps in order.', 'रंग चक्र के चरण क्रम में लगाओ।'),
          items: [
            bi('Draw a circle', 'एक वृत्त बनाओ'),
            bi('Divide it into 6 parts', 'इसे 6 भागों में बाँटो'),
            bi('Colour the 3 primary colours, one gap apart', 'एक-एक भाग छोड़कर 3 प्राथमिक रंग भरो'),
            bi('Mix and fill the 3 secondary colours', 'मिलाकर 3 द्वितीयक रंग भरो'),
          ],
          why: bi('Each secondary colour goes in the gap between its two primaries.', 'हर द्वितीयक रंग अपने दो प्राथमिक रंगों के बीच की जगह में जाता है।'),
        },
        {
          prompt: bi('Put the spaces of a picture in order, nearest first.', 'चित्र के स्थानों को क्रम में लगाओ, सबसे पास वाला पहले।'),
          items: SPACES.map(s => s.name),
          why: bi('The foreground is nearest, then the middle ground, then the background.', 'अग्रभूमि सबसे पास, फिर मध्यभूमि, फिर पृष्ठभूमि।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch2-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it a warm colour or a cool colour?', 'यह गर्म रंग है या ठंडा रंग?'),
          bins: [bi('Warm', 'गर्म'), bi('Cool', 'ठंडा')],
          items: [...WARM.map(c => ({ text: name(c), bin: 0 })), ...COOL.map(c => ({ text: name(c), bin: 1 }))],
          why: bi('Red, yellow and orange feel warm. Blue, green and purple feel cool.', 'लाल, पीला और नारंगी गर्म लगते हैं। नीला, हरा और बैंगनी ठंडे।'),
        },
        {
          prompt: bi('Is it a primary or a secondary colour?', 'यह प्राथमिक रंग है या द्वितीयक?'),
          bins: [bi('Primary', 'प्राथमिक'), bi('Secondary', 'द्वितीयक')],
          items: (['red', 'orange', 'blue', 'green', 'yellow', 'purple'] as const).map(c => ({
            text: name(c),
            bin: c === 'orange' || c === 'green' || c === 'purple' ? 1 : 0,
          })),
          why: bi('Red, blue and yellow are primary. Mixing two of them makes a secondary colour.', 'लाल, नीला और पीला प्राथमिक हैं। इनमें से दो मिलाकर द्वितीयक बनता है।'),
        },
        {
          prompt: bi('Does it look warm or cool?', 'यह गर्म दिखता है या ठंडा?'),
          bins: [bi('Warm', 'गर्म'), bi('Cool', 'ठंडा')],
          items: [
            { text: bi('The sun', 'सूरज'), bin: 0 },
            { text: bi('A fire', 'आग'), bin: 0 },
            { text: bi('A diya flame', 'दीये की लौ'), bin: 0 },
            { text: bi('Sea water', 'समुद्र का पानी'), bin: 1 },
            { text: bi('Green leaves', 'हरी पत्तियाँ'), bin: 1 },
            { text: bi('A blue sky', 'नीला आसमान'), bin: 1 },
          ],
          why: bi('Hot things are often red, yellow or orange. Water, leaves and sky look cool.', 'गर्म चीज़ें प्राय: लाल, पीली या नारंगी होती हैं। पानी, पत्ते और आसमान ठंडे दिखते हैं।'),
        },
        {
          prompt: bi('Is it how the foreground or the background looks?', 'यह अग्रभूमि का रूप है या पृष्ठभूमि का?'),
          bins: [space(0), space(2)],
          items: [
            { text: bi('Big size', 'बड़ा आकार'), bin: 0 },
            { text: bi('Clear details', 'साफ़ विवरण'), bin: 0 },
            { text: bi('Strong colours', 'गहरे रंग'), bin: 0 },
            { text: bi('Small size', 'छोटा आकार'), bin: 1 },
            { text: bi('Few details', 'कम विवरण'), bin: 1 },
            { text: bi('Light colours', 'हल्के रंग'), bin: 1 },
          ],
          why: bi('Near things are big and clear. Far things are small, light and simple.', 'पास की चीज़ें बड़ी और साफ़, दूर की छोटी, हल्की और सरल।'),
        },
        {
          prompt: bi('Does the plant climb on a support, or stand on its own?', 'पौधा सहारे पर चढ़ता है या अपने आप खड़ा रहता है?'),
          bins: [bi('Climbs a support', 'सहारे पर चढ़ता है'), bi('Stands on its own', 'अपने आप खड़ा')],
          items: [
            { text: bi('Money plant', 'मनी प्लांट'), bin: 0 },
            { text: bi('Grape vine', 'अंगूर की बेल'), bin: 0 },
            { text: bi('Bitter gourd', 'करेले की बेल'), bin: 0 },
            { text: bi('Mango tree', 'आम का पेड़'), bin: 1 },
            { text: bi('Neem tree', 'नीम का पेड़'), bin: 1 },
            { text: bi('Coconut tree', 'नारियल का पेड़'), bin: 1 },
          ],
          why: bi('Climbers have thin stems, so they hold on to a support. Trees have strong trunks.', 'बेलों के तने पतले होते हैं, इसलिए वे सहारा पकड़ती हैं। पेड़ों के तने मज़बूत होते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch2-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Climbers hold on to a support with thin, curly ___.', 'बेलें पतले, घुमावदार ___ से सहारा पकड़ती हैं।'),
          options: [bi('tendrils', 'तंतुओं'), bi('roots', 'जड़ों'), bi('thorns', 'काँटों')],
          answer: 0,
          why: bi('Tendrils wind round poles and branches.', 'तंतु खंभों और डालियों से लिपट जाते हैं।'),
        },
        {
          sentence: bi('Mehndi paste is made from ___ leaves.', 'मेहंदी का लेप ___ की पत्तियों से बनता है।'),
          options: [bi('neem', 'नीम'), bi('henna', 'हिना'), bi('mango', 'आम')],
          answer: 1,
          why: bi('Fresh or dried henna leaves are ground into a paste.', 'हिना की ताज़ी या सूखी पत्तियाँ पीसकर लेप बनता है।'),
        },
        {
          sentence: bi('Red, blue and yellow are ___ colours.', 'लाल, नीला और पीला ___ रंग हैं।'),
          options: [bi('secondary', 'द्वितीयक'), bi('cool', 'ठंडे'), bi('primary', 'प्राथमिक')],
          answer: 2,
          why: bi('They cannot be made by mixing other colours.', 'इन्हें दूसरे रंग मिलाकर नहीं बना सकते।'),
        },
        {
          sentence: bi('Yellow and blue mixed together make ___.', 'पीला और नीला मिलकर ___ बनाते हैं।'),
          options: [name('green'), name('orange'), name('purple')],
          answer: 0,
          why: bi('Green sits between yellow and blue on the colour wheel.', 'रंग चक्र पर हरा, पीले और नीले के बीच है।'),
        },
        {
          sentence: bi('The farthest part of a picture is the ___.', 'चित्र का सबसे दूर वाला भाग ___ है।'),
          options: [space(0), space(2), space(1)],
          answer: 1,
          why: bi('The background has the least detail and the lightest colours.', 'पृष्ठभूमि में सबसे कम विवरण और सबसे हल्के रंग होते हैं।'),
        },
        {
          sentence: bi('A tree’s shadow is shortest at ___.', 'पेड़ की परछाईं ___ को सबसे छोटी होती है।'),
          options: [bi('morning', 'सुबह'), bi('evening', 'शाम'), bi('midday', 'दोपहर')],
          answer: 2,
          why: bi('The sun is high at midday.', 'दोपहर में सूरज ऊपर होता है।'),
        },
      ],
    },
  ],
};
