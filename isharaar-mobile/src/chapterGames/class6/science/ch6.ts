/**
 * Chapter games for Class 6 Science, chapter 6: Materials Around Us (हमारे आस-पास की सामग्री).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch6-`.
 * Test: __tests__/chapterGames/class6/science/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { balance, bottle, glass, grains, label, shine, tile } from '@/lineart/gen/science/ch6-materials';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 6,
  topicId: 'class6.science.6',
  games: [
    {
      id: 'science-ch6-materials-quiz',
      kind: 'quiz',
      title: bi('Materials quiz', 'सामग्री प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do we call the stuff a thing is made of?', 'जिससे कोई वस्तु बनी होती है उसे क्या कहते हैं?'),
          options: [bi('Material', 'सामग्री'), bi('Property', 'गुण'), bi('Volume', 'आयतन')],
          answer: 0,
          why: bi('A material is what a thing is made of.', 'वस्तु जिस पदार्थ से बनी है वह सामग्री है।'),
        },
        {
          question: bi('Which material can be used to make a glass for water?', 'पानी के गिलास के लिए कौन-सी सामग्री ठीक है?'),
          options: [bi('Steel', 'स्टील'), bi('Cloth', 'कपड़ा'), bi('Paper napkin', 'कागज़ का नैपकिन')],
          answer: 0,
          why: bi('A glass must hold water; steel does, cloth does not.', 'गिलास को जल रोकना है; स्टील रोकता है, कपड़ा नहीं।'),
          scene: picture(d => {
            glass(d, 160, 170, 80, 100, { level: 0.6 });
          }),
        },
        {
          question: bi('A rubber sponge is...', 'रबर स्पंज है...'),
          options: [bi('Soft', 'नरम'), bi('Hard', 'कठोर')],
          answer: 0,
          why: bi('It is easy to press.', 'उसे आसानी से दबाया जा सकता है।'),
        },
        {
          question: bi('Which of these is dull (no shine)?', 'इनमें से द्युतिहीन (चमकहीन) कौन-सा है?'),
          options: [bi('Wood', 'लकड़ी'), bi('Copper', 'ताँबा'), bi('Gold', 'सोना')],
          answer: 0,
          why: bi('Wood, paper, rubber and jute are dull.', 'लकड़ी, कागज, रबर और जूट द्युतिहीन हैं।'),
        },
        {
          question: bi('Which tells us a thing is heavy or light?', 'वस्तु भारी है या हल्की, यह किससे पता चलता है?'),
          options: [bi('Mass', 'द्रव्यमान'), bi('Colour', 'रंग'), bi('Shine', 'चमक')],
          answer: 0,
          why: bi('Heavier means more mass for the same volume.', 'समान आयतन में भारी का अर्थ है अधिक द्रव्यमान।'),
        },
        {
          question: bi('The tennis ball bounces higher than the cricket ball. Why?', 'टेनिस की गेंद क्रिकेट की गेंद से ऊँची उछलती है। क्यों?'),
          options: [bi('They are made of different materials', 'वे अलग सामग्री की बनी हैं'), bi('They are the same inside', 'दोनों अंदर से एक जैसी हैं')],
          answer: 0,
          why: bi('Each ball is made of a material that suits its game.', 'हर गेंद अपने खेल के अनुरूप सामग्री से बनी है।'),
        },
      ],
    },
    {
      id: 'science-ch6-see-through-sort',
      kind: 'sort',
      title: bi('Can we see through it?', 'क्या आर-पार दिखता है?'),
      rounds: [
        {
          prompt: bi('Sort the materials.', 'सामग्रियों को बाँटो।'),
          bins: [bi('Transparent', 'पारदर्शी'), bi('Translucent', 'पारभासी'), bi('Opaque', 'अपारदर्शी')],
          items: [
            { text: bi('Glass window', 'खिड़की का काँच'), bin: 0 },
            { text: bi('Butter paper', 'बटर पेपर'), bin: 1 },
            { text: bi('Wooden board', 'लकड़ी का बोर्ड'), bin: 2 },
            { text: bi('Water', 'जल'), bin: 0 },
            { text: bi('Frosted glass', 'फ्रॉस्टेड काँच'), bin: 1 },
            { text: bi('Cardboard', 'गत्ता'), bin: 2 },
          ],
          why: bi('Clear view, blurred view, no view.', 'साफ़ दिखे, धुँधला दिखे, बिल्कुल न दिखे।'),
        },
        {
          prompt: bi('Sort the things by what the book says.', 'पुस्तक के अनुसार वस्तुओं को बाँटो।'),
          bins: [bi('Transparent', 'पारदर्शी'), bi('Opaque', 'अपारदर्शी')],
          items: [
            { text: bi('Air', 'वायु'), bin: 0 },
            { text: bi('Cellophane paper', 'सेलोफ़ेन कागज'), bin: 0 },
            { text: bi('Metal sheet', 'धातु की चादर'), bin: 1 },
            { text: bi('Wooden window', 'लकड़ी की खिड़की'), bin: 1 },
          ],
        },
        {
          prompt: bi('Soluble or insoluble in water?', 'जल में घुलनशील या अघुलनशील?'),
          bins: [bi('Soluble', 'घुलनशील'), bi('Insoluble', 'अघुलनशील')],
          items: [
            { text: bi('Sugar', 'चीनी'), bin: 0 },
            { text: bi('Salt', 'नमक'), bin: 0 },
            { text: bi('Chalk powder', 'चॉक पाउडर'), bin: 1 },
            { text: bi('Sand', 'रेत'), bin: 1 },
            { text: bi('Sawdust', 'बुरादा'), bin: 1 },
          ],
          why: bi('Soluble things seem to vanish in water.', 'घुलनशील वस्तुएँ जल में अदृश्य हो जाती हैं।'),
        },
        {
          prompt: bi('Shiny or dull?', 'चमकदार या चमकहीन?'),
          bins: [bi('Shiny', 'चमकदार'), bi('Dull', 'चमकहीन')],
          items: [
            { text: bi('Copper wire', 'ताँबे का तार'), bin: 0 },
            { text: bi('Aluminium foil', 'ऐलुमिनियम की पन्नी'), bin: 0 },
            { text: bi('Paper', 'कागज'), bin: 1 },
            { text: bi('Jute', 'जूट'), bin: 1 },
            { text: bi('Rubber', 'रबर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Hard or soft?', 'कठोर या नरम?'),
          bins: [bi('Hard', 'कठोर'), bi('Soft', 'नरम')],
          items: [
            { text: bi('Brick', 'ईंट'), bin: 0 },
            { text: bi('Stone', 'पत्थर'), bin: 0 },
            { text: bi('Pillow', 'तकिया'), bin: 1 },
            { text: bi('Sweater', 'स्वेटर'), bin: 1 },
            { text: bi('Table', 'मेज़'), bin: 0 },
          ],
          why: bi('Hard things are difficult to press or scratch.', 'कठोर वस्तुओं को दबाना या खरोंचना कठिन होता है।'),
        },
      ],
    },
    {
      id: 'science-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: materials', 'सही या गलत: सामग्री'),
      rounds: [
        { statement: bi('Everything shiny is gold.', 'हर चमकती वस्तु सोना होती है।'), isTrue: false, why: bi('Polished or coated things also shine.', 'पॉलिश या परत वाली वस्तुएँ भी चमकती हैं।') },
        { statement: bi('Sugar dissolves in water.', 'चीनी जल में घुल जाती है।'), isTrue: true, why: bi('Sugar is soluble.', 'चीनी घुलनशील है।') },
        { statement: bi('We can see clearly through butter paper.', 'बटर पेपर के आर-पार साफ़ दिखता है।'), isTrue: false, why: bi('Butter paper is translucent: the view is blurred.', 'बटर पेपर पारभासी है: धुँधला दिखता है।') },
        { statement: bi('Water is transparent.', 'जल पारदर्शी है।'), isTrue: true, why: bi('We see clearly through water.', 'जल के आर-पार साफ़ दिखता है।') },
        { statement: bi('Sand dissolves in water.', 'रेत जल में घुल जाती है।'), isTrue: false, why: bi('Sand is insoluble.', 'रेत अघुलनशील है।') },
        { statement: bi('Matter takes up space and has mass.', 'द्रव्य स्थान घेरता है और उसका द्रव्यमान होता है।'), isTrue: true, why: bi('These are the two properties of matter.', 'ये द्रव्य के दो गुण हैं।') },
      ],
    },
    {
      id: 'science-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Transparent', 'पारदर्शी'), right: bi('See clearly through', 'आर-पार साफ़ दिखता है') },
            { left: bi('Translucent', 'पारभासी'), right: bi('See, but not clearly', 'दिखता है, पर साफ़ नहीं') },
            { left: bi('Opaque', 'अपारदर्शी'), right: bi('Cannot see through', 'आर-पार नहीं दिखता') },
          ],
        },
        {
          prompt: bi('Match the measure with its unit.', 'माप को उसके मात्रक से मिलाओ।'),
          pairs: [
            { left: bi('Mass', 'द्रव्यमान'), right: bi('kg', 'kg') },
            { left: bi('Volume', 'आयतन'), right: bi('L', 'L') },
            { left: bi('Small volume', 'छोटा आयतन'), right: bi('mL', 'mL') },
            { left: bi('Small mass', 'छोटा द्रव्यमान'), right: bi('g', 'g') },
          ],
        },
        {
          prompt: bi('Match the material with a thing.', 'सामग्री को वस्तु से मिलाओ।'),
          pairs: [
            { left: bi('Clay', 'मिट्टी'), right: bi('Pot', 'घड़ा') },
            { left: bi('Glass', 'काँच'), right: bi('Window', 'खिड़की') },
            { left: bi('Cloth', 'कपड़ा'), right: bi('Sweater', 'स्वेटर') },
            { left: bi('Wood', 'लकड़ी'), right: bi('Table', 'मेज़') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Classification', 'वर्गीकरण'), right: bi('Arranging in groups', 'समूहों में व्यवस्थित करना') },
            { left: bi('Soluble', 'घुलनशील'), right: bi('Disappears in water', 'जल में अदृश्य हो जाता है') },
            { left: bi('Lustre', 'द्युति'), right: bi('Shine of a surface', 'सतह की चमक') },
          ],
        },
        {
          prompt: bi('Match the property with an example.', 'गुण को उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Shiny', 'चमकदार'), right: bi('Copper', 'ताँबा') },
            { left: bi('Dull', 'चमकहीन'), right: bi('Jute', 'जूट') },
            { left: bi('Soft', 'नरम'), right: bi('Sponge', 'स्पंज') },
          ],
        },
      ],
    },
    {
      id: 'science-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Materials we can see through clearly are ___.', 'जिन सामग्रियों के आर-पार साफ़ दिखता है वे ___ हैं।'), options: [bi('transparent', 'पारदर्शी'), bi('opaque', 'अपारदर्शी'), bi('translucent', 'पारभासी')], answer: 0, why: bi('Glass and water are transparent.', 'काँच और जल पारदर्शी हैं।') },
        { sentence: bi('Salt is ___ in water.', 'नमक जल में ___ है।'), options: [bi('soluble', 'घुलनशील'), bi('insoluble', 'अघुलनशील')], answer: 0, why: bi('Salt seems to vanish in water.', 'नमक जल में अदृश्य हो जाता है।') },
        { sentence: bi('Anything that takes space and has mass is ___.', 'जो स्थान घेरे और जिसका द्रव्यमान हो वह ___ है।'), options: [bi('matter', 'द्रव्य'), bi('material', 'सामग्री'), bi('colour', 'रंग')], answer: 0, why: bi('That is the meaning of matter.', 'यही द्रव्य का अर्थ है।') },
        { sentence: bi('Volume is measured in mL and ___.', 'आयतन mL और ___ में मापते हैं।'), options: [bi('L', 'L'), bi('kg', 'kg')], answer: 0, why: bi('L is litre; kg measures mass.', 'L लीटर है; kg द्रव्यमान का मात्रक है।') },
        { sentence: bi('Grouping things by properties is ___.', 'गुणों के आधार पर समूह बनाना ___ है।'), options: [bi('classification', 'वर्गीकरण'), bi('observation', 'अवलोकन')], answer: 0, why: bi('Classification means arranging in groups.', 'वर्गीकरण यानी समूहों में बाँटना।') },
      ],
    },
    {
      id: 'science-ch6-order',
      kind: 'order',
      title: bi('Order the steps', 'चरणों का क्रम'),
      rounds: [
        {
          prompt: bi('Put the steps of making a clay pot in order.', 'मिट्टी का बर्तन बनाने के चरण क्रम में लगाओ।'),
          items: [bi('Choose and clean the clay', 'मिट्टी चुनो और साफ़ करो'), bi('Sieve and knead it', 'छानो और गूँधो'), bi('Shape it on a wheel', 'चाक पर आकार दो'), bi('Bake it in a kiln', 'भट्टी में पकाओ')],
          why: bi('The clay is prepared before it is shaped and baked.', 'पहले मिट्टी तैयार होती है, फिर आकार और पकाना।'),
        },
        {
          prompt: bi('Order the steps to test what dissolves.', 'क्या घुलता है, यह जाँचने के चरण क्रम में लगाओ।'),
          items: [bi('Fill glasses with water', 'गिलासों में जल भरो'), bi('Add one material to each', 'हर एक में एक सामग्री डालो'), bi('Stir well', 'अच्छी तरह घोलो'), bi('Wait and look', 'रुको और देखो')],
        },
        {
          prompt: bi('Order from most to least see-through.', 'सबसे साफ़ दिखने से कम दिखने के क्रम में लगाओ।'),
          items: [bi('Glass', 'काँच'), bi('Butter paper', 'बटर पेपर'), bi('Wooden board', 'लकड़ी का बोर्ड')],
          why: bi('Transparent, translucent, opaque.', 'पारदर्शी, पारभासी, अपारदर्शी।'),
        },
        {
          prompt: bi('Order the bottles from small to large volume.', 'बोतलों को छोटे से बड़े आयतन के क्रम में लगाओ।'),
          items: [bi('200 mL', '200 mL'), bi('500 mL', '500 mL'), bi('1 L', '1 L')],
          why: bi('1 L is 1000 mL.', '1 L = 1000 mL।'),
        },
        {
          prompt: bi('Order from softest to hardest.', 'सबसे नरम से सबसे कठोर के क्रम में लगाओ।'),
          items: [bi('Sponge', 'स्पंज'), bi('Rubber', 'रबर'), bi('Iron', 'लोहा')],
          why: bi('Rubber is harder than a sponge but softer than iron.', 'रबर स्पंज से कठोर पर लोहे से नरम है।'),
        },
      ],
    },
    {
      id: 'science-ch6-picture-quiz',
      kind: 'quiz',
      title: bi('Picture quiz', 'चित्र प्रश्नोत्तरी'),
      rounds: [
        {
          question: bi('Which glass holds more water?', 'किस गिलास में जल अधिक है?'),
          options: [bi('The right glass', 'दायाँ गिलास'), bi('The left glass', 'बायाँ गिलास')],
          answer: 0,
          why: bi('Its water takes up more space: more volume.', 'उसका जल अधिक स्थान घेरता है: अधिक आयतन।'),
          scene: picture(d => {
            glass(d, 100, 170, 70, 100, { level: 0.4 });
            glass(d, 220, 170, 70, 100, { level: 0.9 });
            label(d, [100, 196], bi('Left', 'बायाँ'), { size: 14 });
            label(d, [220, 196], bi('Right', 'दायाँ'), { size: 14 });
          }),
        },
        {
          question: bi('The scale tips to the left. Which side has more mass?', 'तराजू बाईं ओर झुका है। किस ओर द्रव्यमान अधिक है?'),
          options: [bi('Left', 'बायाँ'), bi('Right', 'दायाँ')],
          answer: 0,
          why: bi('The heavier side goes down.', 'भारी पलड़ा नीचे जाता है।'),
          scene: picture(d => {
            balance(d, 160, 200, 14);
          }),
        },
        {
          question: bi('What does "500 mL" on the bottle show?', 'बोतल पर "500 mL" क्या दर्शाता है?'),
          options: [bi('Volume of water', 'जल का आयतन'), bi('Mass of the bottle', 'बोतल का द्रव्यमान')],
          answer: 0,
          why: bi('mL measures volume.', 'mL आयतन मापता है।'),
          scene: picture(d => {
            bottle(d, 160, 190, 140);
            label(d, [160, 214], '500 mL', { size: 18 });
          }),
        },
        {
          question: bi('Sand put in water settles at the bottom. It is...', 'जल में डाली रेत तली में बैठ जाती है। वह है...'),
          options: [bi('Insoluble', 'अघुलनशील'), bi('Soluble', 'घुलनशील')],
          answer: 0,
          why: bi('It does not vanish in water.', 'वह जल में अदृश्य नहीं होती।'),
          scene: picture(d => {
            glass(d, 160, 180, 90, 120, { level: 0.7 });
            grains(d, { x: 125, y: 166, w: 70, h: 8 }, 10, { at: 0.4 });
          }),
        },
        {
          question: bi('Which block is dull?', 'कौन-सा टुकड़ा चमकहीन है?'),
          options: [bi('Wood', 'लकड़ी'), bi('Copper', 'ताँबा')],
          answer: 0,
          why: bi('A dull surface does not shine.', 'चमकहीन सतह नहीं चमकती।'),
          scene: picture(d => {
            tile(d, [90, 110], 90, 50, bi('Wood', 'लकड़ी'), { size: 16 });
            tile(d, [230, 110], 90, 50, bi('Copper', 'ताँबा'), { size: 16 });
            shine(d, [275, 85], 4, { at: 0.5 });
          }),
        },
      ],
    },
  ],
};
