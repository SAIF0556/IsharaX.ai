/**
 * Chapter games for Class 6 Vocational Education, chapter 6: Cooking Without Fire (आग के बिना खाना बनाना).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `vocational-ch6-`.
 * Test: __tests__/chapterGames/class6/vocational/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { GRATER, MEASURECUP, SCALE, WHISK } from '@/lineart/gen/vocational/kit456';
import { BUTTERMILK, KOKUM, LEMONADE, MEASURES, SPROUT_HOURS } from '@/lineart/lessons/vocational/ch6';

const orderPrompt = bi('Put the steps in order.', 'चरणों को क्रम में लगाओ।');

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 6,
  subject: 'vocational',
  chapter: 6,
  topicId: 'class6.vocational.6',
  games: [
    {
      id: 'vocational-ch6-quiz',
      kind: 'quiz',
      title: bi('Cooking without fire quiz', 'बिना आग का खाना: प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which tool beats curd until smooth?', 'दही को चिकना होने तक कौन-सा औजार फेंटता है?'),
          options: [bi('Whisk', 'फेंटनी'), bi('Peeler', 'छिलनी'), bi('Grater', 'कद्दूकस')],
          answer: 0,
          why: bi('A whisk beats and mixes.', 'फेंटनी फेंटती और मिलाती है।'),
          scene: picture(d => {
            glyph(d, WHISK, { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('Which tool is this?', 'यह कौन-सा औजार है?'),
          options: [bi('Grater', 'कद्दूकस'), bi('Measuring cup', 'मापने वाला कप'), bi('Scale', 'तराजू')],
          answer: 0,
          why: bi('A grater is used to grate carrot or coconut.', 'कद्दूकस से गाजर या नारियल कसा जाता है।'),
          scene: picture(d => {
            glyph(d, GRATER, { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('About how much does one cup hold?', 'एक कप में लगभग कितना तरल आता है?'),
          options: [bi(`${MEASURES.cup} ml`, `${MEASURES.cup} मिली`), bi(`${MEASURES.teaspoon} ml`, `${MEASURES.teaspoon} मिली`), bi(`${MEASURES.tablespoon} ml`, `${MEASURES.tablespoon} मिली`)],
          answer: 0,
          why: bi(`A cup holds about ${MEASURES.cup} ml.`, `एक कप में लगभग ${MEASURES.cup} मिली आता है।`),
          scene: picture(d => {
            glyph(d, MEASURECUP, { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('How many cups of water go into buttermilk?', 'छाछ में कितने कप पानी लगता है?'),
          options: [bi(`${BUTTERMILK.waterCups}`, `${BUTTERMILK.waterCups}`), bi('8', '8'), bi('1', '1')],
          answer: 0,
          why: bi(`The recipe uses ${BUTTERMILK.curdCups} cups curd and ${BUTTERMILK.waterCups} cups water.`, `विधि में ${BUTTERMILK.curdCups} कप दही और ${BUTTERMILK.waterCups} कप पानी है।`),
        },
        {
          question: bi('How many lemons go into 4 cups of water for lemonade?', '4 कप पानी वाले नींबू पानी में कितने नींबू लगते हैं?'),
          options: [bi(`${LEMONADE.lemons}`, `${LEMONADE.lemons}`), bi('1', '1'), bi('20', '20')],
          answer: 0,
          why: bi(`The recipe uses ${LEMONADE.lemons} lemons for ${LEMONADE.waterCups} cups of water.`, `विधि में ${LEMONADE.waterCups} कप पानी के लिए ${LEMONADE.lemons} नींबू हैं।`),
        },
        {
          question: bi('At least how long do sprouts take to come out?', 'अंकुर निकलने में कम से कम कितना समय लगता है?'),
          options: [bi(`${SPROUT_HOURS} hours`, `${SPROUT_HOURS} घंटे`), bi('1 hour', '1 घंटा'), bi('1 week', '1 सप्ताह')],
          answer: 0,
          why: bi(`The book says at least ${SPROUT_HOURS} hours.`, `पुस्तक के अनुसार कम से कम ${SPROUT_HOURS} घंटे।`),
        },
        {
          question: bi('What can you weigh on this?', 'इस पर क्या तौलते हैं?'),
          options: [bi('Ingredients', 'सामग्री'), bi('Time', 'समय'), bi('Music', 'संगीत')],
          answer: 0,
          why: bi('A kitchen scale weighs ingredients in grams.', 'रसोई का तराजू सामग्री को ग्राम में तौलता है।'),
          scene: picture(d => {
            glyph(d, SCALE, { at: [160, 110], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'vocational-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: kitchen', 'सही या गलत: रसोई'),
      rounds: [
        { statement: bi('We can make tasty food without fire.', 'हम बिना आग के भी स्वादिष्ट भोजन बना सकते हैं।'), isTrue: true, why: bi('Salads, drinks and chaat need no fire.', 'सलाद, पेय और चाट बिना आग के बनते हैं।') },
        { statement: bi('Raw vegetables keep most of their nutrition.', 'कच्ची सब्जियाँ अपना अधिकतम पोषण बनाए रखती हैं।'), isTrue: true, why: bi('Heat does not touch them.', 'वे ऊष्मा के संपर्क में नहीं आतीं।') },
        { statement: bi('We eat every vegetable raw, even potatoes.', 'हम हर सब्जी कच्ची खा सकते हैं, आलू भी।'), isTrue: false, why: bi('Only vegetables that need no cooking are eaten raw.', 'केवल वही सब्जियाँ कच्ची खाई जाती हैं जिन्हें पकाने की आवश्यकता नहीं।') },
        { statement: bi('Wash your hands before and after eating.', 'भोजन से पहले और बाद में हाथ धोओ।'), isTrue: true, why: bi('Clean hands keep food safe.', 'साफ हाथ भोजन को सुरक्षित रखते हैं।') },
        { statement: bi('Leave spilt water on the floor.', 'गिरे हुए पानी को फर्श पर पड़ा रहने दो।'), isTrue: false, why: bi('Wipe it so no one slips.', 'उसे पोंछ दो ताकि कोई फिसले नहीं।') },
        { statement: bi('Read the whole recipe before you start.', 'शुरू करने से पहले पूरी विधि पढ़ो।'), isTrue: true, why: bi('This way you know all steps and ingredients.', 'इससे सभी चरण और सामग्री पता रहती है।') },
        { statement: bi('Lemon juice makes cut fruit change colour faster.', 'नींबू का रस कटे फल का रंग जल्दी बदलता है।'), isTrue: false, why: bi('It stops the colour from changing.', 'वह रंग बदलने से रोकता है।') },
      ],
    },
    {
      id: 'vocational-ch6-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: orderPrompt,
          items: [bi('Put curd, water, cumin and salt in a bowl', 'कटोरे में दही, पानी, जीरा और नमक डालो'), bi('Whisk until smooth', 'चिकना होने तक फेंटो'), bi('Pour into a glass', 'गिलास में डालो'), bi('Add mint leaves', 'पुदीने के पत्ते सजाओ')],
          why: bi('Mix first, then serve and decorate.', 'पहले मिलाओ, फिर परोसो और सजाओ।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Soak the beans overnight', 'फलियाँ रात भर भिगोओ'), bi('Put them on wet muslin cloth', 'गीले मलमल पर रखो'), bi('Cover lightly with a lid', 'हल्के से ढक्कन से ढको'), bi('Wait for the sprouts', 'अंकुरों की प्रतीक्षा करो')],
          why: bi('Soaking comes first.', 'सबसे पहले भिगोना होता है।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Soak kokum petals', 'कोकम की पंखुड़ियाँ भिगोओ'), bi('Strain the water', 'पानी छानो'), bi('Add sugar or honey', 'चीनी या शहद डालो'), bi('Stir until it melts', 'घुलने तक हिलाओ')],
          why: bi('You soak, then strain, then sweeten.', 'भिगोओ, छानो, फिर मीठा करो।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Read the recipe', 'विधि पढ़ो'), bi('Check the ingredients', 'सामग्री जाँचो'), bi('Gather tools', 'औजार इकट्ठे करो'), bi('Follow the steps', 'चरणों का पालन करो')],
          why: bi('Prepare before you cook.', 'बनाने से पहले तैयारी करो।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Wash the vegetables', 'सब्जियाँ धोओ'), bi('Cut into small pieces', 'छोटे टुकड़े करो'), bi('Make the dressing', 'ड्रेसिंग बनाओ'), bi('Mix everything in a bowl', 'सब कुछ कटोरे में मिलाओ')],
          why: bi('Wash first, then cut and mix.', 'पहले धोओ, फिर काटो और मिलाओ।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Hang curd in muslin', 'दही को मलमल में रखो'), bi('Let extra water drip out', 'अतिरिक्त पानी निकलने दो'), bi('Mix in sugar and cardamom', 'चीनी और इलायची मिलाओ'), bi('Serve', 'परोसो')],
          why: bi('The curd becomes thick before it is sweetened.', 'मीठा करने से पहले दही गाढ़ा हो जाता है।'),
        },
      ],
    },
    {
      id: 'vocational-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each tool with its job.', 'हर औजार को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Measuring cup', 'मापने वाला कप'), right: bi('Measures liquid', 'तरल नापता है') },
            { left: bi('Grater', 'कद्दूकस'), right: bi('Grates carrot, coconut', 'गाजर, नारियल कसता है') },
            { left: bi('Peeler', 'छिलनी'), right: bi('Peels vegetables', 'सब्जी छीलती है') },
            { left: bi('Whisk', 'फेंटनी'), right: bi('Beats curd smooth', 'दही फेंटती है') },
          ],
        },
        {
          prompt: bi('Match each measure with its amount.', 'हर माप को उसकी मात्रा से मिलाओ।'),
          pairs: [
            { left: bi('Spoon', 'चम्मच'), right: bi(`About ${MEASURES.teaspoon} ml`, `लगभग ${MEASURES.teaspoon} मिली`) },
            { left: bi('Big spoon', 'बड़ा चम्मच'), right: bi(`About ${MEASURES.tablespoon} ml`, `लगभग ${MEASURES.tablespoon} मिली`) },
            { left: bi('Cup', 'कप'), right: bi(`About ${MEASURES.cup} ml`, `लगभग ${MEASURES.cup} मिली`) },
          ],
        },
        {
          prompt: bi('Match each new method with an example.', 'हर नई विधि को उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Mixing', 'मिश्रण'), right: bi('Mixing a salad', 'सलाद मिलाना') },
            { left: bi('Spreading', 'फैलाना'), right: bi('Butter on bread', 'ब्रेड पर मक्खन लगाना') },
            { left: bi('Assembling', 'संयोजन'), right: bi('Putting bhel puri together', 'भेल पूरी की सामग्री रखना') },
          ],
        },
        {
          prompt: bi('Match each item with how to store it.', 'हर वस्तु को उसके भंडारण से मिलाओ।'),
          pairs: [
            { left: bi('Grains and pulses', 'अनाज और फलियाँ'), right: bi('Air-tight box', 'वायु-रोधक डिब्बा') },
            { left: bi('Spices', 'मसाले'), right: bi('Away from heat and light', 'गर्मी और रोशनी से दूर') },
            { left: bi('Many boxes', 'कई डिब्बे'), right: bi('Label them', 'नाम लिखो') },
          ],
        },
        {
          prompt: bi('Match each drink with its special step.', 'हर पेय को उसके विशेष चरण से मिलाओ।'),
          pairs: [
            { left: bi('Buttermilk', 'छाछ'), right: bi('Whisk the curd', 'दही फेंटना') },
            { left: bi('Kokum sharbat', 'कोकम शर्बत'), right: bi('Soak petals', 'पंखुड़ियाँ भिगोना') },
            { left: bi('Lemonade', 'नींबू पानी'), right: bi('Squeeze lemons', 'नींबू निचोड़ना') },
            { left: bi('Jaljeera', 'जलजीरा'), right: bi('Add jaljeera powder', 'जलजीरा पाउडर डालना') },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'बाँटो'),
      rounds: [
        {
          prompt: bi('Needs fire or no fire?', 'आग चाहिए या नहीं?'),
          bins: [bi('Needs heat', 'ऊष्मा चाहिए'), bi('No fire needed', 'बिना आग')],
          items: [
            { text: bi('Boiling', 'उबालना'), bin: 0 },
            { text: bi('Frying', 'तलना'), bin: 0 },
            { text: bi('Fruit chaat', 'फलों की चाट'), bin: 1 },
            { text: bi('Buttermilk', 'छाछ'), bin: 1 },
            { text: bi('Sprouts salad', 'अंकुरित चाट'), bin: 1 },
          ],
          why: bi('This project makes dishes without heat.', 'इस परियोजना में व्यंजन बिना ऊष्मा के बनते हैं।'),
        },
        {
          prompt: bi('Wet or dry waste?', 'गीला या सूखा कचरा?'),
          bins: [bi('Wet waste', 'गीला कचरा'), bi('Dry waste', 'सूखा कचरा')],
          items: [
            { text: bi('Vegetable peels', 'सब्जी के छिलके'), bin: 0 },
            { text: bi('Leftover food', 'बचा हुआ भोजन'), bin: 0 },
            { text: bi('Clean paper', 'साफ कागज'), bin: 1 },
            { text: bi('Empty bottle', 'खाली बोतल'), bin: 1 },
            { text: bi('Paper packing', 'कागज की पैकेजिंग'), bin: 1 },
          ],
          why: bi('Wet waste can become compost.', 'गीले कचरे से खाद बन सकती है।'),
        },
        {
          prompt: bi('Kitchen safety: do or do not.', 'रसोई की सुरक्षा: करें या ना करें।'),
          bins: [bi('Do', 'करें'), bi('Do not', 'ना करें')],
          items: [
            { text: bi('Wash hands with soap', 'साबुन से हाथ धोना'), bin: 0 },
            { text: bi('Wipe spills at once', 'गिरा पानी तुरंत पोंछना'), bin: 0 },
            { text: bi('Cut on a chopping board', 'कर्तन पट्ट पर काटना'), bin: 0 },
            { text: bi('Hurry with sharp tools', 'नुकीले औजारों के साथ जल्दबाजी'), bin: 1 },
            { text: bi('Leave water on the floor', 'फर्श पर पानी छोड़ना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Standard or non-standard measure?', 'मानक या गैर-मानक माप?'),
          bins: [bi('Standard', 'मानक'), bi('Non-standard', 'गैर-मानक')],
          items: [
            { text: bi('10 grams of flour', '10 ग्राम आटा'), bin: 0 },
            { text: bi('250 ml cup', '250 मिली कप'), bin: 0 },
            { text: bi('A pinch of sugar', 'एक चुटकी चीनी'), bin: 1 },
            { text: bi('A handful of nuts', 'एक मुट्ठी मेवे'), bin: 1 },
          ],
          why: bi('A standard measure is the same for everyone.', 'मानक माप सबके लिए समान होता है।'),
        },
        {
          prompt: bi('Raw dishes or drinks?', 'व्यंजन या पेय?'),
          bins: [bi('Drink', 'पेय'), bi('Dish', 'व्यंजन')],
          items: [
            { text: bi('Jaljeera', 'जलजीरा'), bin: 0 },
            { text: bi('Lemonade', 'नींबू पानी'), bin: 0 },
            { text: bi('Kokum sharbat', 'कोकम शर्बत'), bin: 0 },
            { text: bi('Bhel puri', 'भेल पूरी'), bin: 1 },
            { text: bi('Cucumber raita', 'खीरे का रायता'), bin: 1 },
            { text: bi('Shrikhand', 'श्रीखंड'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A recipe has a list of ___ and steps.', 'व्यंजन विधि में ___ की सूची और चरण होते हैं।'),
          options: [bi('ingredients', 'सामग्री'), bi('songs', 'गीत')],
          answer: 0,
          why: bi('Ingredients and steps make a recipe.', 'सामग्री और चरण मिलकर विधि बनाते हैं।'),
        },
        {
          sentence: bi('Kokum petals are soaked for ___ hours.', 'कोकम की पंखुड़ियाँ ___ घंटे भिगोई जाती हैं।'),
          options: [bi(`${KOKUM.soakHoursFrom} to ${KOKUM.soakHoursTo}`, `${KOKUM.soakHoursFrom}-${KOKUM.soakHoursTo}`), bi('20 to 30', '20-30')],
          answer: 0,
          why: bi('Soak for 2 to 3 hours.', '2-3 घंटे भिगोओ।'),
        },
        {
          sentence: bi('Wet waste can be made into ___.', 'गीले कचरे से ___ बन सकती है।'),
          options: [bi('compost', 'खाद'), bi('plastic', 'प्लास्टिक')],
          answer: 0,
          why: bi('Compost gives rich soil to the garden.', 'खाद बगीचे को पोषक मिट्टी देती है।'),
        },
        {
          sentence: bi('Keep grains and pulses in ___ boxes.', 'अनाज और फलियाँ ___ डिब्बों में रखो।'),
          options: [bi('air-tight', 'वायु-रोधक'), bi('open', 'खुले')],
          answer: 0,
          why: bi('Air-tight boxes keep out insects and damp.', 'वायु-रोधक डिब्बे कीटों और नमी से बचाते हैं।'),
        },
        {
          sentence: bi('Cut food on a ___.', 'भोजन को ___ पर काटो।'),
          options: [bi('chopping board', 'कर्तन पट्ट'), bi('plate of water', 'पानी की थाली')],
          answer: 0,
          why: bi('A chopping board makes cutting safer.', 'कर्तन पट्ट से काटना सुरक्षित होता है।'),
        },
        {
          sentence: bi('A bar code holds information that ___ can read.', 'बार कोड में ऐसी जानकारी होती है जिसे ___ पढ़ सकती हैं।'),
          options: [bi('machines', 'मशीनें'), bi('plants', 'पौधे')],
          answer: 0,
          why: bi('An app such as Google Lens can read it.', 'गूगल लेंस जैसा ऐप उसे पढ़ सकता है।'),
        },
      ],
    },
  ],
};
