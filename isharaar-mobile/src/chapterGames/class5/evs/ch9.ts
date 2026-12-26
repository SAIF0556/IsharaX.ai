/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 9: Rhythms of Nature (प्रकृति की लय).
 * Book: Our Wondrous World, eeev109.pdf / ehev109.pdf. Game ids start with `c5-evs-ch9-`.
 * Test: __tests__/chapterGames/class5/evs/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, arc, glyph, ground, thing } from '@/lineart/gen/figures';
import { cloudShape, rainStreaks, snowflake } from '@/lineart/gen/science/ch8-water';
import { label, torch } from '@/lineart/gen/class5/evs/kit';
import { FESTIVALS, SEASONS } from '@/lineart/lessons/class5/evs/ch9';

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 9,
  topicId: 'class5.world.9',
  games: [
    {
      id: 'c5-evs-ch9-quiz',
      kind: 'quiz',
      title: bi('Rhythms of nature quiz', 'प्रकृति की लय प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The torch lights one side of the globe. What is the dark side having?', 'टॉर्च ग्लोब की एक ओर रोशनी डालती है। अँधेरी ओर क्या है?'),
          options: [bi('Day', 'दिन'), bi('Night', 'रात'), bi('Summer', 'गर्मी')],
          answer: 1,
          why: bi('The side turned away from the light has night.', 'रोशनी से दूर मुड़ी ओर रात होती है।'),
          scene: picture(d => {
            glyph(d, torch, { at: [60, 120], size: 34 });
            d.circle([210, 120], 60, { stroke: 2.5, fill: 'tint', fillOpacity: 0.3 });
            d.poly(arc([210, 120], 60, -90, 90, 16), { role: 'ink', stroke: 1, fill: 'ink', fillOpacity: 0.35 });
            label(d, [240, 124], '?', { size: 18 });
          }),
        },
        {
          question: bi('Where does the Sun seem to rise?', 'सूर्य कहाँ उगता दिखता है?'),
          options: [bi('In the west', 'पश्चिम में'), bi('In the north', 'उत्तर में'), bi('In the east', 'पूर्व में')],
          answer: 2,
          why: bi('It seems to rise in the east and set in the west as the Earth turns.', 'पृथ्वी के घूमने से सूर्य पूर्व में उगता और पश्चिम में डूबता दिखता है।'),
          scene: picture(d => {
            ground(d, 180);
            thing(d, 'sun', { at: [280, 160], size: 18 });
            label(d, [280, 210], 'E', { size: 14 });
            label(d, [40, 210], 'W', { size: 14 });
          }),
        },
        {
          question: bi('Which season does this picture show?', 'यह चित्र कौन-सी ऋतु दिखाता है?'),
          options: [bi('Varsha (monsoon)', 'वर्षा'), bi('Grishma (summer)', 'ग्रीष्म'), bi('Shishir (winter)', 'शिशिर')],
          answer: 0,
          why: bi('Heavy rain clouds mark the monsoon.', 'घने वर्षा वाले बादल मानसून की पहचान हैं।'),
          scene: picture(d => {
            cloudShape(d, [160, 80], 120);
            rainStreaks(d, { x: 110, y: 110, w: 100, h: 80 }, 10);
          }),
        },
        {
          question: bi('Snow falls here in winter. Which place is it likely to be?', 'यहाँ सर्दी में बर्फ़ गिरती है। यह कौन-सा स्थान हो सकता है?'),
          options: [bi('Kerala', 'केरल'), bi('Kashmir', 'कश्मीर'), bi('Goa', 'गोवा')],
          answer: 1,
          why: bi('High, northern places like Kashmir get snow; Kerala stays mild.', 'कश्मीर जैसे ऊँचे, उत्तरी स्थानों पर बर्फ़ गिरती है; केरल हल्का रहता है।'),
          scene: picture(d => {
            thing(d, 'mountain', { at: [160, 150], size: 70 });
            [0, 1, 2, 3, 4].forEach(i => snowflake(d, [70 + i * 45, 50 + (i % 2) * 20], 8));
          }),
        },
        {
          question: bi('Ants are carrying eggs uphill. What may come soon?', 'चींटियाँ अंडे ऊपर ले जा रही हैं। जल्द क्या आ सकता है?'),
          options: [bi('Rain', 'बारिश'), bi('Snow', 'बर्फ़'), bi('A heat wave', 'लू')],
          answer: 0,
          why: bi('Ants move their eggs to higher ground before rain.', 'चींटियाँ बारिश से पहले अंडे ऊँची जगह ले जाती हैं।'),
          scene: picture(d => {
            d.path([[20, 196], [120, 196], [180, 150], [300, 150]], { stroke: 2 });
            [0, 1, 2].forEach(i => animal(d, 'ant', { at: [130 + i * 30, 186 - i * 14], scale: 0.7 }));
          }),
        },
        {
          question: bi('A diya festival comes after the harvest. Which is it?', 'फ़सल के बाद दीयों का त्योहार आता है। वह कौन-सा है?'),
          options: [bi('Holi', 'होली'), bi('Pongal', 'पोंगल'), bi('Diwali', 'दिवाली')],
          answer: 2,
          why: bi('Diwali comes in autumn, after crops are harvested.', 'दिवाली शरद में, फ़सल कटने के बाद आती है।'),
          scene: picture(d => {
            [0, 1, 2].forEach(i => thing(d, 'diya', { at: [100 + i * 60, 140], size: 26 }));
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: rhythms of nature', 'सही या गलत: प्रकृति की लय'),
      rounds: [
        { statement: bi('The Sun moves around the Earth to make day and night.', 'दिन-रात बनाने के लिए सूर्य पृथ्वी के चारों ओर घूमता है।'), isTrue: false, why: bi('The Earth turns; the Sun stays in place.', 'पृथ्वी घूमती है; सूर्य अपनी जगह रहता है।') },
        { statement: bi('India has six seasons.', 'भारत में छह ऋतुएँ हैं।'), isTrue: true, why: bi('Vasanta, Grishma, Varsha, Sharad, Hemant and Shishir.', 'वसंत, ग्रीष्म, वर्षा, शरद, हेमंत और शिशिर।') },
        { statement: bi('Seas and oceans cover about three-fourths of the Earth.', 'समुद्र और महासागर पृथ्वी का लगभग तीन-चौथाई भाग ढकते हैं।'), isTrue: true, why: bi('Land is only about one-fourth.', 'भूमि केवल लगभग एक-चौथाई है।') },
        { statement: bi('Winter is the same everywhere in India.', 'भारत में हर जगह सर्दी एक जैसी है।'), isTrue: false, why: bi('Kashmir gets snow while Kerala stays mild.', 'कश्मीर में बर्फ़ गिरती है जबकि केरल हल्का रहता है।') },
        { statement: bi('Growing up is a change that repeats every year.', 'बड़ा होना हर वर्ष दोहराने वाला बदलाव है।'), isTrue: false, why: bi('You never grow younger again.', 'तुम फिर कभी छोटे नहीं होते।') },
        { statement: bi('Dong in Arunachal Pradesh sees India’s first sunrise.', 'अरुणाचल प्रदेश का डोंग भारत का पहला सूर्योदय देखता है।'), isTrue: true, why: bi('It lies in India’s far east.', 'यह भारत के सुदूर पूर्व में है।') },
        { statement: bi('Mawsynram is one of the driest places on Earth.', 'मासिनराम पृथ्वी के सबसे सूखे स्थानों में है।'), isTrue: false, why: bi('It is the wettest; the Thar Desert is among the driest.', 'यह सबसे नम है; थार सबसे सूखे स्थानों में है।') },
        { statement: bi('Seasons come back in the same order each year.', 'ऋतुएँ हर वर्ष उसी क्रम में लौटती हैं।'), isTrue: true, why: bi('That repeating pattern is a rhythm of nature.', 'यही दोहराने वाला क्रम प्रकृति की लय है।') },
      ],
    },
    {
      id: 'c5-evs-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        { prompt: bi('Match each festival with its season.', 'हर त्योहार को उसकी ऋतु से मिलाओ।'), pairs: FESTIVALS.map(f => ({ left: f.festival, right: f.season })) },
        { prompt: bi('Match the Indian season name with its English name.', 'ऋतु के भारतीय नाम को अंग्रेज़ी नाम से मिलाओ।'), pairs: SEASONS.slice(0, 3).map(s => ({ left: s.name, right: s.en })) },
        { prompt: bi('Match more season names.', 'और ऋतु-नाम मिलाओ।'), pairs: SEASONS.slice(3).map(s => ({ left: s.name, right: s.en })) },
        {
          prompt: bi('Match the change with how long it takes.', 'बदलाव को उसके समय से मिलाओ।'),
          pairs: [
            { left: bi('Growing taller', 'लंबा होना'), right: bi('Years', 'वर्ष') },
            { left: bi('A flower opening', 'फूल खिलना'), right: bi('Days', 'दिन') },
            { left: bi('Sky colour at sunset', 'सूर्यास्त पर आसमान का रंग'), right: bi('Minutes', 'मिनट') },
            { left: bi('Day turning to night', 'दिन से रात'), right: bi('Every day', 'हर दिन') },
          ],
        },
        {
          prompt: bi('Match the place with its weather fact.', 'स्थान को उसके मौसम-तथ्य से मिलाओ।'),
          pairs: [
            { left: bi('Mawsynram', 'मासिनराम'), right: bi('Wettest place', 'सबसे नम स्थान') },
            { left: bi('Thar Desert', 'थार मरुस्थल'), right: bi('Very dry', 'बहुत सूखा') },
            { left: bi('Kashmir valley', 'कश्मीर घाटी'), right: bi('Snowy winter', 'बर्फ़ीली सर्दी') },
            { left: bi('Kerala', 'केरल'), right: bi('Mild winter', 'हल्की सर्दी') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch9-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Does the change repeat, or happen only once?', 'बदलाव लौटता है या एक बार होता है?'),
          bins: [bi('Repeats', 'लौटता है'), bi('Only once', 'एक बार')],
          items: [
            { text: bi('Day and night', 'दिन और रात'), bin: 0 },
            { text: bi('Growing up', 'बड़ा होना'), bin: 1 },
            { text: bi('Seasons', 'ऋतुएँ'), bin: 0 },
            { text: bi('A tree cut down', 'पेड़ काटना'), bin: 1 },
            { text: bi('Leaves falling and regrowing', 'पत्ते झड़ना और उगना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Fast change or slow change?', 'जल्दी बदलाव या धीमा बदलाव?'),
          bins: [bi('Minutes or days', 'मिनट या दिन'), bi('Years', 'वर्ष')],
          items: [
            { text: bi('Sunset colours', 'सूर्यास्त के रंग'), bin: 0 },
            { text: bi('A child growing tall', 'बच्चे का लंबा होना'), bin: 1 },
            { text: bi('A flower blooming', 'फूल खिलना'), bin: 0 },
            { text: bi('A sapling becoming a big tree', 'पौधे से बड़ा पेड़'), bin: 1 },
            { text: bi('An ice cube melting', 'बर्फ़ का टुकड़ा पिघलना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Summer, monsoon or winter?', 'गर्मी, बरसात या सर्दी?'),
          bins: [bi('Summer', 'गर्मी'), bi('Monsoon', 'बरसात'), bi('Winter', 'सर्दी')],
          items: [
            { text: bi('Cool drinks', 'ठंडे पेय'), bin: 0 },
            { text: bi('Umbrellas', 'छाते'), bin: 1 },
            { text: bi('Woollen clothes', 'ऊनी कपड़े'), bin: 2 },
            { text: bi('Rice planting', 'धान की बुआई'), bin: 1 },
            { text: bi('Snow in Kashmir', 'कश्मीर में बर्फ़'), bin: 2 },
            { text: bi('Hot sun', 'तेज़ धूप'), bin: 0 },
          ],
        },
        {
          prompt: bi('Lit side or dark side of the Earth?', 'पृथ्वी की रोशनी वाली ओर या अँधेरी ओर?'),
          bins: [bi('Day side', 'दिन वाली ओर'), bi('Night side', 'रात वाली ओर')],
          items: [
            { text: bi('Faces the Sun', 'सूर्य की ओर'), bin: 0 },
            { text: bi('Faces away from the Sun', 'सूर्य से दूर'), bin: 1 },
            { text: bi('Stars are seen', 'तारे दिखते हैं'), bin: 1 },
            { text: bi('Shadows on the ground', 'ज़मीन पर परछाई'), bin: 0 },
          ],
        },
        {
          prompt: bi('Rows or columns of the seasons chart?', 'ऋतु-चार्ट की पंक्तियाँ या स्तंभ?'),
          bins: [bi('Theme (row)', 'विषय (पंक्ति)'), bi('Time period (column)', 'समय (स्तंभ)')],
          items: [
            { text: bi('Plant life', 'पौधे'), bin: 0 },
            { text: bi('April to June', 'अप्रैल से जून'), bin: 1 },
            { text: bi('Water', 'पानी'), bin: 0 },
            { text: bi('October to December', 'अक्टूबर से दिसंबर'), bin: 1 },
            { text: bi('Birds and animals', 'पक्षी और जीव'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The first seasons of the year, in order.', 'वर्ष की पहली ऋतुएँ, क्रम से।'), items: [SEASONS[0].name, SEASONS[1].name, SEASONS[2].name, SEASONS[3].name] },
        { prompt: bi('The last seasons, in order.', 'अंतिम ऋतुएँ, क्रम से।'), items: [SEASONS[2].name, SEASONS[3].name, SEASONS[4].name, SEASONS[5].name] },
        { prompt: bi('Show day and night with a globe.', 'ग्लोब से दिन और रात दिखाओ।'), items: [bi('Place the globe on a table', 'ग्लोब मेज़ पर रखो'), bi('Shine a torch on it', 'उस पर टॉर्च डालो'), bi('Turn the globe slowly', 'ग्लोब धीरे घुमाओ'), bi('Watch places go dark', 'स्थानों को अँधेरे में जाते देखो')] },
        { prompt: bi('The Sun’s path across one day.', 'एक दिन में सूर्य का रास्ता।'), items: [bi('Rises in the east', 'पूर्व में उगता है'), bi('High in the sky', 'आसमान में ऊँचा'), bi('Sets in the west', 'पश्चिम में डूबता है'), bi('Night falls', 'रात होती है')] },
        { prompt: bi('Make the seasons chart.', 'ऋतु-चार्ट बनाओ।'), items: [bi('Draw a big chart', 'बड़ा चार्ट बनाओ'), bi('Fill boxes from journals', 'डायरी से खाने भरो'), bi('Groups study one theme', 'समूह एक विषय देखते हैं'), bi('Present a poster', 'पोस्टर दिखाओ')] },
      ],
    },
    {
      id: 'c5-evs-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Day and night happen because the Earth ___.', 'दिन और रात इसलिए होते हैं क्योंकि पृथ्वी ___ है।'), options: [bi('turns', 'घूमती'), bi('shrinks', 'सिकुड़ती'), bi('stops', 'रुकती')], answer: 0, why: bi('As it turns, each place faces the Sun and then turns away.', 'घूमते हुए हर स्थान सूर्य की ओर आता और फिर दूर जाता है।') },
        { sentence: bi('A repeating yearly pattern in nature is called the ___.', 'प्रकृति में हर वर्ष दोहराने वाला क्रम ___ कहलाता है।'), options: [bi('weather', 'मौसम'), bi('seasons', 'ऋतुएँ'), bi('globe', 'ग्लोब')], answer: 1, why: bi('India counts six of them.', 'भारत में ये छह हैं।') },
        { sentence: bi('A ___ is a ball-shaped model of the Earth.', '___ पृथ्वी का गेंद जैसा मॉडल है।'), options: [bi('map', 'नक्शा'), bi('torch', 'टॉर्च'), bi('globe', 'ग्लोब')], answer: 2, why: bi('It shows land and water as they are on the round Earth.', 'यह गोल पृथ्वी पर भूमि और पानी दिखाता है।') },
        { sentence: bi('Rice is planted in the ___ because it needs lots of water.', 'धान ___ में बोया जाता है क्योंकि उसे बहुत पानी चाहिए।'), options: [bi('monsoon', 'बरसात'), bi('winter', 'सर्दी'), bi('summer', 'गर्मी')], answer: 0, why: bi('Rain fills the paddy fields.', 'बारिश धान के खेत भर देती है।') },
        { sentence: bi('Holi is celebrated in ___, when flowers bloom.', 'होली ___ में मनाई जाती है, जब फूल खिलते हैं।'), options: [bi('autumn', 'शरद'), bi('spring', 'वसंत'), bi('monsoon', 'बरसात')], answer: 1, why: bi('Spring is the season of flowers.', 'वसंत फूलों की ऋतु है।') },
        { sentence: bi('The Sun seems to set in the ___.', 'सूर्य ___ में डूबता दिखता है।'), options: [bi('east', 'पूर्व'), bi('north', 'उत्तर'), bi('west', 'पश्चिम')], answer: 2, why: bi('It rises in the east and sets in the west.', 'वह पूर्व में उगता और पश्चिम में डूबता है।') },
      ],
    },
  ],
};
