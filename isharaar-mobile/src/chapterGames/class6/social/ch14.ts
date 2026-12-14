/**
 * Chapter games for Class 6 Social Science, chapter 14: Economic Activities Around Us
 * (हमारे आस-पास की आर्थिक गतिविधियाँ).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch14-`.
 * Test: __tests__/chapterGames/class6/social/ch14.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, box } from '@/lineart/gen/social/ch13-14-econ';

const SECTOR_BINS = [bi('Primary', 'प्राथमिक'), bi('Secondary', 'द्वितीयक'), bi('Tertiary', 'तृतीयक')];

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 14,
  topicId: 'class6.social.14',
  games: [
    {
      id: 'social-ch14-sector-quiz',
      kind: 'quiz',
      title: bi('Sector quiz', 'क्षेत्रक प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Fishing takes fish from nature. Which sector is it?', 'मछली पकड़ना प्रकृति से मछली लेना है। यह कौन-सा क्षेत्रक है?'),
          options: [bi('Primary', 'प्राथमिक'), bi('Secondary', 'द्वितीयक'), bi('Tertiary', 'तृतीयक')],
          answer: 0,
          why: bi('People take goods directly from nature.', 'लोग सीधे प्रकृति से वस्तु लेते हैं।'),
          scene: picture(d => {
            animal(d, 'fish', { at: [110, 120], scale: 1.4 });
            thing(d, 'water', { at: [200, 120], size: 30, start: 0.8 });
          }),
        },
        {
          question: bi('A mill turns wheat into flour. Which sector is it?', 'मिल अनाज को आटे में बदलती है। यह कौन-सा क्षेत्रक है?'),
          options: [bi('Secondary', 'द्वितीयक'), bi('Primary', 'प्राथमिक'), bi('Tertiary', 'तृतीयक')],
          answer: 0,
          why: bi('A primary good is changed into a new good.', 'प्राथमिक वस्तु नई वस्तु में बदलती है।'),
          scene: picture(d => {
            box(d, [80, 120], 90, 40, bi('Wheat', 'अनाज'), { shade: true, role: 'primary' });
            arrow(d, [128, 120], [190, 120], { at: 0.8 });
            box(d, [240, 120], 80, 40, bi('Flour', 'आटा'), { at: 1.3, shade: true, role: 'accent' });
          }),
        },
        {
          question: bi('A doctor treats patients. Which sector is it?', 'चिकित्सक रोगियों का उपचार करता है। यह कौन-सा क्षेत्रक है?'),
          options: [bi('Tertiary', 'तृतीयक'), bi('Primary', 'प्राथमिक'), bi('Secondary', 'द्वितीयक')],
          answer: 0,
          why: bi('A doctor gives a service.', 'चिकित्सक सेवा देता है।'),
        },
        {
          question: bi('Who owns a cooperative like Amul?', 'अमूल जैसे सहकारी संगठन के स्वामी कौन हैं?'),
          options: [bi('Its members, the farmers', 'उसके सदस्य, यानी किसान'), bi('The middlemen', 'बिचौलिए'), bi('The truck drivers', 'ट्रक चालक')],
          answer: 0,
          why: bi('All members own it and decide together.', 'सभी सदस्य स्वामी हैं और मिलकर निर्णय लेते हैं।'),
          scene: picture(d => {
            ground(d, 170);
            person(d, { at: [90, 170], pose: 'stand', look: 'adult', height: 90 });
            person(d, { at: [140, 170], pose: 'stand', look: 'woman', height: 86 });
            person(d, { at: [190, 170], pose: 'stand', look: 'adult', height: 90 });
            thing(d, 'bucket', { at: [250, 150], size: 16, start: 1 });
          }),
        },
        {
          question: bi('Which of these is a primary activity?', 'इनमें से कौन-सी प्राथमिक गतिविधि है?'),
          options: [bi('Keeping hens for eggs', 'अंडों के लिए मुर्गी पालन'), bi('Making butter', 'मक्खन बनाना'), bi('Running a bank', 'बैंक चलाना')],
          answer: 0,
          why: bi('Eggs come directly from the farm.', 'अंडे सीधे फार्म से मिलते हैं।'),
          scene: picture(d => {
            animal(d, 'hen', { at: [160, 170], scale: 1.6 });
          }),
        },
        {
          question: bi('Making cars from steel is which sector?', 'इस्पात से कार बनाना कौन-सा क्षेत्रक है?'),
          options: [bi('Secondary', 'द्वितीयक'), bi('Tertiary', 'तृतीयक')],
          answer: 0,
          why: bi('Steel is changed into cars in a factory.', 'कारखाने में इस्पात से कार बनती है।'),
        },
      ],
    },
    {
      id: 'social-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: sectors', 'सही या गलत: क्षेत्रक'),
      rounds: [
        { statement: bi('Mining is a primary activity.', 'खनन प्राथमिक गतिविधि है।'), isTrue: true, why: bi('Coal is taken from the earth, from nature.', 'कोयला प्रकृति, यानी धरती से निकाला जाता है।') },
        { statement: bi('Making furniture from wood is a primary activity.', 'लकड़ी से फर्नीचर बनाना प्राथमिक गतिविधि है।'), isTrue: false, why: bi('It changes wood into furniture. It is secondary.', 'इसमें लकड़ी बदलती है। यह द्वितीयक है।') },
        { statement: bi('The tertiary sector is also called the service sector.', 'तृतीयक क्षेत्रक को सेवा क्षेत्रक भी कहते हैं।'), isTrue: true, why: bi('It gives services such as banking and transport.', 'यह बैंकिंग और परिवहन जैसी सेवाएँ देता है।') },
        { statement: bi('The three sectors work separately.', 'तीनों क्षेत्रक अलग-अलग काम करते हैं।'), isTrue: false, why: bi('They depend on each other.', 'वे एक-दूसरे पर निर्भर हैं।') },
        { statement: bi('Amul was set up in 1946.', 'अमूल की स्थापना 1946 में हुई।'), isTrue: true, why: bi('Tribhuvandas Patel and Dr Kurien led it.', 'त्रिभुवनदास पटेल और डॉ. कुरियन ने नेतृत्व किया।') },
        { statement: bi('Middlemen paid farmers a high price for milk.', 'बिचौलिए किसानों को दूध का ऊँचा दाम देते थे।'), isTrue: false, why: bi('They paid very little.', 'वे बहुत कम दाम देते थे।') },
        { statement: bi('Recycling paper saves trees.', 'कागज का पुनर्चक्रण पेड़ बचाता है।'), isTrue: true, why: bi('One tonne of recycled paper saves 17 trees.', 'एक टन कागज के पुनर्चक्रण से 17 पेड़ बचते हैं।') },
      ],
    },
    {
      id: 'social-ch14-sort',
      kind: 'sort',
      title: bi('Which sector?', 'कौन-सा क्षेत्रक?'),
      rounds: [
        {
          prompt: bi('Sort the activities into sectors.', 'गतिविधियों को क्षेत्रकों में बाँटो।'),
          bins: SECTOR_BINS,
          items: [
            { text: bi('Farming', 'कृषि'), bin: 0 },
            { text: bi('Making flour', 'आटा बनाना'), bin: 1 },
            { text: bi('Banking', 'बैंकिंग'), bin: 2 },
          ],
          why: bi('Nature, change, service.', 'प्रकृति, रूपांतरण, सेवा।'),
        },
        {
          prompt: bi('Sort the activities into sectors.', 'गतिविधियों को क्षेत्रकों में बाँटो।'),
          bins: SECTOR_BINS,
          items: [
            { text: bi('Mining coal', 'कोयला खनन'), bin: 0 },
            { text: bi('Making steel', 'इस्पात बनाना'), bin: 1 },
            { text: bi('Truck transport', 'ट्रक परिवहन'), bin: 2 },
            { text: bi('Fishing', 'मछली पकड़ना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort the activities into sectors.', 'गतिविधियों को क्षेत्रकों में बाँटो।'),
          bins: SECTOR_BINS,
          items: [
            { text: bi('Forestry', 'वानिकी'), bin: 0 },
            { text: bi('Making paper', 'कागज बनाना'), bin: 1 },
            { text: bi('Teaching', 'पढ़ाना'), bin: 2 },
            { text: bi('Making cloth from cotton', 'कपास से कपड़ा बनाना'), bin: 1 },
            { text: bi('Nurse', 'नर्स'), bin: 2 },
          ],
        },
        {
          prompt: bi('Sort the Amul work into sectors.', 'अमूल के कार्यों को क्षेत्रकों में बाँटो।'),
          bins: SECTOR_BINS,
          items: [
            { text: bi('Milking cows', 'गाय का दूध दुहना'), bin: 0 },
            { text: bi('Making butter', 'मक्खन बनाना'), bin: 1 },
            { text: bi('Selling in shops', 'दुकानों में बेचना'), bin: 2 },
          ],
          why: bi('Milk is from nature; butter is made; shops serve.', 'दूध प्रकृति से; मक्खन बनता है; दुकानें सेवा हैं।'),
        },
        {
          prompt: bi('Sort the activities into sectors.', 'गतिविधियों को क्षेत्रकों में बाँटो।'),
          bins: SECTOR_BINS,
          items: [
            { text: bi('Poultry farm', 'कुक्कुट पालन'), bin: 0 },
            { text: bi('Building roads', 'सड़कें बनाना'), bin: 1 },
            { text: bi('Mechanic', 'मैकेनिक'), bin: 2 },
            { text: bi('Making electricity', 'विद्युत उत्पादन'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'social-ch14-match',
      kind: 'match',
      title: bi('Match raw goods and products', 'कच्चा माल और उत्पाद मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each raw good with what it becomes.', 'हर कच्ची सामग्री को उससे बनी वस्तु से मिलाओ।'),
          pairs: [
            { left: bi('Wheat', 'अनाज'), right: bi('Flour', 'आटा') },
            { left: bi('Groundnut', 'मूँगफली'), right: bi('Oil', 'तेल') },
            { left: bi('Tea leaves', 'चाय की पत्तियाँ'), right: bi('Tea', 'चाय') },
          ],
          why: bi('Secondary activities change primary goods.', 'द्वितीयक गतिविधियाँ प्राथमिक वस्तुओं को बदलती हैं।'),
        },
        {
          prompt: bi('Match each raw good with what it becomes.', 'हर कच्ची सामग्री को उससे बनी वस्तु से मिलाओ।'),
          pairs: [
            { left: bi('Wood', 'लकड़ी'), right: bi('Furniture', 'फर्नीचर') },
            { left: bi('Cotton', 'कपास'), right: bi('Cloth', 'कपड़ा') },
            { left: bi('Iron ore', 'लौह अयस्क'), right: bi('Steel', 'इस्पात') },
            { left: bi('Milk', 'दूध'), right: bi('Butter', 'मक्खन') },
          ],
        },
        {
          prompt: bi('Match each sector with its example.', 'हर क्षेत्रक को उसके उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Primary', 'प्राथमिक'), right: bi('Mining', 'खनन') },
            { left: bi('Secondary', 'द्वितीयक'), right: bi('Car factory', 'मोटर वाहन कारखाना') },
            { left: bi('Tertiary', 'तृतीयक'), right: bi('Bank', 'बैंक') },
          ],
        },
        {
          prompt: bi('Match each person with their service.', 'हर व्यक्ति को उसकी सेवा से मिलाओ।'),
          pairs: [
            { left: bi('Mechanic', 'मैकेनिक'), right: bi('Repairs cars', 'कार की मरम्मत') },
            { left: bi('Electrician', 'बिजली मिस्त्री'), right: bi('Keeps power on', 'बिजली की आपूर्ति') },
            { left: bi('Teacher', 'शिक्षक'), right: bi('Teaches students', 'विद्यार्थियों को पढ़ाना') },
          ],
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Cooperative', 'सहकारी संगठन'), right: bi('Group that works together', 'मिलकर काम करने वाला समूह') },
            { left: bi('Middleman', 'बिचौलिया'), right: bi('Buys from makers, sells to buyers', 'उत्पादक से लेकर उपभोक्ता को बेचता है') },
            { left: bi('Dairy', 'डेयरी'), right: bi('Place that collects milk', 'दूध एकत्र करने का स्थान') },
          ],
        },
      ],
    },
    {
      id: 'social-ch14-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('How a textbook is made. Put the steps in order.', 'पाठ्यपुस्तक कैसे बनती है। चरणों को क्रम में लगाओ।'),
          items: [bi('Take wood from trees', 'पेड़ों से लकड़ी लेना'), bi('Make pulp', 'लुगदी बनाना'), bi('Make paper', 'कागज बनाना'), bi('Print the book', 'पुस्तक छापना'), bi('Sell in a shop', 'दुकान में बेचना')],
          why: bi('Nature, then factory, then shop.', 'पहले प्रकृति, फिर कारखाना, फिर दुकान।'),
        },
        {
          prompt: bi('From farm to flour. Put the steps in order.', 'खेत से आटे तक। चरणों को क्रम में लगाओ।'),
          items: [bi('Grow wheat on the farm', 'खेत में गेहूँ उगाना'), bi('Carry it to the mill', 'मिल तक ले जाना'), bi('Grind it into flour', 'पीसकर आटा बनाना'), bi('Sell the flour in a shop', 'दुकान में आटा बेचना')],
        },
        {
          prompt: bi('The Amul story. Put it in order.', 'अमूल की कहानी। क्रम में लगाओ।'),
          items: [bi('Farmers sell milk to middlemen', 'किसान बिचौलियों को दूध बेचते हैं'), bi('Farmers meet Sardar Patel', 'किसान सरदार पटेल से मिलते हैं'), bi('Cooperative begins in 1946', '1946 में सहकारी संगठन शुरू होता है'), bi('A factory makes butter and powder', 'कारखाना मक्खन और पाउडर बनाता है')],
          why: bi('The problem came first, then the cooperative.', 'पहले समस्या थी, फिर सहकारी संगठन बना।'),
        },
        {
          prompt: bi('From cotton to a shirt. Put the steps in order.', 'कपास से कमीज तक। चरणों को क्रम में लगाओ।'),
          items: [bi('Grow cotton', 'कपास उगाना'), bi('Make cloth in a factory', 'कारखाने में कपड़ा बनाना'), bi('Carry cloth by truck', 'ट्रक से कपड़ा ले जाना'), bi('Sell in a shop', 'दुकान में बेचना')],
        },
        {
          prompt: bi('Milk from cow to shop. Put the steps in order.', 'गाय से दुकान तक दूध। चरणों को क्रम में लगाओ।'),
          items: [bi('Milk the cow', 'गाय का दूध दुहना'), bi('Collect at the dairy', 'डेयरी में एकत्र करना'), bi('Make butter at the factory', 'कारखाने में मक्खन बनाना'), bi('Carry by truck', 'ट्रक से ले जाना'), bi('Sell in a shop', 'दुकान में बेचना')],
        },
      ],
    },
    {
      id: 'social-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Farming and mining are ___ activities.', 'कृषि और खनन ___ गतिविधियाँ हैं।'), options: [bi('primary', 'प्राथमिक'), bi('secondary', 'द्वितीयक'), bi('tertiary', 'तृतीयक')], answer: 0, why: bi('They use nature directly.', 'इनमें सीधे प्रकृति का उपयोग होता है।') },
        { sentence: bi('Factories belong to the ___ sector.', 'कारखाने ___ क्षेत्रक में आते हैं।'), options: [bi('secondary', 'द्वितीयक'), bi('primary', 'प्राथमिक'), bi('tertiary', 'तृतीयक')], answer: 0, why: bi('Factories make new goods.', 'कारखाने नई वस्तुएँ बनाते हैं।') },
        { sentence: bi('The tertiary sector is also called the ___ sector.', 'तृतीयक क्षेत्रक को ___ क्षेत्रक भी कहते हैं।'), options: [bi('service', 'सेवा'), bi('farm', 'कृषि')], answer: 0, why: bi('It gives services.', 'यह सेवाएँ देता है।') },
        { sentence: bi('Farmers formed a ___ to avoid middlemen.', 'किसानों ने बिचौलियों से बचने के लिए ___ बनाया।'), options: [bi('cooperative', 'सहकारी संगठन'), bi('factory', 'कारखाना'), bi('market', 'बाजार')], answer: 0, why: bi('A cooperative lets them work together.', 'सहकारी संगठन में वे मिलकर काम करते हैं।') },
        { sentence: bi('Amul was set up in ___.', 'अमूल की स्थापना ___ में हुई।'), options: [bi('1946', '1946'), bi('1990', '1990'), bi('2010', '2010')], answer: 0, why: bi('Amul began in 1946 in Anand.', 'अमूल 1946 में आणंद में शुरू हुआ।') },
        { sentence: bi('The three sectors ___ on each other.', 'तीनों क्षेत्रक एक-दूसरे पर ___ हैं।'), options: [bi('depend', 'निर्भर'), bi('never meet', 'अलग')], answer: 0, why: bi('One sector needs the others.', 'हर क्षेत्रक को दूसरों की जरूरत है।') },
      ],
    },
  ],
};
