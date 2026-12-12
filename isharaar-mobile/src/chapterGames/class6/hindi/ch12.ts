/**
 * Chapter games for Class 6 Hindi, chapter 12: A Little India in the Indian Ocean
 * (हिंद महासागर में छोटा-सा हिंदुस्तान). Guide: docs/chapter-games-authoring.md.
 * Game ids start with `hindi-ch12-`. Test: __tests__/chapterGames/class6/hindi/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { cane, deer, kanwar, lion } from '@/lineart/gen/hindi/ch12-art';

const tf = (en: string, hi: string, isTrue: boolean, wEn: string, wHi: string) => ({
  statement: bi(en, hi),
  isTrue,
  why: bi(wEn, wHi),
});
const pair = (en: string, hi: string, rEn: string, rHi: string) => ({ left: bi(en, hi), right: bi(rEn, rHi) });
const o = (t: string) => bi(t, t);

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 12,
  topicId: 'class6.hindi.12',
  games: [
    {
      id: 'hindi-ch12-quiz',
      kind: 'quiz',
      title: bi('Travel quiz', 'यात्रा प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote this travelogue?', 'यह यात्रा-वृत्तांत किसने लिखा?'),
          options: [bi('Ramdhari Singh Dinkar', 'रामधारी सिंह दिनकर'), bi('Shyamnarayan Pandey', 'श्यामनारायण पाण्डेय'), bi('Tulsidas', 'तुलसीदास')],
          answer: 0,
          why: bi('Dinkar wrote it.', 'यह रामधारी सिंह दिनकर ने लिखा है।'),
        },
        {
          question: bi('Where did the writer stay for a night and two days?', 'लेखक एक रात और दो दिन कहाँ ठहरे?'),
          options: [bi('Nairobi', 'नैरोबी'), bi('Mumbai', 'मुंबई'), bi('Port Louis', 'पोर्टलुई')],
          answer: 0,
          why: bi('He stayed in Nairobi on the way.', 'वे रास्ते में नैरोबी में रुके।'),
          scene: picture(d => {
            glyph(d, lion, { at: [160, 120], size: 55 });
            thing(d, 'sun', { at: [270, 50], size: 16 });
          }),
        },
        {
          question: bi('Why did the deer stand together in a group?', 'हिरन झुंड में एक साथ क्यों खड़े थे?'),
          options: [bi('They feared an attack from any side', 'उन्हें किसी भी ओर से हमले का डर था'), bi('They were waiting for the giraffe', 'वे जिराफ की रक्षा कर रहे थे'), bi('Lions did not mind them', 'सिंह उनसे उदासीन थे')],
          answer: 0,
          why: bi('Running could be dangerous too.', 'भागना भी खतरे से भरा हो सकता था।'),
          scene: picture(d => {
            d.circle([160, 120], 55, { role: 'grid', dash: true });
            [0, 1, 2, 3, 4].forEach(i => {
              const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
              glyph(d, deer, { at: [160 + 46 * Math.cos(a), 128 + 36 * Math.sin(a)], size: 14, start: 0.2 + i * 0.1 });
            });
          }),
        },
        {
          question: bi('Which animal does the lion hunt?', 'सिंह किसका शिकार करता है?'),
          options: [bi('The one left behind the herd', 'झुंड से पिछड़े जानवर का'), bi('The whole herd', 'पूरे झुंड का'), bi('The biggest animal', 'सबसे बड़े जानवर का')],
          answer: 0,
          why: bi('Lions hunt the animal that falls behind.', 'सिंह भागते झुंड से पिछड़े जानवर का शिकार करते हैं।'),
        },
        {
          question: bi('Which is the main industry of Mauritius?', 'मॉरिशस का प्रमुख उद्योग कौन-सा है?'),
          options: [bi('Sugar', 'चीनी'), bi('Cloth', 'कपड़ा'), bi('Steel', 'इस्पात')],
          answer: 0,
          why: bi('Sugarcane farming and sugar mills are the main work.', 'ऊख की खेती और चीनी के कारखाने मुख्य काम हैं।'),
          scene: picture(d => {
            glyph(d, cane, { at: [160, 120], size: 55 });
          }),
        },
        {
          question: bi('Which festival is the best religious festival of the year there?', 'वहाँ वर्ष का सर्वश्रेष्ठ धार्मिक पर्व कौन-सा है?'),
          options: [bi('Shivratri', 'शिवरात्रि'), bi('Holi', 'होली'), bi('Eid', 'ईद')],
          answer: 0,
          why: bi('On Shivratri people carry water from Pari-Talab.', 'शिवरात्रि पर लोग परी-तालाब का जल ले जाते हैं।'),
          scene: picture(d => {
            glyph(d, kanwar, { at: [160, 110], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'hindi-ch12-truefalse',
      kind: 'true_false',
      title: bi('True or false: the journey', 'सही या गलत: यात्रा'),
      rounds: [
        tf('Nairobi\'s national park is a zoo.', 'नैरोबी का नेशनल पार्क चिड़ियाघर है।', false, 'It is a very big forest outside the city.', 'यह शहर के बाहर बहुत बड़ा जंगल है।'),
        tf('Nairobi is in Kenya.', 'नैरोबी केन्या में है।', true, 'It is the capital of Kenya.', 'यह केन्या की राजधानी है।'),
        tf('The lions looked at the tourists with great interest.', 'सिंहों ने पर्यटकों को बड़ी रुचि से देखा।', false, 'No lion even looked at them.', 'किसी सिंह ने उनकी ओर नज़र नहीं उठाई।'),
        tf('Mauritius is an island in the Indian Ocean.', 'मॉरिशस हिंद महासागर का द्वीप है।', true, 'The title says so too.', 'पाठ के शीर्षक में भी यही है।'),
        tf('About 67 out of 100 people there are of Indian family.', 'वहाँ 100 में लगभग 67 लोग भारतीय खानदान के हैं।', true, 'The book gives 67 percent.', 'पुस्तक में 67 प्रतिशत लिखा है।'),
        tf('The people of Mauritius speak only Hindi.', 'मॉरिशस के लोग केवल हिंदी बोलते हैं।', false, 'The people speak Creole, and Bhojpuri too.', 'जनता क्रेयोल बोलती है; भोजपुरी भी चलती है।'),
        tf('Indians helped sugarcane farming to grow there.', 'वहाँ ऊख की खेती भारतीयों के कारण बढ़ी।', true, 'Without them it would have been impossible.', 'उनके बिना यह असंभव होता।'),
        tf('Pari-Talab is a sea beach.', 'परी-तालाब समुद्र का तट है।', false, 'It is a lake in the middle of the island.', 'यह द्वीप के बीच की झील है।'),
      ],
    },
    {
      id: 'hindi-ch12-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word to its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            pair('अफ़्रीका', 'अफ़्रीका', 'A continent', 'एशिया के बाद सबसे बड़ा महाद्वीप'),
            pair('नैरोबी', 'नैरोबी', 'Capital of Kenya', 'केन्या की राजधानी'),
            pair('तुलसीदास', 'तुलसीदास', 'Poet of Ramcharitmanas', 'रामचरितमानस के कवि'),
            pair('क्रेयोल', 'क्रेयोल', 'A language from two languages', 'दो भाषाओं से बनी भाषा'),
          ],
          why: bi('These meanings come from the book.', 'ये अर्थ पुस्तक से लिए हैं।'),
        },
        {
          prompt: bi('Match each word to its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            pair('रक्तचाप', 'रक्तचाप', 'Blood pressure', 'नसों में रक्त का दबाव'),
            pair('बी.ओ.ए.सी.', 'बी.ओ.ए.सी.', 'An old airline', 'पुरानी विदेशी विमान कंपनी'),
            pair('काँवर', 'काँवर', 'A bamboo pole', 'दो टोकरियों वाला बाँस का डंडा'),
          ],
          why: bi('Each word has one meaning here.', 'यहाँ हर शब्द का एक अर्थ है।'),
        },
        {
          prompt: bi('Match the lines of the earth.', 'पृथ्वी की रेखाओं को मिलाओ।'),
          pairs: [
            pair('भूमध्य रेखा', 'भूमध्य रेखा', 'Splits north and south', 'पृथ्वी को उत्तर-दक्षिण भागों में बाँटती है'),
            pair('देशांतर रेखा', 'देशांतर रेखा', 'Joins the two poles', 'उत्तरी ध्रुव को दक्षिणी ध्रुव से मिलाती है'),
            pair('उत्तरी ध्रुव', 'उत्तरी ध्रुव', 'Top of the earth', 'पृथ्वी का ऊपरी छोर'),
          ],
          why: bi('These are imaginary lines on the globe.', 'ये ग्लोब पर काल्पनिक रेखाएँ हैं।'),
        },
        {
          prompt: bi('Match the place to its fact.', 'स्थान को उसकी बात से मिलाओ।'),
          pairs: [
            pair('परी-तालाब', 'परी-तालाब', 'Lake in the middle', 'द्वीप के बीच की झील'),
            pair('पोर्टलुई', 'पोर्टलुई', 'Capital of Mauritius', 'मॉरिशस की राजधानी'),
            pair('काशी', 'काशी', 'A whole mohalla', 'एक पूरे मोहल्ले का नाम'),
            pair('शिवरात्रि', 'शिवरात्रि', 'Biggest festival', 'वर्ष का सर्वश्रेष्ठ धार्मिक पर्व'),
          ],
          why: bi('These facts are in the text.', 'ये बातें पाठ में हैं।'),
        },
        {
          prompt: bi('Match the number to its fact.', 'संख्या को उसकी बात से मिलाओ।'),
          pairs: [
            pair('720', '720', 'Area in square miles', 'द्वीप का क्षेत्रफल (वर्गमील)'),
            pair('15', '15', 'Most miles from the sea', 'समुद्र से अधिकतम दूरी (मील)'),
            pair('67', '67', 'Percent of Indian family', 'भारतीय खानदान के लोग (प्रतिशत)'),
            pair('53', '53', 'Percent Hindu', 'हिंदू लोग (प्रतिशत)'),
          ],
          why: bi('The numbers are printed in the chapter.', 'ये संख्याएँ पाठ में छपी हैं।'),
        },
      ],
    },
    {
      id: 'hindi-ch12-order',
      kind: 'order',
      title: bi('Put the events in order', 'घटनाओं का क्रम'),
      rounds: [
        {
          prompt: bi('Order the places of the journey.', 'यात्रा के स्थानों को क्रम से लगाओ।'),
          items: [bi('Delhi', 'दिल्ली से चले'), bi('Mumbai', 'मुंबई से चले'), bi('Nairobi', 'नैरोबी से चले'), bi('Mauritius', 'मॉरिशस पहुँचे')],
          why: bi('15, 16 and 17 July, then Mauritius.', '15, 16, 17 जुलाई, फिर मॉरिशस।'),
        },
        {
          prompt: bi('Order what the writer saw in the park.', 'लेखक ने पार्क में जो देखा, उसे क्रम से लगाओ।'),
          items: [bi('Monkeys on cars', 'कारों पर बंदर'), bi('Resting lions', 'आराम करते सिंह'), bi('A lion yawned', 'सिंह ने जम्हाई ली'), bi('A herd of deer', 'हिरनों का झुंड')],
        },
        {
          prompt: bi('Order the scene with the deer.', 'हिरनों वाला दृश्य क्रम से लगाओ।'),
          items: [bi('Two young lions got up', 'दो जवान सिंह उठे'), bi('The deer noticed them', 'हिरनों ने उन्हें ताड़ लिया'), bi('Some deer ran away', 'कुछ हिरन भाग निकले'), bi('The rest stood in a circle', 'बाकी गोल में खड़े रहे')],
        },
        {
          prompt: bi('Order the flight to Mauritius.', 'मॉरिशस की उड़ान क्रम से लगाओ।'),
          items: [bi('Plane left at 4', 'शाम 4 बजे जहाज़ उड़ा'), bi('Flew for 5 hours', '5 घंटे उड़ान चली'), bi('Landed at about 10 at night', 'रात लगभग 10 बजे पहुँचे'), bi('People welcomed them', 'लोगों ने स्वागत किया')],
        },
        {
          prompt: bi('Order the Shivratri customs.', 'शिवरात्रि की बातें क्रम से लगाओ।'),
          items: [bi('Wear white clothes', 'सफ़ेद वस्त्र पहनना'), bi('Come to Pari-Talab', 'परी-तालाब आना'), bi('Fill the holy water', 'पवित्र जल भरना'), bi('Offer water to Shivji', 'शिवजी को जल चढ़ाना'), bi('Enter home', 'घर में प्रवेश करना')],
        },
      ],
    },
    {
      id: 'hindi-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('The writer wanted to meet the ___ of Africa.', 'लेखक अफ़्रीका के ___ से मिलना चाहते थे।'), options: [o('शेरों'), o('हाथियों'), o('बंदरों')], answer: 0, why: bi('He wished to see lions.', 'वे शेरों को देखना चाहते थे।') },
        { sentence: bi('Mauritius lies in the ___ Ocean.', 'मॉरिशस ___ महासागर में है।'), options: [o('हिंद'), o('प्रशांत'), o('अटलांटिक')], answer: 0, why: bi('The title says Indian Ocean.', 'शीर्षक में हिंद महासागर है।') },
        { sentence: bi('The people of Mauritius speak ___.', 'मॉरिशस की जनता ___ बोलती है।'), options: [o('क्रेयोल'), o('जापानी'), o('तमिल')], answer: 0, why: bi('Creole is the common speech.', 'क्रेयोल आम बोली है।') },
        { sentence: bi('The main industry is ___.', 'वहाँ का प्रमुख उद्योग ___ है।'), options: [o('चीनी'), o('जूट'), o('चाय')], answer: 0, why: bi('Sugar is the main industry.', 'चीनी प्रमुख उद्योग है।') },
        { sentence: bi('Pilgrims carry water in a ___.', 'तीर्थयात्री जल ___ में ले जाते हैं।'), options: [o('काँवर'), o('थाली'), o('झोले')], answer: 0, why: bi('A kanwar has two baskets.', 'काँवर में दो टोकरियाँ होती हैं।') },
        { sentence: bi('The equator splits the earth into north and ___.', 'भूमध्य रेखा पृथ्वी को उत्तर और ___ भाग में बाँटती है।'), options: [o('दक्षिण'), o('पूर्व'), o('पश्चिम')], answer: 0, why: bi('North and south parts.', 'उत्तरी और दक्षिणी भाग।') },
      ],
    },
    {
      id: 'hindi-ch12-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्दों को बाँटो'),
      rounds: [
        {
          prompt: bi('Who did what?', 'कौन क्या करता था?'),
          bins: [bi('Lions', 'सिंह'), bi('Deer', 'हिरन')],
          items: [{ text: o('लेटे या सोए थे'), bin: 0 }, { text: o('जम्हाई ली'), bin: 0 }, { text: o('घास में छिपकर बढ़े'), bin: 0 }, { text: o('गोल में खड़े रहे'), bin: 1 }, { text: o('चरना भूलकर चौकन्ने हुए'), bin: 1 }],
        },
        {
          prompt: bi('Where did the writer see it?', 'लेखक ने यह कहाँ देखा?'),
          bins: [bi('Nairobi', 'नैरोबी'), bi('Mauritius', 'मॉरिशस')],
          items: [{ text: o('नेशनल पार्क'), bin: 0 }, { text: o('सिंह'), bin: 0 }, { text: o('परी-तालाब'), bin: 1 }, { text: o('शिवालय'), bin: 1 }, { text: o('ऊख के खेत'), bin: 1 }],
        },
        {
          prompt: bi('Sort the languages.', 'भाषाओं को बाँटो।'),
          bins: [bi('Official language', 'राजभाषा'), bi('Language of culture', 'संस्कृति की भाषा'), bi('Language of people', 'जनता की भाषा')],
          items: [{ text: o('अंग्रेज़ी'), bin: 0 }, { text: o('फ्रेंच'), bin: 1 }, { text: o('क्रेयोल'), bin: 2 }, { text: o('भोजपुरी'), bin: 2 }],
        },
        {
          prompt: bi('Sort the names.', 'नामों को बाँटो।'),
          bins: [bi('Names in India', 'भारत के नाम'), bi('Names in Africa', 'अफ़्रीका के नाम')],
          items: [{ text: o('कलकत्ता'), bin: 0 }, { text: o('बनारस'), bin: 0 }, { text: o('गोकुल'), bin: 0 }, { text: o('नैरोबी'), bin: 1 }, { text: o('केन्या'), bin: 1 }],
        },
        {
          prompt: bi('Place names or language names?', 'स्थान के नाम या भाषा के नाम?'),
          bins: [bi('Places', 'स्थान'), bi('Languages', 'भाषाएँ')],
          items: [{ text: o('मॉरिशस'), bin: 0 }, { text: o('पोर्टलुई'), bin: 0 }, { text: o('नैरोबी'), bin: 0 }, { text: o('क्रेयोल'), bin: 1 }, { text: o('फ्रेंच'), bin: 1 }, { text: o('भोजपुरी'), bin: 1 }],
        },
      ],
    },
  ],
};
