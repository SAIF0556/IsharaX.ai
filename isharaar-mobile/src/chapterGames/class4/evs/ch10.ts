/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 10: Our Sky (हमारा आकाश).
 * Book: Our Wondrous World, deev110.pdf / dhev110.pdf. Game ids start with `c4-evs-ch10-`.
 * Test: __tests__/chapterGames/class4/evs/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { diya, lander, moonShape, samratYantra, shadowOnGround, sundial, torch } from '@/lineart/gen/class4/evs/kit';
import { MOON_FESTIVALS } from '@/lineart/lessons/class4/evs/ch10';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 10,
  topicId: 'class4.world.10',
  games: [
    {
      id: 'c4-evs-ch10-quiz',
      kind: 'quiz',
      title: bi('Our sky quiz', 'हमारा आकाश: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This tree has a short shadow. What time of day is it?', 'इस पेड़ की छाया छोटी है। दिन का कौन-सा समय है?'),
          options: [bi('Noon', 'दोपहर'), bi('Early morning', 'सुबह-सुबह'), bi('Evening', 'शाम')],
          answer: 0,
          why: bi('Noon shadows are short; morning and evening shadows are long.', 'दोपहर की छाया छोटी, सुबह और शाम की लंबी होती है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'sun', { at: [160, 40], size: 16 });
            thing(d, 'tree', { at: [160, 196], size: 40 });
            shadowOnGround(d, 160, 14);
          }),
        },
        {
          question: bi('What is this round Moon called?', 'इस गोल चंद्रमा को क्या कहते हैं?'),
          options: [bi('Poornima', 'पूर्णिमा'), bi('Amavasya', 'अमावस्या'), bi('Saptarshi', 'सप्तर्षि')],
          answer: 0,
          why: bi('On Poornima the Moon is a complete circle.', 'पूर्णिमा पर चंद्रमा पूरा गोल होता है।'),
          scene: picture(d => {
            moonShape(d, [160, 120], 50, 'full');
          }),
        },
        {
          question: bi('This device tells time from a shadow. What is it?', 'यह यंत्र छाया से समय बताता है। यह क्या है?'),
          options: [bi('A sundial', 'धूपघड़ी'), bi('A torch', 'टॉर्च'), bi('A lander', 'लैंडर')],
          answer: 0,
          why: bi('People long ago made sundials after watching shadows.', 'पहले लोगों ने छाया देखकर धूपघड़ी बनाई।'),
          scene: picture(d => {
            glyph(d, sundial, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('This giant sundial is at Jantar Mantar. What is it called?', 'यह विशाल धूपघड़ी जंतर मंतर में है। इसे क्या कहते हैं?'),
          options: [bi('Samrat Yantra', 'सम्राट यंत्र'), bi('Chandrayaan', 'चंद्रयान'), bi('Rath', 'रथ')],
          answer: 0,
          why: bi('Jantar Mantar was the work of Jaipur\'s Raja Jai Singh.', 'जयपुर के राजा जयसिंह ने जंतर मंतर बनवाया।'),
          scene: picture(d => {
            glyph(d, samratYantra, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('This lander reached the Moon on 23 August 2023. What is its name?', 'यह लैंडर 23 अगस्त 2023 को चंद्रमा पर पहुँचा। इसका नाम क्या है?'),
          options: [bi('Vikram', 'विक्रम'), bi('Samrat', 'सम्राट'), bi('Surya', 'सूर्य')],
          answer: 0,
          why: bi("It was India's Chandrayaan mission.", 'यह भारत का चंद्रयान मिशन था।'),
          scene: picture(d => {
            d.path([[10, 196], [100, 188], [200, 198], [310, 190]], { stroke: 2.5 });
            glyph(d, lander, { at: [160, 150], size: 40 });
          }),
        },
        {
          question: bi('The stick moves close to the torch. How will its shadow change?', 'छड़ी टॉर्च के पास आती है। उसकी छाया कैसे बदलेगी?'),
          options: [bi('It gets bigger', 'बड़ी होगी'), bi('It gets smaller', 'छोटी होगी'), bi('It turns bright', 'चमकीली होगी')],
          answer: 0,
          why: bi('Close to the light, the shadow is bigger.', 'रोशनी के पास छाया बड़ी होती है।'),
          scene: picture(d => {
            glyph(d, torch, { at: [60, 120], size: 30 });
            d.line([130, 100], [130, 140], { stroke: 4 });
          }),
        },
        {
          question: bi('This lamp is lit on the night with no Moon. Which festival?', 'यह दीया उस रात जलता है जब चंद्रमा नहीं होता। कौन-सा पर्व?'),
          options: [bi('Diwali', 'दीवाली'), bi('Rakshabandhan', 'रक्षाबंधन'), bi('Buddha Poornima', 'बुद्ध पूर्णिमा')],
          answer: 0,
          why: bi('Rakshabandhan and Buddha Poornima come on a full Moon.', 'रक्षाबंधन और बुद्ध पूर्णिमा पूर्ण चंद्रमा पर आते हैं।'),
          scene: picture(d => {
            glyph(d, diya, { at: [160, 130], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'c4-evs-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      rounds: [
        { statement: bi('The Sun is the brightest object in the sky.', 'सूर्य आकाश की सबसे चमकीली वस्तु है।'), isTrue: true, why: bi('While it shines, we see no other stars.', 'जब यह होता है, बाकी तारे नहीं दिखते।') },
        { statement: bi('The Sun gives us light and heat.', 'सूर्य हमें प्रकाश और ऊष्मा देता है।'), isTrue: true, why: bi('The book says so clearly.', 'पुस्तक में यह साफ़ लिखा है।') },
        { statement: bi('Noon shadows are long.', 'दोपहर की छाया लंबी होती है।'), isTrue: false, why: bi('Noon shadows are short; morning and evening ones are long.', 'दोपहर की छाया छोटी होती है; सुबह और शाम की लंबी।') },
        { statement: bi('Morning and evening shadows point the same way.', 'सुबह और शाम की छाया एक ही ओर पड़ती है।'), isTrue: false, why: bi('Evening shadows point the opposite way.', 'शाम की छाया उलटी ओर पड़ती है।') },
        { statement: bi('The Sun seems to move from East to West.', 'सूर्य पूर्व से पश्चिम की ओर चलता प्रतीत होता है।'), isTrue: true, why: bi('It is overhead at noon.', 'दोपहर में यह सिर के ऊपर होता है।') },
        { statement: bi('On Amavasya the Moon is a full circle.', 'अमावस्या पर चंद्रमा पूरा गोल होता है।'), isTrue: false, why: bi('On Amavasya the Moon cannot be seen at all.', 'अमावस्या पर चंद्रमा बिल्कुल नहीं दिखता।') },
        { statement: bi('Early calendars came from counting days by the Moon.', 'पहले पंचांग चंद्रमा से दिन गिनकर बने।'), isTrue: true, why: bi('The shapes of the Moon repeat.', 'चंद्रमा के रूप दोहराते हैं।') },
      ],
    },
    {
      id: 'c4-evs-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each time of day with its shadow.', 'दिन के हर समय को उसकी छाया से मिलाओ।'),
          pairs: [
            { left: bi('Morning', 'सुबह'), right: bi('Long shadow', 'लंबी छाया') },
            { left: bi('Noon', 'दोपहर'), right: bi('Short shadow', 'छोटी छाया') },
            { left: bi('Evening', 'शाम'), right: bi('Long, other way', 'लंबी, उलटी ओर') },
          ],
        },
        {
          prompt: bi('Match each festival with the Moon.', 'हर पर्व को चंद्रमा से मिलाओ।'),
          pairs: [MOON_FESTIVALS[0], MOON_FESTIVALS[1], MOON_FESTIVALS[4]].map(f => ({ left: bi(f.festival.en, f.festival.hi), right: bi(f.moon.en, f.moon.hi) })),
        },
        {
          prompt: bi('Match each Moon shape with its name.', 'चंद्रमा के हर रूप को उसके नाम से मिलाओ।'),
          pairs: [
            { left: bi('Complete circle', 'पूरा गोल'), right: bi('Poornima', 'पूर्णिमा') },
            { left: bi('Not seen at all', 'बिल्कुल नहीं दिखता'), right: bi('Amavasya', 'अमावस्या') },
            { left: bi("Like a 'C'", "'C' जैसा"), right: bi('Part of the Moon', 'चंद्रमा का एक भाग') },
          ],
        },
        {
          prompt: bi('Match each time of day with the sky.', 'दिन के हर समय को आकाश से मिलाओ।'),
          pairs: [
            { left: bi('Morning', 'सुबह'), right: bi('Orange Sun', 'नारंगी सूर्य') },
            { left: bi('Afternoon', 'दोपहर'), right: bi('Strong sunlight', 'तेज़ धूप') },
            { left: bi('Night', 'रात'), right: bi('Moon and stars', 'चंद्रमा और तारे') },
          ],
        },
        {
          prompt: bi('Match each name with what it is.', 'हर नाम को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Samrat Yantra', 'सम्राट यंत्र'), right: bi('A sundial', 'धूपघड़ी') },
            { left: bi('Vikram', 'विक्रम'), right: bi('A Moon lander', 'चंद्र लैंडर') },
            { left: bi('Saptarshi', 'सप्तर्षि'), right: bi('A star pattern', 'तारों का पैटर्न') },
            { left: bi('Jai Singh', 'जयसिंह'), right: bi('Built Jantar Mantar', 'जंतर मंतर बनवाया') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi("The Sun's journey across the sky: put it in order.", 'आकाश में सूर्य की यात्रा: क्रम में लगाओ।'),
          items: [bi('Rises in the East', 'पूर्व में उगता है'), bi('Climbs higher', 'ऊपर चढ़ता है'), bi('Overhead at noon', 'दोपहर में सिर के ऊपर'), bi('Goes down in the West', 'पश्चिम में नीचे जाता है')],
        },
        {
          prompt: bi('Shadow lengths through the day: put them in order.', 'दिनभर छाया की लंबाई: क्रम में लगाओ।'),
          items: [bi('Morning: long', 'सुबह: लंबी'), bi('Noon: short', 'दोपहर: छोटी'), bi('Evening: long again', 'शाम: फिर लंबी')],
        },
        {
          prompt: bi('The torch and stick activity: put the steps in order.', 'टॉर्च और छड़ी गतिविधि: चरण क्रम में लगाओ।'),
          items: [bi('Take a torch and a stick', 'टॉर्च और छड़ी लो'), bi('Make the room dark', 'कमरा अँधेरा करो'), bi('Shine the torch on the stick', 'छड़ी पर टॉर्च डालो'), bi('Move the stick and watch', 'छड़ी हिलाकर देखो')],
        },
        {
          prompt: bi('The sky in one day: put it in order.', 'एक दिन का आकाश: क्रम में लगाओ।'),
          items: [bi('Orange morning sky', 'सुबह का नारंगी आकाश'), bi('Strong afternoon sunlight', 'दोपहर की तेज़ धूप'), bi('Sunset', 'सूर्यास्त'), bi('Moon and stars', 'चंद्रमा और तारे')],
        },
        {
          prompt: bi('Before Eid: put it in order.', 'ईद से पहले: क्रम में लगाओ।'),
          items: [bi('New Moon: no Moon seen', 'अमावस्या: चाँद नहीं दिखता'), bi('First night after: Moon seen', 'अगली पहली रात: चाँद दिखता'), bi('Eid is celebrated', 'ईद मनाई जाती है')],
        },
      ],
    },
    {
      id: 'c4-evs-ch10-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Day sky or night sky?', 'दिन का आकाश या रात का?'),
          bins: [bi('Day', 'दिन'), bi('Night', 'रात')],
          items: [
            { text: bi('Orange Sun', 'नारंगी सूर्य'), bin: 0 },
            { text: bi('Strong sunlight', 'तेज़ धूप'), bin: 0 },
            { text: bi('Sun overhead', 'सिर के ऊपर सूर्य'), bin: 0 },
            { text: bi('Twinkling stars', 'टिमटिमाते तारे'), bin: 1 },
            { text: bi('Full Moon', 'पूर्ण चंद्रमा'), bin: 1 },
            { text: bi('Saptarshi', 'सप्तर्षि'), bin: 1 },
          ],
        },
        {
          prompt: bi('Long shadow or short shadow?', 'लंबी छाया या छोटी छाया?'),
          bins: [bi('Long', 'लंबी'), bi('Short', 'छोटी')],
          items: [
            { text: bi('Early morning', 'सुबह-सुबह'), bin: 0 },
            { text: bi('Evening', 'शाम'), bin: 0 },
            { text: bi('Stick far from torch', 'छड़ी टॉर्च से दूर'), bin: 1 },
            { text: bi('Noon', 'दोपहर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Full Moon festival or no Moon festival?', 'पूर्ण चंद्रमा का पर्व या बिना चंद्रमा का?'),
          bins: [bi('Full Moon', 'पूर्ण चंद्रमा'), bi('No Moon', 'चंद्रमा नहीं')],
          items: [
            { text: bi('Rakshabandhan', 'रक्षाबंधन'), bin: 0 },
            { text: bi('Guru Poornima', 'गुरु पूर्णिमा'), bin: 0 },
            { text: bi('Buddha Poornima', 'बुद्ध पूर्णिमा'), bin: 0 },
            { text: bi('Diwali', 'दीवाली'), bin: 1 },
          ],
        },
        {
          prompt: bi('Can it tell time, or not?', 'क्या यह समय बता सकता है?'),
          bins: [bi('Tells time', 'समय बताता है'), bi('Does not', 'नहीं बताता')],
          items: [
            { text: bi('Sundial', 'धूपघड़ी'), bin: 0 },
            { text: bi('Samrat Yantra', 'सम्राट यंत्र'), bin: 0 },
            { text: bi('Clock', 'घड़ी'), bin: 0 },
            { text: bi('Torch', 'टॉर्च'), bin: 1 },
            { text: bi('Stick in the dark', 'अँधेरे में छड़ी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Seen in the sky by day, or at night?', 'आकाश में दिन में दिखे या रात में?'),
          bins: [bi('By day', 'दिन में'), bi('At night', 'रात में')],
          items: [
            { text: bi('The Sun', 'सूर्य'), bin: 0 },
            { text: bi('Orange sky at sunrise', 'सूर्योदय पर नारंगी आकाश'), bin: 0 },
            { text: bi('Thousands of stars', 'हज़ारों तारे'), bin: 1 },
            { text: bi('Star patterns', 'तारों के पैटर्न'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('The Sun gives us light and ___.', 'सूर्य हमें प्रकाश और ___ देता है।'),
          options: [bi('heat', 'ऊष्मा'), bi('rain', 'वर्षा'), bi('snow', 'बर्फ़')],
          answer: 0,
          why: bi('It is the brightest object in the sky.', 'यह आकाश की सबसे चमकीली वस्तु है।'),
        },
        {
          sentence: bi('Noon shadows are ___.', 'दोपहर की छाया ___ होती है।'),
          options: [bi('short', 'छोटी'), bi('long', 'लंबी'), bi('bright', 'चमकीली')],
          answer: 0,
          why: bi('Morning and evening shadows are long.', 'सुबह और शाम की छाया लंबी होती है।'),
        },
        {
          sentence: bi('The Sun seems to set in the ___.', 'सूर्य ___ में छिपता प्रतीत होता है।'),
          options: [bi('West', 'पश्चिम'), bi('East', 'पूर्व'), bi('middle', 'बीच')],
          answer: 0,
          why: bi('It moves from East to overhead, then to the West.', 'यह पूर्व से सिर के ऊपर, फिर पश्चिम जाता है।'),
        },
        {
          sentence: bi('A night with no Moon is called ___.', 'बिना चंद्रमा वाली रात को ___ कहते हैं।'),
          options: [bi('Amavasya', 'अमावस्या'), bi('Poornima', 'पूर्णिमा'), bi('Eid', 'ईद')],
          answer: 0,
          why: bi('It comes again and again.', 'यह बार-बार आती है।'),
        },
        {
          sentence: bi('Raja Jai Singh built Jantar Mantar in five ___.', 'राजा जयसिंह ने पाँच ___ में जंतर मंतर बनवाया।'),
          options: [bi('cities', 'नगरों'), bi('forests', 'जंगलों'), bi('rivers', 'नदियों')],
          answer: 0,
          why: bi('Jaipur, Ujjain, Delhi, Varanasi and Mathura.', 'जयपुर, उज्जैन, दिल्ली, वाराणसी और मथुरा।'),
        },
        {
          sentence: bi('If the stick is close to the light, the shadow is ___.', 'छड़ी रोशनी के पास हो तो छाया ___ होती है।'),
          options: [bi('bigger', 'बड़ी'), bi('smaller', 'छोटी'), bi('gone', 'गायब')],
          answer: 0,
          why: bi('Move the stick back and forth to see it.', 'छड़ी आगे-पीछे करके देखो।'),
        },
      ],
    },
  ],
};
