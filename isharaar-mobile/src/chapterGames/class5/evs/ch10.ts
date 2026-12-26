/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 10: Earth — Our Shared Home (पृथ्वी — हम सबका साझा घर).
 * Book: Our Wondrous World, eeev110.pdf / ehev110.pdf. Game ids start with `c5-evs-ch10-`.
 * Test: __tests__/chapterGames/class5/evs/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person } from '@/lineart/gen/figures';
import { marigold, redChilli, spaceStation, sugarcane } from '@/lineart/gen/class5/evs/kit';
import { ADDRESS_LEVELS, BRAZIL_BREEDS, FROM_INDIA, TO_INDIA, YOGA_DAY_YEAR } from '@/lineart/lessons/class5/evs/ch10';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 10,
  topicId: 'class5.world.10',
  games: [
    {
      id: 'c5-evs-ch10-quiz',
      kind: 'quiz',
      title: bi('Shared home quiz', 'साझा घर प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This chilli first grew in which land?', 'यह मिर्च पहले किस देश में उगी?'),
          options: [bi('India', 'भारत'), bi('South America', 'दक्षिण अमेरिका'), bi('China', 'चीन')],
          answer: 1,
          why: bi('Portuguese travellers brought it to India 400 to 500 years ago.', 'पुर्तगाली यात्री इसे 400 से 500 वर्ष पहले भारत लाए।'),
          scene: picture(d => {
            glyph(d, redChilli, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Where did the marigold first come from?', 'गेंदा सबसे पहले कहाँ से आया?'),
          options: [bi('Mexico', 'मैक्सिको'), bi('Russia', 'रूस'), bi('Brazil', 'ब्राज़ील')],
          answer: 0,
          why: bi('It is a festival flower in Mexico, as it is in India.', 'मैक्सिको में भी यह भारत की तरह त्योहार का फूल है।'),
          scene: picture(d => {
            glyph(d, marigold, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('People in India first made jaggery from this plant. What is it?', 'भारत में लोगों ने पहले इस पौधे से गुड़ बनाया। यह क्या है?'),
          options: [bi('Bamboo', 'बाँस'), bi('Wheat', 'गेहूँ'), bi('Sugarcane', 'गन्ना')],
          answer: 2,
          why: bi('Its juice is boiled into jaggery, and jaggery into sugar.', 'इसका रस उबालकर गुड़ बनता है, और गुड़ से चीनी।'),
          scene: picture(d => {
            ground(d);
            glyph(d, sugarcane, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Most milk in Brazil now comes from which animals?', 'आज ब्राज़ील का अधिकतर दूध किन जानवरों से आता है?'),
          options: [bi('Indian cow breeds', 'भारतीय गाय की नस्लें'), bi('Goats', 'बकरियाँ'), bi('Camels', 'ऊँट')],
          answer: 0,
          why: bi('Gir, Kankrej and Ongole cows went from India to Brazil.', 'गिर, कांकरेज और ओंगोल गायें भारत से ब्राज़ील गईं।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'cow', { at: [160, 196], scale: 1.4 });
          }),
        },
        {
          question: bi('What did an Indian see from this space station?', 'इस अंतरिक्ष स्टेशन से एक भारतीय ने क्या देखा?'),
          options: [bi('Earth with no borders', 'बिना सीमाओं की पृथ्वी'), bi('Every village', 'हर गाँव'), bi('Country names', 'देशों के नाम')],
          answer: 0,
          why: bi('From space the Earth looks like one whole home.', 'अंतरिक्ष से पृथ्वी एक पूरा घर दिखती है।'),
          scene: picture(d => {
            glyph(d, spaceStation, { at: [160, 110], size: 100 });
          }),
        },
        {
          question: bi(`Since ${YOGA_DAY_YEAR}, on which day do millions do yoga together?`, `${YOGA_DAY_YEAR} से लाखों लोग किस दिन साथ योग करते हैं?`),
          options: [bi('1 January', '1 जनवरी'), bi('21 June', '21 जून'), bi('2 October', '2 अक्टूबर')],
          answer: 1,
          why: bi('The United Nations named 21 June the International Day of Yoga.', 'संयुक्त राष्ट्र ने 21 जून को अंतरराष्ट्रीय योग दिवस बनाया।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [120, 196], look: 'woman', height: 110, pose: 'armsUp' });
            person(d, { at: [210, 196], look: 'boy', height: 84, pose: 'armsUp' });
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: our shared home', 'सही या गलत: हमारा साझा घर'),
      rounds: [
        { statement: bi('Country borders can be seen from space.', 'अंतरिक्ष से देशों की सीमाएँ दिखती हैं।'), isTrue: false, why: bi('Only land shapes and seas show; borders are drawn by people.', 'केवल भू-भाग और समुद्र दिखते हैं; सीमाएँ लोग खींचते हैं।') },
        { statement: bi('Rosy starlings fly to India in winter.', 'गुलाबी मैना सर्दी में भारत आती हैं।'), isTrue: true, why: bi('They come from southern Russia and Mongolia.', 'वे दक्षिणी रूस और मंगोलिया से आती हैं।') },
        { statement: bi('Indian cooks have always used red chilli.', 'भारतीय रसोइए हमेशा से लाल मिर्च डालते आए हैं।'), isTrue: false, why: bi('Before chilli came, they used black pepper.', 'मिर्च आने से पहले वे काली मिर्च डालते थे।') },
        { statement: bi('Yoga is now practised in almost every country.', 'अब लगभग हर देश में योग होता है।'), isTrue: true, why: bi('Travellers and teachers shared it from India.', 'यात्रियों और शिक्षकों ने इसे भारत से फैलाया।') },
        { statement: bi('Rosy starlings harm crops by eating them.', 'गुलाबी मैना फ़सलें खाकर नुकसान करती हैं।'), isTrue: false, why: bi('They eat locusts and grasshoppers, helping farmers.', 'वे टिड्डियाँ खाती हैं और किसानों की मदद करती हैं।') },
        { statement: bi('Vasudhaiva Kutumbakam means the world is one family.', 'वसुधैव कुटुम्बकम् का अर्थ है दुनिया एक परिवार है।'), isTrue: true, why: bi('People, animals, trees and rivers all belong to it.', 'लोग, जीव, पेड़ और नदियाँ सब इसके सदस्य हैं।') },
        { statement: bi('Paper came to India from China.', 'कागज़ चीन से भारत आया।'), isTrue: true, why: bi('Before that people wrote on palm leaves and bark.', 'उससे पहले लोग ताड़ के पत्तों और छाल पर लिखते थे।') },
        { statement: bi('Earth is one of many planets we know with life.', 'पृथ्वी उन कई ग्रहों में से है जिन पर हम जीवन जानते हैं।'), isTrue: false, why: bi('No other planet with living things has been found yet.', 'अभी तक जीवन वाला कोई दूसरा ग्रह नहीं मिला है।') },
      ],
    },
    {
      id: 'c5-evs-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        { prompt: bi('Match what came to India with where it came from.', 'भारत आई चीज़ को उसके देश से मिलाओ।'), pairs: TO_INDIA.map(t => ({ left: t.thing, right: t.from })) },
        {
          prompt: bi('Match the story with its journey.', 'कहानी को उसकी यात्रा से मिलाओ।'),
          pairs: [
            { left: bi('Rosy starling', 'गुलाबी मैना'), right: bi('Russia to India', 'रूस से भारत') },
            { left: bi('Indian cows', 'भारतीय गायें'), right: bi('India to Brazil', 'भारत से ब्राज़ील') },
            { left: bi('Chilli', 'मिर्च'), right: bi('South America to India', 'दक्षिण अमेरिका से भारत') },
            { left: bi('Marigold', 'गेंदा'), right: bi('Mexico to India', 'मैक्सिको से भारत') },
          ],
        },
        {
          prompt: bi('Match the person with the fact.', 'व्यक्ति को तथ्य से मिलाओ।'),
          pairs: [
            { left: bi('Rakesh Sharma', 'राकेश शर्मा'), right: bi('First Indian in space', 'अंतरिक्ष में पहले भारतीय') },
            { left: bi('Shubhanshu Shukla', 'शुभांशु शुक्ला'), right: bi('First Indian on the ISS', 'ISS पर पहले भारतीय') },
            { left: bi('Portuguese traders', 'पुर्तगाली व्यापारी'), right: bi('Took cows to Brazil', 'गायें ब्राज़ील ले गए') },
          ],
        },
        { prompt: bi('Match what India gave with where it went.', 'भारत की देन को उसकी मंज़िल से मिलाओ।'), pairs: FROM_INDIA.slice(0, 3).map(t => ({ left: t.thing, right: t.to })) },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('DIGIPIN', 'डिजिपिन'), right: bi('Digital address code', 'डिजिटल पता कोड') },
            { left: bi('Vasudhaiva Kutumbakam', 'वसुधैव कुटुम्बकम्'), right: bi('World is one family', 'दुनिया एक परिवार') },
            { left: bi('Jaggery', 'गुड़'), right: bi('Made from cane juice', 'गन्ने के रस से बना') },
            { left: bi('Black gold', 'काला सोना'), right: bi('Indian pepper', 'भारतीय काली मिर्च') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch10-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Came into India, or went out from India?', 'भारत में आया या भारत से गया?'),
          bins: [bi('Came in', 'भारत में आया'), bi('Went out', 'भारत से गया')],
          items: [
            { text: bi('Chilli', 'मिर्च'), bin: 0 },
            { text: bi('Yoga', 'योग'), bin: 1 },
            { text: bi('Marigold', 'गेंदा'), bin: 0 },
            { text: bi('Sugar-making', 'चीनी बनाना'), bin: 1 },
            { text: bi('Paper', 'कागज़'), bin: 0 },
            { text: bi('Gir cows', 'गिर गायें'), bin: 1 },
          ],
        },
        {
          prompt: bi('Can it cross a border freely?', 'क्या यह सीमा आज़ादी से पार करता है?'),
          bins: [bi('Crosses freely', 'आज़ादी से पार'), bi('Stays put', 'वहीं रहता है')],
          items: [
            { text: bi('Clouds', 'बादल'), bin: 0 },
            { text: bi('A mountain', 'पहाड़'), bin: 1 },
            { text: bi('Migrating birds', 'प्रवासी पक्षी'), bin: 0 },
            { text: bi('Wind', 'हवा'), bin: 0 },
            { text: bi('A big old temple', 'पुराना बड़ा मंदिर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Plant, animal or idea?', 'पौधा, जीव या विचार?'),
          bins: [bi('Plant', 'पौधा'), bi('Animal', 'जीव'), bi('Idea', 'विचार')],
          items: [
            { text: bi('Chilli', 'मिर्च'), bin: 0 },
            { text: bi('Rosy starling', 'गुलाबी मैना'), bin: 1 },
            { text: bi('Yoga', 'योग'), bin: 2 },
            { text: bi('Marigold', 'गेंदा'), bin: 0 },
            { text: bi('Ongole cow', 'ओंगोल गाय'), bin: 1 },
            { text: bi('Zero', 'शून्य'), bin: 2 },
          ],
        },
        {
          prompt: bi('Smaller or bigger than a state?', 'राज्य से छोटा या बड़ा?'),
          bins: [bi('Smaller', 'छोटा'), bi('Bigger', 'बड़ा')],
          items: [
            { text: ADDRESS_LEVELS[0], bin: 0 },
            { text: ADDRESS_LEVELS[5], bin: 1 },
            { text: ADDRESS_LEVELS[3], bin: 0 },
            { text: ADDRESS_LEVELS[6], bin: 1 },
            { text: ADDRESS_LEVELS[2], bin: 0 },
          ],
        },
        {
          prompt: bi('Caring for Earth, or harming it?', 'पृथ्वी की देखभाल या नुकसान?'),
          bins: [bi('Caring', 'देखभाल'), bi('Harming', 'नुकसान')],
          items: [
            { text: bi('Watering a sapling', 'पौधे को पानी देना'), bin: 0 },
            { text: bi('Hunting migrating birds', 'प्रवासी पक्षियों का शिकार'), bin: 1 },
            { text: bi('Sharing food', 'भोजन बाँटना'), bin: 0 },
            { text: bi('Dumping waste in rivers', 'नदी में कचरा फेंकना'), bin: 1 },
            { text: bi('Saving water', 'पानी बचाना'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch10-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Order the address from small to big.', 'पते को छोटे से बड़े क्रम में लगाओ।'), items: [ADDRESS_LEVELS[0], ADDRESS_LEVELS[2], ADDRESS_LEVELS[4], ADDRESS_LEVELS[5], ADDRESS_LEVELS[6]] },
        { prompt: bi('From sugarcane to sugar.', 'गन्ने से चीनी तक।'), items: [bi('Grow sugarcane', 'गन्ना उगाओ'), bi('Squeeze out the juice', 'रस निकालो'), bi('Boil it into jaggery', 'उबालकर गुड़ बनाओ'), bi('Turn jaggery into sugar', 'गुड़ से चीनी बनाओ')] },
        { prompt: bi('The chilli’s journey.', 'मिर्च की यात्रा।'), items: [bi('Grows in South America', 'दक्षिण अमेरिका में उगती है'), bi('Portuguese ships carry it', 'पुर्तगाली जहाज़ लाते हैं'), bi('Planted in Indian soil', 'भारत की मिट्टी में बोई'), bi('Enters Indian kitchens', 'भारतीय रसोई में पहुँची')] },
        { prompt: bi('The cows’ journey.', 'गायों की यात्रा।'), items: [bi('Strong cows in India', 'भारत में मज़बूत गायें'), bi('Traders ship them to Brazil', 'व्यापारी ब्राज़ील ले गए'), bi('Herds grow', 'झुंड बढ़े'), bi('On stamps and coins', 'टिकटों और सिक्कों पर')] },
        { prompt: bi('A rosy starling’s winter.', 'गुलाबी मैना की सर्दी।'), items: [bi('Winter comes up north', 'उत्तर में सर्दी आती है'), bi('Flocks fly south', 'झुंड दक्षिण उड़ते हैं'), bi('They reach India', 'भारत पहुँचते हैं'), bi('They eat crop pests', 'फ़सल के कीड़े खाते हैं')] },
      ],
    },
    {
      id: 'c5-evs-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Vasudhaiva Kutumbakam means the world is one ___.', 'वसुधैव कुटुम्बकम् का अर्थ है दुनिया एक ___ है।'), options: [bi('family', 'परिवार'), bi('country', 'देश'), bi('river', 'नदी')], answer: 0, why: bi('We all share one home, the Earth.', 'हम सब एक ही घर, पृथ्वी, साझा करते हैं।') },
        { sentence: bi('Before chilli arrived, Indian food was spiced with black ___.', 'मिर्च आने से पहले भारतीय भोजन में काली ___ डलती थी।'), options: [bi('salt', 'नमक'), bi('pepper', 'मिर्च'), bi('tea', 'चाय')], answer: 1, why: bi('Pepper grows in India; chilli came from far away.', 'काली मिर्च भारत में उगती है; मिर्च दूर से आई।') },
        { sentence: bi('Three Indian cow breeds give most of the milk in ___.', 'तीन भारतीय गाय-नस्लें ___ का अधिकतर दूध देती हैं।'), options: [bi('Mexico', 'मैक्सिको'), bi('China', 'चीन'), bi('Brazil', 'ब्राज़ील')], answer: 2, why: bi(`${BRAZIL_BREEDS[0].en}, ${BRAZIL_BREEDS[1].en} and ${BRAZIL_BREEDS[2].en}.`, `${BRAZIL_BREEDS[0].hi}, ${BRAZIL_BREEDS[1].hi} और ${BRAZIL_BREEDS[2].hi}।`) },
        { sentence: bi('From space, the Earth shows no ___ between countries.', 'अंतरिक्ष से पृथ्वी पर देशों के बीच ___ नहीं दिखतीं।'), options: [bi('borders', 'सीमाएँ'), bi('seas', 'समुद्र'), bi('clouds', 'बादल')], answer: 0, why: bi('Borders are lines people agree on, not things you can see.', 'सीमाएँ लोगों द्वारा तय रेखाएँ हैं, दिखने वाली चीज़ें नहीं।') },
        { sentence: bi('Rosy starlings help farmers by eating ___.', 'गुलाबी मैना ___ खाकर किसानों की मदद करती है।'), options: [bi('rice', 'चावल'), bi('locusts', 'टिड्डियाँ'), bi('mangoes', 'आम')], answer: 1, why: bi('Locusts and grasshoppers damage crops.', 'टिड्डियाँ और टिड्डे फ़सलें बर्बाद करते हैं।') },
        { sentence: bi('The marigold travelled to India from ___.', 'गेंदा ___ से भारत आया।'), options: [bi('Russia', 'रूस'), bi('Brazil', 'ब्राज़ील'), bi('Mexico', 'मैक्सिको')], answer: 2, why: bi('Now it brightens Indian temples, weddings and Diwali.', 'अब यह भारत के मंदिर, शादियाँ और दिवाली सजाता है।') },
      ],
    },
  ],
};
