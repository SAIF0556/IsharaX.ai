/**
 * Chapter games for Class 3 Arts, chapter 2: Plants in Art (कला एवं पेड़-पौधे). Book: Bansuri – I, cebu102.pdf / chbu102.pdf.
 * Game ids start with `c3-arts-ch2-`. Test: __tests__/chapterGames/class3/arts/ch2.test.ts.
 * The games test what to look for on a nature walk, natural colours, the jali and how to make one, picture stories
 * and plant designs (fallen petals, never plucked ones).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { flower, jaliWindow, leaf, mortar } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { drawFood, JALI_STEPS, JUICY, paperJali } from '@/lineart/lessons/class3/arts/ch2';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 2,
  topicId: 'class3.arts.2',
  games: [
    {
      id: 'c3-arts-ch2-plants-quiz',
      kind: 'quiz',
      title: bi('Plants in art quiz', 'कला एवं पेड़-पौधे: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this carved window grill called?', 'नक्काशी वाली इस खिड़की की ग्रिल को क्या कहते हैं?'),
          options: [bi('Jali', 'जाली'), bi('Rangoli', 'रंगोली'), bi('Toran', 'तोरण')],
          answer: 0,
          why: bi('A grill with a carved pattern of holes is a jali.', 'छेदों के नक्काशीदार पैटर्न वाली ग्रिल जाली है।'),
          scene: picture(d => jaliWindow(d, 100, 220, 100, 200)),
        },
        {
          question: bi('This fruit makes your tongue purple. What is it?', 'यह फल जीभ को बैंगनी कर देता है। यह क्या है?'),
          options: [JUICY[2].food, JUICY[1].food, JUICY[0].food],
          answer: 1,
          why: bi('Jamun is a small purple fruit.', 'जामुन छोटा बैंगनी फल है।'),
          scene: picture(d => drawFood.jamun(d, [160, 120], 40, 0)),
        },
        {
          question: bi('What do we use this for when making natural colours?', 'प्राकृतिक रंग बनाते समय इसका क्या काम है?'),
          options: [bi('Crushing leaves', 'पत्तियाँ कुचलना'), bi('Cutting paper', 'कागज़ काटना'), bi('Drawing lines', 'रेखाएँ बनाना')],
          answer: 0,
          why: bi('We crush and pound plant parts with a little water to get colour.', 'पौधों के भाग थोड़े पानी के साथ कूटकर रंग मिलता है।'),
          scene: picture(d => glyph(d, mortar, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('You opened your folded paper. What did you make?', 'तुमने मुड़ा कागज़ खोला। तुमने क्या बनाया?'),
          options: [bi('A lantern', 'लालटेन'), bi('A paper jali', 'कागज़ की जाली'), bi('A boat', 'नाव')],
          answer: 1,
          why: bi('Cutting shapes through all the folds makes a row of holes: a jali.', 'सारे मोड़ों से आकार काटने पर छेदों की कतार बनती है: जाली।'),
          scene: picture(d => paperJali(d, 30, 290, 70, 170, 0)),
        },
        {
          question: bi('What do these lines on a leaf show?', 'पत्ती पर ये रेखाएँ क्या दिखाती हैं?'),
          options: [bi('Its veins', 'उसकी नसें'), bi('Its roots', 'उसकी जड़ें'), bi('Its seeds', 'उसके बीज')],
          answer: 0,
          why: bi('The lines on a leaf are its veins.', 'पत्ती पर की रेखाएँ उसकी नसें हैं।'),
          scene: picture(d => leaf(d, [160, 110], 44, 80)),
        },
      ],
    },
    {
      id: 'c3-arts-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: plants in art', 'सही या गलत: कला एवं पेड़-पौधे'),
      rounds: [
        {
          statement: bi('A grill is also called a jali.', 'ग्रिल को जाली भी कहते हैं।'),
          isTrue: true,
          why: bi('The book uses both words for it.', 'किताब इसके लिए दोनों शब्द इस्तेमाल करती है।'),
        },
        {
          statement: bi('We can get colours from fruits, roots, flowers and leaves.', 'फल, जड़, फूल और पत्तियों से रंग मिल सकते हैं।'),
          isTrue: true,
          why: bi('Crushing them with a little water gives natural colours.', 'उन्हें थोड़े पानी के साथ कुचलने से प्राकृतिक रंग मिलते हैं।'),
        },
        {
          statement: bi('For a greeting card, pluck fresh flowers from the plants.', 'ग्रीटिंग कार्ड के लिए पौधों से ताज़े फूल तोड़ो।'),
          isTrue: false,
          why: bi('Use petals and leaves that have fallen. Do not pluck.', 'गिरी हुई पंखुड़ियाँ और पत्तियाँ लो। तोड़ो मत।'),
        },
        {
          statement: bi('To make a paper jali, you cut each fold one by one.', 'कागज़ की जाली के लिए हर मोड़ को अलग-अलग काटते हैं।'),
          isTrue: false,
          why: bi('Keep the folds together and cut them all at once.', 'मोड़ों को साथ रखकर एक साथ काटते हैं।'),
        },
        {
          statement: bi('Jalis can have shapes from nature, like trees and leaves.', 'जालियों में पेड़ और पत्तियों जैसे प्रकृति के आकार हो सकते हैं।'),
          isTrue: true,
          why: bi('Some jalis show nature. Others show circles, stars and diamonds.', 'कुछ जालियों में प्रकृति होती है। कुछ में वृत्त, तारे और हीरे।'),
        },
        {
          statement: bi('On a nature walk you can go anywhere, even unsafe places.', 'प्रकृति भ्रमण में कहीं भी जा सकते हो, असुरक्षित जगह भी।'),
          isTrue: false,
          why: bi('Go only to a safe garden, park, field or farm.', 'केवल सुरक्षित बगीचे, पार्क, खेत में जाओ।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch2-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match the food to the colour it leaves on your tongue.', 'खाने को उस रंग से मिलाओ जो वह जीभ पर छोड़ता है।'),
          pairs: JUICY.map(j => ({ left: j.food, right: j.colour })),
          why: bi('Each food has its own juice colour.', 'हर खाने के रस का अपना रंग होता है।'),
        },
        {
          prompt: bi('Match what you look at to what you find on it.', 'जिसे देखते हो उसे उस पर मिलने वाली चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Leaf', 'पत्ती'), right: bi('Lines (veins)', 'रेखाएँ (नसें)') },
            { left: bi('Bark', 'छाल'), right: bi('A rough pattern', 'खुरदरा पैटर्न') },
            { left: bi('Flower', 'फूल'), right: bi('Petals', 'पंखुड़ियाँ') },
          ],
          why: bi('Looking closely shows lines, shapes and patterns in nature.', 'ध्यान से देखने पर प्रकृति में रेखाएँ, आकार और पैटर्न दिखते हैं।'),
        },
        {
          prompt: bi('Match the tool to its job.', 'औज़ार को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Scissors', 'कैंची'), right: bi('Cut the shapes', 'आकार काटना') },
            { left: bi('Pencil', 'पेंसिल'), right: bi('Draw the outline', 'बाहरी रेखा बनाना') },
            { left: bi('Glue', 'गोंद'), right: bi('Stick seeds on a card', 'कार्ड पर बीज चिपकाना') },
            { left: bi('Mortar and pestle', 'खरल और मूसल'), right: bi('Crush leaves', 'पत्तियाँ कुचलना') },
          ],
          why: bi('Each tool does one job in this chapter.', 'इस अध्याय में हर औज़ार एक काम करता है।'),
        },
        {
          prompt: bi('Match the word to its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Jali', 'जाली'), right: bi('A carved grill', 'नक्काशीदार ग्रिल') },
            { left: bi('Stencil', 'स्टेंसिल'), right: bi('Colour through holes', 'छेदों से रंग भरना') },
            { left: bi('Border', 'किनारा'), right: bi('Design along the edge', 'किनारे पर डिज़ाइन') },
          ],
          why: bi('These are the art words of this chapter.', 'ये इस अध्याय के कला के शब्द हैं।'),
        },
        {
          prompt: bi('Match the place to what you see there.', 'जगह को वहाँ दिखने वाली चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Garden', 'बगीचा'), right: bi('Flowers and butterflies', 'फूल और तितलियाँ') },
            { left: bi('Old monument', 'पुराना स्मारक'), right: bi('A carved jali', 'नक्काशीदार जाली') },
            { left: bi('Clothes', 'कपड़े'), right: bi('Plant designs', 'पौधों के डिज़ाइन') },
          ],
          why: bi('Plants and plant designs are all around us.', 'पौधे और उनके डिज़ाइन हमारे चारों ओर हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch2-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the steps in the right order.', 'चरणों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Make a paper jali.', 'कागज़ की जाली बनाओ।'),
          items: [...JALI_STEPS],
          why: bi('Fold, draw, cut through all folds, then open.', 'मोड़ो, आकार बनाओ, सारे मोड़ काटो, फिर खोलो।'),
        },
        {
          prompt: bi('Make a natural colour.', 'प्राकृतिक रंग बनाओ।'),
          items: [
            bi('Take a bit of a flower or leaf', 'फूल या पत्ती का थोड़ा भाग लो'),
            bi('Crush it', 'उसे कुचलो'),
            bi('Pound it with a little water', 'थोड़ा पानी मिलाकर कूटो'),
            bi('See what colour you get', 'देखो कौन-सा रंग बना'),
          ],
          why: bi('First take the plant part, then crush and pound it with water.', 'पहले पौधे का भाग लो, फिर पानी के साथ कुचलो और कूटो।'),
        },
        {
          prompt: bi('Use your jali as a stencil.', 'अपनी जाली को स्टेंसिल बनाओ।'),
          items: [bi('Lay the jali on paper', 'जाली को कागज़ पर रखो'), bi('Colour over the holes', 'छेदों पर रंग भरो'), bi('Lift the jali', 'जाली उठा लो'), bi('See the design', 'डिज़ाइन देखो')],
          why: bi('Colour goes through the holes, so the design shows after you lift it.', 'रंग छेदों से जाता है, इसलिए उठाने पर डिज़ाइन दिखता है।'),
        },
        {
          prompt: bi('Put this picture story in order.', 'इस चित्र-कहानी को क्रम से लगाओ।'),
          items: [bi('A seed is planted', 'बीज बोया जाता है'), bi('Rain falls and a plant grows', 'बारिश होती है, पौधा उगता है'), bi('It becomes a big tree', 'वह बड़ा पेड़ बनता है'), bi('A bird lives in the tree', 'पेड़ पर चिड़िया रहती है')],
          why: bi('A story in pictures shows what happens first, next and last.', 'चित्र-कहानी पहले, फिर और अंत की बात दिखाती है।'),
        },
        {
          prompt: bi('Go on a nature walk.', 'प्रकृति भ्रमण पर जाओ।'),
          items: [bi('Take paper and a pencil', 'कागज़ और पेंसिल लो'), bi('Go to a safe garden', 'सुरक्षित बगीचे में जाओ'), bi('Touch and look closely', 'छूकर ध्यान से देखो'), bi('Draw what you see', 'जो देखा उसका चित्र बनाओ')],
          why: bi('Get ready, go, look closely, then draw.', 'तैयार हो, जाओ, ध्यान से देखो, फिर चित्र बनाओ।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch2-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Can it give a natural colour?', 'क्या इससे प्राकृतिक रंग मिल सकता है?'),
          bins: [bi('Gives colour', 'रंग देता है'), bi('No colour', 'रंग नहीं देता')],
          items: [
            { text: bi('Beetroot', 'चुकंदर'), bin: 0 },
            { text: bi('Pebble', 'कंकड़'), bin: 1 },
            { text: bi('Flower petals', 'फूल की पंखुड़ियाँ'), bin: 0 },
            { text: bi('Glass marble', 'काँच की गोली'), bin: 1 },
            { text: bi('Green leaves', 'हरी पत्तियाँ'), bin: 0 },
          ],
          why: bi('Plant parts have juice with colour. Stones and glass do not.', 'पौधों के रस में रंग होता है। पत्थर और काँच में नहीं।'),
        },
        {
          prompt: bi('Jali pattern from nature or from shapes?', 'जाली का पैटर्न प्रकृति से या आकृतियों से?'),
          bins: [bi('Nature', 'प्रकृति'), bi('Shapes', 'आकृतियाँ')],
          items: [
            { text: bi('Tree branches', 'पेड़ की डालियाँ'), bin: 0 },
            { text: bi('Circles', 'वृत्त'), bin: 1 },
            { text: bi('Leaves', 'पत्तियाँ'), bin: 0 },
            { text: bi('Diamonds', 'हीरे की आकृति'), bin: 1 },
            { text: bi('Stars', 'तारे'), bin: 1 },
          ],
          why: bi('Branches and leaves come from nature. Circles, diamonds and stars are shapes.', 'डालियाँ और पत्तियाँ प्रकृति से हैं। वृत्त, हीरे, तारे आकृतियाँ हैं।'),
        },
        {
          prompt: bi('Good to use for a card, or not?', 'कार्ड के लिए ठीक है या नहीं?'),
          bins: [bi('Use it', 'इसे लो'), bi('Do not use', 'मत लो')],
          items: [
            { text: bi('Fallen petals', 'गिरी पंखुड़ियाँ'), bin: 0 },
            { text: bi('Old newspaper', 'पुराना अखबार'), bin: 0 },
            { text: bi('Freshly plucked flowers', 'ताज़े तोड़े फूल'), bin: 1 },
            { text: bi('Waste cloth rags', 'कपड़े की कतरनें'), bin: 0 },
            { text: bi('Leaves torn off a plant', 'पौधे से तोड़ी पत्तियाँ'), bin: 1 },
          ],
          why: bi('Use waste and fallen things. Never harm a living plant.', 'बेकार और गिरी चीज़ें लो। जीवित पौधे को नुकसान मत पहुँचाओ।'),
        },
        {
          prompt: bi('Part of a plant or not?', 'पौधे का भाग है या नहीं?'),
          bins: [bi('Plant part', 'पौधे का भाग'), bi('Not a plant part', 'पौधे का भाग नहीं')],
          items: [
            { text: bi('Root', 'जड़'), bin: 0 },
            { text: bi('Bark', 'छाल'), bin: 0 },
            { text: bi('Seed', 'बीज'), bin: 0 },
            { text: bi('Butterfly', 'तितली'), bin: 1 },
            { text: bi('Pencil', 'पेंसिल'), bin: 1 },
          ],
          why: bi('Roots, bark and seeds are parts of plants. A butterfly is an insect.', 'जड़, छाल और बीज पौधे के भाग हैं। तितली एक कीट है।'),
        },
        {
          prompt: bi('Needed to make a paper jali, or not?', 'कागज़ की जाली के लिए चाहिए या नहीं?'),
          bins: [bi('Needed', 'चाहिए'), bi('Not needed', 'नहीं चाहिए')],
          items: [
            { text: bi('Old newspaper', 'पुराना अखबार'), bin: 0 },
            { text: bi('Scissors', 'कैंची'), bin: 0 },
            { text: bi('Pencil', 'पेंसिल'), bin: 0 },
            { text: bi('Clay', 'मिट्टी'), bin: 1 },
            { text: bi('Water', 'पानी'), bin: 1 },
          ],
          why: bi('You fold paper, draw with a pencil and cut with scissors.', 'कागज़ मोड़ते हैं, पेंसिल से बनाते हैं, कैंची से काटते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A grill is also called a ___.', 'ग्रिल को ___ भी कहते हैं।'),
          options: [bi('jali', 'जाली'), bi('toran', 'तोरण'), bi('mela', 'मेला')],
          answer: 0,
          why: bi('Jali is another word for a grill.', 'जाली ग्रिल का दूसरा नाम है।'),
        },
        {
          sentence: bi('Mango juice makes your tongue ___.', 'आम का रस जीभ को ___ कर देता है।'),
          options: [bi('purple', 'बैंगनी'), bi('yellow', 'पीला'), bi('black', 'काला')],
          answer: 1,
          why: bi('A ripe mango is yellow inside.', 'पका आम अंदर से पीला होता है।'),
        },
        {
          sentence: bi('Use petals that have ___ on the ground.', 'ज़मीन पर ___ पंखुड़ियाँ लो।'),
          options: [bi('fallen', 'गिरी'), bi('been painted', 'रंगी'), bi('been plucked', 'तोड़ी')],
          answer: 0,
          why: bi('Fallen petals do not hurt the plant.', 'गिरी पंखुड़ियों से पौधे को नुकसान नहीं होता।'),
        },
        {
          sentence: bi('Fold the newspaper back and ___, like a fan.', 'अखबार को पंखे की तरह आगे-___ मोड़ो।'),
          options: [bi('up', 'ऊपर'), bi('forth', 'पीछे'), bi('round', 'गोल')],
          answer: 1,
          why: bi('Folding back and forth makes many layers.', 'आगे-पीछे मोड़ने से कई परतें बनती हैं।'),
        },
        {
          sentence: bi('You can colour through the holes of a ___.', 'तुम ___ के छेदों से रंग भर सकते हो।'),
          options: [bi('stencil', 'स्टेंसिल'), bi('bottle', 'बोतल'), bi('leaf', 'पत्ती')],
          answer: 0,
          why: bi('A stencil lets colour through its holes onto the paper.', 'स्टेंसिल के छेदों से रंग कागज़ पर पहुँचता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch2-shapes-quiz',
      kind: 'quiz',
      title: bi('Leaves, flowers and fruits', 'पत्तियाँ, फूल और फल'),
      intro: bi('Look at the picture. Choose the best answer.', 'चित्र देखो। सबसे सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What shape is this leaf?', 'यह पत्ती किस आकार की है?'),
          options: [bi('Long and thin', 'लंबी और पतली'), bi('Round', 'गोल'), bi('Square', 'चौकोर')],
          answer: 0,
          why: bi('It is long and narrow.', 'यह लंबी और संकरी है।'),
          scene: picture(d => leaf(d, [160, 110], 14, 80)),
        },
        {
          question: bi('How many petals does this flower have?', 'इस फूल में कितनी पंखुड़ियाँ हैं?'),
          options: [bi('5', '5'), bi('6', '6'), bi('8', '8')],
          answer: 0,
          why: bi('Count them: 1, 2, 3, 4, 5.', 'गिनो: 1, 2, 3, 4, 5।'),
          scene: picture(d => flower(d, [160, 115], 70, 5)),
        },
        {
          question: bi('Which root vegetable is this?', 'यह कौन-सी जड़ वाली सब्ज़ी है?'),
          options: [bi('Carrot', 'गाजर'), bi('Beetroot', 'चुकंदर'), bi('Potato', 'आलू')],
          answer: 1,
          why: bi('A round root with leaves on top is a beetroot.', 'ऊपर पत्तियों वाली गोल जड़ चुकंदर है।'),
          scene: picture(d => drawFood.beetroot(d, [160, 130], 44, 0)),
        },
        {
          question: bi('Which fruit is this?', 'यह कौन-सा फल है?'),
          options: [bi('Jamun', 'जामुन'), bi('Banana', 'केला'), bi('Mango', 'आम')],
          answer: 2,
          why: bi('It has the oval shape of a mango and one leaf.', 'इसका आकार आम जैसा अंडाकार है और एक पत्ती है।'),
          scene: picture(d => drawFood.mango(d, [160, 120], 66, 0)),
        },
        {
          question: bi('This is a plant that grows from a seed. What is it?', 'यह बीज से उगा पौधा है। यह क्या है?'),
          options: [bi('A seedling', 'नन्हा पौधा'), bi('A jali', 'जाली'), bi('A stencil', 'स्टेंसिल')],
          answer: 0,
          why: bi('A small new plant from a seed is a seedling.', 'बीज से निकला छोटा नया पौधा नन्हा पौधा है।'),
          scene: picture(d => thing(d, 'plant', { at: [160, 200], size: 60 })),
        },
      ],
    },
  ],
};
