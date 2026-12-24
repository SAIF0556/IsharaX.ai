/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 8: Food We Eat (हमारा भोजन).
 * Book: Our Wondrous World, ceev108.pdf / chev108.pdf. Game ids start with `c3-evs-ch8-`.
 * Test: __tests__/chapterGames/class3/evs/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { foodOf, mangoFruit, medal } from '@/lineart/gen/class3/evs/kit';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 8,
  topicId: 'class3.world.8',
  games: [
    {
      id: 'c3-evs-ch8-quiz',
      kind: 'quiz',
      title: bi('Food quiz', 'भोजन: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How does a lemon taste?', 'नींबू का स्वाद कैसा होता है?'),
          options: [bi('Sour', 'खट्टा'), bi('Sweet', 'मीठा'), bi('Bitter', 'कड़वा')],
          answer: 0,
          why: bi('Lemons are sour.', 'नींबू खट्टा होता है।'),
          scene: picture(d => glyph(d, foodOf('lemon'), { at: [160, 120], size: 70 })),
        },
        {
          question: bi('How does a karela (bitter gourd) taste?', 'करेले का स्वाद कैसा होता है?'),
          options: [bi('Sweet', 'मीठा'), bi('Bitter', 'कड़वा'), bi('Salty', 'नमकीन')],
          answer: 1,
          why: bi('Karela is a bitter vegetable.', 'करेला कड़वी सब्जी है।'),
          scene: picture(d => glyph(d, foodOf('karela'), { at: [160, 120], size: 90 })),
        },
        {
          question: bi('Which part of this plant do we eat?', 'इस पौधे का कौन-सा भाग हम खाते हैं?'),
          options: [bi('Leaves', 'पत्तियाँ'), bi('Root', 'जड़'), bi('Seeds', 'बीज')],
          answer: 1,
          why: bi('A radish is a root.', 'मूली एक जड़ है।'),
          scene: picture(d => glyph(d, foodOf('radish'), { at: [160, 120], size: 80 })),
        },
        {
          question: bi('Which part of this plant do we eat?', 'इस पौधे का कौन-सा भाग हम खाते हैं?'),
          options: [bi('Stem', 'तना'), bi('Leaves', 'पत्तियाँ'), bi('Fruit', 'फल')],
          answer: 1,
          why: bi('We eat the leaves of spinach.', 'हम पालक की पत्तियाँ खाते हैं।'),
          scene: picture(d => glyph(d, foodOf('spinach'), { at: [160, 120], size: 80 })),
        },
        {
          question: bi('In which season do we get plenty of these?', 'ये किस मौसम में खूब मिलते हैं?'),
          options: [bi('Winter', 'सर्दी'), bi('Summer', 'गर्मी'), bi('Never', 'कभी नहीं')],
          answer: 1,
          why: bi('Summer is the season for mangoes and melons.', 'आम और तरबूज गर्मियों के फल हैं।'),
          scene: picture(d => {
            glyph(d, mangoFruit, { at: [100, 120], size: 50 });
            glyph(d, foodOf('melon'), { at: [230, 130], size: 60 });
          }),
        },
        {
          question: bi('This food comes from an animal. Which one?', 'यह भोजन एक जानवर से मिलता है। कौन-सा?'),
          options: [bi('Eggs', 'अंडे'), bi('Rice', 'चावल'), bi('Ginger', 'अदरक')],
          answer: 0,
          why: bi('Eggs come from hens; rice and ginger come from plants.', 'अंडे मुर्गी से मिलते हैं; चावल और अदरक पौधों से।'),
          scene: picture(d => glyph(d, foodOf('eggs'), { at: [160, 120], size: 70 })),
        },
        {
          question: bi('Shirin won this for her school. What is it?', 'शीरीन ने स्कूल के लिए यह जीता। यह क्या है?'),
          options: [bi('A medal', 'पदक'), bi('A plate', 'थाली'), bi('A coin', 'सिक्का')],
          answer: 0,
          why: bi('She ate a variety of home food, ran faster and won a medal.', 'उसने तरह-तरह का घर का खाना खाया, तेज दौड़ी और पदक जीता।'),
          scene: picture(d => glyph(d, medal, { at: [160, 120], size: 70 })),
        },
      ],
    },
    {
      id: 'c3-evs-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Which part of the plant do we eat?', 'पौधे का कौन-सा भाग हम खाते हैं?'),
          bins: [bi('Leaves', 'पत्तियाँ'), bi('Roots', 'जड़ें'), bi('Stems', 'तने')],
          items: [
            { text: bi('Spinach', 'पालक'), bin: 0 },
            { text: bi('Coriander', 'धनिया'), bin: 0 },
            { text: bi('Carrot', 'गाजर'), bin: 1 },
            { text: bi('Beetroot', 'चुकंदर'), bin: 1 },
            { text: bi('Potato', 'आलू'), bin: 2 },
            { text: bi('Ginger', 'अदरक'), bin: 2 },
          ],
          why: bi('The book lists spinach as leaves, carrots as roots and potatoes as stems.', 'किताब में पालक पत्ती, गाजर जड़ और आलू तना बताया गया है।'),
        },
        {
          prompt: bi('From a plant or from an animal?', 'पौधे से या जानवर से?'),
          bins: [bi('Plant', 'पौधा'), bi('Animal', 'जानवर')],
          items: [
            { text: bi('Rice', 'चावल'), bin: 0 },
            { text: bi('Dal', 'दाल'), bin: 0 },
            { text: bi('Mango', 'आम'), bin: 0 },
            { text: bi('Milk', 'दूध'), bin: 1 },
            { text: bi('Honey', 'शहद'), bin: 1 },
            { text: bi('Paneer', 'पनीर'), bin: 1 },
          ],
          why: bi('Grains, dal and fruits come from plants; milk, honey and paneer from animals.', 'अनाज, दाल, फल पौधों से; दूध, शहद, पनीर जानवरों से।'),
        },
        {
          prompt: bi('Summer food or winter food?', 'गर्मी का खाना या सर्दी का?'),
          bins: [bi('Summer', 'गर्मी'), bi('Winter', 'सर्दी')],
          items: [
            { text: bi('Kulfi', 'कुल्फी'), bin: 0 },
            { text: bi('Coconut water', 'नारियल पानी'), bin: 0 },
            { text: bi('Melons', 'तरबूज'), bin: 0 },
            { text: bi('Soup', 'सूप'), bin: 1 },
            { text: bi('Hot drinks', 'गर्म पेय'), bin: 1 },
            { text: bi('Apples', 'सेब'), bin: 1 },
          ],
          why: bi('Cool food helps in the heat; warm food and drinks help in the cold.', 'गर्मी में ठंडी चीजें, सर्दी में गरम खाना और पेय अच्छे लगते हैं।'),
        },
        {
          prompt: bi('Fruit or seed?', 'फल या बीज?'),
          bins: [bi('Fruits', 'फल'), bi('Seeds', 'बीज')],
          items: [
            { text: bi('Guava', 'अमरूद'), bin: 0 },
            { text: bi('Sapota', 'चीकू'), bin: 0 },
            { text: bi('Apple', 'सेब'), bin: 0 },
            { text: bi('Grains', 'अनाज'), bin: 1 },
            { text: bi('Pulses', 'दालें'), bin: 1 },
            { text: bi('Dry fruits', 'सूखे मेवे'), bin: 1 },
          ],
          why: bi('The book lists grains, pulses and dry fruits as seeds we eat.', 'किताब में अनाज, दालें और सूखे मेवे खाए जाने वाले बीज बताए गए हैं।'),
        },
        {
          prompt: bi('Is it a drink or a food?', 'यह पेय है या खाना?'),
          bins: [bi('Drink', 'पेय'), bi('Food', 'खाना')],
          items: [
            { text: bi('Buttermilk', 'छाछ'), bin: 0 },
            { text: bi('Aam panna', 'आम पन्ना'), bin: 0 },
            { text: bi('Sugarcane juice', 'गन्ने का रस'), bin: 0 },
            { text: bi('Lassi', 'लस्सी'), bin: 0 },
            { text: bi('Roti', 'रोटी'), bin: 1 },
            { text: bi('Dal', 'दाल'), bin: 1 },
            { text: bi('Rice', 'चावल'), bin: 1 },
          ],
          why: bi('We drink buttermilk, aam panna, juice and lassi; we eat roti, dal and rice.', 'छाछ, आम पन्ना, रस, लस्सी पीते हैं; रोटी, दाल, चावल खाते हैं।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the food with its taste.', 'खाने को उसके स्वाद से मिलाओ।'),
          pairs: [
            { left: bi('Laddoo', 'लड्डू'), right: bi('Sweet', 'मीठा') },
            { left: bi('Lemon', 'नींबू'), right: bi('Sour', 'खट्टा') },
            { left: bi('Chilli', 'मिर्च'), right: bi('Spicy', 'तीखा') },
            { left: bi('Karela', 'करेला'), right: bi('Bitter', 'कड़वा') },
          ],
        },
        {
          prompt: bi('Match the food with the part we eat.', 'खाने को उस भाग से मिलाओ जो हम खाते हैं।'),
          pairs: [
            { left: bi('Cabbage', 'पत्ता गोभी'), right: bi('Leaves', 'पत्तियाँ') },
            { left: bi('Radish', 'मूली'), right: bi('Root', 'जड़') },
            { left: bi('Onion', 'प्याज'), right: bi('Stem', 'तना') },
            { left: bi('Guava', 'अमरूद'), right: bi('Fruit', 'फल') },
            { left: bi('Pulses', 'दालें'), right: bi('Seeds', 'बीज') },
          ],
        },
        {
          prompt: bi('Match the season with its food.', 'मौसम को उसके खाने से मिलाओ।'),
          pairs: [
            { left: bi('Hot summer', 'गरम गर्मी'), right: bi('Kulfi and coconut water', 'कुल्फी और नारियल पानी') },
            { left: bi('Cold winter', 'ठंडी सर्दी'), right: bi('Soup and hot drinks', 'सूप और गर्म पेय') },
            { left: bi('After sweating', 'पसीने के बाद'), right: bi('Lots of water', 'खूब पानी') },
          ],
        },
        {
          prompt: bi('Match lassi with where its parts come from.', 'लस्सी की चीजों को उनके स्रोत से मिलाओ।'),
          pairs: [
            { left: bi('Curd', 'दही'), right: bi('Milk, from an animal', 'दूध, जानवर से') },
            { left: bi('Sugar', 'शक्कर'), right: bi('Sugarcane, a plant', 'गन्ना, पौधा') },
            { left: bi('Lassi', 'लस्सी'), right: bi('Curd and sugar', 'दही और शक्कर') },
          ],
        },
        {
          prompt: bi('Match the person with the story.', 'व्यक्ति को कहानी से मिलाओ।'),
          pairs: [
            { left: bi('Shirin', 'शीरीन'), right: bi('Liked only rice and potatoes', 'केवल चावल-आलू पसंद') },
            { left: bi('The champion', 'चैंपियन'), right: bi('Gave good advice', 'अच्छी सलाह दी') },
            { left: bi('Shirin later', 'बाद में शीरीन'), right: bi('Won a medal', 'पदक जीता') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch8-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi("Put Shirin's story in order.", 'शीरीन की कहानी का क्रम लगाओ।'), items: [bi('Shirin runs very fast', 'शीरीन बहुत तेज दौड़ती है'), bi('She meets a champion', 'वह चैंपियन से मिलती है'), bi('She often falls sick', 'वह अक्सर बीमार होती है'), bi('She eats many kinds of food', 'वह तरह-तरह का खाना खाती है'), bi('She wins a medal', 'वह पदक जीतती है')] },
        { prompt: bi('Why do we drink more in summer? Put it in order.', 'गर्मी में ज्यादा क्यों पीते हैं? क्रम लगाओ।'), items: [bi('It is hot', 'गर्मी है'), bi('We sweat a lot', 'खूब पसीना आता है'), bi('Our body loses water', 'शरीर का पानी निकलता है'), bi('We drink more water', 'हम ज्यादा पानी पीते हैं')] },
        { prompt: bi('Make lassi. Put it in order.', 'लस्सी बनाओ। क्रम लगाओ।'), items: [bi('Get milk from a cow', 'गाय से दूध'), bi('Make curd from milk', 'दूध से दही'), bi('Add sugar to the curd', 'दही में शक्कर'), bi('Drink the lassi', 'लस्सी पियो')] },
        { prompt: bi('Make fruit chaat. Put it in order.', 'फलों की चाट बनाओ। क्रम लगाओ।'), items: [bi('Bring a fruit to class', 'कक्षा में फल लाओ'), bi('Cut it with your teacher', 'शिक्षक के साथ काटो'), bi('Mix it in a bowl', 'कटोरे में मिलाओ'), bi('Share it with friends', 'दोस्तों के साथ खाओ')] },
        { prompt: bi('Put these in book order: plant parts we eat.', 'किताब के क्रम में लगाओ: पौधों के भाग।'), items: [bi('Leaves', 'पत्तियाँ'), bi('Fruits', 'फल'), bi('Roots', 'जड़ें'), bi('Stems', 'तने'), bi('Seeds', 'बीज')] },
      ],
    },
    {
      id: 'c3-evs-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Chhappan bhog has 56 foods.', 'छप्पन भोग में 56 व्यंजन होते हैं।'), isTrue: true, why: bi('It has 56 foods with six tastes.', 'इसमें 56 व्यंजन और छह स्वाद होते हैं।') },
        { statement: bi('Eating only rice and potatoes makes a strong body.', 'केवल चावल और आलू खाने से शरीर मजबूत बनता है।'), isTrue: false, why: bi('We need many kinds of food for a strong, healthy body.', 'मजबूत, सेहतमंद शरीर के लिए तरह-तरह का खाना चाहिए।') },
        { statement: bi('Food cooked at home is good for us.', 'घर का बना खाना हमारे लिए अच्छा है।'), isTrue: true, why: bi('The champion said home food is always good.', 'चैंपियन ने कहा कि घर का खाना हमेशा अच्छा है।') },
        { statement: bi('We get plenty of apples in summer.', 'गर्मियों में सेब खूब मिलते हैं।'), isTrue: false, why: bi('We get plenty of apples in winter.', 'सेब सर्दियों में खूब मिलते हैं।') },
        { statement: bi('When we sweat, our body loses water.', 'पसीने से हमारे शरीर का पानी निकलता है।'), isTrue: true, why: bi('That is why we drink more in summer.', 'इसीलिए हम गर्मियों में ज्यादा पीते हैं।') },
        { statement: bi('A carrot is a stem.', 'गाजर एक तना है।'), isTrue: false, why: bi('A carrot is a root.', 'गाजर एक जड़ है।') },
        { statement: bi('Honey comes from animals.', 'शहद जानवरों से मिलता है।'), isTrue: true, why: bi('The book lists honey with milk, eggs and other animal foods.', 'किताब में शहद को दूध, अंडे जैसी चीजों के साथ गिना गया है।') },
      ],
    },
    {
      id: 'c3-evs-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Shirin liked only rice and ___.', 'शीरीन को केवल चावल और ___ पसंद थे।'), options: [bi('potatoes', 'आलू'), bi('apples', 'सेब'), bi('eggs', 'अंडे')], answer: 0, why: bi('She ate only rice and potatoes and fell sick often.', 'वह केवल चावल और आलू खाती थी और अक्सर बीमार होती थी।') },
        { sentence: bi('Ragi, jowar and bajra are ___.', 'रागी, ज्वार और बाजरा ___ हैं।'), options: [bi('fruits', 'फल'), bi('grains', 'अनाज'), bi('roots', 'जड़ें')], answer: 1, why: bi('They are grains, like rice and wheat.', 'ये चावल और गेहूँ जैसे अनाज हैं।') },
        { sentence: bi('In summer we drink ___ to cool down.', 'गर्मियों में ठंडक के लिए हम ___ पीते हैं।'), options: [bi('hot soup', 'गरम सूप'), bi('tea', 'चाय'), bi('coconut water', 'नारियल पानी')], answer: 2, why: bi('Coconut water, buttermilk and nimbu pani are summer drinks.', 'नारियल पानी, छाछ, नींबू पानी गर्मी के पेय हैं।') },
        { sentence: bi('We cannot live without ___.', 'हम ___ के बिना जी नहीं सकते।'), options: [bi('water', 'पानी'), bi('kulfi', 'कुल्फी'), bi('cheese', 'चीज़')], answer: 0, why: bi('Water is life.', 'जल ही जीवन है।') },
        { sentence: bi('Lassi has curd and ___.', 'लस्सी में दही और ___ होती है।'), options: [bi('salt', 'नमक'), bi('sugar', 'शक्कर'), bi('rice', 'चावल')], answer: 1, why: bi('Curd comes from milk; sugar comes from sugarcane.', 'दही दूध से, शक्कर गन्ने से बनती है।') },
        { sentence: bi('If a friend has no lunch, we can ___ our food.', 'दोस्त के पास खाना न हो तो हम अपना खाना ___ सकते हैं।'), options: [bi('hide', 'छिपा'), bi('throw', 'फेंक'), bi('share', 'बाँट')], answer: 2, why: bi('Sharing food with friends is kind.', 'दोस्तों के साथ खाना बाँटना अच्छी बात है।') },
      ],
    },
  ],
};
