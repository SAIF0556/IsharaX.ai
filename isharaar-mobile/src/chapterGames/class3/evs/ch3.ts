/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 3: Celebrating Festivals (त्योहार मनाएँ एक साथ).
 * Book: Our Wondrous World, ceev103.pdf / chev103.pdf. Game ids start with `c3-evs-ch3-`.
 * Test: __tests__/chapterGames/class3/evs/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { amaltas, dish, peaks, roadSign, tulip } from '@/lineart/gen/class3/evs/kit';
import { EVEREST, EVEREST_TEXT, FILL_INS } from '@/lineart/lessons/class3/evs/ch3';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 3,
  topicId: 'class3.world.3',
  games: [
    {
      id: 'c3-evs-ch3-quiz',
      kind: 'quiz',
      title: bi('Signs, flowers and food', 'संकेत, फूल और भोजन'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does this road sign say?', 'यह सड़क संकेत क्या कहता है?'),
          options: [bi('No Parking', 'वाहन खड़ा न करें'), bi('School Ahead', 'आगे विद्यालय है'), bi('No U-Turn', 'यू-टर्न मना है')],
          answer: 0,
          why: bi('The P with a line across means you must not park here.', 'P पर आर-पार रेखा का अर्थ है कि यहाँ वाहन खड़ा न करें।'),
          scene: picture(d => roadSign(d, 'noParking', [160, 110], 60)),
        },
        {
          question: bi('What is ahead when you see this sign?', 'यह संकेत दिखे तो आगे क्या है?'),
          options: [bi('A school', 'विद्यालय'), bi('A bump in the road', 'सड़क पर उभार'), bi('People at work', 'काम करते लोग')],
          answer: 0,
          why: bi('Two children in a triangle warn that a school is ahead.', 'त्रिकोण में दो बच्चे बताते हैं कि आगे विद्यालय है।'),
          scene: picture(d => roadSign(d, 'schoolAhead', [160, 120], 64)),
        },
        {
          question: bi('Which sign is this?', 'यह कौन-सा संकेत है?'),
          options: [bi('Speed Breaker', 'गति अवरोधक'), bi('Men at Work', 'व्यक्ति काम पर हैं'), bi('No Horn Please', 'कृपया हॉर्न मत बजाएँ')],
          answer: 0,
          why: bi('The bump drawn on the road shows a speed breaker ahead.', 'सड़क पर बना उभार गति अवरोधक दिखाता है।'),
          scene: picture(d => roadSign(d, 'speedBreaker', [160, 120], 64)),
        },
        {
          question: bi('Which sign is this?', 'यह कौन-सा संकेत है?'),
          options: [bi('Men at Work', 'व्यक्ति काम पर हैं'), bi('School Ahead', 'आगे विद्यालय है'), bi('No Parking', 'वाहन खड़ा न करें')],
          answer: 0,
          why: bi('A person digging shows that people are working on the road.', 'खोदता हुआ व्यक्ति बताता है कि सड़क पर काम चल रहा है।'),
          scene: picture(d => roadSign(d, 'menAtWork', [160, 120], 64)),
        },
        {
          question: bi('Nonikaa shows Rishi this new flower. What is it?', 'नोनिका ऋषि को यह नया फूल दिखाती है। यह क्या है?'),
          options: [bi('Tulip', 'ट्यूलिप'), bi('Rose', 'गुलाब'), bi('Marigold', 'गेंदा')],
          answer: 0,
          why: bi('Nonikaa says, "This flower is a tulip."', 'नोनिका कहती है, "यह ट्यूलिप है।"'),
          scene: picture(d => {
            ground(d);
            glyph(d, tulip, { at: [160, 140], size: 56 });
          }),
        },
        {
          question: bi('These yellow flowers are used for Vishu Kani. What are they?', 'ये पीले फूल विशु कनि में लगते हैं। ये क्या हैं?'),
          options: [bi('Amaltas', 'अमलतास'), bi('Buransh', 'बुरांश'), bi('Mustard', 'सरसों')],
          answer: 0,
          why: bi('Vishu Kani uses many yellow amaltas flowers.', 'विशु कनि में बहुत से पीले अमलतास के फूल लगते हैं।'),
          scene: picture(d => glyph(d, amaltas, { at: [160, 110], size: 80 })),
        },
        {
          question: bi('This sweet is made for Holi. What is it?', 'यह मिठाई होली पर बनती है। यह क्या है?'),
          options: [bi('Gujiya', 'गुजिया'), bi('Thekua', 'ठेकुआ'), bi('Seviyan', 'सेवइयाँ')],
          answer: 0,
          why: bi('Gujiya, a half-moon sweet, is made for Holi.', 'आधे चाँद जैसी गुजिया होली पर बनती है।'),
          scene: picture(d => dish(d, 'gujiya', [160, 120], 140)),
        },
        {
          question: bi('Which is the highest mountain peak in the world?', 'दुनिया की सबसे ऊँची चोटी कौन-सी है?'),
          options: [bi('Mount Everest', 'माउंट एवरेस्ट'), bi('The sakhua tree', 'सखुआ का पेड़'), bi('Jammu', 'जम्मू')],
          answer: 0,
          why: bi(`Mount Everest is about ${EVEREST_TEXT} metres high.`, `माउंट एवरेस्ट लगभग ${EVEREST_TEXT} मीटर ऊँचा है।`),
          scene: picture(d => {
            ground(d);
            peaks(d, 196, [[80, 90, 60], [180, 160, 80], [270, 100, 46]]);
          }),
        },
      ],
    },
    {
      id: 'c3-evs-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the food with its festival.', 'भोजन को उसके त्योहार से मिलाओ।'),
          pairs: [
            { left: bi('Thekua', 'ठेकुआ'), right: bi('Chhath Puja', 'छठ पूजा') },
            { left: bi('Pitha', 'पीठा'), right: bi('Bihu', 'बिहू') },
            { left: bi('Plum cake', 'खजूर का केक'), right: bi('Christmas', 'क्रिसमस') },
            { left: bi('Gujiya', 'गुजिया'), right: bi('Holi', 'होली') },
          ],
        },
        {
          prompt: bi('Match the food with its festival.', 'भोजन को उसके त्योहार से मिलाओ।'),
          pairs: [
            { left: bi('Sadya', 'सद्या'), right: bi('Onam', 'ओणम') },
            { left: bi('Holige', 'होलिगे'), right: bi('Ugadi', 'उगादि') },
            { left: bi('Seviyan', 'सेवइयाँ'), right: bi('Eid-ul-Fitr', 'ईद-उल-फ़ित्र') },
          ],
        },
        {
          prompt: bi('Match the sign with what it means.', 'संकेत को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('No Parking', 'वाहन खड़ा न करें'), right: bi('Do not park here', 'यहाँ गाड़ी न रोको') },
            { left: bi('No U-Turn', 'यू-टर्न मना है'), right: bi('Do not turn back', 'पीछे न मुड़ो') },
            { left: bi('Speed Breaker', 'गति अवरोधक'), right: bi('A bump ahead', 'आगे उभार है') },
            { left: bi('School Ahead', 'आगे विद्यालय है'), right: bi('Children nearby', 'पास में बच्चे हैं') },
          ],
        },
        {
          prompt: bi('Match the flower with where it is from.', 'फूल को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: bi('Tulip', 'ट्यूलिप'), right: bi('Tulip festival, Kashmir', 'कश्मीर का ट्यूलिप उत्सव') },
            { left: bi('Buransh', 'बुरांश'), right: bi("Rishi's spring festival", 'ऋषि का वसंत त्योहार') },
            { left: bi('Amaltas', 'अमलतास'), right: bi('Vishu in Kerala', 'केरल का विशु') },
          ],
        },
        {
          prompt: bi('Match the festival with its place.', 'त्योहार को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: bi('Sarhul', 'सरहुल'), right: bi('Jharkhand', 'झारखंड') },
            { left: bi('Vishu', 'विशु'), right: bi('Kerala', 'केरल') },
            { left: bi('Tulip festival', 'ट्यूलिप उत्सव'), right: bi('Kashmir', 'कश्मीर') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: festivals', 'सही या गलत: त्योहार'),
      rounds: [
        { statement: bi('Rishi travels to the hills by bus.', 'ऋषि बस से पहाड़ों की ओर जाता है।'), isTrue: true, why: bi('He enjoys the bus ride and the view from the window.', 'उसे बस की सवारी और खिड़की से दिखता नज़ारा अच्छा लगता है।') },
        { statement: bi("Mama is father's brother.", 'मामा पिता के भाई होते हैं।'), isTrue: false, why: bi("Mama is mother's brother.", 'मामा माँ के भाई होते हैं।') },
        { statement: bi('Buransh flowers are red and bloom in spring.', 'बुरांश के फूल लाल होते हैं और वसंत में खिलते हैं।'), isTrue: true, why: bi("They bloom at Rishi's place in spring.", 'वे ऋषि के यहाँ वसंत में खिलते हैं।') },
        { statement: bi('Haakh is a sweet made for Holi.', 'हाख होली पर बनने वाली मिठाई है।'), isTrue: false, why: bi('Haakh is a leafy vegetable eaten with rice.', 'हाख एक पत्तेदार सब्जी है, जिसे चावल के साथ खाते हैं।') },
        { statement: bi('In spring, trees get new leaves.', 'वसंत में पेड़ों पर नई पत्तियाँ आती हैं।'), isTrue: true, why: bi('Flowers bloom, grass grows and trees get new leaves.', 'फूल खिलते हैं, घास उगती है और पेड़ों पर नई पत्तियाँ आती हैं।') },
        { statement: bi('Mount Everest is in Kerala.', 'माउंट एवरेस्ट केरल में है।'), isTrue: false, why: bi(`Mount Everest is in ${EVEREST.country.en}.`, `माउंट एवरेस्ट ${EVEREST.country.hi} में है।`) },
        { statement: bi('In Sarhul, people walk to the sakhua tree.', 'सरहुल में लोग सखुआ पेड़ तक जाते हैं।'), isTrue: true, why: bi('They carry sprouted grains and sakhua flowers.', 'वे अंकुरित अनाज और सखुआ के फूल ले जाते हैं।') },
      ],
    },
    {
      id: 'c3-evs-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Chiya and Nonikaa live in a village near the ___.', 'चिया और नोनिका ___ के पास एक गाँव में रहती हैं।'), options: [FILL_INS.near, bi('sea', 'समुद्र'), bi('desert', 'रेगिस्तान')], answer: 0, why: bi('Their small village is near the mountains.', 'उनका छोटा-सा गाँव पहाड़ों के पास है।') },
        { sentence: bi('The bus went along the ___ roads.', 'बस ___ सड़कों पर चली।'), options: [bi('straight', 'सीधी'), FILL_INS.roads, bi('sandy', 'रेतीली')], answer: 1, why: bi('Hill roads have hairpin turns.', 'पहाड़ी सड़कों पर घुमावदार मोड़ होते हैं।') },
        { sentence: bi("They walked to Mama's house on a narrow ___ road.", 'वे पतली ___ सड़क से मामा के घर गए।'), options: [FILL_INS.path, bi('concrete', 'पक्की'), bi('railway', 'रेल')], answer: 0, why: bi('The broad concrete road led to a narrow mud road.', 'चौड़ी पक्की सड़क आगे पतली कच्ची सड़क बन गई।') },
        { sentence: bi('In spring, bright red ___ flowers open on the hills.', 'वसंत में पहाड़ों पर चटक लाल ___ के फूल खिलते हैं।'), options: [bi('tulips', 'ट्यूलिप'), bi('amaltas', 'अमलतास'), FILL_INS.red], answer: 2, why: bi("Buransh flowers are red; amaltas flowers are yellow.", 'बुरांश लाल होते हैं, अमलतास पीले।') },
        { sentence: bi('___ is a leafy vegetable eaten with hot rice.', '___ एक पत्तेदार सब्जी है, जिसे गरम चावल के साथ खाते हैं।'), options: [FILL_INS.leafy, bi('Pitha', 'पीठा'), bi('Gujiya', 'गुजिया')], answer: 0, why: bi('Mami served haakh with hot rice.', 'मामी ने गरम चावल के साथ हाख परोसा।') },
        { sentence: bi('Himalaya means home of ___.', 'हिमालय का अर्थ है ___ का घर।'), options: [bi('snow', 'बर्फ'), bi('flowers', 'फूलों'), bi('rain', 'बारिश')], answer: 0, why: bi('The Himalayas are the "home of snow".', 'हिमालय "बर्फ का घर" है।') },
      ],
    },
    {
      id: 'c3-evs-ch3-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Does the sign say "do not" or warn of something ahead?', 'संकेत "मत करो" कहता है या आगे की चेतावनी देता है?'),
          bins: [bi('Do not', 'मत करो'), bi('Ahead', 'आगे है')],
          items: [
            { text: bi('No Parking', 'वाहन खड़ा न करें'), bin: 0 },
            { text: bi('No Horn Please', 'हॉर्न मत बजाएँ'), bin: 0 },
            { text: bi('No U-Turn', 'यू-टर्न मना है'), bin: 0 },
            { text: bi('Speed Breaker', 'गति अवरोधक'), bin: 1 },
            { text: bi('Men at Work', 'व्यक्ति काम पर हैं'), bin: 1 },
            { text: bi('School Ahead', 'आगे विद्यालय है'), bin: 1 },
          ],
          why: bi('"No" signs stop us doing something; the others warn of what is ahead.', '"मना" वाले संकेत रोकते हैं; बाकी आगे की चेतावनी देते हैं।'),
        },
        {
          prompt: bi('Is it a flower or a food?', 'यह फूल है या भोजन?'),
          bins: [bi('Flower', 'फूल'), bi('Food', 'भोजन')],
          items: [
            { text: bi('Tulip', 'ट्यूलिप'), bin: 0 },
            { text: bi('Buransh', 'बुरांश'), bin: 0 },
            { text: bi('Hibiscus', 'गुड़हल'), bin: 0 },
            { text: bi('Haakh', 'हाख'), bin: 1 },
            { text: bi('Thekua', 'ठेकुआ'), bin: 1 },
            { text: bi('Seviyan', 'सेवइयाँ'), bin: 1 },
          ],
          why: bi('Tulip, buransh and hibiscus are flowers; the rest are foods.', 'ट्यूलिप, बुरांश और गुड़हल फूल हैं; बाकी भोजन हैं।'),
        },
        {
          prompt: bi('Is it a festival or a festival food?', 'यह त्योहार है या त्योहार का भोजन?'),
          bins: [bi('Festival', 'त्योहार'), bi('Food', 'भोजन')],
          items: [
            { text: bi('Bihu', 'बिहू'), bin: 0 },
            { text: bi('Onam', 'ओणम'), bin: 0 },
            { text: bi('Ugadi', 'उगादि'), bin: 0 },
            { text: bi('Pitha', 'पीठा'), bin: 1 },
            { text: bi('Sadya', 'सद्या'), bin: 1 },
            { text: bi('Holige', 'होलिगे'), bin: 1 },
          ],
          why: bi('Pitha is made for Bihu, sadya for Onam and holige for Ugadi.', 'बिहू पर पीठा, ओणम पर सद्या और उगादि पर होलिगे बनते हैं।'),
        },
        {
          prompt: bi('Does it belong to Sarhul or to Vishu?', 'यह सरहुल का है या विशु का?'),
          bins: [bi('Sarhul', 'सरहुल'), bi('Vishu', 'विशु')],
          items: [
            { text: bi('Sakhua tree', 'सखुआ पेड़'), bin: 0 },
            { text: bi('Sprouted grains', 'अंकुरित अनाज'), bin: 0 },
            { text: bi('Jharkhand', 'झारखंड'), bin: 0 },
            { text: bi('Amaltas flowers', 'अमलतास के फूल'), bin: 1 },
            { text: bi('Vishu Kani', 'विशु कनि'), bin: 1 },
            { text: bi('Kerala', 'केरल'), bin: 1 },
          ],
          why: bi('Sarhul is in Jharkhand; Vishu Kani is made in Kerala.', 'सरहुल झारखंड में; विशु कनि केरल में सजाई जाती है।'),
        },
        {
          prompt: bi('Did Rishi see it on the bus ride or in the garden?', 'ऋषि ने यह बस से देखा या बगीचे में?'),
          bins: [bi('Bus ride', 'बस यात्रा'), bi('Garden', 'बगीचा')],
          items: [
            { text: bi('Hairpin turns', 'घुमावदार मोड़'), bin: 0 },
            { text: bi('Hills full of flowers', 'फूलों से ढकी पहाड़ियाँ'), bin: 0 },
            { text: bi('Tall trees far off', 'दूर ऊँचे पेड़'), bin: 0 },
            { text: bi('Rose', 'गुलाब'), bin: 1 },
            { text: bi('Marigold', 'गेंदा'), bin: 1 },
            { text: bi('Tulip', 'ट्यूलिप'), bin: 1 },
          ],
          why: bi('From the bus he saw the hills; in the garden he saw the flowers.', 'बस से उसने पहाड़ियाँ देखीं; बगीचे में फूल।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch3-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi("Put Rishi's trip in order.", 'ऋषि की यात्रा का क्रम लगाओ।'), items: [bi('Leave Jammu by bus', 'जम्मू से बस में निकलना'), bi('Ride along hairpin turns', 'घुमावदार मोड़ों से जाना'), bi('Get down at the bus stop', 'बस स्टैंड पर उतरना'), bi('Walk on the concrete road', 'पक्की सड़क पर चलना'), bi('Walk on the mud road', 'कच्ची सड़क पर चलना')] },
        { prompt: bi("Put the day at Mama's house in order.", 'मामा के घर के दिन का क्रम लगाओ।'), items: [bi('Enter the main gate', 'मुख्य द्वार से अंदर जाना'), bi('See the flowers', 'फूल देखना'), bi('Nonikaa names the tulip', 'नोनिका ट्यूलिप का नाम बताती है'), bi('Eat haakh and rice', 'हाख और चावल खाना')] },
        { prompt: bi('Put Sarhul in order.', 'सरहुल का क्रम लगाओ।'), items: [bi('Wear traditional clothes', 'पारंपरिक कपड़े पहनना'), bi('Walk to the sakhua tree', 'सखुआ पेड़ तक जाना'), bi('Thank the Earth and Sun', 'धरती और सूरज को धन्यवाद'), bi('Dance to the drums', 'ढोल पर नाचना')] },
        { prompt: bi("Put Rishi's spring festival in order.", 'ऋषि के वसंत त्योहार का क्रम लगाओ।'), items: [bi('Buransh flowers bloom', 'बुरांश खिलते हैं'), bi('Put flowers at doorsteps', 'दहलीज पर फूल रखना'), bi('Elders bless the children', 'बड़े आशीर्वाद देते हैं'), bi('Children get sweets', 'बच्चों को मिठाई मिलती है')] },
        { prompt: bi("Put Rishi's visit in order.", 'ऋषि की यात्रा का क्रम लगाओ।'), items: [bi('Travel by bus', 'बस से जाना'), bi('See the garden flowers', 'बगीचे के फूल देखना'), bi('Eat lunch with the cousins', 'बहनों के साथ खाना खाना'), bi('Return home after some days', 'कुछ दिन बाद घर लौटना')] },
      ],
    },
  ],
};
