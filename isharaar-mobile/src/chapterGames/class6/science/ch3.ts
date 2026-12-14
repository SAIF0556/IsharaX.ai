/**
 * Chapter games for Class 6 Science, chapter 3: Mindful Eating: A Path to a Healthy Body (उचित आहार — स्वस्थ शरीर का आधार).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch3-`.
 * Test: __tests__/chapterGames/class6/science/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { egg, lemon, neckFront, paperSpot, plateOf, potato } from '@/lineart/gen/science/ch3-food';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 3,
  topicId: 'class6.science.3',
  games: [
    {
      id: 'science-ch3-quiz',
      kind: 'quiz',
      title: bi('Food and health quiz', 'आहार और स्वास्थ्य प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which nutrient is a main source of energy?', 'कौन-सा पोषक तत्व ऊर्जा का प्राथमिक स्रोत है?'),
          options: [bi('Carbohydrates', 'कार्बोहाइड्रेट'), bi('Minerals', 'खनिज'), bi('Fibre', 'आहारीय रेशे')],
          answer: 0,
          why: bi('Carbohydrates and fats give us energy.', 'कार्बोहाइड्रेट और वसा हमें ऊर्जा देते हैं।'),
          scene: picture(d => {
            glyph(d, potato, { at: [100, 110], size: 40 });
            thing(d, 'banana', { at: [220, 110], size: 36, start: 0.6 });
          }),
        },
        {
          question: bi('Which foods are called body-building foods?', 'किन्हें शरीर वर्धक भोजन कहते हैं?'),
          options: [bi('Rich in proteins', 'प्रोटीन समृद्ध खाद्य'), bi('Rich in fats', 'वसा समृद्ध खाद्य'), bi('Rich in water', 'जल समृद्ध खाद्य')],
          answer: 0,
          why: bi('Proteins help the body grow and repair.', 'प्रोटीन शरीर की वृद्धि और मरम्मत में सहायता करते हैं।'),
          scene: picture(d => {
            thing(d, 'glass', { at: [80, 110], size: 32 });
            glyph(d, egg, { at: [160, 110], size: 32, start: 0.5 });
            animal(d, 'fish', { at: [240, 125], scale: 1.6, start: 1 });
          }),
        },
        {
          question: bi('Too little vitamin C causes which disease?', 'विटामिन C की कमी से कौन-सा रोग होता है?'),
          options: [bi('Scurvy', 'स्कर्वी'), bi('Goitre', 'घेंघा'), bi('Rickets', 'रिकेट्स')],
          answer: 0,
          why: bi('Sailors who ate lemons and oranges got well.', 'नींबू और संतरे खाने वाले नाविक ठीक हो गए।'),
          scene: picture(d => {
            glyph(d, lemon, { at: [130, 110], size: 40 });
            glyph(d, lemon, { at: [215, 120], size: 30, start: 0.5 });
          }),
        },
        {
          question: bi('Swelling at the front of the neck comes from too little...', 'गर्दन के अगले भाग में सूजन किसकी कमी से होती है?'),
          options: [bi('Iodine', 'आयोडीन'), bi('Iron', 'आयरन'), bi('Vitamin A', 'विटामिन A')],
          answer: 0,
          why: bi('Lack of iodine causes goitre. Iodised salt helps.', 'आयोडीन की कमी से घेंघा होता है। आयोडीनयुक्त नमक सहायक है।'),
          scene: picture(d => {
            glyph(d, neckFront(true), { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('After adding iodine, a food turns blue-black. What is in it?', 'आयोडीन डालने पर भोजन नीला-काला हो गया। उसमें क्या है?'),
          options: [bi('Starch', 'मंड (स्टार्च)'), bi('Fat', 'वसा'), bi('Protein', 'प्रोटीन')],
          answer: 0,
          why: bi('Blue-black colour shows starch.', 'नीला-काला रंग मंड की उपस्थिति दर्शाता है।'),
          scene: picture(d => {
            glyph(d, plateOf(true), { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Food leaves an oily spot on paper. What does it have?', 'भोजन कागज पर तैलीय धब्बा छोड़ता है। उसमें क्या है?'),
          options: [bi('Fat', 'वसा'), bi('Starch', 'मंड'), bi('Fibre', 'रेशे')],
          answer: 0,
          why: bi('An oily spot shows fat.', 'तैलीय धब्बा वसा की उपस्थिति दर्शाता है।'),
          scene: picture(d => {
            glyph(d, paperSpot(true), { at: [160, 115], size: 70 });
          }),
        },
        {
          question: bi('Which mineral keeps bones and teeth healthy?', 'कौन-सा खनिज अस्थियों और दाँतों को स्वस्थ रखता है?'),
          options: [bi('Calcium', 'कैल्सियम'), bi('Iodine', 'आयोडीन'), bi('Iron', 'आयरन')],
          answer: 0,
          why: bi('Milk, curd and paneer give calcium.', 'दूध, दही और पनीर से कैल्सियम मिलता है।'),
          scene: picture(d => {
            thing(d, 'glass', { at: [160, 115], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'science-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: food', 'सही या गलत: आहार'),
      rounds: [
        { statement: bi('Carbohydrates and fats give us energy.', 'कार्बोहाइड्रेट और वसा हमें ऊर्जा देते हैं।'), isTrue: true, why: bi('They are energy-giving foods.', 'इन्हें ऊर्जा प्रदायी भोजन कहते हैं।') },
        { statement: bi('Proteins are only for energy and not for growth.', 'प्रोटीन केवल ऊर्जा के लिए हैं, वृद्धि के लिए नहीं।'), isTrue: false, why: bi('Proteins help growth and repair.', 'प्रोटीन वृद्धि और मरम्मत में सहायक हैं।') },
        { statement: bi('Dietary fibre helps remove waste from the body.', 'आहारीय रेशे शरीर से मल निकास में सहायक हैं।'), isTrue: true, why: bi('Fibre helps us get rid of undigested food.', 'रेशे अनपचे आहार से छुटकारा दिलाते हैं।') },
        { statement: bi('Cooking never changes the vitamins in food.', 'पकाने से भोजन के विटामिन कभी नहीं बदलते।'), isTrue: false, why: bi('High heat destroys some vitamin C.', 'उच्च ताप से विटामिन C जैसे कुछ तत्व नष्ट हो जाते हैं।') },
        { statement: bi('Junk food has much sugar and fat.', 'जंक फूड में शर्करा और वसा अधिक होती है।'), isTrue: true, why: bi('It has little protein, vitamins and fibre.', 'उसमें प्रोटीन, विटामिन और रेशे कम होते हैं।') },
        { statement: bi('Iodine turns a food with protein blue-black.', 'आयोडीन प्रोटीन वाले भोजन को नीला-काला कर देता है।'), isTrue: false, why: bi('Blue-black shows starch, not protein.', 'नीला-काला रंग मंड दर्शाता है, प्रोटीन नहीं।') },
        { statement: bi('A smaller food mile is better.', 'कम खाद्य मील बेहतर है।'), isTrue: true, why: bi('It lowers cost and pollution.', 'इससे लागत और प्रदूषण कम होता है।') },
        { statement: bi('We should take more food than we can eat.', 'हमें खा सकने से अधिक भोजन लेना चाहिए।'), isTrue: false, why: bi('Take only as much as you can eat.', 'उतना ही लो जितना खा सको।') },
      ],
    },
    {
      id: 'science-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the food part with its job.', 'आहार घटक को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Carbohydrates', 'कार्बोहाइड्रेट'), right: bi('Energy', 'ऊर्जा') },
            { left: bi('Proteins', 'प्रोटीन'), right: bi('Growth and repair', 'वृद्धि और मरम्मत') },
            { left: bi('Fats', 'वसा'), right: bi('Stored energy', 'संग्रहित ऊर्जा') },
            { left: bi('Fibre', 'रेशे'), right: bi('Removes waste', 'मल निकास') },
          ],
        },
        {
          prompt: bi('Match the lack with the disease.', 'कमी को रोग से मिलाओ।'),
          pairs: [
            { left: bi('Vitamin A', 'विटामिन A'), right: bi('Night blindness', 'रतौंधी') },
            { left: bi('Vitamin C', 'विटामिन C'), right: bi('Scurvy', 'स्कर्वी') },
            { left: bi('Vitamin D', 'विटामिन D'), right: bi('Rickets', 'रिकेट्स') },
            { left: bi('Iodine', 'आयोडीन'), right: bi('Goitre', 'घेंघा') },
          ],
        },
        {
          prompt: bi('Match the nutrient with a source.', 'पोषक तत्व को उसके स्रोत से मिलाओ।'),
          pairs: [
            { left: bi('Vitamin C', 'विटामिन C'), right: bi('Lemon', 'नींबू') },
            { left: bi('Calcium', 'कैल्सियम'), right: bi('Milk', 'दूध') },
            { left: bi('Iron', 'आयरन'), right: bi('Green leafy vegetables', 'हरे पत्तेदार साग') },
            { left: bi('Iodine', 'आयोडीन'), right: bi('Iodised salt', 'आयोडीनयुक्त नमक') },
          ],
        },
        {
          prompt: bi('Match the test with its sign.', 'परीक्षण को उसके संकेत से मिलाओ।'),
          pairs: [
            { left: bi('Starch test', 'मंड परीक्षण'), right: bi('Blue-black colour', 'नीला-काला रंग') },
            { left: bi('Fat test', 'वसा परीक्षण'), right: bi('Oily spot on paper', 'कागज पर तैलीय धब्बा') },
            { left: bi('Protein test', 'प्रोटीन परीक्षण'), right: bi('Violet colour', 'बैंगनी रंग') },
          ],
        },
        {
          prompt: bi('Match then with now.', 'पहले और अब को मिलाओ।'),
          pairs: [
            { left: bi('Traditional chulha', 'पारंपरिक चूल्हा'), right: bi('Gas stove', 'गैस चूल्हा') },
            { left: bi('Sil-batta', 'सिल-बट्टा'), right: bi('Electric grinder', 'इलैक्ट्रिक ग्राइंडर') },
            { left: bi('Punjab', 'पंजाब'), right: bi('Makki roti', 'मक्के की रोटी') },
            { left: bi('Karnataka', 'कर्नाटक'), right: bi('Idli and dosa', 'इडली और डोसा') },
          ],
        },
      ],
    },
    {
      id: 'science-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the starch test in order.', 'मंड परीक्षण को क्रम में लगाओ।'),
          items: [bi('Put food on a plate', 'भोजन को प्लेट में रखो'), bi('Add 2 to 3 drops of iodine', 'आयोडीन की 2–3 बूँदें डालो'), bi('Look at the colour', 'रंग देखो')],
          why: bi('Food goes on the plate first.', 'पहले भोजन प्लेट में रखते हैं।'),
        },
        {
          prompt: bi('Put the fat test in order.', 'वसा परीक्षण को क्रम में लगाओ।'),
          items: [bi('Wrap food in paper', 'भोजन को कागज में लपेटो'), bi('Press the paper', 'कागज को दबाओ'), bi('Look for an oily spot', 'तैलीय धब्बा देखो'), bi('Hold it to the light', 'प्रकाश के सामने लाओ')],
          why: bi('The spot forms after pressing.', 'दबाने के बाद धब्बा बनता है।'),
        },
        {
          prompt: bi('Put the protein test in order.', 'प्रोटीन परीक्षण को क्रम में लगाओ।'),
          items: [bi('Make a paste of the food', 'भोजन का पेस्ट बनाओ'), bi('Add water and shake', 'पानी डालकर हिलाओ'), bi('Add copper sulphate', 'कॉपर सल्फेट डालो'), bi('Add caustic soda', 'कास्टिक सोडा डालो')],
          why: bi('The two chemicals are added last.', 'दोनों रसायन अंत में डाले जाते हैं।'),
        },
        {
          prompt: bi('Put the journey of roti in order.', 'रोटी की यात्रा को क्रम में लगाओ।'),
          items: [bi('Farmer grows wheat', 'किसान गेहूँ उगाता है'), bi('Grain is threshed', 'अनाज की मड़ाई होती है'), bi('Grain is stored', 'अनाज का भंडारण होता है'), bi('Grain is ground and packed', 'अनाज पीसा और पैक किया जाता है'), bi('Flour goes to the shop', 'आटा दुकान तक जाता है')],
          why: bi('Food moves from farm to plate in these steps.', 'भोजन इन चरणों से खेत से थाली तक पहुँचता है।'),
        },
        {
          prompt: bi('Put the scurvy story in order.', 'स्कर्वी की कहानी को क्रम में लगाओ।'),
          items: [bi('Sailors take a long voyage', 'नाविक लंबी यात्रा पर जाते हैं'), bi('Their gums bleed', 'उनके मसूड़ों से रक्त आता है'), bi('They eat lemons and oranges', 'वे नींबू और संतरे खाते हैं'), bi('They get well', 'वे ठीक हो जाते हैं')],
          why: bi('Vitamin C in lemons cured scurvy.', 'नींबू के विटामिन C ने स्कर्वी ठीक किया।'),
        },
      ],
    },
    {
      id: 'science-ch3-sort',
      kind: 'sort',
      title: bi('Sort the foods', 'खाद्य पदार्थ बाँटो'),
      rounds: [
        {
          prompt: bi('Energy-giving or body-building?', 'ऊर्जा प्रदायी या शरीर वर्धक?'),
          bins: [bi('Energy-giving', 'ऊर्जा प्रदायी'), bi('Body-building', 'शरीर वर्धक')],
          items: [
            { text: bi('Rice', 'चावल'), bin: 0 },
            { text: bi('Ghee', 'घी'), bin: 0 },
            { text: bi('Potato', 'आलू'), bin: 0 },
            { text: bi('Dal', 'दाल'), bin: 1 },
            { text: bi('Egg', 'अंडा'), bin: 1 },
            { text: bi('Paneer', 'पनीर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Plant source or animal source of protein?', 'प्रोटीन का पादप स्रोत या जंतु स्रोत?'),
          bins: [bi('Plant source', 'पादप स्रोत'), bi('Animal source', 'जंतु स्रोत')],
          items: [
            { text: bi('Dal', 'दाल'), bin: 0 },
            { text: bi('Peas', 'मटर'), bin: 0 },
            { text: bi('Soybean', 'सोयाबीन'), bin: 0 },
            { text: bi('Egg', 'अंडा'), bin: 1 },
            { text: bi('Fish', 'मछली'), bin: 1 },
            { text: bi('Milk', 'दूध'), bin: 1 },
          ],
        },
        {
          prompt: bi('Healthy food or junk food?', 'स्वास्थ्यप्रद भोजन या जंक फूड?'),
          bins: [bi('Healthy', 'स्वास्थ्यप्रद'), bi('Junk food', 'जंक फूड')],
          items: [
            { text: bi('Roasted gram', 'भुने चने'), bin: 0 },
            { text: bi('Fresh fruit', 'ताजे फल'), bin: 0 },
            { text: bi('Green vegetables', 'हरी साग-भाजी'), bin: 0 },
            { text: bi('Potato chips', 'आलू के चिप्स'), bin: 1 },
            { text: bi('Toffee', 'टॉफी'), bin: 1 },
            { text: bi('Fizzy drink', 'कार्बोनेटेड पेय'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which nutrient does it give?', 'यह कौन-सा पोषक तत्व देता है?'),
          bins: [bi('Vitamin A', 'विटामिन A'), bi('Vitamin C', 'विटामिन C'), bi('Calcium', 'कैल्सियम')],
          items: [
            { text: bi('Carrot', 'गाजर'), bin: 0 },
            { text: bi('Papaya', 'पपीता'), bin: 0 },
            { text: bi('Lemon', 'नींबू'), bin: 1 },
            { text: bi('Guava', 'अमरूद'), bin: 1 },
            { text: bi('Milk', 'दूध'), bin: 2 },
            { text: bi('Curd', 'दही'), bin: 2 },
          ],
        },
        {
          prompt: bi('Rich in carbohydrates, fats or proteins?', 'कार्बोहाइड्रेट, वसा या प्रोटीन से भरपूर?'),
          bins: [bi('Carbohydrates', 'कार्बोहाइड्रेट'), bi('Fats', 'वसा'), bi('Proteins', 'प्रोटीन')],
          items: [
            { text: bi('Wheat', 'गेहूँ'), bin: 0 },
            { text: bi('Banana', 'केला'), bin: 0 },
            { text: bi('Butter', 'मक्खन'), bin: 1 },
            { text: bi('Ghee', 'घी'), bin: 1 },
            { text: bi('Rajma', 'राजमा'), bin: 2 },
            { text: bi('Egg', 'अंडा'), bin: 2 },
          ],
        },
      ],
    },
    {
      id: 'science-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('A diet with all nutrients in the right amount is a ___ diet.', 'सभी पोषक तत्व सही मात्रा में हों, तो वह ___ आहार है।'), options: [bi('balanced', 'संतुलित'), bi('junk', 'जंक')], answer: 0, why: bi('A balanced diet also has fibre and water.', 'संतुलित आहार में रूक्षांश और जल भी होता है।') },
        { sentence: bi('Millets are also called ___ grains.', 'मिलेट को ___ अनाज भी कहते हैं।'), options: [bi('nutritious', 'पोषक'), bi('sweet', 'मीठे'), bi('soft', 'नरम')], answer: 0, why: bi('Millets give vitamins, minerals and fibre.', 'मिलेट विटामिन, खनिज और रेशे देते हैं।') },
        { sentence: bi('Lack of ___ causes anaemia.', '___ की कमी से रक्ताल्पता होती है।'), options: [bi('iron', 'आयरन'), bi('iodine', 'आयोडीन')], answer: 0, why: bi('Iron is important for blood.', 'आयरन रक्त का महत्वपूर्ण घटक है।') },
        { sentence: bi('Sunlight helps the body make vitamin ___.', 'सूर्य के प्रकाश से शरीर में विटामिन ___ बनता है।'), options: [bi('D', 'D'), bi('C', 'C')], answer: 0, why: bi('Vitamin D keeps bones strong.', 'विटामिन D अस्थियों को मज़बूत रखता है।') },
        { sentence: bi('Food mile is the ___ food travels.', 'खाद्य मील वह ___ है जो भोजन तय करता है।'), options: [bi('distance', 'दूरी'), bi('time', 'समय'), bi('weight', 'भार')], answer: 0, why: bi('It is the total distance from producer to eater.', 'यह उत्पादक से उपभोक्ता तक की कुल दूरी है।') },
        { sentence: bi('Water helps the body remove ___.', 'जल शरीर से ___ निकालने में सहायता करता है।'), options: [bi('waste', 'अपशिष्ट'), bi('bones', 'अस्थियाँ')], answer: 0, why: bi('Waste leaves as sweat and urine.', 'अपशिष्ट पसीने और मूत्र से निकलता है।') },
      ],
    },
  ],
};
