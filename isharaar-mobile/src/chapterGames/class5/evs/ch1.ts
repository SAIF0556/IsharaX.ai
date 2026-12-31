/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 1: Water — The Essence of Life (जल — जीवन का आधार).
 * Book: Our Wondrous World, eeev101.pdf / ehev101.pdf. Game ids start with `c5-evs-ch1-`.
 * Test: __tests__/chapterGames/class5/evs/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { flame, iceCube, steam, tumbler } from '@/lineart/gen/science/ch7-9-lab';
import { rainStreaks, steelPot } from '@/lineart/gen/science/ch8-water';
import { SUBCONTINENT } from '@/lineart/gen/social/ch4-history-kit';
import { arrow, heron, hyacinth, waterBody } from '@/lineart/gen/class5/evs/kit';
import { CHAINS, CYCLE, GLASS_ML, GROUNDS, PLACES, RIVERS, SEAS, SPOON_ML } from '@/lineart/lessons/class5/evs/ch1';

const solid = bi('Solid', 'ठोस');
const liquid = bi('Liquid', 'द्रव');
const vapour = bi('Vapour', 'वाष्प');
const bay = SEAS.bay;
const arabian = SEAS.arabian;

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 1,
  topicId: 'class5.world.1',
  games: [
    {
      id: 'c5-evs-ch1-quiz',
      kind: 'quiz',
      title: bi('Water quiz', 'जल प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which form of water is an ice cube?', 'बर्फ़ का टुकड़ा पानी का कौन-सा रूप है?'),
          options: [solid, liquid, vapour],
          answer: 0,
          why: bi('Ice is hard and keeps its shape. It is solid water.', 'बर्फ़ कठोर है और अपना आकार रखती है। यह ठोस पानी है।'),
          scene: picture(d => iceCube(d, [160, 110], 80)),
        },
        {
          question: bi('Water boils on a stove. What rises from the pot?', 'चूल्हे पर पानी उबलता है। बर्तन से क्या उठता है?'),
          options: [bi('Steam', 'भाप'), bi('Ice', 'बर्फ़'), bi('Salt', 'नमक')],
          answer: 0,
          why: bi('Heat turns the water into steam, which is water vapour.', 'गर्मी पानी को भाप बना देती है। भाप जलवाष्प है।'),
          scene: picture(d => {
            steelPot(d, 160, 170, 90, 70);
            flame(d, [160, 196], 14);
            steam(d, [160, 90], { n: 3, gap: 22, h: 50 });
          }),
        },
        {
          question: bi(`All water fills a ${GLASS_ML} ml glass. How much is freshwater?`, `सारा पानी ${GLASS_ML} मिलीलीटर के गिलास में है। मीठा पानी कितना है?`),
          options: [bi(`One spoon, ${SPOON_ML} ml`, `एक चम्मच, ${SPOON_ML} मिलीलीटर`), bi('Half the glass', 'आधा गिलास'), bi('The whole glass', 'पूरा गिलास')],
          answer: 0,
          why: bi('Most water on Earth is salty. Very little is fresh.', 'पृथ्वी का ज़्यादातर पानी खारा है। मीठा पानी बहुत कम है।'),
          scene: picture(d => {
            tumbler(d, { x: 110, y: 190, w: 80, h: 130, level: 0.9 });
            thing(d, 'spoon', { at: [230, 130], size: 44 });
          }),
        },
        {
          question: bi('Which ground lets rain soak in and refill the groundwater?', 'किस ज़मीन से वर्षा का पानी अंदर जाकर भूमिगत जल भरता है?'),
          options: [GROUNDS[1].name, GROUNDS[0].name, GROUNDS[2].name],
          answer: 0,
          why: bi('Water can sink into open green ground, not into cement.', 'पानी खुली हरी ज़मीन में जा सकता है, सीमेंट में नहीं।'),
          scene: picture(d => {
            ground(d, 150);
            rainStreaks(d, { x: 100, y: 40, w: 120, h: 40 }, 6);
            [110, 140, 170, 200].forEach(x => d.line([x, 150], [x - 4, 136], { role: 'primary', stroke: 2.5 }));
            arrow(d, [160, 156], [160, 196], { role: 'accent' });
          }),
        },
        {
          question: bi('Who stands very still in water to catch fish?', 'कौन पानी में बिल्कुल स्थिर खड़ा रहकर मछली पकड़ता है?'),
          options: [bi('Pond heron', 'बगुला'), bi('Turtle', 'कछुआ'), bi('Dragonfly', 'व्याध पतंग')],
          answer: 0,
          why: bi('The pond heron waits on its long legs, then catches a fish.', 'बगुला अपने लंबे पैरों पर रुककर इंतज़ार करता है, फिर मछली पकड़ता है।'),
          scene: picture(d => {
            waterBody(d, 16, 304, 160, 210);
            glyph(d, heron, { at: [160, 205], size: 70, standing: true });
          }),
        },
        {
          question: bi('The Godavari flows east. Which sea does it reach?', 'गोदावरी पूर्व की ओर बहती है। वह किस सागर में मिलती है?'),
          options: [bay, arabian],
          answer: 0,
          why: bi('The Bay of Bengal lies to the east of India.', 'बंगाल की खाड़ी भारत के पूर्व में है।'),
          scene: picture(d => {
            d.poly(SUBCONTINENT, { stroke: 2.5, fill: 'tint', fillOpacity: 0.2 });
            d.path([[118, 130], [150, 136], [180, 144]], { role: 'primary', stroke: 3.5 });
            arrow(d, [168, 141], [182, 145], { role: 'primary' });
            d.text([248, 150], bay, { size: 13 });
            d.text([62, 170], arabian, { size: 13 });
          }),
        },
        {
          question: bi('This plant floats freely and spreads fast. What is it?', 'यह पौधा खुला तैरता है और तेज़ी से फैलता है। यह क्या है?'),
          options: [bi('Water hyacinth', 'जलकुंभी'), bi('Lotus', 'कमल'), bi('Reeds', 'नरकुल')],
          answer: 0,
          why: bi('Water hyacinth has no roots in the mud. It floats on top.', 'जलकुंभी की जड़ें कीचड़ में नहीं होतीं। यह ऊपर तैरती है।'),
          scene: picture(d => {
            waterBody(d, 16, 304, 110, 210);
            [90, 230].forEach(x => glyph(d, hyacinth, { at: [x, 110], size: 40 }));
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: water', 'सही या गलत: जल'),
      rounds: [
        { statement: bi('Most of the water on Earth is salty.', 'पृथ्वी का ज़्यादातर पानी खारा है।'), isTrue: true, why: bi('Seas and oceans are salty. Only a little water is fresh.', 'सागर और महासागर खारे हैं। थोड़ा ही पानी मीठा है।') },
        { statement: bi('We can drink sea water.', 'हम समुद्र का पानी पी सकते हैं।'), isTrue: false, why: bi('Sea water is salty. It is not fit for drinking.', 'समुद्र का पानी खारा है। यह पीने लायक नहीं है।') },
        { statement: bi('Ice is the solid form of water.', 'बर्फ़ पानी का ठोस रूप है।'), isTrue: true, why: bi('Water can be solid (ice), liquid or vapour.', 'पानी ठोस (बर्फ़), द्रव या वाष्प हो सकता है।') },
        { statement: bi('Rain soaks easily into a concrete road.', 'वर्षा का पानी कंक्रीट की सड़क में आसानी से समा जाता है।'), isTrue: false, why: bi('Cement keeps rain out. It runs off instead.', 'सीमेंट पानी को रोकता है। पानी बह जाता है।') },
        { statement: bi('The Narmada flows into the Bay of Bengal.', 'नर्मदा बंगाल की खाड़ी में मिलती है।'), isTrue: false, why: bi('The Narmada flows west into the Arabian Sea.', 'नर्मदा पश्चिम की ओर बहकर अरब सागर में मिलती है।') },
        { statement: bi('The Luni river does not flow into any sea.', 'लूणी नदी किसी सागर में नहीं मिलती।'), isTrue: true, why: bi('It ends in the marshy land of the Rann of Kutch.', 'यह कच्छ के रण की दलदली ज़मीन में ख़त्म होती है।') },
        { statement: bi('A water snake is harmful to people.', 'जलीय सर्प लोगों के लिए ख़तरनाक है।'), isTrue: false, why: bi('The water snake is harmless. It eats fish and frogs.', 'जलीय सर्प ज़हरीला नहीं है। यह मछलियाँ और मेंढक खाता है।') },
        { statement: bi('India has a water museum in New Delhi.', 'नई दिल्ली में भारत का एक जल संग्रहालय है।'), isTrue: true, why: bi('The Jal Shakti Museum shows our water heritage and asks us to save water.', 'जल शक्ति संग्रहालय हमारी जल परंपरा दिखाता है और पानी बचाने को कहता है।') },
      ],
    },
    {
      id: 'c5-evs-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('Match each kind of water with what is true about it.', 'हर तरह के पानी को उसकी सही बात से मिलाओ।'),
          pairs: [
            { left: bi('Ocean water', 'महासागर का पानी'), right: bi('Not fit to drink', 'पीने लायक नहीं') },
            { left: bi('Snow', 'बर्फ़'), right: bi('Solid water', 'ठोस पानी') },
            { left: bi('Steam', 'भाप'), right: bi('Water vapour', 'जलवाष्प') },
            { left: bi('Rainwater', 'वर्षा का पानी'), right: bi('Freshwater', 'मीठा पानी') },
          ],
          why: bi('Sea water is salty; snow is solid; steam is vapour; rain is fresh.', 'समुद्री पानी खारा; बर्फ़ ठोस; भाप वाष्प; वर्षा का पानी मीठा।'),
        },
        {
          prompt: bi('Match the animal with what it has or does.', 'जंतु को उसकी विशेषता से मिलाओ।'),
          pairs: [
            { left: bi('Pond heron', 'बगुला'), right: bi('Long thin legs', 'लंबे पतले पैर') },
            { left: bi('Dragonfly', 'व्याध पतंग'), right: bi('Eats mosquitoes', 'मच्छर खाती है') },
            { left: bi('Water scorpion', 'जलीय बिच्छू'), right: bi('Breathing tube at its tail', 'पूँछ में साँस की नली') },
            { left: bi('Fish', 'मछली'), right: bi('Fins to swim', 'तैरने के लिए मीनपक्ष') },
          ],
        },
        {
          prompt: bi('Match the place with its state.', 'जगह को उसके राज्य से मिलाओ।'),
          pairs: PLACES.map(p => ({ left: p.name, right: p.state })),
          why: bi('These places are in the "Do you know?" boxes of the chapter.', 'ये जगहें पाठ के "क्या आप जानते हैं?" में हैं।'),
        },
        {
          prompt: bi('Match the water plant with how it grows.', 'जलीय पौधे को उसके उगने के ढंग से मिलाओ।'),
          pairs: [
            { left: bi('Reeds', 'नरकुल'), right: bi('At the edge of a pond', 'तालाब के किनारे') },
            { left: bi('Lotus', 'कमल'), right: bi('Roots in the pond bed', 'जड़ें तालाब के तल में') },
            { left: bi('Water hyacinth', 'जलकुंभी'), right: bi('Floats freely', 'खुली तैरती है') },
          ],
        },
        {
          prompt: bi('Match what we did with what we saw.', 'हमने जो किया, उसे जो देखा उससे मिलाओ।'),
          pairs: [
            { left: bi('Ice in a steel glass', 'स्टील के गिलास में बर्फ़'), right: bi('Drops on the outside', 'बाहर बूँदें') },
            { left: bi('Water on a hot stove', 'गर्म चूल्हे पर पानी'), right: bi('It boils into steam', 'उबलकर भाप बनता है') },
            { left: bi('Water in the sun for days', 'कई दिन धूप में पानी'), right: bi('The level goes down', 'स्तर नीचे जाता है') },
            { left: bi('Water poured on soil', 'मिट्टी पर डाला पानी'), right: bi('It soaks in', 'अंदर समा जाता है') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch1-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Is it freshwater or salty water?', 'यह मीठा पानी है या खारा पानी?'),
          bins: [bi('Freshwater', 'मीठा पानी'), bi('Salty water', 'खारा पानी')],
          items: [
            { text: bi('River', 'नदी'), bin: 0 },
            { text: bi('Ocean', 'महासागर'), bin: 1 },
            { text: bi('Rain', 'वर्षा'), bin: 0 },
            { text: bi('Pond', 'तालाब'), bin: 0 },
            { text: bi('Sea', 'समुद्र'), bin: 1 },
            { text: bi('Well', 'कुआँ'), bin: 0 },
          ],
          why: bi('Seas and oceans are salty. Rain, rivers, ponds and wells are fresh.', 'सागर और महासागर खारे हैं। वर्षा, नदी, तालाब और कुएँ का पानी मीठा है।'),
        },
        {
          prompt: bi('Does it let rain soak into the ground?', 'क्या इससे वर्षा का पानी ज़मीन में जाता है?'),
          bins: [bi('Lets rain in', 'पानी अंदर जाता है'), bi('Keeps rain out', 'पानी रुकता है')],
          items: [
            { text: GROUNDS[1].name, bin: 0 },
            { text: GROUNDS[0].name, bin: 1 },
            { text: GROUNDS[2].name, bin: 1 },
            { text: bi('Soak pit', 'सोकपिट'), bin: 0 },
            { text: bi('Pond', 'तालाब'), bin: 0 },
            { text: bi('Cement yard', 'सीमेंट का आँगन'), bin: 1 },
          ],
          why: bi('Open ground, soak pits and ponds let water sink in. Cement does not.', 'खुली ज़मीन, सोकपिट और तालाब से पानी अंदर जाता है। सीमेंट से नहीं।'),
        },
        {
          prompt: bi('Where does each river end?', 'हर नदी कहाँ जाकर मिलती है?'),
          bins: [bay, arabian],
          items: RIVERS.filter(r => r.name.en !== 'Brahmaputra').map(r => ({ text: r.name, bin: r.sea === 'bay' ? 0 : 1 })),
          why: bi('Rivers flowing east reach the Bay of Bengal. Rivers flowing west reach the Arabian Sea.', 'पूर्व की ओर बहने वाली नदियाँ बंगाल की खाड़ी में, पश्चिम की ओर वाली अरब सागर में मिलती हैं।'),
        },
        {
          prompt: bi('Which form of water is it?', 'यह पानी का कौन-सा रूप है?'),
          bins: [solid, liquid, vapour],
          items: [
            { text: bi('Ice', 'बर्फ़'), bin: 0 },
            { text: bi('Hail', 'ओले'), bin: 0 },
            { text: bi('Rain', 'वर्षा'), bin: 1 },
            { text: bi('River water', 'नदी का पानी'), bin: 1 },
            { text: bi('Steam', 'भाप'), bin: 2 },
            { text: bi('Vapour in the air', 'हवा की वाष्प'), bin: 2 },
          ],
          why: bi('Ice and hail are solid, rain is liquid, steam is vapour.', 'बर्फ़ और ओले ठोस, वर्षा द्रव, भाप वाष्प है।'),
        },
        {
          prompt: bi('Does it live in water or on land?', 'यह पानी में रहता है या ज़मीन पर?'),
          bins: [bi('In water', 'पानी में'), bi('On land', 'ज़मीन पर')],
          items: [
            { text: bi('Fish', 'मछली'), bin: 0 },
            { text: bi('Water scorpion', 'जलीय बिच्छू'), bin: 0 },
            { text: bi('Cow', 'गाय'), bin: 1 },
            { text: bi('Water hyacinth', 'जलकुंभी'), bin: 0 },
            { text: bi('Camel', 'ऊँट'), bin: 1 },
            { text: bi('Hen', 'मुर्गी'), bin: 1 },
          ],
          why: bi('Land animals cannot breathe in water. Fish, water scorpions and water plants live in it.', 'स्थल के जंतु पानी में साँस नहीं ले सकते। मछली, जलीय बिच्छू और जलीय पौधे पानी में रहते हैं।'),
        },
      ],
    },
    {
      id: 'c5-evs-ch1-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Put the water cycle in order.', 'जल-चक्र को क्रम से लगाओ।'), items: CYCLE, why: bi('Heat makes vapour, vapour makes clouds, clouds give rain, rain flows back.', 'गर्मी से वाष्प, वाष्प से बादल, बादल से वर्षा, फिर पानी वापस बहता है।') },
        {
          prompt: bi('Put the bag activity in order.', 'थैली वाली गतिविधि को क्रम से लगाओ।'),
          items: [bi('Draw sun and clouds on a bag', 'थैली पर सूर्य और बादल बनाओ'), bi('Add water and seal the bag', 'पानी डालकर थैली बंद करो'), bi('Hang it in sunlight', 'उसे धूप में टाँगो'), bi('Drops form at the top', 'ऊपर बूँदें बनती हैं')],
        },
        {
          prompt: bi('How does rain become groundwater?', 'वर्षा का पानी भूमिगत जल कैसे बनता है?'),
          items: [bi('Rain falls', 'वर्षा होती है'), bi('It soaks into the soil', 'पानी मिट्टी में समाता है'), bi('It sinks through rocks', 'चट्टानों से नीचे जाता है'), bi('It collects deep down', 'गहराई में जमा होता है'), bi('A well brings it up', 'कुआँ उसे ऊपर लाता है')],
        },
        {
          prompt: bi('Put the mustard seed activity in order.', 'सरसों के दानों वाली गतिविधि क्रम से लगाओ।'),
          items: [bi('Crumple a newspaper', 'अख़बार मरोड़ो'), bi('Press a flat sheet on top', 'ऊपर सीधा पन्ना दबाओ'), bi('Pour seeds on the top', 'सबसे ऊपर दाने डालो'), bi('Seeds roll down', 'दाने नीचे लुढ़कते हैं'), bi('Seeds gather in low places', 'दाने नीची जगह जमा होते हैं')],
        },
        { prompt: bi('Order the food chain: each eats the one before it.', 'खाद्य शृंखला क्रम से लगाओ: हर जीव पिछले को खाता है।'), items: [...CHAINS[1]], why: bi('The dragonfly eats the mosquito, the frog eats the dragonfly, the snake eats the frog.', 'व्याध पतंग मच्छर को, मेंढक व्याध पतंग को, सर्प मेंढक को खाता है।') },
      ],
    },
    {
      id: 'c5-evs-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Most of the water on Earth is ___.', 'पृथ्वी का ज़्यादातर पानी ___ है।'), options: [bi('salty', 'खारा'), bi('fresh', 'मीठा'), bi('frozen', 'जमा हुआ')], answer: 0, why: bi('Seas and oceans hold most of the water, and they are salty.', 'ज़्यादातर पानी सागरों और महासागरों में है, जो खारे हैं।') },
        { sentence: bi('The never-ending circle of water is the water ___.', 'पानी के इस कभी न रुकने वाले चक्र को ___ कहते हैं।'), options: [bi('cycle', 'जल-चक्र'), bi('table', 'जल-स्तर'), bi('fall', 'जल प्रपात')], answer: 0, why: bi('Water goes up as vapour and comes down as rain, again and again.', 'पानी वाष्प बनकर ऊपर जाता है और वर्षा बनकर लौटता है, बार-बार।') },
        { sentence: bi('Water stored deep under the ground is called ___.', 'ज़मीन के नीचे गहराई में जमा पानी ___ कहलाता है।'), options: [bi('groundwater', 'भूमिगत जल'), bi('sea water', 'समुद्री पानी'), bi('vapour', 'वाष्प')], answer: 0, why: bi('Rain sinks through soil and rocks and collects as groundwater.', 'वर्षा का पानी मिट्टी और चट्टानों से होकर भूमिगत जल बनता है।') },
        { sentence: bi('High in the sky, water vapour cools and forms ___.', 'ऊपर आसमान में जलवाष्प ठंडी होकर ___ बनाती है।'), options: [bi('clouds', 'बादल'), bi('salt', 'नमक'), bi('soil', 'मिट्टी')], answer: 0, why: bi('Clouds form from cooled vapour, and rain falls from clouds.', 'ठंडी वाष्प से बादल बनते हैं, और बादलों से वर्षा होती है।') },
        { sentence: bi('A fish uses its ___ to swim.', 'मछली तैरने के लिए अपने ___ चलाती है।'), options: [bi('fins', 'मीनपक्ष'), bi('legs', 'पैर'), bi('beak', 'चोंच')], answer: 0, why: bi('Fish have fins, not legs, for moving in water.', 'पानी में चलने के लिए मछली के पैर नहीं, मीनपक्ष होते हैं।') },
        { sentence: bi('The waxy coat on a leaf keeps out too much ___.', 'पत्ती पर मोम की परत ज़्यादा ___ को अंदर नहीं आने देती।'), options: [bi('water', 'पानी'), bi('sunlight', 'धूप'), bi('soil', 'मिट्टी')], answer: 0, why: bi('Like wax crayon on paper, the coat makes water roll off.', 'कागज़ पर मोम के रंग की तरह, यह परत पानी को लुढ़का देती है।') },
      ],
    },
  ],
};

