/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 1: Living Together (मिलकर साथ रहना).
 * Book: Our Wondrous World, deev101.pdf / dhev101.pdf. Game ids start with `c4-evs-ch1-`.
 * Test: __tests__/chapterGames/class4/evs/ch1.test.ts.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bench, bhelaGhar, bridge, envelope, hammer, leafPlate, letterBox, riverBand, sapling, wideBanyan } from '@/lineart/gen/class4/evs/kit';
import { BRIDGE, VAN_MAHOTSAV } from '@/lineart/lessons/class4/evs/ch1';

const days = (n: number) => same(String(n));

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 1,
  topicId: 'class4.world.1',
  games: [
    {
      id: 'c4-evs-ch1-quiz',
      kind: 'quiz',
      title: bi('Living together quiz', 'मिलकर साथ रहना: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where do the elders of Chandan’s village meet?', 'चंदन के गाँव के बुजुर्ग कहाँ मिलते हैं?'),
          options: [bi('Under the banyan tree', 'बरगद के पेड़ के नीचे'), bi('At the river', 'नदी पर'), bi('On a bus', 'बस में')],
          answer: 0,
          why: bi('The elders gather under the big banyan tree at the playground.', 'बुजुर्ग मैदान के बड़े बरगद के नीचे इकट्ठा होते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, wideBanyan, { at: [160, 196], size: 74, standing: true });
            person(d, { at: [114, 196], look: 'adult', height: 66, pose: 'sit' });
            person(d, { at: [206, 196], look: 'woman', height: 66, pose: 'sit', facing: 'left' });
          }),
        },
        {
          question: bi('What did Sameer use to fix the park benches?', 'समीर ने उद्यान की बेंच किससे ठीक की?'),
          options: [bi('Bricks and cement', 'ईंट और सीमेंट'), bi('Wood and nails', 'लकड़ी और कीलें'), bi('Bamboo and hay', 'बाँस और घास')],
          answer: 1,
          why: bi('Sameer had some wood and nails at home.', 'समीर के घर पर कुछ लकड़ियाँ और कीलें थीं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, bench, { at: [150, 196], size: 60, standing: true });
            glyph(d, hammer, { at: [250, 120], size: 24 });
          }),
        },
        {
          question: bi('People plant saplings in the rainy days of July. Which festival is it?', 'लोग जुलाई की बरसात में पौधे लगाते हैं। यह कौन-सा उत्सव है?'),
          options: [bi('Uruka', 'उरुका'), bi('Van Mahotsav', 'वन महोत्सव')],
          answer: 1,
          why: bi(`Van Mahotsav is held from ${VAN_MAHOTSAV.from} to ${VAN_MAHOTSAV.to} July, in the rainy season.`, `वन महोत्सव वर्षा ऋतु में ${VAN_MAHOTSAV.from} से ${VAN_MAHOTSAV.to} जुलाई तक मनाया जाता है।`),
          scene: picture(d => {
            ground(d);
            thing(d, 'rain', { at: [160, 50], size: 30 });
            [70, 130, 190, 250].forEach(x => sapling(d, x, 40));
          }),
        },
        {
          question: bi('People in Assam build this hut on Uruka. What is it called?', 'असम में लोग उरुका पर यह झोंपड़ी बनाते हैं। इसका नाम क्या है?'),
          options: [bi('Bhela Ghar', 'भेला घर'), bi('Khetala', 'खेताला'), bi('Post office', 'डाकघर')],
          answer: 0,
          why: bi('The hut of bamboo and hay is called Bhela Ghar.', 'बाँस और सूखी घास की झोंपड़ी को भेला घर कहते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, bhelaGhar, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Where do you drop this letter?', 'यह चिट्ठी कहाँ डालते हैं?'),
          options: [bi('Market', 'बाज़ार'), bi('Bus stop', 'बस स्टैंड'), bi('Post office', 'डाकघर')],
          answer: 2,
          why: bi('A post office keeps letters, stamps and parcels.', 'डाकघर में चिट्ठियाँ, टिकट और पार्सल रहते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, letterBox, { at: [200, 196], size: 60, standing: true });
            glyph(d, envelope, { at: [90, 100], size: 30 });
          }),
        },
        {
          question: bi('How many days did the people of Kanker take to build this bridge?', 'कांकेर के लोगों ने यह पुल कितने दिनों में बनाया?'),
          options: [days(BRIDGE.days), days(BRIDGE.days * 7), days(BRIDGE.days * 15)],
          answer: 0,
          why: bi(`The whole community built it in just ${BRIDGE.days} days.`, `पूरे समुदाय ने इसे केवल ${BRIDGE.days} दिनों में बनाया।`),
          scene: picture(d => {
            d.line([16, 140], [90, 140], { stroke: 2.5 });
            d.line([230, 140], [304, 140], { stroke: 2.5 });
            riverBand(d, 96, 224, 150, 206, { rows: 3 });
            bridge(d, 84, 236, 140, 212);
          }),
        },
        {
          question: bi('The used banana leaves go into this pit. What do they become?', 'इस्तेमाल हुए केले के पत्ते इस गड्ढे में जाते हैं। वे क्या बन जाते हैं?'),
          options: [bi('Plastic', 'प्लास्टिक'), bi('Sand', 'रेत'), bi('Manure', 'खाद')],
          answer: 2,
          why: bi('Leaves buried in a pit become manure and improve the soil.', 'गड्ढे में दबे पत्ते खाद बनकर मिट्टी को अच्छा बनाते हैं।'),
          scene: picture(d => {
            d.line([16, 150], [126, 150], { role: 'grid', stroke: 2 });
            d.line([194, 150], [304, 150], { role: 'grid', stroke: 2 });
            d.path([[126, 150], [134, 194], [186, 194], [194, 150]], { stroke: 2.5 });
            [146, 160, 174].forEach((x, i) => glyph(d, leafPlate, { at: [x, 186 - i * 10], size: 12 }));
          }),
        },
      ],
    },
    {
      id: 'c4-evs-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: living together', 'सही या गलत: मिलकर साथ रहना'),
      rounds: [
        {
          statement: bi(`Van Mahotsav is held from ${VAN_MAHOTSAV.from} to ${VAN_MAHOTSAV.to} July.`, `वन महोत्सव ${VAN_MAHOTSAV.from} से ${VAN_MAHOTSAV.to} जुलाई तक मनाया जाता है।`),
          isTrue: true,
          why: bi('It is held every year in the rainy season, in the first week of July.', 'यह हर साल वर्षा ऋतु में जुलाई के पहले सप्ताह में मनाया जाता है।'),
        },
        {
          statement: bi('Babita fixed the park benches.', 'बबिता ने उद्यान की बेंच ठीक की।'),
          isTrue: false,
          why: bi('Sameer fixed the benches. Babita repaired the street light.', 'बेंच समीर ने ठीक की। बबिता ने प्रकाश स्तंभ ठीक किया।'),
        },
        {
          statement: bi('The bridge in Kanker was made with bamboo and stones.', 'कांकेर का पुल बाँस और पत्थरों से बना था।'),
          isTrue: true,
          why: bi('The community used bamboo, stones and other material.', 'समुदाय ने बाँस, पत्थर और दूसरी सामग्री का उपयोग किया।'),
        },
        {
          statement: bi('Every ant in a colony does the same job.', 'झुंड की हर चींटी एक ही काम करती है।'),
          isTrue: false,
          why: bi('Some ants collect food, some look after babies and some protect the home.', 'कुछ चींटियाँ भोजन लाती हैं, कुछ बच्चे सँभालती हैं और कुछ घर की रक्षा करती हैं।'),
        },
        {
          statement: bi('After the feast, the banana leaves were thrown on the road.', 'भोज के बाद केले के पत्ते सड़क पर फेंक दिए गए।'),
          isTrue: false,
          why: bi('The leaves were put into a pit, where they become manure.', 'पत्ते एक गड्ढे में डाले गए, जहाँ वे खाद बन जाते हैं।'),
        },
        {
          statement: bi('Uruka is celebrated in Assam.', 'उरुका असम में मनाया जाता है।'),
          isTrue: true,
          why: bi('Uruka is the first day of Magh Bihu in Assam, on 14 January.', 'उरुका असम में माघ बिहू का पहला दिन है, 14 जनवरी को।'),
        },
        {
          statement: bi('In Sikkim, people help each other at harvest time.', 'सिक्किम में फसल कटाई के समय लोग एक-दूसरे की मदद करते हैं।'),
          isTrue: true,
          why: bi('Farming experts called Khetala come together to help.', 'खेताला कहलाने वाले कृषि जानकार मदद के लिए साथ आते हैं।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each person with what they did for the park.', 'हर व्यक्ति को उद्यान के लिए उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('John', 'जॉन'), right: bi('Wants to clean the park', 'उद्यान साफ करना चाहता है') },
            { left: bi('Mallika', 'मल्लिका'), right: bi('Makes announcements', 'घोषणाएँ करती है') },
            { left: bi('Sameer', 'समीर'), right: bi('Fixes the benches', 'बेंच ठीक करता है') },
            { left: bi('Babita', 'बबिता'), right: bi('Repairs the street light', 'प्रकाश स्तंभ ठीक करती है') },
            { left: bi('Noor', 'नूर'), right: bi('Brings saplings', 'पौधे लाता है') },
          ],
          why: bi('Each villager helped the park in their own way.', 'हर गाँव वाले ने अपने तरीके से उद्यान की मदद की।'),
        },
        {
          prompt: bi('Match each worker with a tool.', 'हर काम करने वाले को उसके औज़ार से मिलाओ।'),
          pairs: [
            { left: bi('Mason', 'मिस्त्री'), right: bi('Trowel', 'कन्नी') },
            { left: bi('Carpenter', 'बढ़ई'), right: bi('Saw', 'आरी') },
            { left: bi('Gardener', 'माली'), right: bi('Watering can', 'झारा') },
            { left: bi('Sweeper', 'सफाई कर्मी'), right: bi('Broom', 'झाड़ू') },
            { left: bi('Electrician', 'बिजली मिस्त्री'), right: bi('Pliers', 'प्लास') },
          ],
          why: bi('A mason mends walls with a trowel. Each worker has a tool.', 'मिस्त्री कन्नी से दीवार ठीक करता है। हर काम का अपना औज़ार है।'),
        },
        {
          prompt: bi('Match each place or person with how they help us.', 'हर स्थान या व्यक्ति को उसकी मदद से मिलाओ।'),
          pairs: [
            { left: bi('Health centre', 'स्वास्थ्य केंद्र'), right: bi('Treats illness', 'बीमारी का इलाज') },
            { left: bi('Police', 'पुलिस'), right: bi('Keeps us safe', 'सुरक्षा') },
            { left: bi('Shopkeeper', 'दुकानदार'), right: bi('Sells daily needs', 'रोज़ की चीज़ें बेचता है') },
            { left: bi('Road', 'सड़क'), right: bi('Joins places', 'जगहों को जोड़ती है') },
          ],
        },
        {
          prompt: bi('Match each clue with the place.', 'हर संकेत को स्थान से मिलाओ।'),
          pairs: [
            { left: bi('People wait for a ride', 'लोग सवारी का इंतज़ार करते हैं'), right: bi('Bus stop', 'बस स्टैंड') },
            { left: bi('Letters and parcels wait', 'चिट्ठियाँ और पार्सल रहते हैं'), right: bi('Post office', 'डाकघर') },
            { left: bi('Fruits and vegetables sold', 'फल-सब्ज़ियाँ बिकती हैं'), right: bi('Market', 'बाज़ार') },
            { left: bi('Swings and slides', 'झूले और फिसल-पट्टी'), right: bi('Park', 'उद्यान') },
          ],
          why: bi('These are the answers to the four riddles.', 'ये चारों पहेलियों के उत्तर हैं।'),
        },
        {
          prompt: bi('Match each one with its place in India.', 'हर एक को भारत में उसकी जगह से मिलाओ।'),
          pairs: [
            { left: bi('Uruka', 'उरुका'), right: bi('Assam', 'असम') },
            { left: bi('Khetala', 'खेताला'), right: bi('Sikkim', 'सिक्किम') },
            { left: bi('Bamboo bridge', 'बाँस का पुल'), right: bi('Chhattisgarh', 'छत्तीसगढ़') },
          ],
          why: bi('Uruka is in Assam, Khetala in Sikkim and the bridge in Kanker, Chhattisgarh.', 'उरुका असम में, खेताला सिक्किम में और पुल छत्तीसगढ़ के कांकेर में है।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch1-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        {
          prompt: bi('Put the Van Mahotsav story in order.', 'वन महोत्सव की कहानी क्रम में लगाओ।'),
          items: [bi('John wants to clean the park', 'जॉन उद्यान साफ करना चाहता है'), bi('Villagers plan under the tree', 'गाँव वाले पेड़ के नीचे योजना बनाते हैं'), bi('Groups clean and plant', 'समूह सफाई करते और पौधे लगाते हैं'), bi('Everyone shares a meal', 'सब मिलकर भोजन करते हैं')],
        },
        {
          prompt: bi('Put the bridge story in order.', 'पुल की कहानी क्रम में लगाओ।'),
          items: [bi('The river overflows', 'नदी उफान पर आती है'), bi('School is hard to reach', 'विद्यालय पहुँचना कठिन होता है'), bi('Everyone builds a bridge', 'सब मिलकर पुल बनाते हैं'), bi('Students cross easily', 'विद्यार्थी आसानी से पार करते हैं')],
        },
        {
          prompt: bi('Put the community feast in order.', 'सामुदायिक भोज को क्रम में लगाओ।'),
          items: [bi('Bring vegetables and cereals', 'सब्ज़ियाँ और अनाज लाओ'), bi('Cook the food', 'भोजन पकाओ'), bi('Hand out banana leaves', 'केले के पत्ते बाँटो'), bi('Put the leaves in a pit', 'पत्ते गड्ढे में डालो')],
        },
        {
          prompt: bi('From leaf plate to good soil: put it in order.', 'पत्तल से अच्छी मिट्टी तक: क्रम में लगाओ।'),
          items: [bi('We eat on a leaf', 'हम पत्ते पर खाते हैं'), bi('The leaf goes into a pit', 'पत्ता गड्ढे में जाता है'), bi('It becomes manure', 'वह खाद बन जाता है'), bi('The soil gets better', 'मिट्टी अच्छी हो जाती है')],
        },
        {
          prompt: bi('Put the days of Van Mahotsav in order.', 'वन महोत्सव के दिनों को क्रम में लगाओ।'),
          items: [1, 3, 5, VAN_MAHOTSAV.to].map(n => bi(`${n} July`, `${n} जुलाई`)),
          why: bi(`Van Mahotsav starts on ${VAN_MAHOTSAV.from} July and ends on ${VAN_MAHOTSAV.to} July.`, `वन महोत्सव ${VAN_MAHOTSAV.from} जुलाई से शुरू होकर ${VAN_MAHOTSAV.to} जुलाई को खत्म होता है।`),
        },
      ],
    },
    {
      id: 'c4-evs-ch1-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Which festival does each one belong to?', 'हर चीज़ किस उत्सव की है?'),
          bins: [bi('Van Mahotsav', 'वन महोत्सव'), bi('Uruka', 'उरुका')],
          items: [
            { text: bi('July', 'जुलाई'), bin: 0 },
            { text: bi('Planting trees', 'पेड़ लगाना'), bin: 0 },
            { text: bi('Rainy season', 'वर्षा ऋतु'), bin: 0 },
            { text: bi('January', 'जनवरी'), bin: 1 },
            { text: bi('Assam', 'असम'), bin: 1 },
            { text: bi('Bhela Ghar', 'भेला घर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a public place or a person who helps?', 'यह सार्वजनिक स्थान है या मदद करने वाला व्यक्ति?'),
          bins: [bi('Public place', 'सार्वजनिक स्थान'), bi('Person', 'व्यक्ति')],
          items: [
            { text: bi('School', 'विद्यालय'), bin: 0 },
            { text: bi('Market', 'बाज़ार'), bin: 0 },
            { text: bi('Park', 'उद्यान'), bin: 0 },
            { text: bi('Teacher', 'शिक्षक'), bin: 1 },
            { text: bi('Mason', 'मिस्त्री'), bin: 1 },
            { text: bi('Bus driver', 'बस चालक'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a tool or a material?', 'यह औज़ार है या सामग्री?'),
          bins: [bi('Tool', 'औज़ार'), bi('Material', 'सामग्री')],
          items: [
            { text: bi('Trowel', 'कन्नी'), bin: 0 },
            { text: bi('Saw', 'आरी'), bin: 0 },
            { text: bi('Broom', 'झाड़ू'), bin: 0 },
            { text: bi('Bricks', 'ईंटें'), bin: 1 },
            { text: bi('Cement', 'सीमेंट'), bin: 1 },
            { text: bi('Nails', 'कीलें'), bin: 1 },
          ],
          why: bi('We work with tools. We build with materials.', 'हम औज़ारों से काम करते हैं। सामग्री से चीज़ें बनाते हैं।'),
        },
        {
          prompt: bi('What was used for the feast, and what for the bridge?', 'भोज के लिए क्या लगा और पुल के लिए क्या?'),
          bins: [bi('Feast', 'भोज'), bi('Bridge', 'पुल')],
          items: [
            { text: bi('Vegetables', 'सब्ज़ियाँ'), bin: 0 },
            { text: bi('Cereals', 'अनाज'), bin: 0 },
            { text: bi('Banana leaves', 'केले के पत्ते'), bin: 0 },
            { text: bi('Bamboo', 'बाँस'), bin: 1 },
            { text: bi('Stones', 'पत्थर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it make the park better, or worse?', 'इससे उद्यान अच्छा होता है या खराब?'),
          bins: [bi('Better', 'अच्छा'), bi('Worse', 'खराब')],
          items: [
            { text: bi('Plant saplings', 'पौधे लगाना'), bin: 0 },
            { text: bi('Fix the benches', 'बेंच ठीक करना'), bin: 0 },
            { text: bi('Clean the paths', 'रास्ते साफ करना'), bin: 0 },
            { text: bi('Throw wrappers', 'रैपर फेंकना'), bin: 1 },
            { text: bi('Break branches', 'डालियाँ तोड़ना'), bin: 1 },
          ],
          why: bi('The villagers worked together to make the park clean and beautiful.', 'गाँव वालों ने मिलकर उद्यान को साफ और सुंदर बनाया।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Van Mahotsav is also called the Tree ___ Festival.', 'वन महोत्सव को वृक्ष ___ महोत्सव भी कहते हैं।'),
          options: [bi('Planting', 'रोपण'), bi('Cutting', 'कटाई'), bi('Selling', 'बिक्री')],
          answer: 0,
          why: bi('People plant trees to make the earth greener.', 'लोग धरती को हरा-भरा बनाने के लिए पेड़ लगाते हैं।'),
        },
        {
          sentence: bi('The elders meet under the big ___ tree.', 'बुजुर्ग बड़े ___ के पेड़ के नीचे मिलते हैं।'),
          options: [bi('mango', 'आम'), bi('banyan', 'बरगद'), bi('neem', 'नीम')],
          answer: 1,
          why: bi('A big banyan tree stands at the corner of the playground.', 'मैदान के कोने पर एक बड़ा बरगद का पेड़ है।'),
        },
        {
          sentence: bi('Noor brings saplings from his plant ___.', 'नूर अपनी ___ से पौधे लाता है।'),
          options: [bi('school', 'पाठशाला'), bi('kitchen', 'रसोई'), bi('nursery', 'पौधशाला')],
          answer: 2,
          why: bi('A plant nursery is a place where young plants are grown.', 'पौधशाला वह जगह है जहाँ छोटे पौधे उगाए जाते हैं।'),
        },
        {
          sentence: bi('Leaves buried in a pit become ___.', 'गड्ढे में दबे पत्ते ___ बन जाते हैं।'),
          options: [bi('manure', 'खाद'), bi('stones', 'पत्थर')],
          answer: 0,
          why: bi('Manure from leaves makes the soil better.', 'पत्तों से बनी खाद मिट्टी को अच्छा बनाती है।'),
        },
        {
          sentence: bi(`The people of Kanker built a bridge in just ___ days.`, `कांकेर के लोगों ने केवल ___ दिनों में पुल बनाया।`),
          options: [days(BRIDGE.days * 5), days(BRIDGE.days), days(BRIDGE.days * 10)],
          answer: 1,
          why: bi(`They worked together and finished it in ${BRIDGE.days} days.`, `सबने मिलकर ${BRIDGE.days} दिनों में इसे पूरा किया।`),
        },
        {
          sentence: bi('Uruka is the first day of Magh ___.', 'उरुका माघ ___ का पहला दिन है।'),
          options: [bi('Bihu', 'बिहू'), bi('Mela', 'मेला'), bi('Mahotsav', 'महोत्सव')],
          answer: 0,
          why: bi('Uruka, on 14 January, starts Magh Bihu in Assam.', 'उरुका, 14 जनवरी, असम में माघ बिहू का पहला दिन है।'),
        },
      ],
    },
  ],
};
