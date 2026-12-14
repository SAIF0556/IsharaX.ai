/**
 * Chapter games for Class 6 Science, chapter 11: Nature's Treasures (प्रकृति की अमूल्य संपदा).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch11-`.
 * Test: __tests__/chapterGames/class6/science/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';

/** A sort round from `[en, hi, bin]` rows. */
function sortRound(prompt: Bi, bins: Bi[], rows: Array<[string, string, number]>, why: Bi) {
  return { prompt, bins, items: rows.map(([en, hi, bin]) => ({ text: bi(en, hi), bin })), why };
}

const RENEW: Bi[] = [bi('Renewable', 'नवीकरणीय'), bi('Non-renewable', 'अनवीकरणीय')];
const NATURE: Bi[] = [bi('Natural', 'प्राकृतिक'), bi('Man-made', 'मानव-निर्मित')];

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 11,
  topicId: 'class6.science.11',
  games: [
    {
      id: 'science-ch11-treasures-quiz',
      kind: 'quiz',
      title: bi('Nature’s treasures quiz', 'प्रकृति की संपदा प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which gas is the largest part of air?', 'वायु का सबसे बड़ा भाग कौन-सी गैस है?'),
          options: [bi('Nitrogen', 'नाइट्रोजन'), bi('Oxygen', 'ऑक्सीजन'), bi('Other gases', 'अन्य गैसें')],
          answer: 0,
          why: bi('Out of 100 parts of air, 78 are nitrogen.', 'वायु के 100 भागों में 78 भाग नाइट्रोजन है।'),
        },
        {
          question: bi('Moving air is called…', 'चलती हुई वायु क्या कहलाती है?'),
          options: [bi('Wind', 'पवन'), bi('Rain', 'वर्षा'), bi('Steam', 'भाप')],
          answer: 0,
          why: bi('Wind turns a firki and a windmill.', 'पवन फिरकी और पवनचक्की को घुमाती है।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [120, 190], size: 40 });
            [90, 120, 150].forEach((y, i) => d.line([180, y], [260, y], { role: 'primary', dash: true, stroke: 2.5, at: i * 0.3 }));
            ground(d);
          }),
        },
        {
          question: bi('Collecting rain from a roof into a tank is…', 'छत से वर्षा जल टंकी में इकट्ठा करना क्या है?'),
          options: [bi('Rainwater harvesting', 'वर्षा जल संचयन'), bi('Water pollution', 'जल प्रदूषण'), bi('Soil making', 'मृदा निर्माण')],
          answer: 0,
          why: bi('The stored water is used later.', 'संग्रहित जल बाद में काम आता है।'),
        },
        {
          question: bi('Which of these is a fossil fuel?', 'इनमें से कौन-सा जीवाश्म ईंधन है?'),
          options: [bi('Coal', 'कोयला'), bi('Wood', 'लकड़ी'), bi('Sunlight', 'सूर्य का प्रकाश')],
          answer: 0,
          why: bi('Coal, petroleum and natural gas are fossil fuels.', 'कोयला, पेट्रोलियम और प्राकृतिक गैस जीवाश्म ईंधन हैं।'),
        },
        {
          question: bi('Where does a cow’s energy come from in the end?', 'गाय की ऊर्जा अंत में कहाँ से आती है?'),
          options: [bi('The Sun', 'सूर्य'), bi('A stone', 'पत्थर'), bi('Petrol', 'पेट्रोल')],
          answer: 0,
          why: bi('Grass grows with sunlight, and the cow eats grass.', 'घास सूर्य के प्रकाश से बढ़ती है और गाय घास खाती है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [60, 56], size: 22 });
            thing(d, 'plant', { at: [170, 150], size: 24, start: 0.6 });
            ground(d);
          }),
        },
        {
          question: bi('What holds the soil and stops it washing away?', 'मृदा को जकड़कर बहने से कौन रोकता है?'),
          options: [bi('Roots of plants', 'पौधों की जड़ें'), bi('Plastic bags', 'प्लास्टिक थैलियाँ'), bi('Smoke', 'धुआँ')],
          answer: 0,
          why: bi('Roots grip the soil.', 'जड़ें मृदा को जकड़कर रखती हैं।'),
        },
      ],
    },
    {
      id: 'science-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: resources', 'सही या गलत: संसाधन'),
      rounds: [
        { statement: bi('Air has more oxygen than nitrogen.', 'वायु में नाइट्रोजन से अधिक ऑक्सीजन है।'), isTrue: false, why: bi('Air has 78 parts nitrogen and 21 parts oxygen.', 'वायु में 78 भाग नाइट्रोजन और 21 भाग ऑक्सीजन है।') },
        { statement: bi('About two thirds of the Earth is covered by water.', 'पृथ्वी का लगभग दो-तिहाई भाग जल से ढका है।'), isTrue: true, why: bi('Water covers 2 parts out of 3.', 'जल 3 में से 2 भाग को ढके है।') },
        { statement: bi('Soil forms in a few days.', 'मृदा कुछ दिनों में बन जाती है।'), isTrue: false, why: bi('Soil takes thousands of years to form.', 'मृदा बनने में हजारों वर्ष लगते हैं।') },
        { statement: bi('Solar panels make electricity from sunlight.', 'सौर पैनल सूर्य के प्रकाश से बिजली बनाते हैं।'), isTrue: true, why: bi('The Sun gives energy to us.', 'सूर्य हमें ऊर्जा देता है।') },
        { statement: bi('Fossil fuels will never run out.', 'जीवाश्म ईंधन कभी समाप्त नहीं होंगे।'), isTrue: false, why: bi('They are limited and take millions of years to form.', 'वे सीमित हैं और बनने में लाखों वर्ष लगते हैं।') },
        { statement: bi('A bulb is a man-made resource.', 'बल्ब मानव-निर्मित संसाधन है।'), isTrue: true, why: bi('People make it from natural resources.', 'मनुष्य इसे प्राकृतिक संसाधनों से बनाते हैं।') },
        { statement: bi('Earthworms make soil harder.', 'केंचुए मृदा को कठोर बनाते हैं।'), isTrue: false, why: bi('Earthworms loosen the soil.', 'केंचुए मृदा को ढीला करते हैं।') },
        { statement: bi('Forests are a home for birds and wild animals.', 'वन पक्षियों और जंगली जंतुओं का आवास हैं।'), isTrue: true, why: bi('Forests give them food and shelter.', 'वन उन्हें भोजन और आश्रय देते हैं।') },
      ],
    },
    {
      id: 'science-ch11-sort',
      kind: 'sort',
      title: bi('Sort the resources', 'संसाधनों को बाँटो'),
      rounds: [
        sortRound(bi('Renewable or not?', 'नवीकरणीय या नहीं?'), RENEW, [['Air', 'वायु', 0], ['Water', 'जल', 0], ['Coal', 'कोयला', 1]], bi('Air and water are renewed by nature; coal is not.', 'वायु और जल का प्रकृति नवीकरण करती है; कोयले का नहीं।')),
        sortRound(bi('Renewable or not?', 'नवीकरणीय या नहीं?'), RENEW, [['Forest', 'वन', 0], ['Petroleum', 'पेट्रोलियम', 1], ['Minerals', 'खनिज', 1], ['Air', 'वायु', 0]], bi('Minerals and petroleum take millions of years to form.', 'खनिज और पेट्रोलियम बनने में लाखों वर्ष लगते हैं।')),
        sortRound(bi('Renewable or not?', 'नवीकरणीय या नहीं?'), RENEW, [['Soil', 'मृदा', 1], ['Rocks', 'चट्टानें', 1], ['Natural gas', 'प्राकृतिक गैस', 1], ['Water', 'जल', 0], ['Forest', 'वन', 0]], bi('Soil and rocks form very slowly.', 'मृदा और चट्टानें बहुत धीरे बनती हैं।')),
        sortRound(bi('Natural or man-made?', 'प्राकृतिक या मानव-निर्मित?'), NATURE, [['Water', 'जल', 0], ['Bulb', 'बल्ब', 1], ['Soil', 'मृदा', 0], ['Furniture', 'फर्नीचर', 1]], bi('People make bulbs and furniture from natural resources.', 'मनुष्य बल्ब और फर्नीचर प्राकृतिक संसाधनों से बनाते हैं।')),
        sortRound(bi('Natural or man-made?', 'प्राकृतिक या मानव-निर्मित?'), NATURE, [['Solar panel', 'सौर पैनल', 1], ['Bicycle', 'साइकिल', 1], ['Sunlight', 'सूर्य का प्रकाश', 0], ['Air', 'वायु', 0], ['Coal', 'कोयला', 0]], bi('Nature gives sunlight, air and coal.', 'प्रकृति धूप, वायु और कोयला देती है।')),
      ],
    },
    {
      id: 'science-ch11-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('How fossil fuels form: put in order.', 'जीवाश्म ईंधन कैसे बनते हैं: क्रम में लगाओ।'),
          items: [bi('Plants and tiny living things die', 'पौधे और सूक्ष्म जीव मर जाते हैं'), bi('They are buried deep in the Earth', 'वे पृथ्वी में गहरे दब जाते हैं'), bi('Millions of years pass', 'लाखों वर्ष बीतते हैं'), bi('Coal, petroleum and gas form', 'कोयला, पेट्रोलियम, गैस बनते हैं')],
          why: bi('It takes millions of years.', 'इसमें लाखों वर्ष लगते हैं।'),
        },
        {
          prompt: bi('Where a cow’s energy comes from: put in order.', 'गाय की ऊर्जा कहाँ से आती है: क्रम में लगाओ।'),
          items: [bi('The Sun gives light', 'सूर्य प्रकाश देता है'), bi('Grass grows', 'घास बढ़ती है'), bi('The cow eats grass', 'गाय घास खाती है'), bi('The cow gets energy', 'गाय को ऊर्जा मिलती है')],
          why: bi('The energy comes from the Sun.', 'ऊर्जा सूर्य से आती है।'),
        },
        {
          prompt: bi('Rainwater harvesting: put in order.', 'वर्षा जल संचयन: क्रम में लगाओ।'),
          items: [bi('Rain falls on the roof', 'छत पर वर्षा होती है'), bi('Water flows down a pipe', 'जल पाइप से नीचे आता है'), bi('It is stored in a tank', 'वह टंकी में जमा होता है'), bi('It is used later', 'बाद में उपयोग होता है')],
        },
        {
          prompt: bi('Nature renews the amla forest: put in order.', 'प्रकृति आँवले का वन कैसे बनाती है: क्रम में लगाओ।'),
          items: [bi('Amla fruit falls', 'आँवले का फल गिरता है'), bi('A bird eats the fruit', 'पक्षी फल खाता है'), bi('Seeds drop on the ground', 'बीज भूमि पर गिरते हैं'), bi('New trees grow', 'नए पेड़ उगते हैं')],
          why: bi('So amla trees are renewed.', 'इस तरह आँवले के पेड़ नवीकृत होते हैं।'),
        },
        {
          prompt: bi('How soil forms: put in order.', 'मृदा कैसे बनती है: क्रम में लगाओ।'),
          items: [bi('Sun, water and living things act on rocks', 'सूर्य, जल और सजीव चट्टानों पर कार्य करते हैं'), bi('Rocks break into tiny bits', 'चट्टानें छोटे कणों में टूटती हैं'), bi('Thousands of years pass', 'हजारों वर्ष बीतते हैं'), bi('Soil is formed', 'मृदा बन जाती है')],
        },
      ],
    },
    {
      id: 'science-ch11-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each fuel with its use.', 'हर ईंधन को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Petroleum', 'पेट्रोलियम'), right: bi('Petrol, diesel, kerosene', 'पेट्रोल, डीजल, मिट्टी का तेल') },
            { left: bi('Natural gas', 'प्राकृतिक गैस'), right: bi('Cooking and electricity', 'खाना पकाना और बिजली') },
            { left: bi('Coal', 'कोयला'), right: bi('Mainly to make electricity', 'मुख्यतः बिजली बनाना') },
          ],
        },
        {
          prompt: bi('Match each rock with its use.', 'हर चट्टान को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Slate', 'स्लेट'), right: bi('Roofs', 'छत') },
            { left: bi('Laterite', 'लेटराइट'), right: bi('Used like bricks', 'ईंट की तरह उपयोग') },
            { left: bi('Hand axe', 'हस्त कुल्हाड़ी'), right: bi('Tool shaped from rock', 'चट्टान से बना उपकरण') },
          ],
        },
        {
          prompt: bi('Match each thing with what it does.', 'हर चीज को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Windmill', 'पवनचक्की'), right: bi('Wind turns its blades', 'पवन पंखे घुमाती है') },
            { left: bi('Solar panel', 'सौर पैनल'), right: bi('Makes electricity', 'बिजली बनाता है') },
            { left: bi('Solar cooker', 'सोलर कुकर'), right: bi('Cooks food', 'खाना पकाता है') },
            { left: bi('Stepwell', 'बावड़ी'), right: bi('Collects rain and seepage', 'वर्षा जल और रिसाव जमा') },
          ],
        },
        {
          prompt: bi('Match each problem with what to do.', 'हर समस्या को उपाय से मिलाओ।'),
          pairs: [
            { left: bi('Tap runs while brushing', 'दाँत साफ करते नल खुला'), right: bi('Close the tap', 'नल बंद करो') },
            { left: bi('A pipe leaks', 'पाइप रिसता है'), right: bi('Get it fixed', 'ठीक करवाओ') },
            { left: bi('Smoke from vehicles', 'वाहनों का धुआँ'), right: bi('Walk or cycle', 'पैदल या साइकिल') },
          ],
        },
        {
          prompt: bi('Match each resource with where we get it.', 'हर संसाधन को उसके स्रोत से मिलाओ।'),
          pairs: [
            { left: bi('Drinking water', 'पीने का जल'), right: bi('Rivers, lakes, wells', 'नदी, झील, कुएँ') },
            { left: bi('Heat and light', 'ऊष्मा और प्रकाश'), right: bi('The Sun', 'सूर्य') },
            { left: bi('Food', 'भोजन'), right: bi('Plants and animals', 'पौधे और जंतु') },
            { left: bi('Metals', 'धातुएँ'), right: bi('Minerals', 'खनिज') },
          ],
        },
      ],
    },
    {
      id: 'science-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The air we breathe in has ___.', 'श्वास में ली गई वायु में ___ होती है।'),
          options: [bi('oxygen', 'ऑक्सीजन'), bi('petrol', 'पेट्रोल')],
          answer: 0,
          why: bi('Our body needs oxygen to work.', 'शरीर को काम करने के लिए ऑक्सीजन चाहिए।'),
        },
        {
          sentence: bi('Water is ___ in many places, so save it.', 'कई स्थानों पर जल ___ है, इसलिए बचाओ।'),
          options: [bi('limited', 'सीमित'), bi('endless', 'अनंत')],
          answer: 0,
          why: bi('Fresh water is limited.', 'मृदु जल सीमित है।'),
        },
        {
          sentence: bi('Petrol and diesel come from ___.', 'पेट्रोल और डीजल ___ से मिलते हैं।'),
          options: [bi('petroleum', 'पेट्रोलियम'), bi('coal', 'कोयला'), bi('soil', 'मृदा')],
          answer: 0,
          why: bi('Petroleum gives petrol, diesel and kerosene.', 'पेट्रोलियम से पेट्रोल, डीजल और मिट्टी का तेल मिलते हैं।'),
        },
        {
          sentence: bi('Rocks are made of ___.', 'चट्टानें ___ से बनी होती हैं।'),
          options: [bi('minerals', 'खनिज'), bi('water', 'जल')],
          answer: 0,
          why: bi('Metals like iron come from minerals.', 'लोहे जैसी धातुएँ खनिजों से मिलती हैं।'),
        },
        {
          sentence: bi('Resources that get used up and take millions of years to form are ___.', 'जो संसाधन समाप्त होते हैं और बनने में लाखों वर्ष लेते हैं, वे ___ हैं।'),
          options: [bi('non-renewable', 'अनवीकरणीय'), bi('renewable', 'नवीकरणीय')],
          answer: 0,
          why: bi('Coal and petroleum are examples.', 'कोयला और पेट्रोलियम उदाहरण हैं।'),
        },
        {
          sentence: bi('Gandhiji said the Earth has enough for every person’s need, not for every person’s ___.', 'गाँधीजी ने कहा, पृथ्वी आवश्यकता के लिए पर्याप्त है, ___ के लिए नहीं।'),
          options: [bi('greed', 'लालच'), bi('work', 'काम'), bi('sleep', 'नींद')],
          answer: 0,
          why: bi('Use resources wisely.', 'संसाधनों का विवेकपूर्ण उपयोग करो।'),
        },
      ],
    },
  ],
};
