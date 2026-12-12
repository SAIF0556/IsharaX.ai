/**
 * Chapter games for Class 6 Science, chapter 8: A Journey through States of Water (जल की विविध अवस्थाओं की यात्रा).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch8-`.
 * Test: __tests__/chapterGames/class6/science/ch8.test.ts.
 * Facts come from the book (fhcu108.pdf): melting, evaporation, freezing, condensation; humidity; the cooling effect;
 * the water cycle; how clouds form.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { cloudShape } from '@/lineart/gen/science/ch8-water';
import { iceCube, label, tumbler } from '@/lineart/gen/science/ch7-9-lab';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 8,
  topicId: 'class6.science.8',
  games: [
    {
      id: 'science-ch8-water-quiz',
      kind: 'quiz',
      title: bi('Water quiz', 'जल प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Ice and water are...', 'बर्फ और जल...'),
          options: [bi('the same substance in two states', 'एक ही पदार्थ की दो अवस्थाएँ हैं'), bi('two different substances', 'दो भिन्न पदार्थ हैं')],
          answer: 0,
          why: bi('Ice melts into water: they are two forms of one substance.', 'बर्फ पिघलकर जल बनती है: ये एक ही पदार्थ के दो रूप हैं।'),
          scene: picture(d => {
            iceCube(d, [100, 110], 40, { at: 0 });
            tumbler(d, { x: 220, y: 150, w: 56, h: 76, level: 0.7, at: 0.6 });
            label(d, [100, 190], bi('ice', 'बर्फ'), { at: 1 });
            label(d, [220, 190], bi('water', 'जल'), { at: 1 });
          }),
        },
        {
          question: bi('What is water changing into water vapour called?', 'जल के जलवाष्प में बदलने को क्या कहते हैं?'),
          options: [bi('Evaporation', 'वाष्पीकरण'), bi('Condensation', 'संघनन'), bi('Melting', 'पिघलना'), bi('Freezing', 'हिमीकरण')],
          answer: 0,
          why: bi('Liquid water turning into vapour is evaporation.', 'द्रव जल का वाष्प बनना वाष्पीकरण है।'),
        },
        {
          question: bi('Water vapour changing into liquid water is called...', 'जलवाष्प के द्रव जल में बदलने को क्या कहते हैं?'),
          options: [bi('Condensation', 'संघनन'), bi('Evaporation', 'वाष्पीकरण'), bi('Melting', 'पिघलना')],
          answer: 0,
          why: bi('Vapour turning into liquid is condensation.', 'वाष्प का द्रव बनना संघनन है।'),
        },
        {
          question: bi('Drops appear on the outside of a glass of ice water. Where do they come from?', 'बर्फ-जल वाले गिलास के बाहर बूँदें दिखती हैं। ये कहाँ से आती हैं?'),
          options: [bi('Vapour in the air condenses', 'वायु की जलवाष्प संघनित होती है'), bi('Water leaks through the glass', 'जल गिलास से रिसता है'), bi('The glass makes water', 'गिलास जल बनाता है')],
          answer: 0,
          why: bi('The water level did not go down, so it is not a leak.', 'जल का स्तर कम नहीं हुआ, इसलिए यह रिसाव नहीं है।'),
        },
        {
          question: bi('On which day do wet clothes dry fastest?', 'गीले कपड़े किस दिन सबसे जल्दी सूखते हैं?'),
          options: [bi('A sunny, windy day', 'धूप और हवा वाला दिन'), bi('A rainy day', 'वर्षा का दिन'), bi('A cold, damp day', 'ठंडा और सीलन भरा दिन')],
          answer: 0,
          why: bi('Sun and wind speed up evaporation.', 'धूप और हवा वाष्पीकरण को तीव्र करती हैं।'),
        },
        {
          question: bi('Water vapour is which state of water?', 'जलवाष्प जल की कौन-सी अवस्था है?'),
          options: [bi('Gas', 'गैस'), bi('Solid', 'ठोस'), bi('Liquid', 'द्रव')],
          answer: 0,
          why: bi('Water vapour is the gas state; we cannot see it.', 'जलवाष्प गैसीय अवस्था है; वह दिखाई नहीं देती।'),
        },
        {
          question: bi('What is the amount of water vapour in the air called?', 'वायु में जलवाष्प की मात्रा को क्या कहते हैं?'),
          options: [bi('Humidity', 'आर्द्रता'), bi('Evaporation', 'वाष्पीकरण'), bi('Rain', 'वर्षा')],
          answer: 0,
          why: bi('When humidity is high, clothes dry slowly.', 'आर्द्रता अधिक हो तो कपड़े देर से सूखते हैं।'),
          scene: picture(d => {
            cloudShape(d, [160, 90], 150, { at: 0 });
            label(d, [160, 190], bi('vapour in air', 'वायु में जलवाष्प'), { at: 0.6, size: 16 });
          }),
        },
      ],
    },
    {
      id: 'science-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: water', 'सही या गलत: जल'),
      rounds: [
        { statement: bi('Ice is the liquid state of water.', 'बर्फ जल की द्रव अवस्था है।'), isTrue: false, why: bi('Ice is the solid state.', 'बर्फ ठोस अवस्था है।') },
        { statement: bi('Water takes the shape of its vessel.', 'जल पात्र का आकार ले लेता है।'), isTrue: true, why: bi('Liquids flow and take the shape of the vessel.', 'द्रव बहते हैं और पात्र का आकार ले लेते हैं।') },
        { statement: bi('We can see water vapour in the air.', 'हम वायु में जलवाष्प देख सकते हैं।'), isTrue: false, why: bi('Water vapour is invisible. Steam is visible because of tiny drops.', 'जलवाष्प अदृश्य है। भाप में छोटी बूँदें होने से वह दिखती है।') },
        { statement: bi('Water evaporates only when it boils.', 'जल केवल उबलने पर ही वाष्पित होता है।'), isTrue: false, why: bi('Evaporation also goes on at room temperature.', 'वाष्पीकरण सामान्य ताप पर भी होता है।') },
        { statement: bi('Clothes dry slowly on a rainy day.', 'वर्षा के दिन कपड़े देर से सूखते हैं।'), isTrue: true, why: bi('The air already has much vapour: the humidity is high.', 'वायु में पहले से जलवाष्प अधिक है: आर्द्रता अधिक है।') },
        { statement: bi('Drops on a cold glass came through the glass.', 'ठंडे गिलास पर बूँदें गिलास के आर-पार से आईं।'), isTrue: false, why: bi('Vapour in the air condensed on the cold glass.', 'वायु की जलवाष्प ठंडे गिलास पर संघनित हुई।') },
        { statement: bi('Spread-out water evaporates faster.', 'फैला हुआ जल तीव्रता से वाष्पित होता है।'), isTrue: true, why: bi('More water touches the air.', 'अधिक जल वायु के संपर्क में आता है।') },
        { statement: bi('Wind makes evaporation slower.', 'हवा वाष्पीकरण को धीमा करती है।'), isTrue: false, why: bi('Faster wind makes water evaporate faster.', 'तेज हवा से जल तीव्रता से वाष्पित होता है।') },
      ],
    },
    {
      id: 'science-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('A solid changing into a liquid is called ___.', 'ठोस के द्रव में बदलने को ___ कहते हैं।'), options: [bi('melting', 'पिघलना'), bi('freezing', 'हिमीकरण')], answer: 0, why: bi('Ice melting into water is an example.', 'बर्फ का जल बनना इसका उदाहरण है।') },
        { sentence: bi('A liquid changing into a solid is called ___.', 'द्रव के ठोस में बदलने को ___ कहते हैं।'), options: [bi('freezing', 'हिमीकरण'), bi('melting', 'पिघलना')], answer: 0, why: bi('Water becomes ice in a freezer.', 'फ्रीजर में जल बर्फ बन जाता है।') },
        { sentence: bi('A gas changing into a liquid is called ___.', 'गैस के द्रव में बदलने को ___ कहते हैं।'), options: [bi('condensation', 'संघनन'), bi('evaporation', 'वाष्पीकरण'), bi('melting', 'पिघलना')], answer: 0, why: bi('Vapour cools and becomes drops.', 'वाष्प ठंडी होकर बूँदें बन जाती है।') },
        { sentence: bi('Water vapour is the ___ state of water.', 'जलवाष्प जल की ___ अवस्था है।'), options: [bi('gas', 'गैसीय'), bi('solid', 'ठोस')], answer: 0, why: bi('It spreads to fill all the space.', 'वह सारे स्थान में फैल जाती है।') },
        { sentence: bi('Water leaving a matka by evaporation makes the water inside ___.', 'मटके से जल के वाष्पित होने पर अंदर का जल ___ हो जाता है।'), options: [bi('cooler', 'ठंडा'), bi('warmer', 'गरम')], answer: 0, why: bi('This is the cooling effect of evaporation.', 'यह वाष्पीकरण का शीतलन प्रभाव है।') },
        { sentence: bi('Many tiny droplets floating together make a ___.', 'बहुत-सी छोटी जलकणिकाएँ मिलकर ___ बनाती हैं।'), options: [bi('cloud', 'बादल'), bi('river', 'नदी')], answer: 0, why: bi('Vapour condenses into droplets high up.', 'ऊँचाई पर जलवाष्प संघनित होकर जलकणिकाएँ बनाती है।') },
      ],
    },
    {
      id: 'science-ch8-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('The water cycle.', 'जल चक्र।'),
          items: [bi('Water evaporates from the sea', 'समुद्र से जल वाष्पित होता है'), bi('Vapour rises and cools', 'जलवाष्प ऊपर उठकर ठंडी होती है'), bi('Vapour condenses into clouds', 'जलवाष्प संघनित होकर बादल बनाती है'), bi('Rain or snow falls', 'वर्षा या हिम गिरता है'), bi('Water flows back to the sea', 'जल बहकर समुद्र में लौटता है')],
          why: bi('The cycle goes round and round.', 'यह चक्र बार-बार चलता रहता है।'),
        },
        {
          prompt: bi('How a cloud and rain form.', 'बादल और वर्षा कैसे बनते हैं।'),
          items: [bi('Moist air rises', 'जलवाष्प वाली वायु ऊपर उठती है'), bi('The air gets colder', 'वायु ठंडी होती जाती है'), bi('Droplets form around dust', 'धूल के कणों पर जलकणिकाएँ बनती हैं'), bi('Droplets join into big drops', 'जलकणिकाएँ मिलकर बड़ी बूँदें बनाती हैं'), bi('Heavy drops fall as rain', 'भारी बूँदें वर्षा बनकर गिरती हैं')],
          why: bi('Drops fall when they are too heavy to float.', 'बूँदें इतनी भारी हो जाएँ कि तैर न सकें, तब गिरती हैं।'),
        },
        {
          prompt: bi('Drops under a steel plate.', 'स्टील की प्लेट के नीचे बूँदें।'),
          items: [bi('Boil water in a pot', 'बर्तन में जल उबालो'), bi('Cover it with a steel plate', 'उसे स्टील की प्लेट से ढको'), bi('Vapour touches the cold plate', 'जलवाष्प ठंडी प्लेट को छूती है'), bi('Drops form under the plate', 'प्लेट के नीचे बूँदें बनती हैं')],
          why: bi('Vapour condenses on the cooler plate.', 'वाष्प ठंडी प्लेट पर संघनित होती है।'),
        },
        {
          prompt: bi('Heat water step by step.', 'जल को क्रमशः गरम करो।'),
          items: [bi('Ice (solid)', 'बर्फ (ठोस)'), bi('Water (liquid)', 'जल (द्रव)'), bi('Water vapour (gas)', 'जलवाष्प (गैस)')],
          why: bi('Heat changes ice to water and water to vapour.', 'ऊष्मा देने से बर्फ जल बनती है और जल जलवाष्प।'),
        },
        {
          prompt: bi('A fair test of drying.', 'सूखने की सही जाँच।'),
          items: [bi('Take the same amount of water in a cap and a plate', 'ढक्कन और प्लेट में समान जल लो'), bi('Keep them side by side', 'दोनों को पास-पास रखो'), bi('Watch them', 'दोनों को देखते रहो'), bi('Note which dries first', 'लिखो कि कौन पहले सूखा')],
          why: bi('Only the open area is different.', 'केवल खुला क्षेत्र भिन्न है।'),
        },
      ],
    },
    {
      id: 'science-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each change with its meaning.', 'हर परिवर्तन को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Melting', 'पिघलना'), right: bi('Solid to liquid', 'ठोस से द्रव') },
            { left: bi('Freezing', 'हिमीकरण'), right: bi('Liquid to solid', 'द्रव से ठोस') },
            { left: bi('Evaporation', 'वाष्पीकरण'), right: bi('Liquid to gas', 'द्रव से गैस') },
            { left: bi('Condensation', 'संघनन'), right: bi('Gas to liquid', 'गैस से द्रव') },
          ],
        },
        {
          prompt: bi('Match each state with an example.', 'हर अवस्था को उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Solid', 'ठोस'), right: bi('Stone', 'पत्थर') },
            { left: bi('Liquid', 'द्रव'), right: bi('Milk', 'दूध') },
            { left: bi('Gas', 'गैस'), right: bi('Oxygen', 'ऑक्सीजन') },
          ],
        },
        {
          prompt: bi('Match each event with its change.', 'हर घटना को उसके परिवर्तन से मिलाओ।'),
          pairs: [
            { left: bi('Wet clothes dry', 'गीले कपड़े सूखते हैं'), right: bi('Evaporation', 'वाष्पीकरण') },
            { left: bi('Dew on plants', 'पौधों पर ओस'), right: bi('Condensation', 'संघनन') },
            { left: bi('Ice in a cup becomes water', 'कप की बर्फ जल बनती है'), right: bi('Melting', 'पिघलना') },
            { left: bi('Water in a freezer becomes ice', 'फ्रीजर में जल बर्फ बनता है'), right: bi('Freezing', 'हिमीकरण') },
          ],
        },
        {
          prompt: bi('Match each condition with its effect on drying.', 'हर स्थिति को सूखने पर उसके प्रभाव से मिलाओ।'),
          pairs: [
            { left: bi('Sunlight', 'धूप'), right: bi('Faster evaporation', 'तीव्र वाष्पीकरण') },
            { left: bi('Fast wind', 'तेज हवा'), right: bi('Clothes dry quickly', 'कपड़े जल्दी सूखते हैं') },
            { left: bi('High humidity', 'अधिक आर्द्रता'), right: bi('Slower evaporation', 'धीमा वाष्पीकरण') },
            { left: bi('Water spread wide', 'फैला हुआ जल'), right: bi('More air contact', 'वायु से अधिक संपर्क') },
          ],
        },
        {
          prompt: bi('Match each number of figure 8.5 with its change.', 'चित्र 8.5 की हर संख्या को परिवर्तन से मिलाओ।'),
          pairs: [
            { left: bi('Change 1', 'परिवर्तन 1'), right: bi('Melting', 'पिघलना') },
            { left: bi('Change 2', 'परिवर्तन 2'), right: bi('Evaporation', 'वाष्पित होना') },
            { left: bi('Change 3', 'परिवर्तन 3'), right: bi('Freezing', 'जमना') },
            { left: bi('Change 4', 'परिवर्तन 4'), right: bi('Condensation', 'संघनित होना') },
          ],
          why: bi('1 and 2 happen on heating; 3 and 4 on cooling.', '1 और 2 गरम करने पर, 3 और 4 ठंडा करने पर होते हैं।'),
        },
      ],
    },
    {
      id: 'science-ch8-sort',
      kind: 'sort',
      title: bi('Sort the examples', 'उदाहरणों को बाँटो'),
      rounds: [
        {
          prompt: bi('Which state is each one?', 'हर एक कौन-सी अवस्था है?'),
          bins: [bi('Solid', 'ठोस'), bi('Liquid', 'द्रव'), bi('Gas', 'गैस')],
          items: [
            { text: bi('Stone', 'पत्थर'), bin: 0 },
            { text: bi('Wood', 'लकड़ी'), bin: 0 },
            { text: bi('Milk', 'दूध'), bin: 1 },
            { text: bi('Oil', 'तेल'), bin: 1 },
            { text: bi('Oxygen', 'ऑक्सीजन'), bin: 2 },
            { text: bi('Carbon dioxide', 'कार्बन डाइऑक्साइड'), bin: 2 },
          ],
        },
        {
          prompt: bi('Does the clothes drying become faster or slower?', 'कपड़े सूखना तेज होगा या धीमा?'),
          bins: [bi('Dries faster', 'जल्दी सूखता है'), bi('Dries slower', 'देर से सूखता है')],
          items: [
            { text: bi('Bright sunlight', 'तेज धूप'), bin: 0 },
            { text: bi('Strong wind', 'तेज हवा'), bin: 0 },
            { text: bi('Clothes spread out wide', 'कपड़े फैलाकर'), bin: 0 },
            { text: bi('Rainy day', 'वर्षा का दिन'), bin: 1 },
            { text: bi('High humidity', 'अधिक आर्द्रता'), bin: 1 },
            { text: bi('Cool shade', 'ठंडी छाया'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it happen on heating or on cooling?', 'यह गरम करने पर होता है या ठंडा करने पर?'),
          bins: [bi('On heating', 'गरम करने पर'), bi('On cooling', 'ठंडा करने पर')],
          items: [
            { text: bi('Ice melts', 'बर्फ पिघलती है'), bin: 0 },
            { text: bi('Water boils away', 'जल उबलकर उड़ता है'), bin: 0 },
            { text: bi('Wax melts', 'मोम पिघलता है'), bin: 0 },
            { text: bi('Water becomes ice', 'जल बर्फ बनता है'), bin: 1 },
            { text: bi('Dew forms', 'ओस बनती है'), bin: 1 },
            { text: bi('Coconut oil turns solid', 'नारियल का तेल ठोस होता है'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which form of water is it?', 'यह जल का कौन-सा रूप है?'),
          bins: [bi('Solid', 'ठोस'), bi('Liquid', 'द्रव'), bi('Gas', 'गैस')],
          items: [
            { text: bi('Ice cube', 'बर्फ का टुकड़ा'), bin: 0 },
            { text: bi('Hailstone', 'ओला'), bin: 0 },
            { text: bi('Rain', 'वर्षा की बूँद'), bin: 1 },
            { text: bi('River water', 'नदी का जल'), bin: 1 },
            { text: bi('Water vapour', 'जलवाष्प'), bin: 2 },
          ],
        },
        {
          prompt: bi('Evaporation or condensation?', 'वाष्पीकरण या संघनन?'),
          bins: [bi('Evaporation', 'वाष्पीकरण'), bi('Condensation', 'संघनन')],
          items: [
            { text: bi('Wet clothes drying', 'गीले कपड़े सूखना'), bin: 0 },
            { text: bi('A puddle disappearing', 'गड्ढे का जल घटना'), bin: 0 },
            { text: bi('A mopped floor drying', 'पोंछे फर्श का सूखना'), bin: 0 },
            { text: bi('Drops on a cold glass', 'ठंडे गिलास पर बूँदें'), bin: 1 },
            { text: bi('Dew on grass', 'घास पर ओस'), bin: 1 },
            { text: bi('Drops under a pot lid', 'ढक्कन के नीचे बूँदें'), bin: 1 },
          ],
        },
      ],
    },
  ],
};
