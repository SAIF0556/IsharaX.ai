/**
 * Chapter games for Class 6 Social Science, chapter 3: Landforms and Life (स्थलरूप एवं जीवन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch3-`.
 * Test: __tests__/chapterGames/class6/social/ch3.test.ts.
 *
 * Every fact is from the chapter (fhes103): mountains, plateaus, plains, life on each, famous peaks.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

const mountainScene = picture(d => {
  thing(d, 'mountain', { at: [160, 120], size: 60 });
  d.text([160, 205], bi('Wide base, narrow peak', 'चौड़ा आधार, सँकरा शिखर'), { size: 14 });
});

const plateauScene = picture(d => {
  d.line([50, 170], [90, 170], { stroke: 3 });
  d.line([90, 170], [110, 110], { stroke: 3 });
  d.line([110, 110], [210, 110], { stroke: 3 });
  d.line([210, 110], [230, 170], { stroke: 3 });
  d.line([230, 170], [270, 170], { stroke: 3 });
  d.text([160, 205], bi('Raised land with a flat top', 'ऊँची भूमि, चपटी सतह'), { size: 14 });
});

const plainScene = picture(d => {
  d.line([30, 150], [290, 150], { stroke: 3 });
  thing(d, 'plant', { at: [110, 138], size: 16 });
  thing(d, 'plant', { at: [210, 138], size: 16 });
  d.text([160, 205], bi('Wide flat land', 'विस्तृत समतल भूमि'), { size: 14 });
});

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 3,
  topicId: 'class6.social.3',
  games: [
    {
      id: 'social-ch3-landform-quiz',
      kind: 'quiz',
      title: bi('Landforms quiz', 'स्थलरूप प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which are the three main landforms?', 'तीन मुख्य स्थलरूप कौन-से हैं?'),
          options: [
            bi('Mountain, plateau, plain', 'पर्वत, पठार, मैदान'),
            bi('River, lake, sea', 'नदी, झील, सागर'),
            bi('Desert, island, valley', 'मरुस्थल, द्वीप, घाटी'),
          ],
          answer: 0,
          why: bi('The book groups landforms as mountains, plateaus and plains.', 'पुस्तक में स्थलरूप पर्वत, पठार और मैदान तीन श्रेणियों में हैं।'),
        },
        {
          question: bi('How can you tell a mountain?', 'पर्वत की पहचान क्या है?'),
          options: [
            bi('Wide base, steep slopes, narrow peak', 'चौड़ा आधार, खड़ी ढलान, सँकरा शिखर'),
            bi('Flat top and steep sides', 'चपटी सतह और सीधी ढलान'),
            bi('Wide flat land', 'विस्तृत समतल भूमि'),
          ],
          answer: 0,
          why: bi('A mountain has a wide base and a narrow peak.', 'पर्वत का आधार चौड़ा और शिखर सँकरा होता है।'),
          scene: mountainScene,
        },
        {
          question: bi('What is a raised land with a flat top?', 'ऊँची उठी, चपटी सतह वाली भूमि क्या है?'),
          options: [bi('Plateau', 'पठार'), bi('Plain', 'मैदान'), bi('Hill', 'पहाड़ी')],
          answer: 0,
          why: bi('A plateau is raised and usually flat on top.', 'पठार आस-पास की भूमि से उठा और प्रायः चपटा होता है।'),
          scene: plateauScene,
        },
        {
          question: bi('Which landform is best for growing crops?', 'फसलों के लिए कौन-सा स्थलरूप सबसे उपयुक्त है?'),
          options: [bi('Plain', 'मैदान'), bi('Mountain', 'पर्वत'), bi('Rocky plateau', 'चट्टानी पठार')],
          answer: 0,
          why: bi('Rivers leave rich soil on plains.', 'नदियाँ मैदानों में उपजाऊ मिट्टी जमा करती हैं।'),
          scene: plainScene,
        },
        {
          question: bi('Which is the highest peak in the world?', 'विश्व का सबसे ऊँचा पर्वत शिखर कौन-सा है?'),
          options: [bi('Mount Everest', 'एवरेस्ट गिरिशृंग'), bi('Kanchenjunga', 'कंचनजंगा'), bi('Anaimudi', 'अनाईमुडी')],
          answer: 0,
          why: bi('Everest is 8848 m high.', 'एवरेस्ट की ऊँचाई 8848 मीटर है।'),
        },
        {
          question: bi('Which plateau is called the roof of the world?', 'किस पठार को विश्व की छत कहते हैं?'),
          options: [bi('Tibet Plateau', 'तिब्बत का पठार'), bi('Deccan Plateau', 'दक्कन का पठार'), bi('Chhota Nagpur Plateau', 'छोटा नागपुर का पठार')],
          answer: 0,
          why: bi('Tibet is very high, about 4500 m on average.', 'तिब्बत का पठार औसतन लगभग 4500 मीटर ऊँचा है।'),
        },
      ],
    },
    {
      id: 'social-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: landforms', 'सही या गलत: स्थलरूप'),
      rounds: [
        {
          statement: bi('Snow never melts on the highest mountains.', 'बहुत ऊँचे पर्वतों पर हिम कभी नहीं पिघलती।'),
          isTrue: true,
          why: bi('Very high peaks stay covered with snow.', 'बहुत ऊँचाई पर पर्वत स्थायी रूप से हिम से ढँके रहते हैं।'),
        },
        {
          statement: bi('Plateaus are the best land for growing all crops.', 'पठार सभी फसलों के लिए सबसे अनुकूल होते हैं।'),
          isTrue: false,
          why: bi('Rocky soil makes many plateaus less fertile.', 'चट्टानी मिट्टी के कारण कई पठार कम उपजाऊ होते हैं।'),
        },
        {
          statement: bi('Plateaus have many minerals.', 'पठारों में खनिज बहुत होते हैं।'),
          isTrue: true,
          why: bi('That is why mining is a main work there.', 'इसीलिए वहाँ खनन मुख्य गतिविधि है।'),
        },
        {
          statement: bi('A hill is higher than a mountain.', 'पहाड़ी पर्वत से अधिक ऊँची होती है।'),
          isTrue: false,
          why: bi('A hill is lower, with a round top.', 'पहाड़ी कम ऊँची होती है और उसका शीर्ष गोल होता है।'),
        },
        {
          statement: bi('Most people of the world live on plains.', 'विश्व की अधिकांश जनसंख्या मैदानों में रहती है।'),
          isTrue: true,
          why: bi('Plains have fertile land and easy travel.', 'मैदान उपजाऊ होते हैं और वहाँ यात्रा सरल है।'),
        },
        {
          statement: bi('The Himalayas are an old, round mountain range.', 'हिमालय पुराना और गोल आकार का पर्वत है।'),
          isTrue: false,
          why: bi('The Himalayas are young and pointed. The Aravalli is old and round.', 'हिमालय नवीन और नुकीला है। अरावली पुरानी और गोल है।'),
        },
        {
          statement: bi('The Ganga plain is home to about 40 crore people.', 'गंगा के मैदान में लगभग 40 करोड़ लोग रहते हैं।'),
          isTrue: true,
          why: bi('That is over one-fourth of India.', 'यह भारत की जनसंख्या के एक-चौथाई से अधिक है।'),
        },
      ],
    },
    {
      id: 'social-ch3-match-peaks',
      kind: 'match',
      title: bi('Match peaks and places', 'शिखर और स्थान मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the peak with its range or place.', 'शिखर का उसकी शृंखला या स्थान से मिलान करो।'),
          pairs: [
            { left: bi('Everest', 'एवरेस्ट'), right: bi('Himalaya', 'हिमालय') },
            { left: bi('Aconcagua', 'अकोंकागुआ'), right: bi('Andes', 'एंडीज़') },
            { left: bi('Mont Blanc', 'ब्लांक'), right: bi('Alps', 'आल्प्स') },
            { left: bi('Kilimanjaro', 'किलिमंजारो'), right: bi('East Africa, single mountain', 'पूर्वी अफ्रीका, अकेला पर्वत') },
          ],
          why: bi('Each peak belongs to a range or stands alone.', 'हर शिखर किसी शृंखला का है या अकेला है।'),
        },
        {
          prompt: bi('Match the range with its continent.', 'पर्वत शृंखला का महाद्वीप से मिलान करो।'),
          pairs: [
            { left: bi('Himalaya', 'हिमालय'), right: bi('Asia', 'एशिया') },
            { left: bi('Alps', 'आल्प्स'), right: bi('Europe', 'यूरोप') },
            { left: bi('Andes', 'एंडीज़'), right: bi('South America', 'दक्षिणी अमेरिका') },
          ],
          why: bi('The book names these three ranges.', 'पुस्तक में ये तीन शृंखलाएँ बताई गई हैं।'),
        },
        {
          prompt: bi('Match the landform with its feature.', 'स्थलरूप का उसकी विशेषता से मिलान करो।'),
          pairs: [
            { left: bi('Mountain', 'पर्वत'), right: bi('Narrow peak', 'सँकरा शिखर') },
            { left: bi('Plateau', 'पठार'), right: bi('Flat top, raised', 'चपटी सतह, उठा हुआ') },
            { left: bi('Plain', 'मैदान'), right: bi('Wide flat land', 'विस्तृत समतल भूमि') },
          ],
          why: bi('These are the main marks of each landform.', 'ये हर स्थलरूप की मुख्य पहचान हैं।'),
        },
        {
          prompt: bi('Match the person with the deed.', 'व्यक्ति का उसके कार्य से मिलान करो।'),
          pairs: [
            { left: bi('Bachendri Pal', 'बछेंद्री पाल'), right: bi('First Indian woman on Everest, 1984', '1984 में एवरेस्ट पर पहली भारतीय महिला') },
            { left: bi('Arunima Sinha', 'अरुणिमा सिन्हा'), right: bi('Climbed Everest in 2013 with one leg', '2013 में एक पैर से एवरेस्ट चढ़ीं') },
            { left: bi('Kalidasa', 'कालिदास'), right: bi('Wrote in praise of the Himalaya', 'हिमालय की स्तुति लिखी') },
          ],
          why: bi('The chapter tells about these three people.', 'अध्याय में इन तीनों के बारे में बताया गया है।'),
        },
        {
          prompt: bi('Match the place with its fame.', 'स्थान का उसकी पहचान से मिलान करो।'),
          pairs: [
            { left: bi('Tibet Plateau', 'तिब्बत का पठार'), right: bi('Roof of the world', 'विश्व की छत') },
            { left: bi('Chhota Nagpur', 'छोटा नागपुर'), right: bi('Iron, coal, manganese', 'लौह, कोयला, मैंगनीज़') },
            { left: bi('East Africa plateau', 'पूर्वी अफ्रीका का पठार'), right: bi('Gold and diamonds', 'सोना और हीरे') },
          ],
          why: bi('Plateaus are rich in minerals.', 'पठार खनिजों से भरपूर होते हैं।'),
        },
      ],
    },
    {
      id: 'social-ch3-sort',
      kind: 'sort',
      title: bi('Which landform?', 'कौन-सा स्थलरूप?'),
      rounds: [
        {
          prompt: bi('Sort the things by landform.', 'इन्हें स्थलरूप के अनुसार बाँटो।'),
          bins: [bi('Mountain', 'पर्वत'), bi('Plateau', 'पठार'), bi('Plain', 'मैदान')],
          items: [
            { text: bi('Himalaya', 'हिमालय'), bin: 0 },
            { text: bi('Deccan', 'दक्कन'), bin: 1 },
            { text: bi('Ganga plain', 'गंगा का मैदान'), bin: 2 },
            { text: bi('Alps', 'आल्प्स'), bin: 0 },
            { text: bi('Tibet', 'तिब्बत'), bin: 1 },
            { text: bi('Nile plain', 'नील का मैदान'), bin: 2 },
          ],
          why: bi('Himalaya and Alps are mountains; Deccan and Tibet are plateaus.', 'हिमालय और आल्प्स पर्वत हैं; दक्कन और तिब्बत पठार हैं।'),
        },
        {
          prompt: bi('Where do people do this work?', 'लोग यह काम कहाँ करते हैं?'),
          bins: [bi('Mountains', 'पर्वत'), bi('Plateaus', 'पठार'), bi('Plains', 'मैदान')],
          items: [
            { text: bi('Terrace farming', 'सीढ़ीदार खेती'), bin: 0 },
            { text: bi('Mining', 'खनन'), bin: 1 },
            { text: bi('Growing rice and wheat', 'चावल और गेहूँ उगाना'), bin: 2 },
            { text: bi('Tourism and trekking', 'पर्यटन और पर्वतारोहण'), bin: 0 },
            { text: bi('Fishing', 'मछली पालन'), bin: 2 },
          ],
          why: bi('Each work suits the land.', 'हर काम उस भूमि के अनुकूल है।'),
        },
        {
          prompt: bi('Is it a challenge or a good side of mountain life?', 'यह पर्वतीय जीवन की चुनौती है या अच्छा पक्ष?'),
          bins: [bi('Challenge', 'चुनौती'), bi('Good side', 'अच्छा पक्ष')],
          items: [
            { text: bi('Landslide', 'भूस्खलन'), bin: 0 },
            { text: bi('Avalanche', 'हिमस्खलन'), bin: 0 },
            { text: bi('Clean air', 'शुद्ध वायु'), bin: 1 },
            { text: bi('Beautiful views', 'मनोरम दृश्य'), bin: 1 },
            { text: bi('Cloudburst', 'बादल फटना'), bin: 0 },
          ],
          why: bi('Landslides, avalanches and cloudbursts are dangers.', 'भूस्खलन, हिमस्खलन और बादल फटना खतरे हैं।'),
        },
        {
          prompt: bi('Hot or cold desert?', 'गर्म मरुस्थल या ठंडा मरुस्थल?'),
          bins: [bi('Hot desert', 'गर्म मरुस्थल'), bi('Cold desert', 'ठंडा मरुस्थल')],
          items: [
            { text: bi('Sahara', 'सहारा'), bin: 0 },
            { text: bi('Thar', 'थार'), bin: 0 },
            { text: bi('Gobi', 'गोबी'), bin: 1 },
          ],
          why: bi('Sahara and Thar are hot. Gobi is cold.', 'सहारा और थार गर्म हैं। गोबी ठंडा है।'),
        },
        {
          prompt: bi('Is it a food crop or a fibre crop?', 'यह खाद्य फसल है या रेशेदार फसल?'),
          bins: [bi('Food crop', 'खाद्य फसल'), bi('Fibre crop', 'रेशेदार फसल')],
          items: [
            { text: bi('Rice', 'चावल'), bin: 0 },
            { text: bi('Wheat', 'गेहूँ'), bin: 0 },
            { text: bi('Cotton', 'कपास'), bin: 1 },
            { text: bi('Jute', 'जूट'), bin: 1 },
            { text: bi('Millet', 'बाजरा'), bin: 0 },
          ],
          why: bi('Cotton and jute give fibre.', 'कपास और जूट से रेशा मिलता है।'),
        },
      ],
    },
    {
      id: 'social-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The highest peak in the world is ___.', 'विश्व का सबसे ऊँचा शिखर ___ है।'),
          options: [bi('Everest', 'एवरेस्ट'), bi('Aconcagua', 'अकोंकागुआ'), bi('Kilimanjaro', 'किलिमंजारो')],
          answer: 0,
          why: bi('Everest is 8848 m high.', 'एवरेस्ट 8848 मीटर ऊँचा है।'),
        },
        {
          sentence: bi('Cutting steps on a slope to farm is ___ farming.', 'ढलान को काटकर सीढ़ियों पर खेती ___ कृषि है।'),
          options: [bi('terrace', 'वेदिका (सीढ़ीदार)'), bi('plain', 'समतल'), bi('desert', 'मरुस्थली')],
          answer: 0,
          why: bi('Terrace farming is common on slopes.', 'ढलानों पर वेदिका कृषि प्रचलित है।'),
        },
        {
          sentence: bi('Rivers carry sand and silt, called ___.', 'नदियाँ रेत और गाद लाती हैं, जिसे ___ कहते हैं।'),
          options: [bi('sediment', 'तलछट'), bi('lava', 'लावा'), bi('snow', 'हिम')],
          answer: 0,
          why: bi('Rivers drop sediment on plains and make soil fertile.', 'नदियाँ तलछट मैदानों में जमा कर मिट्टी उपजाऊ बनाती हैं।'),
        },
        {
          sentence: bi('The place where two rivers meet is a ___.', 'दो नदियों के मिलने का स्थान ___ कहलाता है।'),
          options: [bi('sangam', 'संगम स्थल'), bi('valley', 'घाटी'), bi('hill', 'पहाड़ी')],
          answer: 0,
          why: bi('A sangam is where rivers join.', 'संगम स्थल पर नदियाँ मिलती हैं।'),
        },
        {
          sentence: bi('Plains are usually not higher than ___ metres.', 'मैदान की ऊँचाई प्रायः ___ मीटर से अधिक नहीं होती।'),
          options: [bi('300', '300'), bi('3000', '3000'), bi('8848', '8848')],
          answer: 0,
          why: bi('Plains are low, up to about 300 m.', 'मैदान नीचे होते हैं, लगभग 300 मीटर तक।'),
        },
        {
          sentence: bi('Snow high on a mountain turns to water and feeds ___.', 'पर्वत की हिम पिघलकर ___ में पहुँचती है।'),
          options: [bi('rivers', 'नदियों'), bi('deserts', 'मरुस्थलों'), bi('mines', 'खानों')],
          answer: 0,
          why: bi('In summer, melting snow flows into rivers.', 'ग्रीष्म ऋतु में पिघली हिम नदियों में पहुँचती है।'),
        },
      ],
    },
    {
      id: 'social-ch3-order-heights',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the landforms from highest to lowest in general.', 'स्थलरूपों को सामान्यतः ऊँचे से नीचे क्रम में लगाओ।'),
          items: [bi('Mountain', 'पर्वत'), bi('Hill', 'पहाड़ी'), bi('Plain', 'मैदान')],
          why: bi('Mountains are highest, hills are lower, plains are lowest.', 'पर्वत सबसे ऊँचे, पहाड़ी कम ऊँची और मैदान सबसे नीचे होते हैं।'),
        },
        {
          prompt: bi('Order the steps: how a plain becomes fertile.', 'क्रम लगाओ: मैदान उपजाऊ कैसे बनता है।'),
          items: [
            bi('Snow melts on mountains', 'पर्वतों पर हिम पिघलती है'),
            bi('The river flows down', 'नदी नीचे बहती है'),
            bi('It carries sand and silt', 'वह रेत और गाद लाती है'),
            bi('Silt settles on the plain', 'गाद मैदान में जमती है'),
          ],
          why: bi('The river brings soil from the mountains.', 'नदी पर्वतों से मिट्टी लाती है।'),
        },
        {
          prompt: bi('Order these peaks from highest to lowest.', 'इन शिखरों को ऊँचे से नीचे क्रम में लगाओ।'),
          items: [bi('Everest', 'एवरेस्ट'), bi('Kanchenjunga', 'कंचनजंगा'), bi('Anaimudi', 'अनाईमुडी')],
          why: bi('Anaimudi is the highest peak of south India only.', 'अनाईमुडी केवल दक्षिण भारत का सबसे ऊँचा शिखर है।'),
        },
        {
          prompt: bi('Order the road trip in the book, from start to end.', 'पुस्तक की सड़क यात्रा को शुरू से अंत तक क्रम में लगाओ।'),
          items: [bi('Chhota Nagpur', 'छोटा नागपुर'), bi('Prayagraj', 'प्रयागराज'), bi('Almora', 'अल्मोड़ा')],
          why: bi('The trip goes from a plateau, to a plain, to the mountains.', 'यात्रा पठार से मैदान और फिर पर्वतों तक जाती है।'),
        },
        {
          prompt: bi('Order the climbers by the year they reached Everest.', 'एवरेस्ट पर चढ़ने के वर्ष के अनुसार क्रम लगाओ।'),
          items: [bi('Bachendri Pal (1984)', 'बछेंद्री पाल (1984)'), bi('Arunima Sinha (2013)', 'अरुणिमा सिन्हा (2013)'), bi('Padma Shri for Arunima (2015)', 'अरुणिमा को पद्म श्री (2015)')],
          why: bi('1984, then 2013, then 2015.', 'पहले 1984, फिर 2013, फिर 2015।'),
        },
      ],
    },
  ],
};
