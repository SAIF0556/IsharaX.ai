/**
 * Chapter games for Class 4 Hindi, chapter 4: Our Food (हमारा आहार). Book: Veena, dhve104.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch4-`. Test: __tests__/chapterGames/class4/hindi/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { coldDrink, corn, gourd, karela, okra, onion, potato, radish, spinach, tomato, watermelon } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { FOOD_GROUPS, HARMFUL, HEALTHY, IT_WORDS, LETTER_SWAPS, OPPOSITES, PLANT_PARTS, SAME_MEANING, withIt } from '@/lineart/lessons/class4/hindi/ch4';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 4,
  topicId: 'class4.hindi.4',
  games: [
    {
      id: 'c4-hindi-ch4-poem-quiz',
      kind: 'quiz',
      title: bi('Our food', 'हमारा आहार'),
      intro: bi('Questions on the poem.', 'कविता पर सवाल।'),
      rounds: [
        {
          question: bi('What do rice, dal and vegetables do for us?', 'चावल, दाल और सब्ज़ी से क्या होता है?'),
          options: [bi('make us fit and quick', 'शरीर चुस्त-फुर्तीला बनता है'), bi('make us lazy', 'शरीर सुस्त रहता है'), bi('make us fat', 'शरीर मोटा होता है')],
          answer: 0,
          why: bi('The poem says they bring चुस्ती-फुर्ती.', 'कविता कहती है, इनसे चुस्ती-फुर्ती आती है।'),
        },
        {
          question: bi('What should we NOT have plenty of in summer?', 'गरमी में किसका भरपूर सेवन नहीं करना चाहिए?'),
          options: [hi('खरबूज'), hi('खीरा'), bi('tea and coffee', 'चाय-कॉफ़ी')],
          answer: 2,
          why: bi('Melons and cucumbers cool us; tea and coffee do not.', 'खरबूज-खीरा ठंडक देते हैं, चाय-कॉफ़ी नहीं।'),
          scene: picture(d => {
            glyph(d, watermelon, { at: [100, 120], size: 50 });
            glyph(d, gourd, { at: [230, 120], size: 50 });
          }),
        },
        {
          question: bi('When do we feel sorry after eating?', 'खाकर हम कब पछताते हैं?'),
          options: [bi('when we eat a little', 'जब कम खाते हैं'), bi('when we eat too much', 'जब अधिक खाते हैं'), bi('when someone else eats', 'जब दूसरा खाता है')],
          answer: 1,
          why: bi('Eating more than the stomach can hold makes us ill.', 'पेट से ज़्यादा खाना नुकसान करता है।'),
        },
        {
          question: bi('Which food does the poem say to eat regularly?', 'कविता किसे नियमित खाने को कहती है?'),
          options: [bi('chips and namkeen', 'नमकीन और चिप्स'), bi('ice cream', 'आइसक्रीम'), bi('roasted gram and sattu', 'भूँजा और सत्तू')],
          answer: 2,
          why: bi('भूँजा-सत्तू keeps the doctor away, says the poem.', 'कविता कहती है: भूँजा-सत्तू खाओ, वैद्य घर न आए।'),
        },
        {
          question: bi('Why should we always eat fresh food?', 'हमें हमेशा ताज़ा खाना क्यों खाना चाहिए?'),
          options: [bi('so we do not fall ill', 'ताकि हम बीमार न पड़ें'), bi('because it is costly', 'क्योंकि वह महँगा है'), bi('because it is cold', 'क्योंकि वह ठंडा है')],
          answer: 0,
          why: bi('Stale food can make us sick.', 'बासी खाना बीमार कर सकता है।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch4-yes-no',
      kind: 'true_false',
      title: bi('हाँ जी हाँ or ना जी ना?', 'हाँ जी हाँ या ना जी ना?'),
      intro: bi('Is it good advice? True means हाँ जी हाँ.', 'क्या यह अच्छी सलाह है? सही यानी हाँ जी हाँ।'),
      rounds: [
        { statement: bi('Bring only potatoes; I want to eat only potatoes.', 'केवल आलू लाना, मुझे बस आलू खाना।'), isTrue: false, why: bi('ना जी ना: eat many vegetables.', 'ना जी ना: कई सब्ज़ियाँ खाओ।') },
        { statement: bi('Have milk and curd, and do not forget green vegetables.', 'दूध-दही खाना, हरी सब्ज़ियाँ न भूलना।'), isTrue: true, why: bi('हाँ जी हाँ!', 'हाँ जी हाँ!') },
        { statement: bi('Melon and cucumber give us pain.', 'खरबूज और खीरा खाने से पीड़ा होती है।'), isTrue: false, why: bi('ना जी ना: they take away summer’s pain.', 'ना जी ना: वे गरमी की पीड़ा हरते हैं।') },
        { statement: bi('Have plenty of salad with meals.', 'भोजन में खूब सलाद हो।'), isTrue: true, why: bi('हाँ जी हाँ!', 'हाँ जी हाँ!') },
        { statement: bi('Eat fresh food and keep illness away.', 'ताज़ा खाना खाओ, रोग दूर भगाओ।'), isTrue: true, why: bi('हाँ जी हाँ!', 'हाँ जी हाँ!') },
        { statement: bi('A cold drink is better than buttermilk.', 'कोल्ड ड्रिंक छाछ से अच्छी है।'), isTrue: false, why: bi('ना जी ना: buttermilk is healthy.', 'ना जी ना: छाछ स्वास्थ्यवर्धक है।') },
      ],
    },
    {
      id: 'c4-hindi-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        { prompt: bi('Match the opposites.', 'विपरीत शब्द मिलाओ।'), pairs: OPPOSITES.map(o => ({ left: hi(o.word), right: hi(o.opposite) })) },
        { prompt: bi('Match words with the same meaning.', 'समान अर्थ वाले शब्द मिलाओ।'), pairs: SAME_MEANING.map(s => ({ left: hi(s.word), right: hi(s.same) })) },
        { prompt: bi('Add इत to make a new word.', 'इत जोड़कर नया शब्द बनाओ।'), pairs: IT_WORDS.slice(1, 5).map(w => ({ left: hi(w), right: hi(withIt(w)) })) },
        { prompt: bi('Change one letter: which fruit or vegetable?', 'एक वर्ण बदलो: कौन-सा फल या सब्ज़ी?'), pairs: LETTER_SWAPS.slice(3, 8).map(s => ({ left: hi(s.from), right: hi(s.to) })) },
        {
          prompt: bi('Which part of the plant do we eat?', 'हम पौधे का कौन-सा भाग खाते हैं?'),
          pairs: [
            { left: hi('गाजर'), right: bi(PLANT_PARTS[4].en, PLANT_PARTS[4].hi) },
            { left: hi('पालक'), right: bi(PLANT_PARTS[2].en, PLANT_PARTS[2].hi) },
            { left: hi('आम'), right: bi(PLANT_PARTS[1].en, PLANT_PARTS[1].hi) },
            { left: hi('फूलगोभी'), right: bi(PLANT_PARTS[0].en, PLANT_PARTS[0].hi) },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch4-sort',
      kind: 'sort',
      title: bi('Sort the food', 'भोजन छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Fruit, vegetable or made from milk?', 'फल, साग-भाजी या दूध से बना?'),
          bins: [FOOD_GROUPS[0], FOOD_GROUPS[1], FOOD_GROUPS[2]].map(g => bi(g.en, g.hi)),
          items: [0, 1, 2].flatMap(gi => FOOD_GROUPS[gi]!.items.slice(0, 2).map(w => ({ text: hi(w), bin: gi }))),
        },
        {
          prompt: bi('Healthy or harmful?', 'स्वास्थ्यवर्धक या हानिकारक?'),
          bins: [hi('स्वास्थ्यवर्धक'), hi('हानिकारक')],
          items: [...HEALTHY.slice(0, 3).map(w => ({ text: hi(w), bin: 0 })), ...HARMFUL.slice(0, 3).map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('Good for summer heat, or not?', 'गरमी में ठंडक देता है या नहीं?'),
          bins: [bi('cools us', 'ठंडक देता'), bi('does not cool us', 'ठंडक नहीं देता')],
          items: [
            { text: hi('तरबूज'), bin: 0 },
            { text: hi('खीरा'), bin: 0 },
            { text: hi('ककड़ी'), bin: 0 },
            { text: hi('गरम चाय'), bin: 1 },
            { text: hi('पकौड़े'), bin: 1 },
          ],
        },
        {
          prompt: bi('Salad item or not?', 'सलाद की सामग्री है या नहीं?'),
          bins: [hi('सलाद'), bi('not salad', 'सलाद नहीं')],
          items: [
            { text: hi('मूली'), bin: 0 },
            { text: hi('टमाटर'), bin: 0 },
            { text: hi('गाजर'), bin: 0 },
            { text: hi('हलवा'), bin: 1 },
            { text: hi('सत्तू'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does इत join directly, or does ा go first?', 'इत सीधे जुड़ता है या पहले ा हटता है?'),
          bins: [bi('joins directly', 'सीधे'), bi('ा goes first', 'पहले ा हटे')],
          items: [
            { text: hi('नियम'), bin: 0 },
            { text: hi('मोह'), bin: 0 },
            { text: hi('सुगंध'), bin: 0 },
            { text: hi('शिक्षा'), bin: 1 },
            { text: hi('चर्चा'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch4-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('ताज़ा'), hi('खाना'), hi('हरदम'), hi('खाओ')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('भोजन में'), hi('खूब'), hi('सलाद'), hi('हो')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('खूब'), hi('पानी'), hi('पियो')] },
        { prompt: bi('Plant parts, from top to bottom.', 'पौधे के भाग, ऊपर से नीचे।'), items: [hi('फूल'), hi('पत्ती'), hi('तना'), hi('जड़')] },
        { prompt: bi('Make करेला from its blocks.', 'टुकड़ों से करेला बनाओ।'), items: [hi('क'), hi('रे'), hi('ला')] },
      ],
    },
    {
      id: 'c4-hindi-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Eat more salad and ___ fried food.', 'सलाद अधिक और तला खाना ___ खाओ।'), options: [hi('कम'), hi('अधिक'), hi('ताज़ा')], answer: 0, why: bi('The opposite of अधिक is कम.', 'अधिक का विपरीत कम।') },
        { sentence: bi('Wear wool in ___.', '___ में ऊनी कपड़े पहनो।'), options: [hi('गरमी'), hi('सर्दी'), hi('बारिश')], answer: 1, why: bi('Wool keeps us warm in winter.', 'ऊनी कपड़े सर्दी में गरम रखते हैं।') },
        { sentence: bi('Good habits: do not forget them, always ___ them.', 'अच्छी आदतें भूलो नहीं, उन्हें ___।'), options: [hi('छोड़ो'), hi('भूलो'), hi('याद रखो')], answer: 2, why: bi('The opposite of भूलना is याद रखना.', 'भूलना का विपरीत याद रखना।') },
        { sentence: bi('Eat sattu ___ (every day).', 'सत्तू ___ खाओ।'), options: [hi('नियमित'), hi('शिक्षित'), hi('मोहित')], answer: 0, why: bi('नियमित means regularly.', 'नियमित यानी रोज़, नियम से।') },
        { sentence: bi('मेला → change one letter → ___', 'मेला → एक वर्ण बदलो → ___'), options: [hi('केला'), hi('मूली'), hi('मेरा')], answer: 0, why: bi('म becomes क; the matra stays.', 'म की जगह क, मात्रा वही।') },
        { sentence: bi('हलवा without its middle letter is ___.', 'हलवा का बीच का अक्षर हटाओ: ___'), options: [hi('हल'), hi('हवा'), hi('लवा')], answer: 1, why: bi('ह + वा = हवा.', 'ह + वा = हवा।') },
      ],
    },
    {
      id: 'c4-hindi-ch4-picture-quiz',
      kind: 'quiz',
      title: bi('Name the vegetable', 'सब्ज़ी पहचानो'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और नाम चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [hi('टमाटर'), hi('आलू'), hi('प्याज')], answer: 0, why: bi('A round tomato with a leafy top.', 'ऊपर पत्तियों वाला गोल टमाटर।'), scene: picture(d => glyph(d, tomato, { at: [160, 120], size: 70 })) },
        { question: bi('What is this?', 'यह क्या है?'), options: [hi('गाजर'), hi('मूली'), hi('भिंडी')], answer: 1, why: bi('A long white root with leaves: radish.', 'पत्तों वाली लंबी सफ़ेद जड़: मूली।'), scene: picture(d => glyph(d, radish, { at: [160, 120], size: 80 })) },
        { question: bi('This vegetable is covered in bumps and tastes bitter.', 'इस सब्ज़ी पर उभार हैं और यह कड़वी है।'), options: [hi('लौकी'), hi('भिंडी'), hi('करेला')], answer: 2, why: bi('Bitter gourd, करेला.', 'यह करेला है।'), scene: picture(d => glyph(d, karela, { at: [160, 120], size: 100 })) },
        { question: bi('What is this?', 'यह क्या है?'), options: [hi('आलू'), hi('टमाटर'), hi('अमरूद')], answer: 0, why: bi('A lumpy potato with little eyes.', 'छोटी आँखों वाला आलू।'), scene: picture(d => glyph(d, potato, { at: [160, 120], size: 80 })) },
        { question: bi('What is this green leafy vegetable?', 'यह हरी पत्तेदार सब्ज़ी कौन-सी है?'), options: [hi('पालक'), hi('भिंडी'), hi('मूली')], answer: 0, why: bi('A bunch of spinach, पालक.', 'पालक की गड्डी।'), scene: picture(d => glyph(d, spinach, { at: [160, 120], size: 80 })) },
        { question: bi('What is this thin green pod?', 'यह पतली हरी फली क्या है?'), options: [hi('करेला'), hi('भिंडी'), hi('भुट्टा')], answer: 1, why: bi('Okra, भिंडी.', 'यह भिंडी है।'), scene: picture(d => glyph(d, okra, { at: [160, 120], size: 110 })) },
        { question: bi('In Maharashtra this is called कांदा. What is it?', 'महाराष्ट्र में इसे कांदा कहते हैं। यह क्या है?'), options: [hi('आलू'), hi('टमाटर'), hi('प्याज')], answer: 2, why: bi('Onion, प्याज.', 'यह प्याज है।'), scene: picture(d => glyph(d, onion, { at: [160, 120], size: 80 })) },
        { question: bi('Which riddle answer is this?', 'यह किस पहेली का उत्तर है?'), options: [hi('भुट्टा'), hi('हलवा'), hi('करेला')], answer: 0, why: bi('A corn cob in its husk.', 'छिलके में भुट्टा।'), scene: picture(d => { ground(d); glyph(d, corn, { at: [160, 110], size: 80 }); }) },
        { question: bi('Is this healthy?', 'क्या यह स्वास्थ्यवर्धक है?'), options: [bi('no, harmful', 'नहीं, हानिकारक'), bi('yes, very healthy', 'हाँ, बहुत')], answer: 0, why: bi('A cold drink has a lot of sugar.', 'कोल्ड ड्रिंक में बहुत चीनी होती है।'), scene: picture(d => glyph(d, coldDrink, { at: [160, 120], size: 80 })) },
      ],
    },
  ],
};
