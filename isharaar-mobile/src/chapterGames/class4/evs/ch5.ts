/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 5: Food for Health (स्वास्थ्य के लिए भोजन).
 * Book: Our Wondrous World, deev105.pdf / dhev105.pdf. Game ids start with `c4-evs-ch5-`.
 * Test: __tests__/chapterGames/class4/evs/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { solarCooker } from '@/lineart/gen/science/ch11-treasures';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { burger, chips, hotBowl, labelledJar, steamer, thali, watermelon } from '@/lineart/gen/class4/evs/kit';
import { FOOD_GROUPS, HONEY_LABEL, TASTE_EXAMPLES, UGADI_STATES } from '@/lineart/lessons/class4/evs/ch5';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 5,
  topicId: 'class4.world.5',
  games: [
    {
      id: 'c4-evs-ch5-quiz',
      kind: 'quiz',
      title: bi('Food for health quiz', 'स्वास्थ्य के लिए भोजन: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Ugadi Pachadi has how many tastes?', 'उगादि पचड़ी में कितने स्वाद होते हैं?'),
          options: [bi('Two', 'दो'), bi('Four', 'चार'), bi('Six', 'छह')],
          answer: 2,
          why: bi('Sweet, sour, salty, pungent, bitter and astringent: six tastes.', 'मीठा, खट्टा, नमकीन, तीखा, कड़वा और कसैला: छह स्वाद।'),
          scene: picture(d => {
            glyph(d, hotBowl, { at: [160, 130], size: 60 });
          }),
        },
        {
          question: bi('These foods are bad for us if we eat them often. What are they called?', 'इन्हें बार-बार खाना हानिकारक है। इन्हें क्या कहते हैं?'),
          options: [bi('Junk food', 'जंक फ़ूड'), bi('Protective food', 'सुरक्षा देने वाला भोजन'), bi('Millets', 'श्री अन्न')],
          answer: 0,
          why: bi('They have too much oil, salt and sugar.', 'इनमें बहुत तेल, नमक और चीनी होती है।'),
          scene: picture(d => {
            glyph(d, chips, { at: [100, 120], size: 44 });
            glyph(d, burger, { at: [220, 120], size: 44 });
          }),
        },
        {
          question: bi('Which fruit is full of water?', 'कौन-सा फल पानी से भरपूर है?'),
          options: [bi('Watermelon', 'तरबूज'), bi('Peanut', 'मूँगफली'), bi('Wheat', 'गेहूँ')],
          answer: 0,
          why: bi('Watermelon and cucumber help keep water in the body.', 'तरबूज और खीरा शरीर में पानी बनाए रखते हैं।'),
          scene: picture(d => {
            glyph(d, watermelon, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('This pot cooks food with steam. What is the method?', 'यह बर्तन भाप से भोजन पकाता है। यह कौन-सी विधि है?'),
          options: [bi('Frying', 'तलना'), bi('Steaming', 'भाप में पकाना'), bi('Baking', 'बेक करना')],
          answer: 1,
          why: bi('Idiyappam is cooked by steaming.', 'इडियप्पम भाप में पकाया जाता है।'),
          scene: picture(d => {
            glyph(d, steamer, { at: [160, 130], size: 60 });
          }),
        },
        {
          question: bi('What does this cooker use instead of gas?', 'यह कुकर गैस के बजाय किसका उपयोग करता है?'),
          options: [bi('Wood', 'लकड़ी'), bi('Coal', 'कोयला'), bi('Sunlight', 'धूप')],
          answer: 2,
          why: bi('A solar cooker uses sunlight, so it makes no smoke or ash.', 'सौर कुकर धूप से चलता है, इसलिए धुआँ या राख नहीं बनती।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'sun', { at: [60, 50], size: 22 });
            glyph(d, solarCooker, { at: [180, 160], size: 60 });
          }),
        },
        {
          question: bi('Every region of India has its own special plate of food. What is it called?', 'भारत के हर क्षेत्र की अपनी विशेष भोजन की थाली होती है। इसे क्या कहते हैं?'),
          options: [bi('Thali', 'थाली'), bi('Label', 'लेबल'), bi('Diary', 'डायरी')],
          answer: 0,
          why: bi('A regional thali has many foods, tastes and health benefits.', 'क्षेत्रीय थाली में कई भोजन, स्वाद और स्वास्थ्य लाभ होते हैं।'),
          scene: picture(d => {
            glyph(d, thali, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi(`What is the net weight on this honey label?`, 'शहद के इस लेबल पर कुल वज़न कितना है?'),
          options: [bi(`${HONEY_LABEL.netGrams} gram`, `${HONEY_LABEL.netGrams} ग्राम`), bi('100 gram', '100 ग्राम'), bi('1000 gram', '1000 ग्राम')],
          answer: 0,
          why: bi(`The label says net weight ${HONEY_LABEL.netGrams} gram.`, `लेबल पर कुल वज़न ${HONEY_LABEL.netGrams} ग्राम लिखा है।`),
          scene: picture(d => {
            glyph(d, labelledJar, { at: [100, 120], size: 60 });
            d.text([230, 110], bi('Honey', 'शहद'), { size: 16 });
            d.text([230, 140], bi(`${HONEY_LABEL.netGrams} g`, `${HONEY_LABEL.netGrams} ग्राम`), { size: 16 });
          }),
        },
      ],
    },
    {
      id: 'c4-evs-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      rounds: [
        {
          statement: bi(`Ugadi Pachadi is a traditional food of ${UGADI_STATES[0].en}, ${UGADI_STATES[1].en} and ${UGADI_STATES[2].en}.`, `उगादि पचड़ी ${UGADI_STATES[0].hi}, ${UGADI_STATES[1].hi} और ${UGADI_STATES[2].hi} का पारंपरिक व्यंजन है।`),
          isTrue: true,
          why: bi('The children at the stall said so.', 'स्टॉल के बच्चों ने यही बताया।'),
        },
        {
          statement: bi('One single food has all the nutrients our body needs.', 'किसी एक भोजन में शरीर के सारे पोषक तत्व होते हैं।'),
          isTrue: false,
          why: bi('No single food has them all, so we eat many kinds.', 'किसी एक भोजन में सब नहीं होते, इसलिए हम कई तरह का भोजन खाते हैं।'),
        },
        {
          statement: bi('Fruits and vegetables help protect us from diseases.', 'फल और सब्ज़ियाँ हमें रोगों से बचाती हैं।'),
          isTrue: true,
          why: bi('They are called protective foods.', 'इन्हें सुरक्षा देने वाले भोजन कहते हैं।'),
        },
        {
          statement: bi('Packaged food is better than fresh food cooked at home.', 'डिब्बाबंद भोजन घर के बने ताज़े भोजन से अच्छा है।'),
          isTrue: false,
          why: bi('Fresh home-cooked food is better.', 'घर का बना ताज़ा भोजन अधिक अच्छा है।'),
        },
        {
          statement: bi('Water helps remove waste from the body.', 'पानी शरीर से अपशिष्ट बाहर निकालने में मदद करता है।'),
          isTrue: true,
          why: bi('Waste leaves as urine, sweat and faeces.', 'अपशिष्ट मूत्र, पसीने और मल से बाहर निकलता है।'),
        },
        {
          statement: bi('Every food must be cooked before we eat it.', 'हर भोजन खाने से पहले पकाना ज़रूरी है।'),
          isTrue: false,
          why: bi('Fruit chaat and vegetable salad need no cooking.', 'फलों की चाट और सब्ज़ियों का सलाद बिना पकाए खाए जाते हैं।'),
        },
        {
          statement: bi('In French, chef means the head of the kitchen.', 'फ्रेंच भाषा में शेफ का अर्थ है रसोई का प्रमुख।'),
          isTrue: true,
          why: bi('A chef is a skilled, professional cook.', 'शेफ एक कुशल, व्यवसायिक रसोइया होता है।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each food with its taste.', 'हर भोजन को उसके स्वाद से मिलाओ।'),
          pairs: TASTE_EXAMPLES.map(e => ({ left: e.food, right: e.taste })),
        },
        {
          prompt: bi('Match each food group with its job.', 'हर खाद्य समूह को उसके काम से मिलाओ।'),
          pairs: FOOD_GROUPS.map(g => ({ left: g.group, right: g.job })),
        },
        {
          prompt: bi('Match each food with its group.', 'हर भोजन को उसके समूह से मिलाओ।'),
          pairs: FOOD_GROUPS.map((g, i) => ({ left: g.examples[i] ?? g.examples[0], right: g.group })),
        },
        {
          prompt: bi("Match grandmother's season with her roti.", 'दादी के मौसम को रोटी से मिलाओ।'),
          pairs: [
            { left: bi('Winter', 'सर्दी'), right: bi('Jowar and bajra roti', 'ज्वार और बाजरे की रोटी') },
            { left: bi('Summer', 'गर्मी'), right: bi('Jau roti', 'जौ की रोटी') },
            { left: bi('At the festival', 'मेले में'), right: bi('Jowar upma', 'ज्वार का उपमा') },
          ],
        },
        {
          prompt: bi('Match each food with how it is made.', 'हर भोजन को उसके बनाने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Idiyappam', 'इडियप्पम'), right: bi('Steaming', 'भाप में पकाना') },
            { left: bi('Samosa', 'समोसा'), right: bi('Frying', 'तलना') },
            { left: bi('Fruit chaat', 'फलों की चाट'), right: bi('No cooking', 'बिना पकाए') },
            { left: bi('Solar cooker food', 'सौर कुकर का भोजन'), right: bi('Sunlight', 'धूप') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch5-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('A balanced plate: from the most to the least.', 'संतुलित थाली: सबसे अधिक से सबसे कम।'),
          items: [bi('Protective foods', 'सुरक्षा देने वाले भोजन'), bi('Body-building foods', 'शरीर बनाने वाले भोजन'), bi('Energy-giving foods', 'ऊर्जा देने वाले भोजन')],
        },
        {
          prompt: bi('Order the meals of one day.', 'एक दिन के भोजन क्रम में लगाओ।'),
          items: [bi('Breakfast', 'अल्पाहार'), bi('Lunch', 'दोपहर का भोजन'), bi('Dinner', 'रात का भोजन')],
        },
        {
          prompt: bi('Keep a food diary: put the steps in order.', 'भोजन डायरी बनाओ: चरण क्रम में लगाओ।'),
          items: [bi('Write what you eat', 'जो खाते हो, लिखो'), bi('Circle the healthy foods', 'स्वास्थ्यवर्धक भोजन पर गोला'), bi('Find the missing group', 'कम समूह ढूँढो'), bi('Talk to your parents', 'माता-पिता से बात करो')],
        },
        {
          prompt: bi('How does a solar cooker cook? Put it in order.', 'सौर कुकर कैसे पकाता है? क्रम में लगाओ।'),
          items: [bi('The sun shines', 'सूरज चमकता है'), bi('The cooker catches sunlight', 'कुकर धूप लेता है'), bi('The food gets hot', 'भोजन गरम होता है'), bi('Food is cooked, no smoke', 'भोजन पकता है, धुआँ नहीं')],
        },
        {
          prompt: bi('Read a label: put the steps in order.', 'लेबल पढ़ो: चरण क्रम में लगाओ।'),
          items: [bi('Pick a packaged food', 'कोई डिब्बाबंद भोजन लो'), bi('Find the label', 'लेबल ढूँढो'), bi('Read the best-before date', 'अंतिम तारीख पढ़ो'), bi('Note two ingredients', 'दो सामग्रियाँ लिखो')],
        },
      ],
    },
    {
      id: 'c4-evs-ch5-sort',
      kind: 'sort',
      title: bi('Sort the food', 'भोजन छाँटो'),
      rounds: [
        {
          prompt: bi('Which food group is it?', 'यह किस खाद्य समूह का है?'),
          bins: [bi('Energy', 'ऊर्जा'), bi('Body-building', 'शरीर बनाने वाले'), bi('Protective', 'सुरक्षा')],
          items: [
            { text: bi('Rice', 'चावल'), bin: 0 },
            { text: bi('Potato', 'आलू'), bin: 0 },
            { text: bi('Pulses', 'दालें'), bin: 1 },
            { text: bi('Milk', 'दूध'), bin: 1 },
            { text: bi('Spinach', 'पालक'), bin: 2 },
            { text: bi('Orange', 'संतरा'), bin: 2 },
          ],
        },
        {
          prompt: bi('Healthy food or junk food?', 'स्वास्थ्यवर्धक भोजन या जंक फ़ूड?'),
          bins: [bi('Healthy', 'स्वास्थ्यवर्धक'), bi('Junk', 'जंक फ़ूड')],
          items: [
            { text: bi('Fresh fruit', 'ताज़े फल'), bin: 0 },
            { text: bi('Home-cooked dal', 'घर की दाल'), bin: 0 },
            { text: bi('Sprouts', 'अंकुरित अनाज'), bin: 0 },
            { text: bi('Chips', 'चिप्स'), bin: 1 },
            { text: bi('Soft drinks', 'सॉफ्ट ड्रिंक्स'), bin: 1 },
            { text: bi('Burger', 'बर्गर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which group: energy or body-building?', 'कौन-सा समूह: ऊर्जा या शरीर बनाने वाला?'),
          bins: [bi('Energy', 'ऊर्जा'), bi('Body-building', 'शरीर बनाने वाले')],
          items: [
            { text: bi('Honey', 'शहद'), bin: 0 },
            { text: bi('Banana', 'केला'), bin: 0 },
            { text: bi('Ghee', 'घी'), bin: 0 },
            { text: bi('Eggs', 'अंडे'), bin: 1 },
            { text: bi('Peanuts', 'मूँगफली'), bin: 1 },
            { text: bi('Fish', 'मछली'), bin: 1 },
          ],
        },
        {
          prompt: bi('Cooked or eaten without cooking?', 'पकाकर या बिना पकाए?'),
          bins: [bi('Cooked', 'पकाया'), bi('Not cooked', 'बिना पकाए')],
          items: [
            { text: bi('Idiyappam', 'इडियप्पम'), bin: 0 },
            { text: bi('Samosa', 'समोसा'), bin: 0 },
            { text: bi('Roasted corn', 'भुना भुट्टा'), bin: 0 },
            { text: bi('Fruit chaat', 'फलों की चाट'), bin: 1 },
            { text: bi('Vegetable salad', 'सब्ज़ियों का सलाद'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which taste is it?', 'यह कौन-सा स्वाद है?'),
          bins: [bi('Sweet', 'मीठा'), bi('Sour', 'खट्टा'), bi('Pungent', 'तीखा')],
          items: [
            { text: bi('Jaggery', 'गुड़'), bin: 0 },
            { text: bi('Honey', 'शहद'), bin: 0 },
            { text: bi('Tamarind', 'इमली'), bin: 1 },
            { text: bi('Lemon', 'नीबू'), bin: 1 },
            { text: bi('Green chilli', 'हरी मिर्च'), bin: 2 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('In Ayurveda, the six tastes are called ___.', 'आयुर्वेद में छह स्वादों को ___ कहते हैं।'),
          options: [bi('shad rasa', 'षड्-रस'), bi('thali', 'थाली'), bi('masala', 'मसाला')],
          answer: 0,
          why: bi('Ayurveda says food with shad rasa is good for health.', 'आयुर्वेद के अनुसार षड्-रस वाला भोजन स्वास्थ्य के लिए अच्छा है।'),
        },
        {
          sentence: bi('Millets are rich sources of ___.', 'श्री अन्न ___ के समृद्ध स्रोत हैं।'),
          options: [bi('nutrients', 'पोषक तत्वों'), bi('plastic', 'प्लास्टिक'), bi('smoke', 'धुएँ')],
          answer: 0,
          why: bi('That is why the children enjoyed healthy millet food.', 'इसीलिए बच्चों ने श्री अन्न का भोजन खाया।'),
        },
        {
          sentence: bi('Pulses, milk and eggs are ___ foods.', 'दालें, दूध और अंडे ___ भोजन हैं।'),
          options: [bi('body-building', 'शरीर बनाने वाले'), bi('junk', 'जंक'), bi('protective', 'सुरक्षा देने वाले')],
          answer: 0,
          why: bi('They help us grow and build strong muscles.', 'ये हमें बढ़ने और माँसपेशियाँ मज़बूत करने में मदद करते हैं।'),
        },
        {
          sentence: bi('Junk food has a lot of oil, salt and ___.', 'जंक फ़ूड में बहुत तेल, नमक और ___ होती है।'),
          options: [bi('sugar', 'चीनी'), bi('water', 'पानी'), bi('fibre', 'रेशा')],
          answer: 0,
          why: bi('That is why we should not eat it often.', 'इसीलिए इसे बार-बार नहीं खाना चाहिए।'),
        },
        {
          sentence: bi('Water helps us ___ our food.', 'पानी भोजन ___ में मदद करता है।'),
          options: [bi('digest', 'पचाने'), bi('colour', 'रंगने'), bi('freeze', 'जमाने')],
          answer: 0,
          why: bi('Water also keeps our skin healthy.', 'पानी त्वचा को भी स्वस्थ रखता है।'),
        },
        {
          sentence: bi(`On a label, "best before ${HONEY_LABEL.bestBefore}" tells us to eat it ___ that date.`, `लेबल पर "${HONEY_LABEL.bestBefore} से पहले" का अर्थ है उस तारीख से ___ खाओ।`),
          options: [bi('before', 'पहले'), bi('after', 'बाद'), bi('only on', 'केवल उसी दिन')],
          answer: 0,
          why: bi('After that date the food may not be good to eat.', 'उस तारीख के बाद भोजन खाने लायक नहीं रह सकता।'),
        },
      ],
    },
  ],
};
