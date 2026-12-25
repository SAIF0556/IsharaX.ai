/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 6: Happy and Healthy Living (स्वस्थ रहो, प्रसन्न रहो).
 * Book: Our Wondrous World, deev106.pdf / dhev106.pdf. Game ids start with `c4-evs-ch6-`.
 * Test: __tests__/chapterGames/class4/evs/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { peanut } from '@/lineart/gen/science/ch3-food';
import { cycle, earthworm } from '@/lineart/gen/science/ch11-treasures';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { face, grainStalk, sickle, sleeper } from '@/lineart/gen/class4/evs/kit';
import { GRAIN_JOURNEY, MINDFUL_STEPS } from '@/lineart/lessons/class4/evs/ch6';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 6,
  topicId: 'class4.world.6',
  games: [
    {
      id: 'c4-evs-ch6-quiz',
      kind: 'quiz',
      title: bi('Happy and healthy quiz', 'स्वस्थ रहो, प्रसन्न रहो: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This little animal lives in the soil and helps the crop. What is it?', 'यह छोटा जंतु मिट्टी में रहकर फ़सल की मदद करता है। यह क्या है?'),
          options: [bi('Earthworm', 'केंचुआ'), bi('Snake', 'साँप'), bi('Bat', 'चमगादड़')],
          answer: 0,
          why: bi('Earthworms help the soil, so they help the grain grow.', 'केंचुए मिट्टी की मदद करते हैं, इसलिए अनाज बढ़ता है।'),
          scene: picture(d => {
            d.rect([0, 130], [320, 238], { stroke: 0, role: 'grid', fill: 'tint', fillOpacity: 0.5 });
            glyph(d, earthworm, { at: [160, 180], size: 50 });
          }),
        },
        {
          question: bi('The farmer uses this tool to cut the ripe crop. What is this step?', 'किसान पकी फ़सल काटने के लिए यह औज़ार लेता है। यह कौन-सा चरण है?'),
          options: [bi('Sowing', 'बुवाई'), bi('Harvesting', 'कटाई'), bi('Cooking', 'पकाना')],
          answer: 1,
          why: bi('Harvest comes after the crop grows, before it goes to a shop.', 'फ़सल बढ़ने के बाद और दुकान जाने से पहले कटाई होती है।'),
          scene: picture(d => {
            ground(d);
            [80, 110, 140].forEach(x => glyph(d, grainStalk, { at: [x, 170], size: 34 }));
            glyph(d, sickle, { at: [230, 130], size: 30 });
          }),
        },
        {
          question: bi('In mindful eating, what did the teacher place on each palm?', 'ध्यानपूर्वक भोजन में शिक्षिका ने हर हथेली पर क्या रखा?'),
          options: [bi('A peanut', 'एक मूँगफली'), bi('A grape', 'एक अंगूर'), bi('A sweet', 'एक मिठाई')],
          answer: 0,
          why: bi('A few students knew it was a peanut, even with closed eyes.', 'आँखें बंद होने पर भी कुछ विद्यार्थी पहचान गए कि यह मूँगफली है।'),
          scene: picture(d => {
            glyph(d, peanut, { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('This face shows how you feel after too little sleep. Which word fits?', 'यह चेहरा कम नींद के बाद का है। कौन-सा शब्द सही है?'),
          options: [bi('Fresh', 'तरोताज़ा'), bi('Sleepy', 'नींद भरा'), bi('Excited', 'उत्साहित')],
          answer: 1,
          why: bi('Too little sleep makes us tired, sleepy and cross.', 'कम नींद से हम थके, नींद भरे और चिड़चिड़े रहते हैं।'),
          scene: picture(d => {
            face(d, [160, 120], 60, 'sleepy');
          }),
        },
        {
          question: bi('Which activity keeps us strong, as the book says?', 'पुस्तक के अनुसार कौन-सी गतिविधि हमें मज़बूत रखती है?'),
          options: [bi('Watching TV all day', 'दिनभर टीवी'), bi('Skipping meals', 'भोजन छोड़ना'), bi('Cycling', 'साइकिल चलाना')],
          answer: 2,
          why: bi('Running, jumping, cycling and skipping keep us strong.', 'दौड़ना, कूदना, साइकिल चलाना और रस्सी कूदना हमें मज़बूत रखते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, cycle, { at: [160, 160], size: 60 });
          }),
        },
        {
          question: bi('This child does an easy pose with the teacher. What is it?', 'यह बच्चा शिक्षक के साथ सरल आसन कर रहा है। यह क्या है?'),
          options: [bi('Yoga', 'योग'), bi('Cooking', 'खाना बनाना'), bi('Reading', 'पढ़ना')],
          answer: 0,
          why: bi('Yoga improves posture and keeps us happy and active.', 'योग से मुद्रा सुधरती है और हम खुश व सक्रिय रहते हैं।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 196], look: 'girl', pose: 'tree', height: 130 });
          }),
        },
        {
          question: bi('Why do we need sleep after a busy day?', 'व्यस्त दिन के बाद नींद क्यों ज़रूरी है?'),
          options: [bi('It takes away tiredness', 'थकान दूर करती है'), bi('It makes us hungry', 'भूख लगाती है'), bi('It wastes time', 'समय व्यर्थ करती है')],
          answer: 0,
          why: bi('Good sleep makes us feel fresh again.', 'अच्छी नींद से हम फिर तरोताज़ा हो जाते हैं।'),
          scene: picture(d => {
            thing(d, 'moon', { at: [60, 50], size: 22 });
            glyph(d, sleeper, { at: [170, 150], size: 90 });
          }),
        },
      ],
    },
    {
      id: 'c4-evs-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      rounds: [
        {
          statement: bi('Water, soil and sunlight help a grain on its journey.', 'पानी, मिट्टी और धूप अनाज की यात्रा में मदद करते हैं।'),
          isTrue: true,
          why: bi('People and animals help too.', 'लोग और जंतु भी मदद करते हैं।'),
        },
        {
          statement: bi('The journey of a grain from farm to plate is very short.', 'खेत से थाली तक अनाज की यात्रा बहुत छोटी है।'),
          isTrue: false,
          why: bi('It is a long journey with many helpers.', 'यह कई सहायकों वाली लंबी यात्रा है।'),
        },
        {
          statement: bi('Onam and Lohri are festivals that thank nature for food.', 'ओणम और लोहड़ी भोजन के लिए प्रकृति को धन्यवाद देने वाले पर्व हैं।'),
          isTrue: true,
          why: bi('Makar Sankranti, Akshay Tritiya and Raja Utsav are others.', 'मकर संक्रांति, अक्षय तृतीया और राजा उत्सव भी ऐसे पर्व हैं।'),
        },
        {
          statement: bi('Mindful eating means eating as fast as possible.', 'ध्यानपूर्वक भोजन का अर्थ है जितना जल्दी हो सके खाना।'),
          isTrue: false,
          why: bi('It means eating slowly and paying attention to each bite.', 'इसका अर्थ है धीरे खाना और हर कौर पर ध्यान देना।'),
        },
        {
          statement: bi('Wasting food does not respect the work of farmers and others.', 'भोजन व्यर्थ करना किसानों और अन्य लोगों की मेहनत का अनादर है।'),
          isTrue: true,
          why: bi('Every grain is precious.', 'हर दाना अनमोल है।'),
        },
        {
          statement: bi('A safe touch makes you feel scared and uneasy.', 'सुरक्षित स्पर्श से डर और असहजता होती है।'),
          isTrue: false,
          why: bi('A safe touch, like a hug from your mother, feels comfortable.', 'सुरक्षित स्पर्श, जैसे माँ का आलिंगन, सहज लगता है।'),
        },
        {
          statement: bi('You may say No to a touch you do not like, and then tell a grown-up you trust.', 'अगर कोई असहज करे, तो नहीं कहना और किसी भरोसेमंद बड़े को बताना ठीक है।'),
          isTrue: true,
          why: bi('You do not need to feel guilty.', 'तुम्हें अपराध-बोध की ज़रूरत नहीं।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each helper with how it helps the grain.', 'हर सहायक को अनाज की मदद के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Farmer', 'किसान'), right: bi('Sows and harvests', 'बोता और काटता है') },
            { left: bi('Rain', 'वर्षा'), right: bi('Gives water', 'पानी देती है') },
            { left: bi('Shopkeeper', 'दुकानदार'), right: bi('Sells the grain', 'अनाज बेचता है') },
            { left: bi('Family', 'परिवार'), right: bi('Cooks the food', 'भोजन पकाता है') },
          ],
        },
        {
          prompt: bi('Match each habit with what it does for us.', 'हर आदत को उसके लाभ से मिलाओ।'),
          pairs: [
            { left: bi('Sleep', 'नींद'), right: bi('Takes away tiredness', 'थकान दूर करती है') },
            { left: bi('Yoga', 'योग'), right: bi('Better posture', 'सही मुद्रा') },
            { left: bi('Playing', 'खेलना'), right: bi('Keeps us strong', 'मज़बूत रखता है') },
            { left: bi('Mindful eating', 'ध्यानपूर्वक भोजन'), right: bi('Enjoy each bite', 'हर कौर का आनंद') },
          ],
        },
        {
          prompt: bi('Match each part with its job in mindful eating.', 'ध्यानपूर्वक भोजन में हर अंग को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Tongue', 'जीभ'), right: bi('Feels the surface and taste', 'सतह और स्वाद महसूस करती है') },
            { left: bi('Teeth', 'दाँत'), right: bi('Chew the food', 'भोजन चबाते हैं') },
            { left: bi('Nose', 'नाक'), right: bi('Smells the flavour', 'सुगंध लेती है') },
          ],
        },
        {
          prompt: bi('Match each face with its meaning in the food record.', 'भोजन रिकॉर्ड में हर चेहरे को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Happy face', 'खुश चेहरा'), right: bi('Ate fully', 'पूरा खाया') },
            { left: bi('Sad face', 'उदास चेहरा'), right: bi('Left some food', 'कुछ छोड़ा') },
            { left: bi('Yes', 'हाँ'), right: bi('No food wasted', 'कोई भोजन व्यर्थ नहीं') },
          ],
        },
        {
          prompt: bi('Match each sleep word with its letter in the table.', 'तालिका में नींद के हर शब्द को उसके अक्षर से मिलाओ।'),
          pairs: [
            { left: bi('a', 'क'), right: bi('Felt fresh', 'तरोताज़ा लगा') },
            { left: bi('b', 'ख'), right: bi('Lazy', 'आलस आया') },
            { left: bi('c', 'ग'), right: bi('Sleepy', 'नींद महसूस हुई') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch6-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('The grain on the farm: put it in order.', 'खेत में अनाज: क्रम में लगाओ।'),
          items: GRAIN_JOURNEY.slice(0, 3).map(s => bi(s.en, s.hi)),
        },
        {
          prompt: bi('From harvest to plate: put it in order.', 'कटाई से थाली तक: क्रम में लगाओ।'),
          items: GRAIN_JOURNEY.slice(2).map(s => bi(s.en, s.hi)),
        },
        {
          prompt: bi('Mindful eating: put the first steps in order.', 'ध्यानपूर्वक भोजन: पहले चरण क्रम में लगाओ।'),
          items: MINDFUL_STEPS.slice(0, 4).map(s => bi(s.en, s.hi)),
        },
        {
          prompt: bi('Feeling unsafe: what to do, in order.', 'असुरक्षित लगे तो क्या करें, क्रम में।'),
          items: [bi('Notice you feel uneasy', 'महसूस करो कि असहज लग रहा है'), bi('Say No firmly', 'दृढ़ता से नहीं कहो'), bi('Go to a trusted adult', 'भरोसेमंद बड़े के पास जाओ'), bi('Tell them what happened', 'उन्हें सब बताओ')],
        },
        {
          prompt: bi('A healthy day: put it in order.', 'स्वस्थ दिन: क्रम में लगाओ।'),
          items: [bi('Wake up early', 'जल्दी उठो'), bi('Yoga and exercise', 'योग और व्यायाम'), bi('Play in the evening', 'शाम को खेलो'), bi('Sleep peacefully', 'चैन से सोओ')],
        },
      ],
    },
    {
      id: 'c4-evs-ch6-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Does it help a grain on its journey?', 'क्या यह अनाज की यात्रा में मदद करता है?'),
          bins: [bi('Helps', 'मदद करता है'), bi('Does not help', 'मदद नहीं करता')],
          items: [
            { text: bi('Soil', 'मिट्टी'), bin: 0 },
            { text: bi('Water', 'पानी'), bin: 0 },
            { text: bi('Farmer', 'किसान'), bin: 0 },
            { text: bi('Earthworm', 'केंचुआ'), bin: 0 },
            { text: bi('Stone', 'पत्थर'), bin: 1 },
            { text: bi('Tiger', 'बाघ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who helps: nature, people or animals?', 'कौन मदद करता है: प्रकृति, लोग या जंतु?'),
          bins: [bi('Nature', 'प्रकृति'), bi('People', 'लोग'), bi('Animals', 'जंतु')],
          items: [
            { text: bi('Sunlight', 'धूप'), bin: 0 },
            { text: bi('Rain', 'वर्षा'), bin: 0 },
            { text: bi('Farmer', 'किसान'), bin: 1 },
            { text: bi('Shopkeeper', 'दुकानदार'), bin: 1 },
            { text: bi('Cattle', 'मवेशी'), bin: 2 },
            { text: bi('Earthworm', 'केंचुआ'), bin: 2 },
          ],
        },
        {
          prompt: bi('Healthy habit or not?', 'अच्छी आदत है या नहीं?'),
          bins: [bi('Healthy', 'अच्छी आदत'), bi('Not healthy', 'अच्छी नहीं')],
          items: [
            { text: bi('Read a book', 'पुस्तक पढ़ना'), bin: 0 },
            { text: bi('Eat on time', 'समय पर खाना'), bin: 0 },
            { text: bi('Play outside', 'बाहर खेलना'), bin: 0 },
            { text: bi('TV late at night', 'देर रात टीवी'), bin: 1 },
            { text: bi('Waste food', 'भोजन व्यर्थ करना'), bin: 1 },
            { text: bi('Skip sleep', 'नींद छोड़ना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Safe or unsafe?', 'सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi("Mother's hug", 'माँ का आलिंगन'), bin: 0 },
            { text: bi('Feels happy', 'खुशी लगे'), bin: 0 },
            { text: bi('Feels comfortable', 'सहज लगे'), bin: 0 },
            { text: bi('Feels scared', 'डर लगे'), bin: 1 },
            { text: bi('Feels confused', 'उलझन लगे'), bin: 1 },
          ],
        },
        {
          prompt: bi('After too little sleep or after good sleep?', 'कम नींद के बाद या अच्छी नींद के बाद?'),
          bins: [bi('Good sleep', 'अच्छी नींद'), bi('Too little sleep', 'कम नींद')],
          items: [
            { text: bi('Fresh', 'तरोताज़ा'), bin: 0 },
            { text: bi('Can focus on play', 'खेल में मन लगे'), bin: 0 },
            { text: bi('Tired', 'थका हुआ'), bin: 1 },
            { text: bi('Irritable', 'चिड़चिड़ा'), bin: 1 },
            { text: bi('Sleepy', 'नींद भरा'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('Every ___ of food is precious.', 'भोजन का हर ___ अनमोल है।'),
          options: [bi('grain', 'दाना'), bi('plate', 'थाली'), bi('shop', 'दुकान')],
          answer: 0,
          why: bi('So we should not waste food.', 'इसलिए हमें भोजन व्यर्थ नहीं करना चाहिए।'),
        },
        {
          sentence: bi('Mindful eating means paying ___ to what we eat.', 'ध्यानपूर्वक भोजन का अर्थ है जो खाते हैं उस पर ___ देना।'),
          options: [bi('attention', 'ध्यान'), bi('money', 'पैसे'), bi('no mind', 'कोई ध्यान नहीं')],
          answer: 0,
          why: bi('Eat slowly and notice each bite.', 'धीरे खाओ और हर कौर पर ध्यान दो।'),
        },
        {
          sentence: bi('Good sleep takes away our ___.', 'अच्छी नींद हमारी ___ दूर करती है।'),
          options: [bi('tiredness', 'थकान'), bi('hunger', 'भूख'), bi('friends', 'दोस्ती')],
          answer: 0,
          why: bi('We wake up feeling fresh.', 'हम तरोताज़ा उठते हैं।'),
        },
        {
          sentence: bi('Yoga improves our ___.', 'योग हमारी ___ सुधारता है।'),
          options: [bi('posture', 'मुद्रा'), bi('handwriting', 'लिखावट'), bi('eyesight', 'दृष्टि')],
          answer: 0,
          why: bi('It also keeps us happy and active.', 'यह हमें खुश और सक्रिय भी रखता है।'),
        },
        {
          sentence: bi('If you feel unsafe, tell a ___ adult.', 'असुरक्षित लगे तो किसी ___ बड़े को बताओ।'),
          options: [bi('trusted', 'भरोसेमंद'), bi('strange', 'अनजान'), bi('busy', 'व्यस्त')],
          answer: 0,
          why: bi('Like your teacher or your parents.', 'जैसे शिक्षक या माता-पिता।'),
        },
        {
          sentence: bi('Festivals like Lohri thank ___ for our food.', 'लोहड़ी जैसे पर्व भोजन के लिए ___ को धन्यवाद देते हैं।'),
          options: [bi('Mother Nature', 'प्रकृति माँ'), bi('the shop', 'दुकान'), bi('the TV', 'टीवी')],
          answer: 0,
          why: bi('Onam and Makar Sankranti do this too.', 'ओणम और मकर संक्रांति में भी ऐसा होता है।'),
        },
      ],
    },
  ],
};
