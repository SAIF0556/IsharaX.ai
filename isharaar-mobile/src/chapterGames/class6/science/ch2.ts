/**
 * Chapter games for Class 6 Science, chapter 2: Diversity in the Living World (सजीव जगत में विविधता).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch2-`.
 * Test: __tests__/chapterGames/class6/science/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { cactus, deodar, herb, netLeaf, parallelLeaf, shrub, bigTree } from '@/lineart/gen/science/ch2-living';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 2,
  topicId: 'class6.science.2',
  games: [
    {
      id: 'science-ch2-quiz',
      kind: 'quiz',
      title: bi('Living world quiz', 'सजीव जगत प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This plant is small. Its stem is soft and green. What is it?', 'यह पौधा छोटा है। इसका तना कोमल और हरा है। यह क्या है?'),
          options: [bi('Herb', 'शाक'), bi('Shrub', 'झाड़ी'), bi('Tree', 'वृक्ष')],
          answer: 0,
          why: bi('A herb is small with a soft, green stem.', 'शाक छोटे होते हैं और उनका तना कोमल और हरा होता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, herb, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('This plant is very tall with a thick, woody stem. What is it?', 'यह पौधा बहुत ऊँचा है और इसका तना मोटा और काष्ठीय है। यह क्या है?'),
          options: [bi('Herb', 'शाक'), bi('Shrub', 'झाड़ी'), bi('Tree', 'वृक्ष')],
          answer: 2,
          why: bi('Trees are tall with thick, hard stems.', 'वृक्ष ऊँचे होते हैं और उनका तना मोटा और कठोर होता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, bigTree, { at: [160, 196], size: 85, standing: true });
          }),
        },
        {
          question: bi('This plant has many hard stems that branch near the ground. What is it?', 'इस पौधे के अनेक कठोर तने भूमि के निकट से शाखाओं में निकलते हैं। यह क्या है?'),
          options: [bi('Shrub', 'झाड़ी'), bi('Herb', 'शाक'), bi('Tree', 'वृक्ष')],
          answer: 0,
          why: bi('A shrub has many stems branching near the ground.', 'झाड़ी के अनेक तने भूमि के निकट से निकलते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, shrub, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('A leaf has net-like veins. What kind of root does the plant usually have?', 'पत्ती में जालिकारूपी शिरा-विन्यास है। पौधे में सामान्यतः किस प्रकार की जड़ें होंगी?'),
          options: [bi('Tap root', 'मूसला जड़'), bi('Fibrous root', 'झकड़ा जड़')],
          answer: 0,
          why: bi('Net veins usually go with tap roots.', 'जालिकारूपी शिरा-विन्यास के साथ सामान्यतः मूसला जड़ें होती हैं।'),
          scene: picture(d => {
            glyph(d, netLeaf, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('A leaf has parallel veins. What kind of seed does the plant have?', 'पत्ती में समांतर शिरा-विन्यास है। पौधे का बीज किस प्रकार का होगा?'),
          options: [bi('One cotyledon (monocot)', 'एक बीजपत्र (एकबीजपत्री)'), bi('Two cotyledons (dicot)', 'दो बीजपत्र (द्विबीजपत्री)')],
          answer: 0,
          why: bi('Parallel veins and fibrous roots go with monocots.', 'समांतर शिरा-विन्यास और झकड़ा जड़ें एकबीजपत्री पौधों में होती हैं।'),
          scene: picture(d => {
            glyph(d, parallelLeaf, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Which plant has a thick, fleshy stem that stores water?', 'किस पौधे का तना मोटा और मांसल होता है और जल संगृहीत करता है?'),
          options: [bi('Cactus', 'नागफनी'), bi('Deodar', 'देवदार'), bi('Mango', 'आम')],
          answer: 0,
          why: bi('A cactus stores water in its stem to bear the desert heat.', 'नागफनी तने में जल संगृहीत करती है, जिससे वह गरमी सहती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, cactus, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('Why does snow slide off a deodar tree?', 'देवदार से बर्फ क्यों फिसल जाती है?'),
          options: [
            bi('Its shape is a cone and branches bend down', 'उसकी आकृति शंक्वाकार है और शाखाएँ नीचे झुकी हैं'),
            bi('Its leaves are very big', 'उसकी पत्तियाँ बहुत बड़ी हैं'),
            bi('Its stem is soft', 'उसका तना कोमल है'),
          ],
          answer: 0,
          why: bi('This shape lets snow slide off easily.', 'इस आकृति से बर्फ आसानी से फिसल जाती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, deodar, { at: [160, 196], size: 70, standing: true });
          }),
        },
      ],
    },
    {
      id: 'science-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: living world', 'सही या गलत: सजीव जगत'),
      rounds: [
        { statement: bi('Biodiversity means the variety of plants and animals.', 'जैव विविधता का अर्थ है पौधों और जंतुओं की विविधता।'), isTrue: true, why: bi('The many kinds of plants and animals are biodiversity.', 'पौधों और जंतुओं की ऐसी विविधता जैव विविधता है।') },
        { statement: bi('All plants have the same kind of leaf veins.', 'सभी पौधों की पत्तियों में एक ही प्रकार का शिरा-विन्यास होता है।'), isTrue: false, why: bi('Leaf veins can be net-like or parallel.', 'शिरा-विन्यास जालिकारूपी या समांतर हो सकता है।') },
        { statement: bi('A herb has a hard, thick, woody stem.', 'शाक का तना कठोर, मोटा और काष्ठीय होता है।'), isTrue: false, why: bi('A herb has a soft, green stem.', 'शाक का तना कोमल और हरा होता है।') },
        { statement: bi('A climber needs support to go up.', 'आरोही लता को ऊपर चढ़ने के लिए सहारा चाहिए।'), isTrue: true, why: bi('A climber has a weak stem.', 'आरोही लता का तना दुर्बल होता है।') },
        { statement: bi('A fish swims with the help of its fins.', 'मछली अपने पखों की सहायता से तैरती है।'), isTrue: true, why: bi('Fins help a fish swim.', 'पख मछली को तैरने में सहायता करते हैं।') },
        { statement: bi('A frog lives only in water.', 'मेंढक केवल जल में रहता है।'), isTrue: false, why: bi('A frog lives on land and in water.', 'मेंढक भूमि और जल दोनों में रहता है।') },
        { statement: bi('The place where a plant or animal lives is its habitat.', 'जिस स्थान पर पौधे और जंतु रहते हैं, वह उनका आवास है।'), isTrue: true, why: bi('A habitat is the home of plants and animals.', 'आवास पौधों और जंतुओं के रहने का स्थान है।') },
        { statement: bi('Destroying habitats does not harm biodiversity.', 'आवास को नष्ट करने से जैव विविधता को हानि नहीं होती।'), isTrue: false, why: bi('Plants and animals lose their home and food.', 'पौधे और जंतु अपने निवास और भोजन से वंचित हो जाते हैं।') },
      ],
    },
    {
      id: 'science-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the plant with its group.', 'पौधे को उसके समूह से मिलाओ।'),
          pairs: [
            { left: bi('Mango', 'आम'), right: bi('Tree', 'वृक्ष') },
            { left: bi('Rose', 'गुलाब'), right: bi('Shrub', 'झाड़ी') },
            { left: bi('Tomato', 'टमाटर'), right: bi('Herb', 'शाक') },
          ],
          why: bi('The book gives mango, rose and tomato as examples.', 'पुस्तक में आम, गुलाब और टमाटर उदाहरण हैं।'),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Habitat', 'आवास'), right: bi('Where it lives', 'रहने का स्थान') },
            { left: bi('Adaptation', 'अनुकूलन'), right: bi('Feature to survive', 'जीने में सहायक विशेषता') },
            { left: bi('Grouping', 'समूहन'), right: bi('Sorting by features', 'विशेषताओं से वर्गीकरण') },
            { left: bi('Biodiversity', 'जैव विविधता'), right: bi('Variety of life', 'जीवों की विविधता') },
          ],
        },
        {
          prompt: bi('Match the animal with how it moves.', 'जंतु को उसकी गति से मिलाओ।'),
          pairs: [
            { left: bi('Fish', 'मछली'), right: bi('Swims', 'तैरती है') },
            { left: bi('Snail', 'घोंघा'), right: bi('Crawls', 'रेंगता है') },
            { left: bi('Pigeon', 'कबूतर'), right: bi('Walks and flies', 'चलता और उड़ता है') },
            { left: bi('Goat', 'बकरी'), right: bi('Walks and jumps', 'चलती और कूदती है') },
          ],
        },
        {
          prompt: bi('Match the place with its plant or animal.', 'स्थान को उसके पौधे या जंतु से मिलाओ।'),
          pairs: [
            { left: bi('Desert', 'मरुस्थल'), right: bi('Camel', 'ऊँट') },
            { left: bi('Mountain', 'पर्वतीय क्षेत्र'), right: bi('Deodar', 'देवदार') },
            { left: bi('Ocean', 'महासागर'), right: bi('Fish', 'मछली') },
            { left: bi('Forest', 'जंगल'), right: bi('Lion', 'शेर') },
          ],
        },
        {
          prompt: bi('Match the feature with the plant type.', 'विशेषता को पौधे के प्रकार से मिलाओ।'),
          pairs: [
            { left: bi('Tap root', 'मूसला जड़'), right: bi('Net veins', 'जालिकारूपी शिरा-विन्यास') },
            { left: bi('Fibrous root', 'झकड़ा जड़'), right: bi('Parallel veins', 'समांतर शिरा-विन्यास') },
            { left: bi('Dicot', 'द्विबीजपत्री'), right: bi('Two cotyledons', 'दो बीजपत्र') },
            { left: bi('Monocot', 'एकबीजपत्री'), right: bi('One cotyledon', 'एक बीजपत्र') },
          ],
        },
      ],
    },
    {
      id: 'science-ch2-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the plants from the shortest to the tallest.', 'पौधों को छोटे से ऊँचे के क्रम में लगाओ।'),
          items: [bi('Herb', 'शाक'), bi('Shrub', 'झाड़ी'), bi('Tree', 'वृक्ष')],
          why: bi('A herb is small, a shrub is bigger, a tree is tallest.', 'शाक छोटा, झाड़ी उससे बड़ी और वृक्ष सबसे ऊँचा होता है।'),
        },
        {
          prompt: bi('Put the seed activity in order.', 'बीज की गतिविधि को क्रम में लगाओ।'),
          items: [bi('Soak seeds in water', 'बीजों को पानी में भिगोओ'), bi('Take off the seed cover', 'बीज का आवरण हटाओ'), bi('Look at the parts inside', 'अंदर के भागों को देखो')],
          why: bi('Seeds are soaked first so the cover comes off.', 'पहले बीज भिगोते हैं, तभी आवरण हटता है।'),
        },
        {
          prompt: bi('Put in order: what happens when a habitat is damaged.', 'क्रम में लगाओ: आवास नष्ट होने पर क्या होता है।'),
          items: [bi('A habitat is damaged', 'आवास की क्षति होती है'), bi('Plants and animals lose home and food', 'पौधे और जंतु निवास और भोजन खो देते हैं'), bi('Biodiversity is lost', 'जैव विविधता की हानि होती है')],
          why: bi('Damage comes first, then loss of home, then loss of life.', 'पहले क्षति, फिर निवास की हानि, फिर जैव विविधता की हानि।'),
        },
        {
          prompt: bi('Put in order: why snow slides off a deodar.', 'क्रम में लगाओ: देवदार से बर्फ क्यों फिसलती है।'),
          items: [bi('Snow falls on the mountain', 'पर्वत पर हिमपात होता है'), bi('The tree is a cone with bent branches', 'वृक्ष शंक्वाकार है, शाखाएँ झुकी हैं'), bi('Snow slides off', 'बर्फ फिसल जाती है')],
          why: bi('The shape lets snow slide down.', 'आकृति के कारण बर्फ नीचे फिसल जाती है।'),
        },
        {
          prompt: bi('Put the plant parts from the ground up.', 'पौधे के भागों को भूमि से ऊपर के क्रम में लगाओ।'),
          items: [bi('Root', 'जड़'), bi('Stem', 'तना'), bi('Leaf', 'पत्ती'), bi('Flower', 'फूल')],
          why: bi('Roots are in the soil; the flower is at the top.', 'जड़ें मिट्टी में होती हैं; फूल ऊपर होता है।'),
        },
      ],
    },
    {
      id: 'science-ch2-sort',
      kind: 'sort',
      title: bi('Sort into groups', 'समूह बनाओ'),
      rounds: [
        {
          prompt: bi('Sort by plant group.', 'पौधों के समूह के अनुसार बाँटो।'),
          bins: [bi('Herb', 'शाक'), bi('Shrub', 'झाड़ी'), bi('Tree', 'वृक्ष')],
          items: [
            { text: bi('Soft, green stem', 'कोमल, हरा तना'), bin: 0 },
            { text: bi('Tomato', 'टमाटर'), bin: 0 },
            { text: bi('Many hard stems near ground', 'भूमि के निकट अनेक कठोर तने'), bin: 1 },
            { text: bi('Rose', 'गुलाब'), bin: 1 },
            { text: bi('Thick, woody stem', 'मोटा, काष्ठीय तना'), bin: 2 },
            { text: bi('Mango', 'आम'), bin: 2 },
          ],
        },
        {
          prompt: bi('Where does each animal live?', 'हर जंतु कहाँ रहता है?'),
          bins: [bi('Water', 'जल'), bi('Land', 'भूमि'), bi('Both', 'दोनों')],
          items: [
            { text: bi('Fish', 'मछली'), bin: 0 },
            { text: bi('Whale', 'व्हेल'), bin: 0 },
            { text: bi('Horse', 'घोड़ा'), bin: 1 },
            { text: bi('Squirrel', 'गिलहरी'), bin: 1 },
            { text: bi('Frog', 'मेंढक'), bin: 2 },
          ],
        },
        {
          prompt: bi('Sort by seed type.', 'बीज के प्रकार से बाँटो।'),
          bins: [bi('Dicot', 'द्विबीजपत्री'), bi('Monocot', 'एकबीजपत्री')],
          items: [
            { text: bi('Two cotyledons', 'दो बीजपत्र'), bin: 0 },
            { text: bi('Net veins', 'जालिकारूपी शिरा'), bin: 0 },
            { text: bi('Tap root', 'मूसला जड़'), bin: 0 },
            { text: bi('Gram', 'चना'), bin: 0 },
            { text: bi('One cotyledon', 'एक बीजपत्र'), bin: 1 },
            { text: bi('Parallel veins', 'समांतर शिरा'), bin: 1 },
            { text: bi('Fibrous root', 'झकड़ा जड़'), bin: 1 },
            { text: bi('Maize', 'मक्का'), bin: 1 },
          ],
        },
        {
          prompt: bi('How does it move?', 'यह कैसे चलता है?'),
          bins: [bi('Walks', 'चलना'), bi('Flies', 'उड़ना'), bi('Swims', 'तैरना')],
          items: [
            { text: bi('Ant', 'चींटी'), bin: 0 },
            { text: bi('Goat', 'बकरी'), bin: 0 },
            { text: bi('Crow', 'कौआ'), bin: 1 },
            { text: bi('House-fly', 'मक्खी'), bin: 1 },
            { text: bi('Fish', 'मछली'), bin: 2 },
            { text: bi('Dolphin', 'डॉल्फिन'), bin: 2 },
          ],
        },
        {
          prompt: bi('Where does it live?', 'यह कहाँ पाया जाता है?'),
          bins: [bi('Desert', 'मरुस्थल'), bi('Mountain', 'पर्वतीय क्षेत्र'), bi('Ocean', 'महासागर')],
          items: [
            { text: bi('Camel', 'ऊँट'), bin: 0 },
            { text: bi('Cactus', 'नागफनी'), bin: 0 },
            { text: bi('Deodar', 'देवदार'), bin: 1 },
            { text: bi('Mountain goat', 'पर्वतीय बकरी'), bin: 1 },
            { text: bi('Whale', 'व्हेल'), bin: 2 },
            { text: bi('Fish', 'मछली'), bin: 2 },
          ],
        },
      ],
    },
    {
      id: 'science-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The place where a plant lives is its ___.', 'पौधे या जंतु के रहने का स्थान उसका ___ है।'), options: [bi('habitat', 'आवास'), bi('adaptation', 'अनुकूलन'), bi('root', 'जड़')], answer: 0, why: bi('A habitat is where plants and animals live.', 'आवास वह स्थान है जहाँ पौधे और जंतु रहते हैं।') },
        { sentence: bi('A feature that helps survive in a place is ___.', 'किसी स्थान पर जीने में सहायक विशेषता को ___ कहते हैं।'), options: [bi('grouping', 'समूहन'), bi('adaptation', 'अनुकूलन')], answer: 1, why: bi('Such features are called adaptations.', 'ऐसी विशेषताओं को अनुकूलन कहते हैं।') },
        { sentence: bi('Plants with one cotyledon are called ___.', 'एक बीजपत्र वाले पौधे ___ कहलाते हैं।'), options: [bi('monocots', 'एकबीजपत्री'), bi('dicots', 'द्विबीजपत्री')], answer: 0, why: bi('Mono means one.', 'एकबीजपत्री का अर्थ है एक बीजपत्र वाला।') },
        { sentence: bi('Wheat has ___ roots.', 'गेहूँ में ___ जड़ें होती हैं।'), options: [bi('fibrous', 'झकड़ा'), bi('tap', 'मूसला')], answer: 0, why: bi('Wheat has fibrous roots and parallel veins.', 'गेहूँ में झकड़ा जड़ें और समांतर शिरा-विन्यास होता है।') },
        { sentence: bi('A fish swims with its ___.', 'मछली अपने ___ से तैरती है।'), options: [bi('fins', 'पखों'), bi('legs', 'टाँगों'), bi('wings', 'पंखों')], answer: 0, why: bi('Fins help a fish swim.', 'पख मछली को तैरने में सहायता करते हैं।') },
        { sentence: bi('A cactus stores ___ in its stem.', 'नागफनी अपने तने में ___ संगृहीत करती है।'), options: [bi('water', 'जल'), bi('snow', 'बर्फ')], answer: 0, why: bi('This helps it live in a desert.', 'इससे वह मरुस्थल में जी पाती है।') },
      ],
    },
  ],
};
