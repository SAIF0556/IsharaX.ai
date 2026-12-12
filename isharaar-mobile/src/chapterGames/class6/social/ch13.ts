/**
 * Chapter games for Class 6 Social Science, chapter 13: The Value of Work (कार्य का महत्व).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch13-`.
 * Test: __tests__/chapterGames/class6/social/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, person, thing } from '@/lineart/gen/figures';
import { arrow, coin, lbl } from '@/lineart/gen/social/ch13-14-econ';

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 13,
  topicId: 'class6.social.13',
  games: [
    {
      id: 'social-ch13-work-quiz',
      kind: 'quiz',
      title: bi('Work quiz', 'कार्य प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The trader sells a bag and gets money. What kind of activity is this?', 'व्यापारी बैग बेचकर पैसे पाता है। यह कैसी गतिविधि है?'),
          options: [bi('Economic', 'आर्थिक'), bi('Non-economic', 'गैर-आर्थिक'), bi('Service (seva)', 'सेवा')],
          answer: 0,
          why: bi('Money is part of the work.', 'इस कार्य में पैसा शामिल है।'),
          scene: picture(d => {
            ground(d, 170);
            person(d, { at: [70, 170], pose: 'hold', look: 'adult', height: 90 });
            thing(d, 'bag', { at: [130, 140], size: 18, start: 0.6 });
            arrow(d, [160, 130], [220, 130], { at: 1 });
            coin(d, [250, 130], 14, { at: 1.5 });
          }),
        },
        {
          question: bi('The mother helps her child with homework. What is it?', 'माँ बच्चे को पढ़ाई में मदद करती हैं। यह क्या है?'),
          options: [bi('Non-economic', 'गैर-आर्थिक'), bi('Economic', 'आर्थिक'), bi('Trade', 'व्यापार')],
          answer: 0,
          why: bi('She does it with love, not for pay.', 'वे इसे स्नेह से करती हैं, पैसे के लिए नहीं।'),
          scene: picture(d => {
            ground(d, 170);
            person(d, { at: [100, 170], pose: 'point', look: 'woman', height: 96 });
            person(d, { at: [190, 170], pose: 'sit', look: 'boy', height: 60, facing: 'left' });
            thing(d, 'book', { at: [150, 150], size: 14, start: 1 });
          }),
        },
        {
          question: bi('The carpenter buys wood for ₹600 and sells a chair for ₹1000. What is the extra ₹400?', 'बढ़ई ₹600 की लकड़ी खरीदकर कुर्सी ₹1000 में बेचता है। अतिरिक्त ₹400 क्या है?'),
          options: [bi('Value of his skill and effort', 'उसके कौशल और प्रयास का मूल्य'), bi('Cost of the wood', 'लकड़ी की लागत'), bi('A gift', 'उपहार')],
          answer: 0,
          why: bi('The chair is worth more than the wood. That is value addition.', 'कुर्सी का मूल्य लकड़ी से अधिक है। यह मूल्य संवर्धन है।'),
        },
        {
          question: bi('Sahil gets some money and some mangoes for his work. What is this?', 'साहिल को काम के बदले कुछ पैसे और कुछ आम मिलते हैं। यह क्या है?'),
          options: [bi('Part payment in kind', 'कुछ भुगतान वस्तु के रूप में'), bi('A fee', 'शुल्क'), bi('A salary', 'वेतन')],
          answer: 0,
          why: bi('Mangoes are payment in goods.', 'आम वस्तु के रूप में भुगतान हैं।'),
          scene: picture(d => {
            ground(d, 170);
            person(d, { at: [70, 170], pose: 'push', look: 'adult', height: 90 });
            coin(d, [170, 110], 14, { at: 1 });
            thing(d, 'basket', { at: [240, 110], size: 18, start: 1.4 });
            lbl(d, [170, 140], bi('money', 'पैसे'), { width: 70, size: 13, at: 1.6 });
            lbl(d, [240, 140], bi('mangoes', 'आम'), { width: 70, size: 13, at: 1.8 });
          }),
        },
        {
          question: bi('Which is a place where goods and services are exchanged?', 'वस्तुओं और सेवाओं का लेन-देन किस स्थान पर होता है?'),
          options: [bi('Market', 'बाजार'), bi('Langar', 'लंगर'), bi('Park', 'पार्क')],
          answer: 0,
          why: bi('A market is where people trade goods and services.', 'बाजार में लोग वस्तुओं और सेवाओं का लेन-देन करते हैं।'),
        },
      ],
    },
    {
      id: 'social-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: work', 'सही या गलत: कार्य'),
      rounds: [
        { statement: bi('A lawyer takes a fee for the case. This is economic.', 'वकील मुकदमे का शुल्क लेता है। यह आर्थिक गतिविधि है।'), isTrue: true, why: bi('A fee is money paid for a service.', 'शुल्क सेवा के लिए दिया गया पैसा है।') },
        { statement: bi('Cooking for the family is an economic activity.', 'परिवार के लिए खाना बनाना आर्थिक गतिविधि है।'), isTrue: false, why: bi('It brings no income. It is non-economic.', 'इससे आय नहीं होती। यह गैर-आर्थिक है।') },
        { statement: bi('A salary is paid every month.', 'वेतन हर महीने दिया जाता है।'), isTrue: true, why: bi('An employer pays a fixed salary monthly.', 'नियोक्ता हर महीने तय वेतन देता है।') },
        { statement: bi('Langar food is sold at a high price.', 'लंगर का भोजन ऊँचे दाम पर बेचा जाता है।'), isTrue: false, why: bi('Langar gives free food. It is seva.', 'लंगर में निःशुल्क भोजन मिलता है। यह सेवा है।') },
        { statement: bi('A wage is paid for a set period, such as a day.', 'मजदूरी एक तय समय, जैसे एक दिन, के लिए दी जाती है।'), isTrue: true, why: bi('A worker gets a daily wage.', 'श्रमिक को दैनिक मजदूरी मिलती है।') },
        { statement: bi('Non-economic work is not important.', 'गैर-आर्थिक कार्य महत्वपूर्ण नहीं होते।'), isTrue: false, why: bi('It adds to our welfare and quality of life.', 'ये हमारे कल्याण और जीवन की गुणवत्ता बढ़ाते हैं।') },
        { statement: bi('Swachh Bharat Abhiyan needs everyone to work together.', 'स्वच्छ भारत अभियान में सबको मिलकर काम करना होता है।'), isTrue: true, why: bi('It is based on the efforts of all citizens.', 'यह सभी नागरिकों के सामूहिक प्रयासों पर आधारित है।') },
      ],
    },
    {
      id: 'social-ch13-sort',
      kind: 'sort',
      title: bi('Economic or not?', 'आर्थिक या गैर-आर्थिक?'),
      rounds: [
        {
          prompt: bi('Sort the activities.', 'गतिविधियों को बाँटो।'),
          bins: [bi('Economic', 'आर्थिक'), bi('Non-economic', 'गैर-आर्थिक')],
          items: [
            { text: bi('Trader sells bags', 'व्यापारी बैग बेचता है'), bin: 0 },
            { text: bi('Farmer sells crops', 'किसान उपज बेचता है'), bin: 0 },
            { text: bi('Cooking for family', 'परिवार का भोजन बनाना'), bin: 1 },
            { text: bi('Serving at langar', 'लंगर में सेवा'), bin: 1 },
          ],
          why: bi('If money is part of it, it is economic.', 'जिसमें पैसा शामिल हो, वह आर्थिक है।'),
        },
        {
          prompt: bi('Sort the activities.', 'गतिविधियों को बाँटो।'),
          bins: [bi('Economic', 'आर्थिक'), bi('Non-economic', 'गैर-आर्थिक')],
          items: [
            { text: bi('Pilot flies for salary', 'पायलट वेतन पर उड़ाती है'), bin: 0 },
            { text: bi('Truck driver carries goods', 'ट्रक चालक सामान ले जाता है'), bin: 0 },
            { text: bi('Caring for grandmother', 'दादी की देखभाल'), bin: 1 },
            { text: bi('Cleaning a park together', 'मिलकर पार्क साफ़ करना'), bin: 1 },
            { text: bi('Lawyer takes a fee', 'वकील शुल्क लेता है'), bin: 0 },
          ],
        },
        {
          prompt: bi('Rohan does two kinds of work. Sort them.', 'रोहन दो तरह के काम करते हैं। उन्हें बाँटो।'),
          bins: [bi('Economic', 'आर्थिक'), bi('Non-economic', 'गैर-आर्थिक')],
          items: [
            { text: bi('Software job for salary', 'वेतन पर सॉफ्टवेयर कार्य'), bin: 0 },
            { text: bi('Teaching computers free', 'मुफ़्त कंप्यूटर सिखाना'), bin: 1 },
            { text: bi('Baker sells bread', 'बेकर ब्रेड बेचता है'), bin: 0 },
          ],
          why: bi('Free teaching brings no income.', 'मुफ़्त पढ़ाने से आय नहीं होती।'),
        },
        {
          prompt: bi('Sort the activities.', 'गतिविधियों को बाँटो।'),
          bins: [bi('Economic', 'आर्थिक'), bi('Non-economic', 'गैर-आर्थिक')],
          items: [
            { text: bi('Doctor takes a fee', 'चिकित्सक शुल्क लेता है'), bin: 0 },
            { text: bi('Tailor sews for pay', 'दर्जी पैसे लेकर सिलता है'), bin: 0 },
            { text: bi('Planting trees at Van Mahotsav', 'वन महोत्सव में वृक्षारोपण'), bin: 1 },
            { text: bi('Giving prasad to devotees', 'भक्तों को प्रसाद बाँटना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the activities.', 'गतिविधियों को बाँटो।'),
          bins: [bi('Economic', 'आर्थिक'), bi('Non-economic', 'गैर-आर्थिक')],
          items: [
            { text: bi('Carpenter sells a chair', 'बढ़ई कुर्सी बेचता है'), bin: 0 },
            { text: bi('Helping repaint the home', 'घर की पुताई में मदद'), bin: 1 },
            { text: bi('Factory worker makes cars', 'श्रमिक कार बनाता है'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'social-ch13-match',
      kind: 'match',
      title: bi('Match the pay', 'भुगतान मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each person with how they are paid.', 'हर व्यक्ति को उसके भुगतान से मिलाओ।'),
          pairs: [
            { left: bi('Uncle, technician', 'चाचा, तकनीशियन'), right: bi('Monthly salary', 'मासिक वेतन') },
            { left: bi('Aunt’s online classes', 'चाची की ऑनलाइन कक्षाएँ'), right: bi('Weekly fee', 'साप्ताहिक शुल्क') },
            { left: bi('Sahil on the farm', 'खेत में साहिल'), right: bi('Daily wage and mangoes', 'दैनिक मजदूरी और आम') },
          ],
          why: bi('Each job is paid in its own way.', 'हर कार्य का भुगतान अलग तरह से होता है।'),
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Salary', 'वेतन'), right: bi('Fixed pay every month', 'हर महीने तय भुगतान') },
            { left: bi('Fee', 'शुल्क'), right: bi('Pay for advice or service', 'सेवा के लिए भुगतान') },
            { left: bi('Wage', 'मजदूरी'), right: bi('Pay for a set time', 'तय समय का भुगतान') },
            { left: bi('Market', 'बाजार'), right: bi('Place to buy and sell', 'लेन-देन का स्थान') },
          ],
        },
        {
          prompt: bi('Match the example with its kind.', 'उदाहरण को उसके प्रकार से मिलाओ।'),
          pairs: [
            { left: bi('Trader sells bags', 'व्यापारी बैग बेचता है'), right: bi('Economic', 'आर्थिक') },
            { left: bi('Langar', 'लंगर'), right: bi('Seva', 'सेवा') },
            { left: bi('Swachh Bharat', 'स्वच्छ भारत'), right: bi('Working together', 'मिलकर कार्य') },
          ],
        },
        {
          prompt: bi('Match the person with the work.', 'व्यक्ति को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Geeta mausi', 'गीता मौसी'), right: bi('Air Force pilot', 'वायु सेना की पायलट') },
            { left: bi('Rohan', 'रोहन'), right: bi('Software engineer', 'सॉफ्टवेयर इंजीनियर') },
            { left: bi('Rajesh', 'राजेश'), right: bi('Carpenter', 'बढ़ई') },
          ],
        },
        {
          prompt: bi('Match the festival or drive with its work.', 'अभियान को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Van Mahotsav', 'वन महोत्सव'), right: bi('Planting trees', 'वृक्षारोपण') },
            { left: bi('Swachh Bharat', 'स्वच्छ भारत अभियान'), right: bi('Keeping places clean', 'स्थान साफ़ रखना') },
            { left: bi('Langar', 'लंगर'), right: bi('Free food', 'निःशुल्क भोजन') },
          ],
        },
      ],
    },
    {
      id: 'social-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Activities with money value are called ___ activities.', 'जिन गतिविधियों में मौद्रिक मूल्य हो, वे ___ गतिविधियाँ हैं।'), options: [bi('economic', 'आर्थिक'), bi('non-economic', 'गैर-आर्थिक')], answer: 0, why: bi('Money value makes it economic.', 'मौद्रिक मूल्य इसे आर्थिक बनाता है।') },
        { sentence: bi('A ___ is paid for a set period of time.', 'किसी तय समय के लिए ___ दी जाती है।'), options: [bi('wage', 'मजदूरी'), bi('salary', 'वेतन'), bi('gift', 'उपहार')], answer: 0, why: bi('A wage is pay for a set period such as a day.', 'मजदूरी एक तय समय, जैसे दिन, का भुगतान है।') },
        { sentence: bi('Making wood into a chair is value ___.', 'लकड़ी से कुर्सी बनाना मूल्य ___ है।'), options: [bi('addition', 'संवर्धन'), bi('loss', 'हानि')], answer: 0, why: bi('The chair is worth more than the wood.', 'कुर्सी का मूल्य लकड़ी से अधिक है।') },
        { sentence: bi('In a gurudwara the ___ gives free food.', 'गुरुद्वारे में ___ निःशुल्क भोजन कराता है।'), options: [bi('langar', 'लंगर'), bi('market', 'बाजार'), bi('factory', 'कारखाना')], answer: 0, why: bi('Langar is a community kitchen.', 'लंगर सामुदायिक रसोई है।') },
        { sentence: bi('Pay in goods, such as mangoes, is payment in ___.', 'आम जैसी वस्तु का भुगतान ___ भुगतान है।'), options: [bi('kind', 'वस्तु के रूप में'), bi('fees', 'शुल्क के रूप में')], answer: 0, why: bi('The pay is in goods, not money.', 'भुगतान वस्तु में है, पैसे में नहीं।') },
        { sentence: bi('A fixed pay every month is a ___.', 'हर महीने मिलने वाला तय भुगतान ___ है।'), options: [bi('salary', 'वेतन'), bi('wage', 'मजदूरी'), bi('prasad', 'प्रसाद')], answer: 0, why: bi('An employer pays a salary monthly.', 'नियोक्ता हर महीने वेतन देता है।') },
      ],
    },
    {
      id: 'social-ch13-order',
      kind: 'order',
      title: bi('Put in order', 'सही क्रम लगाओ'),
      rounds: [
        {
          prompt: bi('Order the pay periods from shortest to longest.', 'भुगतान की अवधि छोटी से बड़ी के क्रम में लगाओ।'),
          items: [bi('Daily wage', 'दैनिक मजदूरी'), bi('Weekly fee', 'साप्ताहिक शुल्क'), bi('Monthly salary', 'मासिक वेतन')],
          why: bi('A day is shorter than a week, and a week than a month.', 'दिन सप्ताह से छोटा और सप्ताह महीने से छोटा है।'),
        },
        {
          prompt: bi('Order the carpenter’s work.', 'बढ़ई के कार्य का क्रम लगाओ।'),
          items: [bi('Buys wood for ₹600', '₹600 की लकड़ी खरीदता है'), bi('Makes a chair', 'कुर्सी बनाता है'), bi('Sells it for ₹1000', 'उसे ₹1000 में बेचता है'), bi('Earns ₹400 extra', '₹400 अतिरिक्त पाता है')],
          why: bi('Value is added when wood becomes a chair.', 'लकड़ी से कुर्सी बनने पर मूल्य बढ़ता है।'),
        },
        {
          prompt: bi('Order from smallest to largest amount.', 'राशि छोटी से बड़ी के क्रम में लगाओ।'),
          items: [bi('₹400 extra', '₹400 अतिरिक्त'), bi('₹600 wood', '₹600 की लकड़ी'), bi('₹1000 chair', '₹1000 की कुर्सी')],
          why: bi('400 < 600 < 1000.', '400 < 600 < 1000।'),
        },
        {
          prompt: bi('Order a trader’s day.', 'व्यापारी के काम का क्रम लगाओ।'),
          items: [bi('Gets goods', 'सामान लाता है'), bi('Goes to the market', 'बाजार जाता है'), bi('Sells the goods', 'सामान बेचता है'), bi('Receives money', 'पैसे पाता है')],
          why: bi('Selling comes before the money.', 'बिक्री के बाद पैसे मिलते हैं।'),
        },
        {
          prompt: bi('Order a tree-planting drive.', 'वृक्षारोपण का क्रम लगाओ।'),
          items: [bi('Dig a pit', 'गड्ढा खोदना'), bi('Plant the sapling', 'पौधा लगाना'), bi('Water it', 'पानी देना')],
          why: bi('The pit comes first, then the plant, then water.', 'पहले गड्ढा, फिर पौधा, फिर पानी।'),
        },
      ],
    },
    {
      id: 'social-ch13-pay-quiz',
      kind: 'quiz',
      title: bi('Who gets what pay?', 'किसे कौन-सा भुगतान?'),
      rounds: [
        { question: bi('A teacher gets a fixed amount every month. What is it called?', 'शिक्षक को हर महीने तय राशि मिलती है। इसे क्या कहते हैं?'), options: [bi('Salary', 'वेतन'), bi('Wage', 'मजदूरी'), bi('Gift', 'उपहार')], answer: 0, why: bi('A fixed monthly pay is a salary.', 'हर महीने का तय भुगतान वेतन है।') },
        { question: bi('A doctor charges money for advice. What is it?', 'चिकित्सक सलाह के पैसे लेता है। यह क्या है?'), options: [bi('Fee', 'शुल्क'), bi('Prasad', 'प्रसाद'), bi('Wage in kind', 'वस्तु में मजदूरी')], answer: 0, why: bi('Money for a service is a fee.', 'सेवा के लिए दिया गया पैसा शुल्क है।') },
        { question: bi('Which one is NOT paid for?', 'किसका भुगतान नहीं होता?'), options: [bi('Langar seva', 'लंगर की सेवा'), bi('Pilot’s flying', 'पायलट का उड़ाना'), bi('Carpenter’s chair', 'बढ़ई की कुर्सी')], answer: 0, why: bi('Seva is done freely, without pay.', 'सेवा बिना भुगतान के की जाती है।') },
        { question: bi('Why is non-economic work valuable?', 'गैर-आर्थिक कार्य क्यों मूल्यवान हैं?'), options: [bi('It improves our welfare', 'ये हमारा कल्याण बढ़ाते हैं'), bi('It earns a salary', 'इनसे वेतन मिलता है'), bi('It is sold in markets', 'ये बाजार में बिकते हैं')], answer: 0, why: bi('It adds to quality of life even without money.', 'पैसे के बिना भी ये जीवन की गुणवत्ता बढ़ाते हैं।') },
        { question: bi('A worker paid ₹500 for one day gets a…', 'एक दिन के ₹500 पाने वाले श्रमिक को मिलती है…'), options: [bi('Wage', 'मजदूरी'), bi('Salary', 'वेतन'), bi('Fee', 'शुल्क')], answer: 0, why: bi('Pay for a set period such as a day is a wage.', 'दिन जैसी तय अवधि का भुगतान मजदूरी है।') },
      ],
    },
  ],
};
