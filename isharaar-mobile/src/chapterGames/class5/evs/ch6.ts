/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 6: Some Unique Places (कुछ अनूठे स्थान).
 * Book: Our Wondrous World, eeev106.pdf / ehev106.pdf. Game ids start with `c5-evs-ch6-`.
 * Test: __tests__/chapterGames/class5/evs/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { adjutant, coral, faceMask, lifeJacket, macaque, mangrove, waterBody } from '@/lineart/gen/class5/evs/kit';
import { MANGO_TYPES, PROTECTED_AREAS, ROUTE, SEA_ANIMALS } from '@/lineart/lessons/class5/evs/ch6';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 6,
  topicId: 'class5.world.6',
  games: [
    {
      id: 'c5-evs-ch6-quiz',
      kind: 'quiz',
      title: bi('Unique places quiz', 'अनूठे स्थान प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Why must you wear this on a ferry?', 'नाव पर इसे क्यों पहनना चाहिए?'),
          options: [bi('To keep warm', 'गर्मी के लिए'), bi('It keeps you afloat', 'यह तुम्हें तैराए रखता है'), bi('To look smart', 'सुंदर दिखने के लिए')],
          answer: 1,
          why: bi('Wear a life jacket even if you can swim.', 'तैरना आता हो तब भी जीवन रक्षक जैकेट पहनो।'),
          scene: picture(d => {
            glyph(d, lifeJacket, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What does a coral reef give fish?', 'प्रवाल भित्ति मछलियों को क्या देती है?'),
          options: [bi('Shelter', 'आश्रय'), bi('Fresh water', 'मीठा पानी'), bi('Sunlight', 'धूप')],
          answer: 0,
          why: bi('Tiny corals build reefs where many sea creatures hide and live.', 'छोटे प्रवाल भित्ति बनाते हैं, जहाँ कई समुद्री जीव छिपते और रहते हैं।'),
          scene: picture(d => {
            waterBody(d, 16, 304, 30, 230);
            [90, 160, 230].forEach((x, i) => glyph(d, coral, { at: [x, 200], size: 40, standing: true, start: i * 0.2 }));
          }),
        },
        {
          question: bi('Where do these trees grow?', 'ये पेड़ कहाँ उगते हैं?'),
          options: [bi('In deserts', 'रेगिस्तान में'), bi('On snowy peaks', 'बर्फ़ीली चोटियों पर'), bi('In muddy, salty land', 'दलदली, खारी भूमि में')],
          answer: 2,
          why: bi('Mangroves grow where rivers meet the sea, like the Sundarbans.', 'मैंग्रोव वहाँ उगते हैं जहाँ नदी समुद्र से मिलती है, जैसे सुंदरवन।'),
          scene: picture(d => {
            waterBody(d, 16, 304, 170, 230);
            [90, 160, 230].forEach((x, i) => glyph(d, mangrove, { at: [x, 170], size: 50, standing: true, start: i * 0.2 }));
          }),
        },
        {
          question: bi('Why is this mask worn on the back of the head?', 'यह मुखौटा सिर के पीछे क्यों पहना जाता है?'),
          options: [bi('To confuse tigers', 'बाघों को भ्रमित करने'), bi('For a play', 'नाटक के लिए'), bi('To keep off rain', 'बारिश से बचने')],
          answer: 0,
          why: bi('Tigers often attack from behind; a face may confuse them.', 'बाघ अक्सर पीछे से हमला करते हैं; चेहरा उन्हें भ्रमित कर सकता है।'),
          scene: picture(d => {
            glyph(d, faceMask, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which bird do people in Assam protect?', 'असम के लोग किस पक्षी की रक्षा करते हैं?'),
          options: [bi('Peacock', 'मोर'), bi('Hargila stork', 'हरगिला सारस'), bi('Sparrow', 'गौरैया')],
          answer: 1,
          why: bi('Women teach children to guard hargila nests, and numbers are rising.', 'महिलाएँ बच्चों को हरगिला के घोंसले बचाना सिखाती हैं; संख्या बढ़ रही है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, adjutant, { at: [160, 196], size: 90, standing: true });
          }),
        },
        {
          question: bi('This lion-tailed macaque lives only in which place?', 'शेर-पूँछ वाला मकाक केवल कहाँ रहता है?'),
          options: [bi('Sundarbans', 'सुंदरवन'), bi('Ladakh', 'लद्दाख़'), bi('Western Ghats', 'पश्चिमी घाट')],
          answer: 2,
          why: bi('Many plants and animals of the Western Ghats live nowhere else.', 'पश्चिमी घाट के कई पौधे और जीव और कहीं नहीं मिलते।'),
          scene: picture(d => {
            ground(d);
            glyph(d, macaque, { at: [160, 196], size: 80, standing: true });
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: unique places', 'सही या गलत: अनूठे स्थान'),
      rounds: [
        { statement: bi('Kanyakumari is the southernmost tip of all of India.', 'कन्याकुमारी पूरे भारत का सबसे दक्षिणी छोर है।'), isTrue: false, why: bi('It is the tip of the mainland; Indira Point, on the islands, is further south.', 'यह मुख्य भूमि का छोर है; द्वीपों पर इंदिरा पॉइंट और दक्षिण में है।') },
        { statement: bi('An island has water on all sides.', 'द्वीप के चारों ओर पानी होता है।'), isTrue: true, why: bi('India has over a thousand islands.', 'भारत में एक हज़ार से अधिक द्वीप हैं।') },
        { statement: bi('Good swimmers need not wear a life jacket.', 'अच्छे तैराकों को जीवन रक्षक जैकेट नहीं चाहिए।'), isTrue: false, why: bi('Everyone wears one on a ferry.', 'नाव पर सबको पहननी चाहिए।') },
        { statement: bi('The Sundarbans is the largest mangrove forest in the world.', 'सुंदरवन विश्व का सबसे बड़ा मैंग्रोव वन है।'), isTrue: true, why: bi('It grows where the Ganga meets the sea.', 'यह वहाँ है जहाँ गंगा समुद्र से मिलती है।') },
        { statement: bi('Living root bridges are made of cement.', 'जीवित जड़ पुल सीमेंट से बनते हैं।'), isTrue: false, why: bi('They are tree roots grown across streams.', 'ये धाराओं के पार उगाई गई पेड़ों की जड़ें हैं।') },
        { statement: bi(`A survey found over ${MANGO_TYPES} kinds of mango in the Western Ghats.`, `सर्वेक्षण में पश्चिमी घाट में आम की ${MANGO_TYPES} से अधिक किस्में मिलीं।`), isTrue: true, why: bi('Students, farmers and experts worked together.', 'विद्यार्थियों, किसानों और विशेषज्ञों ने मिलकर काम किया।') },
        { statement: bi('People stopped a dam to save Silent Valley.', 'लोगों ने शांत घाटी बचाने के लिए बाँध रुकवाया।'), isTrue: true, why: bi('Villagers, students and scientists joined the movement.', 'गाँववाले, विद्यार्थी और वैज्ञानिक आंदोलन में जुड़े।') },
        { statement: bi(`The Western Ghats have fewer than ${PROTECTED_AREAS / 10} protected areas.`, `पश्चिमी घाट में ${PROTECTED_AREAS / 10} से कम संरक्षित क्षेत्र हैं।`), isTrue: false, why: bi(`There are over ${PROTECTED_AREAS}.`, `यहाँ ${PROTECTED_AREAS} से अधिक हैं।`) },
      ],
    },
    {
      id: 'c5-evs-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        { prompt: bi('Match each sea animal with its feature.', 'हर समुद्री जीव को उसकी विशेषता से मिलाओ।'), pairs: SEA_ANIMALS.slice(0, 4).map(a => ({ left: a.name, right: a.fact })) },
        { prompt: bi('Match more sea animals with their features.', 'और समुद्री जीवों को उनकी विशेषता से मिलाओ।'), pairs: SEA_ANIMALS.slice(3, 6).map(a => ({ left: a.name, right: a.fact })) },
        {
          prompt: bi('Match the place with something found there.', 'स्थान को वहाँ मिलने वाली चीज़ से मिलाओ।'),
          pairs: [
            { left: ROUTE[0], right: bi('Andaman hornbill', 'अंडमान धनेश') },
            { left: ROUTE[1], right: bi('Breathing roots', 'साँस लेने वाली जड़ें') },
            { left: ROUTE[2], right: bi('Living root bridges', 'जीवित जड़ पुल') },
            { left: ROUTE[3], right: bi('Lion-tailed macaque', 'शेर-पूँछ वाला मकाक') },
          ],
        },
        {
          prompt: bi('Match the thing with what it does.', 'चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Buttress roots', 'फैली जड़ें'), right: bi('Hold a tall tree up', 'ऊँचे पेड़ को थामें') },
            { left: bi('Mangrove roots', 'मैंग्रोव जड़ें'), right: bi('Stop waves taking land', 'लहरों से ज़मीन बचाएँ') },
            { left: bi('Life jacket', 'जीवन रक्षक जैकेट'), right: bi('Keeps you afloat', 'तैराए रखे') },
            { left: bi('Ghost pepper', 'भूत जोलोकिया'), right: bi('Keeps elephants off crops', 'हाथियों को दूर रखे') },
          ],
        },
        {
          prompt: bi('Match the margin fact.', 'तथ्य मिलाओ।'),
          pairs: [
            { left: bi('Mawsynram', 'मासिनराम'), right: bi('Wettest inhabited place', 'सबसे नम बसा स्थान') },
            { left: bi('Sikkim', 'सिक्किम'), right: bi('First organic state', 'पहला जैविक राज्य') },
            { left: bi('Apatani farmers', 'अपातानी किसान'), right: bi('Rice and fish together', 'धान और मछली साथ') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch6-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Islands, Sundarbans or Western Ghats?', 'द्वीप, सुंदरवन या पश्चिमी घाट?'),
          bins: [bi('Islands', 'द्वीप'), bi('Sundarbans', 'सुंदरवन'), bi('Western Ghats', 'पश्चिमी घाट')],
          items: [
            { text: bi('Coral reefs', 'प्रवाल भित्तियाँ'), bin: 0 },
            { text: bi('Andaman wood pigeon', 'अंडमान वन कबूतर'), bin: 0 },
            { text: bi('Mangrove forest', 'मैंग्रोव वन'), bin: 1 },
            { text: bi('Tiger masks', 'बाघ मुखौटे'), bin: 1 },
            { text: bi('Lion-tailed macaque', 'शेर-पूँछ वाला मकाक'), bin: 2 },
            { text: bi('Silent Valley', 'शांत घाटी'), bin: 2 },
          ],
        },
        {
          prompt: bi('Lives in the sea or on land?', 'समुद्र में रहता है या ज़मीन पर?'),
          bins: [bi('Sea', 'समुद्र'), bi('Land', 'ज़मीन')],
          items: [
            { text: bi('Octopus', 'ऑक्टोपस'), bin: 0 },
            { text: bi('Hornbill', 'धनेश'), bin: 1 },
            { text: bi('Jellyfish', 'जेलीफ़िश'), bin: 0 },
            { text: bi('Macaque', 'मकाक'), bin: 1 },
            { text: bi('Seahorse', 'समुद्री घोड़ा'), bin: 0 },
          ],
        },
        {
          prompt: bi('Helps protect nature or harms it?', 'प्रकृति को बचाता है या हानि करता है?'),
          bins: [bi('Protects', 'बचाता है'), bi('Harms', 'हानि करता है')],
          items: [
            { text: bi('Guarding stork nests', 'सारस के घोंसले बचाना'), bin: 0 },
            { text: bi('Cutting mangroves', 'मैंग्रोव काटना'), bin: 1 },
            { text: bi('Protected areas', 'संरक्षित क्षेत्र'), bin: 0 },
            { text: bi('Flooding a rainforest', 'वर्षावन डुबोना'), bin: 1 },
            { text: bi('Caring for root bridges', 'जड़ पुलों की देखभाल'), bin: 0 },
          ],
        },
        {
          prompt: bi('Northeast state or not?', 'पूर्वोत्तर राज्य है या नहीं?'),
          bins: [bi('Northeast', 'पूर्वोत्तर'), bi('Not Northeast', 'पूर्वोत्तर नहीं')],
          items: [
            { text: bi('Assam', 'असम'), bin: 0 },
            { text: bi('Kerala', 'केरल'), bin: 1 },
            { text: bi('Meghalaya', 'मेघालय'), bin: 0 },
            { text: bi('Gujarat', 'गुजरात'), bin: 1 },
            { text: bi('Sikkim', 'सिक्किम'), bin: 0 },
          ],
        },
        {
          prompt: bi('Safe or unsafe on a ferry?', 'नाव पर सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi('Wear a life jacket', 'जीवन रक्षक जैकेट पहनो'), bin: 0 },
            { text: bi('Lean over the edge', 'किनारे पर झुकना'), bin: 1 },
            { text: bi('Follow the crew', 'कर्मियों की बात मानो'), bin: 0 },
            { text: bi('Jump between boats', 'नावों के बीच कूदना'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Follow Shanti’s journey.', 'शांति की यात्रा के क्रम में लगाओ।'), items: [ROUTE[0], ROUTE[1], ROUTE[2], ROUTE[3], ROUTE[4]] },
        { prompt: bi('Do the paper-tube test.', 'कागज़ की नली वाला प्रयोग करो।'), items: [bi('Roll paper into a tube', 'कागज़ की नली बनाओ'), bi('Glue the edge', 'किनारा चिपकाओ'), bi('Try to stand it: it falls', 'खड़ा करो: गिरती है'), bi('Add triangles at the base', 'नीचे त्रिभुज लगाओ'), bi('Now it stands', 'अब खड़ी रहती है')] },
        { prompt: bi('How a root bridge grows.', 'जड़ पुल कैसे बनता है।'), items: [bi('A tree grows by a stream', 'धारा के पास पेड़ उगता है'), bi('Roots are guided across', 'जड़ें पार ले जाई जाती हैं'), bi('Roots grow thick', 'जड़ें मोटी होती हैं'), bi('People walk across', 'लोग पार चलते हैं')] },
        { prompt: bi('Board a ferry safely.', 'सुरक्षित रूप से नाव पर चढ़ो।'), items: [bi('Listen to safety rules', 'सुरक्षा नियम समझो'), bi('Put on a life jacket', 'जीवन रक्षक जैकेट पहनो'), bi('Board the ferry', 'नाव पर चढ़ो'), bi('Sit down calmly', 'शांति से बैठो')] },
        { prompt: bi('How Silent Valley was saved.', 'शांत घाटी कैसे बची।'), items: [bi('A dam is planned', 'बाँध की योजना बनती है'), bi('People see the danger', 'लोग ख़तरा समझते हैं'), bi('They join together', 'वे एकजुट होते हैं'), bi('The dam is stopped', 'बाँध रुक जाता है')] },
      ],
    },
    {
      id: 'c5-evs-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('An ___ is land with water all around it.', '___ चारों ओर पानी से घिरी भूमि है।'), options: [bi('island', 'द्वीप'), bi('valley', 'घाटी'), bi('desert', 'रेगिस्तान')], answer: 0, why: bi('The Andaman and Nicobar Islands are a chain of them.', 'अंडमान और निकोबार द्वीप समूह इनकी एक श्रृंखला है।') },
        { sentence: bi('Mangrove roots poke out of the water to help them ___.', 'मैंग्रोव की जड़ें ___ के लिए पानी से बाहर निकलती हैं।'), options: [bi('drink', 'पीने'), bi('breathe', 'साँस लेने'), bi('walk', 'चलने')], answer: 1, why: bi('Muddy salt water has little air in it.', 'दलदली खारे पानी में हवा कम होती है।') },
        { sentence: bi('The Seven Sisters and Sikkim make up ___ India.', 'सात बहनें और सिक्किम मिलकर ___ भारत बनाते हैं।'), options: [bi('southern', 'दक्षिणी'), bi('western', 'पश्चिमी'), bi('northeast', 'पूर्वोत्तर')], answer: 2, why: bi('There are eight states in all.', 'कुल आठ राज्य हैं।') },
        { sentence: bi('Several rivers, like the ___, begin in the Western Ghats.', 'कई नदियाँ, जैसे ___, पश्चिमी घाट से निकलती हैं।'), options: [bi('Kaveri', 'कावेरी'), bi('Ganga', 'गंगा'), bi('Yamuna', 'यमुना')], answer: 0, why: bi('The Ganga and Yamuna begin in the Himalaya.', 'गंगा और यमुना हिमालय से निकलती हैं।') },
        { sentence: bi('In a protected area, cutting ___ is not allowed.', 'संरक्षित क्षेत्र में ___ काटना मना है।'), options: [bi('paper', 'कागज़'), bi('trees', 'पेड़'), bi('hair', 'बाल')], answer: 1, why: bi('These areas keep plants and animals safe.', 'ये क्षेत्र पौधों और जीवों को सुरक्षित रखते हैं।') },
        { sentence: bi('At Kanyakumari, ___ seas meet.', 'कन्याकुमारी में ___ सागर मिलते हैं।'), options: [bi('two', 'दो'), bi('five', 'पाँच'), bi('three', 'तीन')], answer: 2, why: bi('The Arabian Sea, the Bay of Bengal and the Indian Ocean.', 'अरब सागर, बंगाल की खाड़ी और हिंद महासागर।') },
      ],
    },
  ],
};
