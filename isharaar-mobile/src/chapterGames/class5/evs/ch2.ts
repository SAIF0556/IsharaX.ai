/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 2: Journey of a River (एक नदी की यात्रा).
 * Book: Our Wondrous World, eeev102.pdf / ehev102.pdf. Game ids start with `c5-evs-ch2-`.
 * Test: __tests__/chapterGames/class5/evs/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { dam } from '@/lineart/gen/science/ch2-living';
import { tumbler } from '@/lineart/gen/science/ch7-9-lab';
import { cloudShape, rainStreaks } from '@/lineart/gen/science/ch8-water';
import { mangrove, waterAtm, waterBody, waterLines } from '@/lineart/gen/class5/evs/kit';
import { CITIES, DAMS, FLOOD_TIPS, LENGTH_TEXT, MAP, MIXES } from '@/lineart/lessons/class5/evs/ch2';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 2,
  topicId: 'class5.world.2',
  games: [
    {
      id: 'c5-evs-ch2-quiz',
      kind: 'quiz',
      title: bi('River quiz', 'नदी प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Small streams flow into a big river. What are they called?', 'छोटी धाराएँ एक बड़ी नदी में मिलती हैं। उन्हें क्या कहते हैं?'),
          options: [bi('Deltas', 'डेल्टा'), bi('Tributaries', 'उपनदियाँ'), bi('Reservoirs', 'जलाशय')],
          answer: 1,
          why: bi('Streams that join a river are its tributaries. They make it bigger.', 'नदी में मिलने वाली धाराएँ उसकी उपनदियाँ हैं। वे उसे बड़ा बनाती हैं।'),
          scene: picture(d => {
            d.path([[20, 120], [160, 116], [300, 110]], { role: 'primary', stroke: 6 });
            d.path([[90, 30], [100, 118]], { role: 'primary', stroke: 2.5, at: 0.5 });
            d.path([[200, 210], [210, 114]], { role: 'primary', stroke: 2.5, at: 0.8 });
          }),
        },
        {
          question: bi('This wall holds back river water. What is it?', 'यह दीवार नदी का पानी रोकती है। यह क्या है?'),
          options: [bi('A bridge', 'पुल'), bi('A canal', 'नहर'), bi('A dam', 'बाँध')],
          answer: 2,
          why: bi('A dam stores water behind it in a reservoir.', 'बाँध अपने पीछे जलाशय में पानी जमा करता है।'),
          scene: picture(d => {
            d.rect([16, 90], [150, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.15, noStroke: true });
            waterLines(d, 20, 146, 90, { rows: 1 });
            glyph(d, dam, { at: [180, 150], size: 46 });
            d.line([16, 200], [304, 200], { stroke: 2.5 });
          }),
        },
        {
          question: bi('These trees grow where river water meets the sea. What are they?', 'ये पेड़ वहाँ उगते हैं जहाँ नदी सागर से मिलती है। ये क्या हैं?'),
          options: [bi('Mangroves', 'मैंग्रोव'), bi('Pine trees', 'चीड़ के पेड़'), bi('Cactus', 'नागफनी')],
          answer: 0,
          why: bi('Mangroves grow in the mix of fresh and salty water at a delta.', 'मैंग्रोव डेल्टा पर मीठे और खारे पानी के मेल में उगते हैं।'),
          scene: picture(d => {
            waterBody(d, 16, 304, 150, 210);
            [80, 160, 240].forEach((x, i) => glyph(d, mangrove, { at: [x, 180], size: 40, standing: true, start: i * 0.3 }));
          }),
        },
        {
          question: bi('Sugar is stirred into water. What happens?', 'पानी में चीनी घोली गई। क्या होता है?'),
          options: [bi('It floats on top', 'ऊपर तैरती है'), bi('It dissolves', 'घुल जाती है'), bi('It turns green', 'हरी हो जाती है')],
          answer: 1,
          why: bi('Sugar dissolves and cannot be seen. Oil does not dissolve.', 'चीनी घुलकर दिखती नहीं। तेल नहीं घुलता।'),
          scene: picture(d => {
            tumbler(d, { x: 160, y: 200, w: 90, h: 140, level: 0.8 });
            thing(d, 'spoon', { at: [176, 60], size: 34, rotate: 20, start: 0.5 });
          }),
        },
        {
          question: bi('Too much rain falls for days. What can a river do?', 'कई दिन बहुत ज़्यादा वर्षा होती है। नदी क्या कर सकती है?'),
          options: [bi('Dry up', 'सूख जाना'), bi('Freeze', 'जम जाना'), bi('Flood the land', 'ज़मीन डुबो देना')],
          answer: 2,
          why: bi('The river rises over its banks and floods houses, fields and roads.', 'नदी किनारों से ऊपर बहकर घर, खेत और सड़कें डुबो देती है।'),
          scene: picture(d => {
            cloudShape(d, [160, 50], 120);
            rainStreaks(d, { x: 100, y: 74, w: 120, h: 36 }, 6, { at: 0.3 });
            d.rect([16, 150], [304, 210], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 0.8 });
            waterLines(d, 20, 300, 150, { rows: 1, at: 0.8 });
          }),
        },
        {
          question: bi('What comes out when you put a coin in this machine?', 'इस मशीन में सिक्का डालने पर क्या निकलता है?'),
          options: [bi('Clean water', 'साफ़ पानी'), bi('Money', 'पैसे'), bi('Tickets', 'टिकट')],
          answer: 0,
          why: bi('Pay with a coin or a card, and a water ATM fills your bottle with clean water.', 'सिक्के या कार्ड से भुगतान करो, तो जल ए.टी.एम. बोतल में साफ़ पानी भर देता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, waterAtm, { at: [160, 196], size: 60, standing: true });
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: rivers', 'सही या गलत: नदियाँ'),
      rounds: [
        { statement: bi('The Godavari starts in the Western Ghats.', 'गोदावरी पश्चिमी घाट से शुरू होती है।'), isTrue: true, why: bi('It begins at Trimbakeshwar in Maharashtra.', 'यह महाराष्ट्र में त्र्यंबकेश्वर से शुरू होती है।') },
        { statement: bi('The Godavari is the longest river in India.', 'गोदावरी भारत की सबसे लंबी नदी है।'), isTrue: false, why: bi(`It is second, at ${LENGTH_TEXT} km. The Ganga is longer.`, `यह ${LENGTH_TEXT} किलोमीटर के साथ दूसरी है। गंगा लंबी है।`) },
        { statement: bi('A perennial river flows all through the year.', 'बारहमासी नदी पूरे वर्ष बहती है।'), isTrue: true, why: bi('Seasonal rivers flow only in the rainy season.', 'मौसमी नदियाँ केवल वर्षा ऋतु में बहती हैं।') },
        { statement: bi('Oil dissolves in water like sugar does.', 'तेल चीनी की तरह पानी में घुल जाता है।'), isTrue: false, why: bi('Oil stays as a layer and drops. It does not dissolve.', 'तेल परत और बूँदों में रहता है। यह घुलता नहीं।') },
        { statement: bi('Water that looks clear is always safe to drink.', 'साफ़ दिखने वाला पानी हमेशा पीने लायक होता है।'), isTrue: false, why: bi('Harmful things can dissolve and hide in clear water.', 'हानिकारक चीज़ें घुलकर साफ़ पानी में छिप सकती हैं।') },
        { statement: bi('Trees help the soil soak up rainwater.', 'पेड़ मिट्टी को वर्षा का पानी सोखने में मदद करते हैं।'), isTrue: true, why: bi('Trees slow the water down, so less of it rushes away.', 'पेड़ पानी को धीमा करते हैं, इसलिए कम पानी तेज़ी से बहता है।') },
        { statement: bi('During a flood, it is safe to walk in flood water.', 'बाढ़ के समय बाढ़ के पानी में चलना सुरक्षित है।'), isTrue: false, why: bi('Flood water can be deep, fast and dirty. Go to higher ground.', 'बाढ़ का पानी गहरा, तेज़ और गंदा हो सकता है। ऊँची जगह जाओ।') },
        { statement: bi(`More than ${DAMS} dams store water from the Godavari.`, `${DAMS} से ज़्यादा बाँध गोदावरी का पानी रोकते हैं।`), isTrue: true, why: bi('The water is used for drinking, crops and electricity.', 'यह पानी पीने, फ़सलों और बिजली के काम आता है।') },
      ],
    },
    {
      id: 'c5-evs-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Tributary', 'उपनदी'), right: bi('A stream that joins a river', 'नदी में मिलने वाली धारा') },
            { left: bi('Delta', 'डेल्टा'), right: bi('Fan of streams near the sea', 'सागर के पास धाराओं का पंखा') },
            { left: bi('Reservoir', 'जलाशय'), right: bi('Lake behind a dam', 'बाँध के पीछे की झील') },
            { left: bi('Seasonal river', 'मौसमी नदी'), right: bi('Flows only in the rains', 'केवल वर्षा में बहती है') },
          ],
        },
        {
          prompt: bi('Match the flood problem with what it harms.', 'बाढ़ की समस्या को उससे होने वाले नुकसान से मिलाओ।'),
          pairs: [
            { left: bi('Dirty water', 'गंदा पानी'), right: bi('Safe drinking water', 'पीने का साफ़ पानी') },
            { left: bi('Broken roads', 'टूटी सड़कें'), right: bi('Travel', 'आना-जाना') },
            { left: bi('Lost crops', 'नष्ट फ़सलें'), right: bi('Food supply', 'भोजन की आपूर्ति') },
            { left: bi('No electricity', 'बिजली नहीं'), right: bi('Lights and fans', 'बत्ती और पंखे') },
            { left: bi('Schools shut', 'विद्यालय बंद'), right: bi('Learning', 'पढ़ाई') },
          ],
          why: bi('A flood can upset almost every part of daily life.', 'बाढ़ रोज़ के जीवन के लगभग हर हिस्से को बिगाड़ सकती है।'),
        },
        {
          prompt: bi('Match the river that joins the Godavari, the dam and the park.', 'गोदावरी से जुड़ी नदी, बाँध और उद्यान का मिलान करो।'),
          pairs: [
            { left: MAP.tributaries[1], right: bi('A tributary', 'एक उपनदी') },
            { left: MAP.dams[1], right: bi('Holds back water', 'पानी रोकता है') },
            { left: MAP.parks[1], right: bi('Home of tigers', 'बाघों का घर') },
          ],
        },
        {
          prompt: bi('Match the city with what happened there.', 'शहर को वहाँ हुई घटना से मिलाओ।'),
          pairs: [
            ...CITIES.map(c => ({ left: bi(`${c.city.en} ${c.year}`, `${c.city.hi} ${c.year}`), right: c.what })),
            { left: bi('Nashik', 'नासिक'), right: bi('Holy dips in the Godavari', 'गोदावरी में पवित्र डुबकी') },
          ],
        },
        {
          prompt: bi('Match what is in the water with what it does.', 'पानी में क्या है, उसे उसके असर से मिलाओ।'),
          pairs: [
            { left: MIXES[0].name, right: bi('Dissolves and hides', 'घुलकर छिप जाती है') },
            { left: MIXES[1].name, right: bi('Floats in drops', 'बूँदों में तैरता है') },
            { left: bi('Fertiliser', 'उर्वरक'), right: bi('Plants grow too fast', 'पौधे बहुत तेज़ बढ़ते हैं') },
            { left: bi('Plastic', 'प्लास्टिक'), right: bi('Harms fish and birds', 'मछली और पक्षियों को नुकसान') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch2-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Does it help a river or harm it?', 'यह नदी की मदद करता है या नुकसान?'),
          bins: [bi('Helps', 'मदद'), bi('Harms', 'नुकसान')],
          items: [
            { text: bi('Planting trees', 'पेड़ लगाना'), bin: 0 },
            { text: bi('Throwing plastic', 'प्लास्टिक फेंकना'), bin: 1 },
            { text: bi('Using a cloth bag', 'कपड़े का थैला'), bin: 0 },
            { text: bi('Factory waste water', 'कारख़ाने का गंदा पानी'), bin: 1 },
            { text: bi('Saving water', 'पानी बचाना'), bin: 0 },
            { text: bi('Too much fertiliser', 'बहुत ज़्यादा उर्वरक'), bin: 1 },
          ],
          why: bi('Waste and chemicals pollute rivers. Trees and less waste protect them.', 'कचरा और रसायन नदी को गंदा करते हैं। पेड़ और कम कचरा उसे बचाते हैं।'),
        },
        {
          prompt: bi('Flood safety: before, during or after?', 'बाढ़ में सुरक्षा: पहले, दौरान या बाद में?'),
          bins: [bi('Before', 'पहले'), bi('During', 'दौरान'), bi('After', 'बाद में')],
          items: [
            ...FLOOD_TIPS.before.slice(0, 2).map(t => ({ text: t, bin: 0 })),
            ...FLOOD_TIPS.during.slice(1, 3).map(t => ({ text: t, bin: 1 })),
            ...FLOOD_TIPS.after.slice(0, 2).map(t => ({ text: t, bin: 2 })),
          ],
        },
        {
          prompt: bi('Does it dissolve in water?', 'क्या यह पानी में घुलता है?'),
          bins: [bi('Dissolves', 'घुलता है'), bi('Does not', 'नहीं घुलता')],
          items: [
            { text: bi('Sugar', 'चीनी'), bin: 0 },
            { text: bi('Cooking oil', 'खाने का तेल'), bin: 1 },
            { text: bi('Salt', 'नमक'), bin: 0 },
            { text: bi('Plastic wrapper', 'प्लास्टिक का रैपर'), bin: 1 },
            { text: bi('Soap', 'साबुन'), bin: 0 },
          ],
          why: bi('Things that dissolve can hide in clear water.', 'घुलने वाली चीज़ें साफ़ पानी में छिप सकती हैं।'),
        },
        {
          prompt: bi('Does it save water or waste it?', 'इससे पानी बचता है या बर्बाद होता है?'),
          bins: [bi('Saves', 'बचाता है'), bi('Wastes', 'बर्बाद करता है')],
          items: [
            { text: bi('Tap off while brushing', 'मंजन करते समय नल बंद'), bin: 0 },
            { text: bi('A leaking tap', 'टपकता नल'), bin: 1 },
            { text: bi('Fruit-wash water on plants', 'फल धोने का पानी पौधों में'), bin: 0 },
            { text: bi('Tap left running', 'खुला छोड़ा नल'), bin: 1 },
            { text: bi('Fixing leaks with an adult', 'बड़ों के साथ रिसाव ठीक करना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Where do they live?', 'ये कहाँ रहते हैं?'),
          bins: [bi('In the forest', 'जंगल में'), bi('In the water', 'पानी में')],
          items: [
            { text: bi('Tiger', 'बाघ'), bin: 0 },
            { text: bi('Fish', 'मछली'), bin: 1 },
            { text: bi('Barking deer', 'भौंकने वाला हिरण'), bin: 0 },
            { text: bi('River dolphin', 'नदी डॉल्फ़िन'), bin: 1 },
            { text: bi('Golden gecko', 'सुनहरी छिपकली'), bin: 0 },
            { text: bi('Hilsa', 'हिल्सा'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch2-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi("Order the Godavari's journey from start to end.", 'गोदावरी की यात्रा शुरू से अंत तक क्रम से लगाओ।'),
          items: [bi('A small stream in the hills', 'पहाड़ों में छोटी धारा'), bi('Tributaries join it', 'उपनदियाँ मिलती हैं'), bi('It splits into a delta', 'डेल्टा में बँटती है'), bi('It meets the Bay of Bengal', 'बंगाल की खाड़ी में मिलती है')],
        },
        {
          prompt: bi('Order the states it flows through, from its start.', 'शुरू से, जिन राज्यों से यह बहती है उन्हें क्रम से लगाओ।'),
          items: [...MAP.states],
          why: bi('It starts in Maharashtra and reaches the sea in Andhra Pradesh.', 'यह महाराष्ट्र से शुरू होकर आंध्र प्रदेश में सागर तक पहुँचती है।'),
        },
        {
          prompt: bi('How does a green blanket form?', 'हरित आवरण कैसे बनता है?'),
          items: [bi('Fertiliser is used on farms', 'खेतों में उर्वरक डाला जाता है'), bi('It washes into the river', 'यह बहकर नदी में जाता है'), bi('Water plants grow fast', 'जलीय पौधे तेज़ी से बढ़ते हैं'), bi('Fish find it hard to breathe', 'मछलियों को साँस में कठिनाई')],
        },
        {
          prompt: bi('How does a dam help in a dry month?', 'सूखे महीने में बाँध कैसे मदद करता है?'),
          items: [bi('Rain fills the river', 'वर्षा से नदी भरती है'), bi('The dam holds water back', 'बाँध पानी रोकता है'), bi('A reservoir forms', 'जलाशय बनता है'), bi('Water is let out when needed', 'ज़रूरत पर पानी छोड़ा जाता है')],
        },
        {
          prompt: bi('Put the sugar test in order.', 'चीनी वाला प्रयोग क्रम से लगाओ।'),
          items: [bi('Fill a glass with water', 'गिलास में पानी भरो'), bi('Add a spoon of sugar', 'एक चम्मच चीनी डालो'), bi('Stir well', 'अच्छी तरह घोलो'), bi('The sugar cannot be seen', 'चीनी दिखती नहीं')],
        },
      ],
    },
    {
      id: 'c5-evs-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('The Godavari flows into the Bay of ___.', 'गोदावरी ___ की खाड़ी में मिलती है।'), options: [bi('Kutch', 'कच्छ'), bi('Bengal', 'बंगाल'), bi('Mannar', 'मन्नार')], answer: 1, why: bi('It flows east across India to the Bay of Bengal.', 'यह भारत में पूर्व की ओर बहकर बंगाल की खाड़ी में मिलती है।') },
        { sentence: bi('The Godavari is also called Dakshina ___.', 'गोदावरी को दक्षिण ___ भी कहते हैं।'), options: [bi('Ganga', 'गंगा'), bi('Yamuna', 'यमुना'), bi('Kaveri', 'कावेरी')], answer: 0, why: bi('It flows through southern India and is holy to many.', 'यह दक्षिण भारत से बहती है और बहुत लोगों के लिए पवित्र है।') },
        { sentence: bi('Water collects behind a dam in a ___.', 'बाँध के पीछे पानी ___ में जमा होता है।'), options: [bi('delta', 'डेल्टा'), bi('stream', 'धारा'), bi('reservoir', 'जलाशय')], answer: 2, why: bi('A reservoir is the big lake that forms behind a dam.', 'जलाशय वह बड़ी झील है जो बाँध के पीछे बनती है।') },
        { sentence: bi('With no trees, rainwater rushes off and can cause a ___.', 'पेड़ न हों तो वर्षा का पानी तेज़ी से बहकर ___ ला सकता है।'), options: [bi('drought', 'सूखा'), bi('flood', 'बाढ़'), bi('rainbow', 'इंद्रधनुष')], answer: 1, why: bi('Trees slow water so the soil can soak it up.', 'पेड़ पानी को धीमा करते हैं ताकि मिट्टी उसे सोख सके।') },
        { sentence: bi('Turn off the ___ while you brush your teeth.', 'दाँत साफ़ करते समय ___ बंद रखो।'), options: [bi('light', 'बत्ती'), bi('fan', 'पंखा'), bi('tap', 'नल')], answer: 2, why: bi('A running tap wastes a lot of clean water.', 'खुला नल बहुत सारा साफ़ पानी बर्बाद करता है।') },
        { sentence: bi('Mangroves grow where freshwater meets ___ sea water.', 'मैंग्रोव वहाँ उगते हैं जहाँ मीठा पानी ___ समुद्री पानी से मिलता है।'), options: [bi('salty', 'खारे'), bi('frozen', 'जमे हुए'), bi('boiling', 'उबलते')], answer: 0, why: bi('At the delta, river water mixes with the salty sea.', 'डेल्टा पर नदी का पानी खारे समुद्र से मिलता है।') },
      ],
    },
  ],
};
