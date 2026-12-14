/**
 * Chapter games for Class 6 Science, chapter 9: Methods of Separation in Everyday Life (दैनिक जीवन में पृथक्करण विधियाँ).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch9-`.
 * Test: __tests__/chapterGames/class6/science/ch9.test.ts.
 * Facts come from the book (fhcu109.pdf): hand picking, threshing, winnowing, sieving, evaporation, sedimentation,
 * decantation, filtration, churning and magnetic separation.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { conicalFlask, funnel, label, sieve, soop } from '@/lineart/gen/science/ch7-9-lab';

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 9,
  topicId: 'class6.science.9',
  games: [
    {
      id: 'science-ch9-methods-quiz',
      kind: 'quiz',
      title: bi('Separation quiz', 'पृथक्करण प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Malli takes pepper out of the pulao by hand. What is this method?', 'मल्ली पुलाव से काली मिर्च हाथ से निकालता है। यह कौन-सी विधि है?'),
          options: [bi('Hand picking', 'हस्त चयन'), bi('Winnowing', 'ओसाई'), bi('Filtration', 'निस्यंदन')],
          answer: 0,
          why: bi('Picking things out by hand is hand picking.', 'हाथ से चुनकर अलग करना हस्त चयन है।'),
        },
        {
          question: bi('Farmers beat sheaves of wheat on a log. What is this called?', 'किसान गेहूँ के पूलों को लट्ठे पर पीटते हैं। इसे क्या कहते हैं?'),
          options: [bi('Threshing', 'थ्रेशिंग'), bi('Sieving', 'छानना'), bi('Churning', 'मथना')],
          answer: 0,
          why: bi('Beating sheaves to get the grain out is threshing.', 'पूलों को पीटकर दाने अलग करना थ्रेशिंग है।'),
        },
        {
          question: bi('Wind blows away light husk from heavy grain. This is...', 'पवन हल्के भूसे को भारी अनाज से अलग उड़ा देती है। यह है...'),
          options: [bi('Winnowing', 'ओसाई'), bi('Threshing', 'थ्रेशिंग'), bi('Decantation', 'निस्तारण')],
          answer: 0,
          why: bi('Using wind to separate light and heavy parts is winnowing.', 'पवन से हल्के और भारी भाग अलग करना ओसाई है।'),
          scene: picture(d => {
            soop(d, [150, 130], 60);
            label(d, [160, 60], bi('wind', 'वायु'), { size: 16 });
            d.line([110, 80], [250, 80], { stroke: 3, dash: true });
            d.path([[240, 72], [252, 80], [240, 88]], { stroke: 3 });
          }),
        },
        {
          question: bi('Which method separates flour from bran?', 'आटे से चोकर किस विधि से अलग होता है?'),
          options: [bi('Sieving', 'छानना'), bi('Evaporation', 'वाष्पीकरण'), bi('Magnetic separation', 'चुंबकीय पृथक्करण')],
          answer: 0,
          why: bi('Fine flour passes through the holes; bran stays.', 'बारीक आटा छिद्रों से निकल जाता है; चोकर रुक जाता है।'),
          scene: picture(d => {
            sieve(d, 160, 110, 120);
            label(d, [160, 190], bi('sieve', 'चालनी'), { size: 16 });
          }),
        },
        {
          question: bi('How is salt got from sea water?', 'समुद्री जल से नमक कैसे प्राप्त होता है?'),
          options: [bi('Evaporation of the water', 'जल के वाष्पीकरण से'), bi('Hand picking', 'हस्त चयन से'), bi('Winnowing', 'ओसाई से')],
          answer: 0,
          why: bi('The water evaporates in sun and wind and salt is left.', 'धूप और वायु में जल वाष्पित हो जाता है और नमक बचता है।'),
        },
        {
          question: bi('How do we get butter from curd?', 'दही से मक्खन कैसे मिलता है?'),
          options: [bi('Churning', 'मथना'), bi('Filtration', 'निस्यंदन'), bi('Sedimentation', 'अवसादन')],
          answer: 0,
          why: bi('Churning makes the light butter float on the buttermilk.', 'मथने पर हल्का मक्खन छाछ के ऊपर तैरता है।'),
        },
        {
          question: bi('Which method takes iron nails out of sawdust?', 'बुरादे से लोहे की कीलें किस विधि से निकलती हैं?'),
          options: [bi('Magnetic separation', 'चुंबकीय पृथक्करण'), bi('Sieving', 'छानना'), bi('Evaporation', 'वाष्पीकरण')],
          answer: 0,
          why: bi('A magnet pulls iron, not wood.', 'चुंबक लोहे को खींचता है, लकड़ी को नहीं।'),
          scene: picture(d => {
            thing(d, 'magnet', { at: [160, 90], size: 32 });
            label(d, [160, 190], bi('nails + sawdust', 'कीलें + बुरादा'), { size: 16 });
          }),
        },
        {
          question: bi('Which method gives clear water from muddy water?', 'मटमैले जल से स्वच्छ जल किस विधि से मिलता है?'),
          options: [bi('Filtration with filter paper', 'फिल्टर-पत्र से निस्यंदन'), bi('Threshing', 'थ्रेशिंग'), bi('Churning', 'मथना')],
          answer: 0,
          why: bi('The paper keeps the mud and lets clear water pass.', 'पत्र मिट्टी रोक लेता है और स्वच्छ जल निकलने देता है।'),
          scene: picture(d => {
            conicalFlask(d, 160, 200, 70, 64);
            funnel(d, 160, 130, 60);
          }),
        },
      ],
    },
    {
      id: 'science-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: separation', 'सही या गलत: पृथक्करण'),
      rounds: [
        { statement: bi('Hand picking is useful when the part to remove is small in amount.', 'हस्त चयन तब उपयोगी है जब हटाने वाला भाग कम मात्रा में हो।'), isTrue: true, why: bi('A little can be picked up easily.', 'थोड़ा भाग आसानी से उठाया जा सकता है।') },
        { statement: bi('In winnowing the heavy grain is blown farther than the husk.', 'ओसाई में भारी अनाज भूसे से अधिक दूर उड़ता है।'), isTrue: false, why: bi('The light husk goes farther.', 'हल्का भूसा अधिक दूर जाता है।') },
        { statement: bi('Sieving works when the pieces differ in size.', 'कणों का आकार भिन्न हो तो छानना काम करता है।'), isTrue: true, why: bi('Small pieces pass; big pieces stay.', 'छोटे कण निकलते हैं; बड़े रुकते हैं।') },
        { statement: bi('Butter sinks to the bottom when curd is churned.', 'दही मथने पर मक्खन तली में बैठ जाता है।'), isTrue: false, why: bi('Butter is light, so it floats.', 'मक्खन हल्का है, इसलिए तैरता है।') },
        { statement: bi('Decantation means tilting the vessel and pouring off the liquid.', 'निस्तारण का अर्थ है बर्तन तिरछा कर द्रव निकालना।'), isTrue: true, why: bi('The settled part stays behind.', 'जमा हुआ भाग पीछे रह जाता है।') },
        { statement: bi('A sieve with holes bigger than the pieces will separate them.', 'पदार्थ से बड़े छिद्रों वाली चालनी उन्हें अलग कर देगी।'), isTrue: false, why: bi('Everything would fall through.', 'सब कुछ नीचे गिर जाएगा।') },
        { statement: bi('A magnet can separate iron nails from wood sawdust.', 'चुंबक लकड़ी के बुरादे से लोहे की कीलें अलग कर सकता है।'), isTrue: true, why: bi('Iron is magnetic; wood is not.', 'लोहा चुंबकीय है; लकड़ी नहीं।') },
        { statement: bi('When salt solution is heated, the salt goes away as vapour.', 'नमक का विलयन गरम करने पर नमक वाष्प बनकर उड़ जाता है।'), isTrue: false, why: bi('Only the water evaporates; the salt stays.', 'केवल जल वाष्पित होता है; नमक रह जाता है।') },
      ],
    },
    {
      id: 'science-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Separating light and heavy parts with wind is called ___.', 'पवन से हल्के और भारी भाग अलग करना ___ कहलाता है।'), options: [bi('winnowing', 'ओसाई'), bi('threshing', 'थ्रेशिंग')], answer: 0, why: bi('Winnowing uses the wind.', 'ओसाई में पवन का उपयोग होता है।') },
        { sentence: bi('We get salt from a salt solution by ___.', 'नमक के विलयन से नमक ___ द्वारा मिलता है।'), options: [bi('evaporation', 'वाष्पीकरण'), bi('filtration', 'निस्यंदन')], answer: 0, why: bi('The water goes and the salt stays.', 'जल उड़ जाता है और नमक रह जाता है।') },
        { sentence: bi('Heavy insoluble parts settling at the bottom is called ___.', 'भारी अघुलनशील भाग का तली में जमना ___ कहलाता है।'), options: [bi('sedimentation', 'अवसादन'), bi('decantation', 'निस्तारण'), bi('churning', 'मथना')], answer: 0, why: bi('Tea leaves settle at the bottom.', 'चाय की पत्तियाँ तली में जमा हो जाती हैं।') },
        { sentence: bi('Tilting the vessel to pour off the liquid is called ___.', 'बर्तन तिरछा कर द्रव निकालना ___ कहलाता है।'), options: [bi('decantation', 'निस्तारण'), bi('sedimentation', 'अवसादन')], answer: 0, why: bi('The leaves stay in the pot.', 'पत्तियाँ बर्तन में रह जाती हैं।') },
        { sentence: bi('The clear water that passes through the filter paper is the ___.', 'फिल्टर-पत्र से निकला स्वच्छ जल ___ है।'), options: [bi('filtrate', 'निस्यंद'), bi('residue', 'अवशेष')], answer: 0, why: bi('The mud left on the paper is the residue.', 'पत्र पर बची मिट्टी अवशेष है।') },
        { sentence: bi('The choice of a filter depends on the ___ of the particles.', 'निस्यंदक का चुनाव कणों के ___ पर निर्भर करता है।'), options: [bi('size', 'आकार'), bi('name', 'नाम')], answer: 0, why: bi('Smaller particles need finer holes.', 'छोटे कणों के लिए बारीक छिद्र चाहिए।') },
      ],
    },
    {
      id: 'science-ch9-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Filter muddy water.', 'मटमैले जल को निस्यंदित करो।'),
          items: [bi('Fold the filter paper into a cone', 'फिल्टर-पत्र को मोड़कर शंकु बनाओ'), bi('Put the cone in a funnel', 'शंकु को कीप में रखो'), bi('Put the funnel on a flask', 'कीप को फ्लास्क पर रखो'), bi('Pour in the muddy water', 'मटमैला जल डालो'), bi('Collect the clear water', 'स्वच्छ जल एकत्र करो')],
          why: bi('We set up first, then pour.', 'पहले व्यवस्था करते हैं, फिर जल डालते हैं।'),
        },
        {
          prompt: bi('Get salt back from a solution.', 'विलयन से नमक वापस पाओ।'),
          items: [bi('Dissolve salt in water', 'जल में नमक घोलो'), bi('Heat the solution in a dish', 'विलयन को डिश में गरम करो'), bi('The water boils away', 'जल उबलकर उड़ जाता है'), bi('Let the dish cool', 'डिश को ठंडा होने दो'), bi('Salt is left in the dish', 'डिश में नमक बचता है')],
          why: bi('Salt is left after the water is gone.', 'जल उड़ने के बाद नमक बचता है।'),
        },
        {
          prompt: bi('From the wheat field to clean grain.', 'खेत के गेहूँ से साफ अनाज तक।'),
          items: [bi('Cut and bundle the wheat', 'गेहूँ काटकर पूले बाँधो'), bi('Beat the sheaves on a log', 'पूलों को लट्ठे पर पीटो'), bi('Shake the soop in the wind', 'सूप को हवा में हिलाओ'), bi('Heavy grain falls close by', 'भारी अनाज पास गिरता है')],
          why: bi('Threshing comes first, then winnowing.', 'पहले थ्रेशिंग, फिर ओसाई होती है।'),
        },
        {
          prompt: bi('Tea without leaves in the cup.', 'कप में बिना पत्तियों की चाय।'),
          items: [bi('Make the tea', 'चाय बनाओ'), bi('Leave the pot still', 'बर्तन को स्थिर छोड़ो'), bi('The leaves settle at the bottom', 'पत्तियाँ तली में बैठती हैं'), bi('Tilt the pot and pour slowly', 'बर्तन तिरछा कर धीरे उड़ेलो')],
          why: bi('Sedimentation comes first, then decantation.', 'पहले अवसादन, फिर निस्तारण होता है।'),
        },
        {
          prompt: bi('Salt from sea water.', 'समुद्री जल से नमक।'),
          items: [bi('Keep sea water in shallow pits', 'समुद्री जल उथले गड्ढों में रखो'), bi('Sun and wind act on it', 'धूप और वायु उस पर पड़ती हैं'), bi('The water evaporates', 'जल वाष्पित हो जाता है'), bi('Solid salt is left', 'ठोस नमक बचता है'), bi('Purify it for common salt', 'शोधन से साधारण नमक पाओ')],
          why: bi('This is how salt is made at the sea.', 'समुद्र के पास नमक इसी प्रकार बनता है।'),
        },
      ],
    },
    {
      id: 'science-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each method with what it does.', 'हर विधि को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Hand picking', 'हस्त चयन'), right: bi('Pick out by hand', 'हाथ से चुनना') },
            { left: bi('Threshing', 'थ्रेशिंग'), right: bi('Beat sheaves', 'पूलों को पीटना') },
            { left: bi('Winnowing', 'ओसाई'), right: bi('Use wind', 'पवन का उपयोग') },
            { left: bi('Sieving', 'छानना'), right: bi('Separate by size', 'आकार के आधार पर अलग') },
          ],
        },
        {
          prompt: bi('Match each mixture with its method.', 'हर मिश्रण को उसकी विधि से मिलाओ।'),
          pairs: [
            { left: bi('Dal and small stones', 'दाल और छोटे कंकड़'), right: bi('Hand picking', 'हस्त चयन') },
            { left: bi('Flour and bran', 'आटा और चोकर'), right: bi('Sieving', 'छानना') },
            { left: bi('Nails and sawdust', 'कीलें और बुरादा'), right: bi('Magnetic separation', 'चुंबकीय पृथक्करण') },
            { left: bi('Muddy water', 'मटमैला जल'), right: bi('Filtration', 'निस्यंदन') },
            { left: bi('Oil and water', 'तेल और जल'), right: bi('Decantation', 'निस्तारण') },
          ],
        },
        {
          prompt: bi('Match each tool with its work.', 'हर उपकरण को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Soop', 'सूप'), right: bi('Winnowing', 'ओसाई') },
            { left: bi('Sieve (chalni)', 'चालनी'), right: bi('Sieving', 'छानना') },
            { left: bi('Churner (mathni)', 'मथनी'), right: bi('Churning curd', 'दही मथना') },
            { left: bi('Magnet', 'चुंबक'), right: bi('Pulling out iron', 'लोहा खींचना') },
            { left: bi('Funnel and filter paper', 'कीप और फिल्टर-पत्र'), right: bi('Filtration', 'निस्यंदन') },
          ],
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Sedimentation', 'अवसादन'), right: bi('Heavy part settles down', 'भारी भाग तली में बैठना') },
            { left: bi('Decantation', 'निस्तारण'), right: bi('Pour off the liquid', 'द्रव उड़ेलकर निकालना') },
            { left: bi('Evaporation', 'वाष्पीकरण'), right: bi('Liquid turns to vapour', 'द्रव का वाष्प बनना') },
            { left: bi('Mixture', 'मिश्रण'), right: bi('Two or more things together', 'दो या अधिक पदार्थ मिले') },
          ],
        },
        {
          prompt: bi('Match each item with its fact.', 'हर वस्तु को उसके तथ्य से मिलाओ।'),
          pairs: [
            { left: bi('Filter paper', 'फिल्टर-पत्र'), right: bi('Very tiny holes', 'अत्यंत सूक्ष्म छिद्र') },
            { left: bi('Cloth', 'कपड़ा'), right: bi('Tiny holes between threads', 'धागों के बीच छोटे छिद्र') },
            { left: bi('Soop', 'सूप'), right: bi('Made of bamboo', 'बाँस से निर्मित') },
            { left: bi('Butter', 'मक्खन'), right: bi('Floats on buttermilk', 'छाछ पर तैरता है') },
          ],
        },
      ],
    },
    {
      id: 'science-ch9-sort',
      kind: 'sort',
      title: bi('Sort the examples', 'उदाहरणों को बाँटो'),
      rounds: [
        {
          prompt: bi('What is mixed with what?', 'क्या किसके साथ मिला है?'),
          bins: [bi('Solid and solid', 'ठोस और ठोस'), bi('Solid and liquid', 'ठोस और द्रव')],
          items: [
            { text: bi('Dal and stones', 'दाल और कंकड़'), bin: 0 },
            { text: bi('Flour and bran', 'आटा और चोकर'), bin: 0 },
            { text: bi('Nails and sawdust', 'कीलें और बुरादा'), bin: 0 },
            { text: bi('Muddy water', 'मटमैला जल'), bin: 1 },
            { text: bi('Salt in water', 'जल में नमक'), bin: 1 },
            { text: bi('Tea and tea leaves', 'चाय और चाय की पत्तियाँ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which method does each situation show?', 'हर स्थिति कौन-सी विधि दिखाती है?'),
          bins: [bi('Winnowing', 'ओसाई'), bi('Sieving', 'छानना'), bi('Magnetic separation', 'चुंबकीय पृथक्करण')],
          items: [
            { text: bi('Soop shaken in the wind', 'हवा में सूप हिलाना'), bin: 0 },
            { text: bi('Husk blown far away', 'भूसे का दूर उड़ना'), bin: 0 },
            { text: bi('Flour falls through holes', 'आटा छिद्रों से गिरना'), bin: 1 },
            { text: bi('Bran stays on top', 'चोकर ऊपर रुकना'), bin: 1 },
            { text: bi('Nails stick to a magnet', 'कीलों का चुंबक से चिपकना'), bin: 2 },
            { text: bi('Crane lifts scrap iron', 'क्रेन का लोहा उठाना'), bin: 2 },
          ],
        },
        {
          prompt: bi('Which method does each situation show?', 'हर स्थिति कौन-सी विधि दिखाती है?'),
          bins: [bi('Filtration', 'निस्यंदन'), bi('Decantation', 'निस्तारण'), bi('Evaporation', 'वाष्पीकरण')],
          items: [
            { text: bi('Tea poured through a strainer', 'चाय को चालनी से छानना'), bin: 0 },
            { text: bi('Muddy water through filter paper', 'मटमैला जल फिल्टर-पत्र से'), bin: 0 },
            { text: bi('Tilt the pot and pour tea', 'बर्तन तिरछा कर चाय उड़ेलना'), bin: 1 },
            { text: bi('Oil poured off the water', 'जल से तेल उड़ेलना'), bin: 1 },
            { text: bi('Sea water dries in pits', 'समुद्री जल गड्ढों में सूखना'), bin: 2 },
            { text: bi('Water boils away from the dish', 'डिश का जल उबलकर उड़ना'), bin: 2 },
          ],
        },
        {
          prompt: bi('Does it pass through the sieve or stay on it?', 'वह चालनी से निकलता है या उस पर रुकता है?'),
          bins: [bi('Passes through', 'निकल जाता है'), bi('Stays on the sieve', 'चालनी पर रुकता है')],
          items: [
            { text: bi('Fine flour', 'बारीक आटा'), bin: 0 },
            { text: bi('Tea liquid', 'चाय का द्रव'), bin: 0 },
            { text: bi('Bran', 'चोकर'), bin: 1 },
            { text: bi('Small stones in flour', 'आटे में छोटे कंकड़'), bin: 1 },
            { text: bi('Tea leaves in a strainer', 'चालनी में चाय की पत्तियाँ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Why do we separate?', 'हम पृथक क्यों करते हैं?'),
          bins: [bi('Remove a useless part', 'अनुपयोगी भाग हटाना'), bi('Get two useful parts', 'दो उपयोगी भाग पाना')],
          items: [
            { text: bi('Small stones from dal', 'दाल से छोटे कंकड़'), bin: 0 },
            { text: bi('Tea leaves from tea', 'चाय से पत्तियाँ'), bin: 0 },
            { text: bi('Bran from flour', 'आटे से चोकर'), bin: 0 },
            { text: bi('Butter from curd', 'दही से मक्खन'), bin: 1 },
            { text: bi('Salt and water from salt water', 'नमकीन जल से नमक और जल'), bin: 1 },
          ],
          why: bi('Butter and buttermilk are both used; stones are not.', 'मक्खन और छाछ दोनों काम आते हैं; कंकड़ नहीं।'),
        },
      ],
    },
  ],
};
