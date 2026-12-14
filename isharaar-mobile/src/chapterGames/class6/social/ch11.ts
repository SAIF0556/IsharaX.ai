/**
 * Chapter games for Class 6 Social Science, chapter 11: Grassroots Democracy – Part 2: Local Government in Rural Areas (आधारभूत लोकतंत्र — भाग 2: ग्रामीण क्षेत्रों में स्थानीय सरकार).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch11-`.
 * Test: __tests__/chapterGames/class6/social/ch11.test.ts.
 *
 * Every answer follows the Hindi book (Class_6_Books/SST/fhes111.pdf). Quiz pictures use the civics helpers
 * shared by chapters 10 to 12 (`lineart/gen/social/ch10-civics.ts`).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, crowd, label, pyramid } from '@/lineart/gen/social/ch10-civics';

const TIERS = [bi('District', 'जिला'), bi('Block', 'खंड'), bi('Village', 'ग्राम')];

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 11,
  topicId: 'class6.social.11',
  games: [
    {
      id: 'social-ch11-panchayat-quiz',
      kind: 'quiz',
      title: bi('Village government quiz', 'गाँव की सरकार: प्रश्नोत्तरी'),
      intro: bi('Look at each question. Choose one answer.', 'हर प्रश्न देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is the local government of a village called?', 'गाँव की स्थानीय शासन व्यवस्था को क्या कहते हैं?'),
          options: [bi('Panchayat', 'पंचायत'), bi('Parliament', 'संसद'), bi('High Court', 'उच्च न्यायालय')],
          answer: 0,
          why: bi('Every village has a local government called the panchayat.', 'हर गाँव में पंचायत नाम की स्थानीय शासन व्यवस्था होती है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'hut', { at: [70, 196], size: 36 });
            thing(d, 'house', { at: [170, 196], size: 34, start: 0.2 });
            thing(d, 'tree', { at: [250, 196], size: 30, start: 0.4 });
          }),
        },
        {
          question: bi('How many tiers (levels) does the Panchayati Raj system have?', 'पंचायती राज व्यवस्था के कितने स्तर होते हैं?'),
          options: [bi('Three', 'तीन'), bi('Two', 'दो'), bi('Five', 'पाँच')],
          answer: 0,
          why: bi('It works at three levels: village, block and district.', 'यह तीन स्तरों पर कार्य करती है: ग्राम, खंड और जिला।'),
          scene: picture(d => {
            pyramid(d, TIERS, { top: 30, base: 190, baseW: 240, topW: 90, every: 0.4 });
          }),
        },
        {
          question: bi('Who directly elects the members of the Gram Panchayat?', 'ग्राम पंचायत के सदस्यों को सीधे कौन चुनता है?'),
          options: [bi('Gram Sabha', 'ग्राम सभा'), bi('Zila Parishad', 'जिला परिषद'), bi('Patwari', 'पटवारी')],
          answer: 0,
          why: bi('The Gram Sabha is the group of adult voters of the village.', 'ग्राम सभा गाँव के वयस्क मतदाताओं का समूह है।'),
          scene: picture(d => {
            crowd(d, [60, 100, 140, 180, 220, 260], { y: 190, height: 70 });
            label(d, [160, 60], bi('Gram Sabha', 'ग्राम सभा'), { size: 20, at: 1.2, role: 'primary' });
          }),
        },
        {
          question: bi('What is the head of a Gram Panchayat called?', 'ग्राम पंचायत के प्रमुख को क्या कहते हैं?'),
          options: [bi('Sarpanch', 'सरपंच'), bi('Patwari', 'पटवारी'), bi('Secretary', 'सचिव')],
          answer: 0,
          why: bi('The head is called the sarpanch or pradhan.', 'प्रमुख को सरपंच या प्रधान कहते हैं।'),
          scene: picture(d => {
            front(d, { at: [160, 190], pose: 'handsOnHips', look: 'adult', height: 120 });
            label(d, [160, 40], bi('Head', 'प्रमुख'), { size: 20, at: 0.8, role: 'primary' });
          }),
        },
        {
          question: bi('Who looks after the village land records and old maps?', 'गाँव के भू-अभिलेख और पुराने मानचित्र कौन सँभालता है?'),
          options: [bi('Patwari', 'पटवारी'), bi('Sarpanch', 'सरपंच'), bi('Block office', 'खंड कार्यालय')],
          answer: 0,
          why: bi('The patwari keeps the land records of the village.', 'पटवारी गाँव के भू-अभिलेखों का रख-रखाव करता है।'),
        },
        {
          question: bi('Which body is the link between the Gram Panchayat and the Zila Parishad?', 'ग्राम पंचायत और जिला परिषद के बीच की कड़ी कौन-सी संस्था है?'),
          options: [bi('Panchayat Samiti', 'पंचायत समिति'), bi('Gram Sabha', 'ग्राम सभा'), bi('Municipality', 'नगरपालिका')],
          answer: 0,
          why: bi('At block level the Panchayat Samiti links the two.', 'खंड स्तर पर पंचायत समिति दोनों को जोड़ती है।'),
          scene: picture(d => {
            pyramid(d, TIERS, { top: 30, base: 190, baseW: 240, topW: 90, every: 0.4, mark: 1 });
          }),
        },
      ],
    },
    {
      id: 'social-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: panchayats', 'सही या गलत: पंचायतें'),
      rounds: [
        {
          statement: bi('About two-thirds of India’s people live in rural areas.', 'भारत के लगभग दो-तिहाई लोग ग्रामीण क्षेत्रों में रहते हैं।'),
          isTrue: true,
          why: bi('The book says two-thirds of the people live in rural areas.', 'पुस्तक के अनुसार दो-तिहाई लोग ग्रामीण क्षेत्रों में रहते हैं।'),
        },
        {
          statement: bi('Panchayati Raj has only one level.', 'पंचायती राज व्यवस्था का केवल एक स्तर होता है।'),
          isTrue: false,
          why: bi('It has three levels: village, block and district.', 'इसके तीन स्तर हैं: ग्राम, खंड और जिला।'),
        },
        {
          statement: bi('Village people must go to the state capital for every small problem.', 'हर छोटी समस्या के लिए गाँव वालों को राजधानी जाना पड़ता है।'),
          isTrue: false,
          why: bi('The panchayat brings government close to the people.', 'पंचायत शासन को लोगों के समीप लाती है।'),
        },
        {
          statement: bi('Women and men in the Gram Sabha discuss and decide village matters.', 'ग्राम सभा में स्त्री और पुरुष गाँव के मामलों पर विचार करते और निर्णय लेते हैं।'),
          isTrue: true,
          why: bi('The Gram Sabha takes part in decisions about the village.', 'ग्राम सभा गाँव के निर्णयों में भाग लेती है।'),
        },
        {
          statement: bi('One-third of the seats in panchayats are kept for women.', 'पंचायतों में एक-तिहाई सीटें महिलाओं के लिए आरक्षित हैं।'),
          isTrue: true,
          why: bi('The book says one-third of the seats are reserved for women.', 'पुस्तक के अनुसार एक-तिहाई सीटें महिलाओं के लिए आरक्षित हैं।'),
        },
        {
          statement: bi('Children’s views are never heard in a child-friendly panchayat.', 'बाल हितैषी पंचायत में बच्चों की बात कभी नहीं सुनी जाती।'),
          isTrue: false,
          why: bi('Children get a chance to share their views.', 'बच्चों को अपने विचार रखने का अवसर मिलता है।'),
        },
        {
          statement: bi('Hiware Bazar became green after rainwater saving and tree planting.', 'वर्षा जल-संचयन और पेड़ लगाने से हिवरे बाजार हरा-भरा बना।'),
          isTrue: true,
          why: bi('The village and its sarpanch worked together.', 'ग्रामवासियों और सरपंच ने मिलकर काम किया।'),
        },
      ],
    },
    {
      id: 'social-ch11-match',
      kind: 'match',
      title: bi('Match the people and places', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each person with the work.', 'हर व्यक्ति को उसके कार्य से जोड़ो।'),
          pairs: [
            { left: bi('Sarpanch', 'सरपंच'), right: bi('Head of the Gram Panchayat', 'ग्राम पंचायत का प्रमुख') },
            { left: bi('Panchayat secretary', 'पंचायत सचिव'), right: bi('Meetings and records', 'बैठकें और अभिलेख') },
            { left: bi('Patwari', 'पटवारी'), right: bi('Land records', 'भू-अभिलेख') },
            { left: bi('Gram Sabha', 'ग्राम सभा'), right: bi('Adult voters of the village', 'गाँव के वयस्क मतदाता') },
          ],
          why: bi('Each has a different role in village government.', 'गाँव के शासन में सबकी अलग भूमिका है।'),
        },
        {
          prompt: bi('Match the level with its body.', 'स्तर को उसकी संस्था से जोड़ो।'),
          pairs: [
            { left: bi('Village level', 'ग्राम स्तर'), right: bi('Gram Panchayat', 'ग्राम पंचायत') },
            { left: bi('Block level', 'खंड स्तर'), right: bi('Panchayat Samiti', 'पंचायत समिति') },
            { left: bi('District level', 'जिला स्तर'), right: bi('Zila Parishad', 'जिला परिषद') },
          ],
          why: bi('These are the three tiers, from bottom to top.', 'ये तीन स्तर हैं, नीचे से ऊपर।'),
        },
        {
          prompt: bi('Match the person with the place.', 'व्यक्ति को उसके स्थान से जोड़ो।'),
          pairs: [
            { left: bi('Dayaneshwar Kamble', 'दयानेश्वर कांबले'), right: bi('Tarangfal, Maharashtra', 'तरंगफल, महाराष्ट्र') },
            { left: bi('Vandana Bahadur Maida', 'वंदना बहादुर मैदा'), right: bi('Khankhandvi, Madhya Pradesh', 'खानखांडवी, मध्य प्रदेश') },
            { left: bi('Popatrao Pawar', 'पोपटराव पवार'), right: bi('Hiware Bazar, Maharashtra', 'हिवरे बाजार, महाराष्ट्र') },
          ],
          why: bi('They are model sarpanches named in the chapter.', 'ये अध्याय में बताए गए आदर्श सरपंच हैं।'),
        },
        {
          prompt: bi('Match the child-friendly work with the place.', 'बाल हितैषी कार्य को स्थान से जोड़ो।'),
          pairs: [
            { left: bi('School walls and kitchens', 'विद्यालय की दीवारें और रसोईघर'), right: bi('Sikkim', 'सिक्किम') },
            { left: bi('Bal Sansad', 'बाल संसद'), right: bi('Rajasthan', 'राजस्थान') },
            { left: bi('Against child labour', 'बाल-श्रम के विरुद्ध'), right: bi('Maharashtra', 'महाराष्ट्र') },
          ],
          why: bi('These are the examples given in the book.', 'पुस्तक में ये उदाहरण दिए गए हैं।'),
        },
        {
          prompt: bi('Match the number with its meaning.', 'संख्या को उसके अर्थ से जोड़ो।'),
          pairs: [
            { left: bi('200', '200'), right: bi('Houses in Laxmanpur', 'लक्ष्मणपुर में घर') },
            { left: bi('700', '700'), right: bi('People in Laxmanpur', 'लक्ष्मणपुर में लोग') },
            { left: bi('8 to 14', '8 से 14'), right: bi('Age of Bal Sansad children', 'बाल संसद के बच्चों की आयु') },
            { left: bi('2300', '2300'), right: bi('Years since the Arthashastra', 'अर्थशास्त्र को वर्ष हुए') },
          ],
          why: bi('These numbers are printed in the chapter.', 'ये संख्याएँ अध्याय में दी गई हैं।'),
        },
      ],
    },
    {
      id: 'social-ch11-sort',
      kind: 'sort',
      title: bi('Which level?', 'कौन-सा स्तर?'),
      rounds: [
        {
          prompt: bi('Sort the bodies by level.', 'संस्थाओं को स्तर के अनुसार बाँटो।'),
          bins: [bi('Village', 'ग्राम'), bi('Block', 'खंड'), bi('District', 'जिला')],
          items: [
            { text: bi('Gram Panchayat', 'ग्राम पंचायत'), bin: 0 },
            { text: bi('Gram Sabha', 'ग्राम सभा'), bin: 0 },
            { text: bi('Panchayat Samiti', 'पंचायत समिति'), bin: 1 },
            { text: bi('Zila Parishad', 'जिला परिषद'), bin: 2 },
          ],
          why: bi('Village is the lowest tier, district the highest.', 'ग्राम सबसे निचला स्तर है, जिला सबसे ऊँचा।'),
        },
        {
          prompt: bi('Is it village work or Panchayat Samiti work?', 'यह ग्राम का कार्य है या पंचायत समिति का?'),
          bins: [bi('Village', 'ग्राम'), bi('Block', 'खंड')],
          items: [
            { text: bi('Hold Gram Sabha meetings', 'ग्राम सभा की बैठकें'), bin: 0 },
            { text: bi('Elect the sarpanch', 'सरपंच का चयन'), bin: 0 },
            { text: bi('Collect village plans', 'ग्राम पंचायतों की योजनाएँ एकत्र करना'), bin: 1 },
            { text: bi('Help share road scheme money', 'सड़क योजना की धनराशि बाँटने में मदद'), bin: 1 },
          ],
          why: bi('The Samiti collects the plans of many villages.', 'पंचायत समिति कई गाँवों की योजनाएँ एकत्र करती है।'),
        },
        {
          prompt: bi('Sort the people into their roles.', 'लोगों को उनकी भूमिका में बाँटो।'),
          bins: [bi('Elected', 'निर्वाचित'), bi('Helps the panchayat', 'पंचायत का सहायक')],
          items: [
            { text: bi('Sarpanch', 'सरपंच'), bin: 0 },
            { text: bi('Panchayat member', 'पंचायत सदस्य'), bin: 0 },
            { text: bi('Panchayat secretary', 'पंचायत सचिव'), bin: 1 },
            { text: bi('Patwari', 'पटवारी'), bin: 1 },
          ],
          why: bi('The secretary and patwari do administrative work.', 'सचिव और पटवारी प्रशासनिक कार्य करते हैं।'),
        },
        {
          prompt: bi('Sort the examples by state.', 'उदाहरणों को राज्य के अनुसार बाँटो।'),
          bins: [bi('Maharashtra', 'महाराष्ट्र'), bi('Rajasthan', 'राजस्थान')],
          items: [
            { text: bi('Hiware Bazar', 'हिवरे बाजार'), bin: 0 },
            { text: bi('Tarangfal village', 'तरंगफल गाँव'), bin: 0 },
            { text: bi('Bal Sansad', 'बाल संसद'), bin: 1 },
            { text: bi('Night schools for children', 'बच्चों के रात्रि विद्यालय'), bin: 1 },
          ],
          why: bi('These examples come from the book.', 'ये उदाहरण पुस्तक से हैं।'),
        },
        {
          prompt: bi('Is it a need of the village or not?', 'यह गाँव की आवश्यकता है या नहीं?'),
          bins: [bi('Village need', 'गाँव की आवश्यकता'), bi('Not in the book', 'पुस्तक में नहीं')],
          items: [
            { text: bi('Water for the fields', 'खेतों के लिए पानी'), bin: 0 },
            { text: bi('Repair of the main road', 'मुख्य सड़क की मरम्मत'), bin: 0 },
            { text: bi('Care of the primary school', 'प्राथमिक विद्यालय का रख-रखाव'), bin: 0 },
            { text: bi('A metro train', 'मेट्रो रेल'), bin: 1 },
          ],
          why: bi('The book lists water, road and school.', 'पुस्तक में पानी, सड़क और विद्यालय बताए गए हैं।'),
        },
      ],
    },
    {
      id: 'social-ch11-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the levels from the lowest to the highest.', 'स्तरों को निचले से ऊपरी क्रम में लगाओ।'),
          items: [bi('Gram Panchayat', 'ग्राम पंचायत'), bi('Panchayat Samiti', 'पंचायत समिति'), bi('Zila Parishad', 'जिला परिषद')],
          why: bi('Village, then block, then district.', 'पहले ग्राम, फिर खंड, फिर जिला।'),
        },
        {
          prompt: bi('Put Kautilya’s centres from the fewest to the most villages.', 'कौटिल्य के केंद्रों को गाँवों की कम से अधिक संख्या के क्रम में लगाओ।'),
          items: [bi('Sangrahana: 10', 'संग्रहण: 10'), bi('Karvatika: 100', 'करवाटिका: 100'), bi('Dronamukha: 400', 'द्रोणमुख: 400'), bi('Sthaniya: 800', 'स्थानीय: 800')],
          why: bi('The plan says 10, 100, 400 and 800 villages.', 'योजना में 10, 100, 400 और 800 गाँव बताए गए हैं।'),
        },
        {
          prompt: bi('How a village choice is made. Put the steps in order.', 'गाँव में निर्णय कैसे होता है? चरण क्रम में लगाओ।'),
          items: [bi('Adults are enrolled as voters', 'वयस्क मतदाता के रूप में नामांकित होते हैं'), bi('They form the Gram Sabha', 'वे ग्राम सभा बनाते हैं'), bi('Gram Sabha elects the panchayat', 'ग्राम सभा पंचायत को चुनती है'), bi('Panchayat chooses a sarpanch', 'पंचायत सरपंच का चयन करती है')],
          why: bi('The Gram Sabha elects members who choose the head.', 'ग्राम सभा सदस्य चुनती है, जो प्रमुख चुनते हैं।'),
        },
        {
          prompt: bi('Put the sizes from smallest to largest.', 'आकार को छोटे से बड़े क्रम में लगाओ।'),
          items: [bi('Village', 'गाँव'), bi('Block', 'खंड'), bi('District', 'जिला')],
          why: bi('A district has many blocks; a block has many villages.', 'जिले में कई खंड और खंड में कई गाँव होते हैं।'),
        },
        {
          prompt: bi('Put the numbers in the book from smallest to largest.', 'पुस्तक की संख्याओं को छोटे से बड़े क्रम में लगाओ।'),
          items: [bi('200 houses in Laxmanpur', 'लक्ष्मणपुर में 200 घर'), bi('700 people in Laxmanpur', 'लक्ष्मणपुर में 700 लोग'), bi('4,000 cities', '4,000 नगर'), bi('8,000 towns', '8,000 कस्बे')],
          why: bi('200 is less than 700, 700 is less than 4,000.', '200 से 700 अधिक है, 700 से 4,000 अधिक।'),
        },
      ],
    },
    {
      id: 'social-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The panchayat is a form of ___.', 'पंचायती राज ___ का एक रूप है।'),
          options: [bi('self-government', 'स्व-शासन'), bi('court', 'न्यायालय'), bi('army', 'सेना')],
          answer: 0,
          why: bi('The panchayat lets villagers govern themselves.', 'पंचायत गाँव वालों को स्वयं शासन करने देती है।'),
        },
        {
          sentence: bi('The Panchayati Raj system has ___ tiers.', 'पंचायती राज व्यवस्था में ___ स्तर हैं।'),
          options: [bi('three', 'तीन'), bi('two', 'दो'), bi('four', 'चार')],
          answer: 0,
          why: bi('It is called the three-tier system.', 'इसे त्रिस्तरीय प्रणाली कहते हैं।'),
        },
        {
          sentence: bi('The head of a Gram Panchayat is the ___.', 'ग्राम पंचायत का प्रमुख ___ होता है।'),
          options: [bi('sarpanch', 'सरपंच'), bi('patwari', 'पटवारी'), bi('collector', 'कलेक्टर')],
          answer: 0,
          why: bi('The sarpanch is chosen by the panchayat.', 'सरपंच का चयन पंचायत करती है।'),
        },
        {
          sentence: bi('One-third of the seats are reserved for ___.', 'एक-तिहाई सीटें ___ के लिए आरक्षित हैं।'),
          options: [bi('women', 'महिलाओं'), bi('farmers', 'किसानों'), bi('teachers', 'शिक्षकों')],
          answer: 0,
          why: bi('This gives women a voice in village government.', 'इससे गाँव के शासन में महिलाओं की आवाज़ बनती है।'),
        },
        {
          sentence: bi('The Arthashastra was written about ___ years ago.', 'अर्थशास्त्र लगभग ___ वर्ष पहले लिखा गया था।'),
          options: [bi('2300', '2300'), bi('230', '230'), bi('23', '23')],
          answer: 0,
          why: bi('The book says it was written about 2300 years ago.', 'पुस्तक के अनुसार यह लगभग 2300 वर्ष पहले लिखा गया।'),
        },
        {
          sentence: bi('The patwari keeps the village ___ records.', 'पटवारी गाँव के ___ अभिलेख रखता है।'),
          options: [bi('land', 'भू'), bi('train', 'रेल'), bi('school', 'विद्यालय')],
          answer: 0,
          why: bi('The patwari keeps land records and old maps.', 'पटवारी भू-अभिलेख और पुराने मानचित्र रखता है।'),
        },
      ],
    },
    {
      id: 'social-ch11-letter-quiz',
      kind: 'quiz',
      title: bi('What would you do?', 'तुम क्या करोगे?'),
      rounds: [
        {
          question: bi('Plastic bags lie by the village road. Whom do you write to?', 'गाँव की सड़क के किनारे प्लास्टिक की थैलियाँ पड़ी हैं। तुम किसे पत्र लिखोगे?'),
          options: [bi('The sarpanch', 'सरपंच को'), bi('The Prime Minister', 'प्रधानमंत्री को'), bi('Nobody', 'किसी को नहीं')],
          answer: 0,
          why: bi('The sarpanch heads the village panchayat.', 'सरपंच गाँव की पंचायत का प्रमुख है।'),
          scene: picture(d => {
            front(d, { at: [90, 196], pose: 'stand', look: 'girl', height: 100 });
            arrow(d, [130, 130], [200, 130], { at: 0.6 });
            front(d, { at: [240, 196], pose: 'stand', look: 'adult', height: 110, start: 1 });
          }),
        },
        {
          question: bi('A school on a highway has a hard road crossing. Which village body can help first?', 'राजमार्ग पर विद्यालय है और सड़क पार करना कठिन है। पहले कौन-सी संस्था मदद कर सकती है?'),
          options: [bi('Gram Panchayat', 'ग्राम पंचायत'), bi('Parliament', 'संसद'), bi('Supreme Court', 'उच्चतम न्यायालय')],
          answer: 0,
          why: bi('The Gram Panchayat is closest to the people.', 'ग्राम पंचायत लोगों के सबसे निकट है।'),
        },
        {
          question: bi('Children find a low hanging electric wire. What is the best step?', 'बच्चों को नीचे लटका बिजली का तार दिखा। सबसे अच्छा कदम क्या है?'),
          options: [bi('Report it to the Gram Sabha', 'ग्राम सभा को सूचना दें'), bi('Touch the wire', 'तार को छुएँ'), bi('Ignore it', 'अनदेखा करें')],
          answer: 0,
          why: bi('Reporting a danger helps the village fix it.', 'खतरे की सूचना देने से गाँव उसे ठीक कर पाता है।'),
        },
        {
          question: bi('Children in a bal panchayat convince parents to do what?', 'बाल पंचायत के बच्चे अभिभावकों को क्या करने के लिए समझाते हैं?'),
          options: [bi('Send children back to school', 'बच्चों को विद्यालय भेजें'), bi('Stop studying', 'पढ़ाई बंद करें'), bi('Work in fields only', 'केवल खेत में काम करें')],
          answer: 0,
          why: bi('They work to end child labour and early marriage.', 'वे बाल-श्रम और बाल-विवाह रोकने का काम करते हैं।'),
        },
        {
          question: bi('Bal Sansad children aged 8 to 14 learn about democracy by doing what?', 'बाल संसद में 8 से 14 वर्ष के बच्चे क्या करके लोकतंत्र सीखते हैं?'),
          options: [bi('Holding elections', 'चुनाव करके'), bi('Fighting wars', 'युद्ध करके'), bi('Collecting taxes', 'कर वसूलकर')],
          answer: 0,
          why: bi('They hold parliament-like elections and form a cabinet.', 'वे संसद जैसे चुनाव करते और मंत्रिमंडल बनाते हैं।'),
        },
      ],
    },
  ],
};
