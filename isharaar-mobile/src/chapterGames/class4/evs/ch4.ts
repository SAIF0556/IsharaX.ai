/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 4: Growing up with Nature (प्रकृति की गोद में).
 * Book: Our Wondrous World, deev104.pdf / dhev104.pdf. Game ids start with `c4-evs-ch4-`.
 * Test: __tests__/chapterGames/class4/evs/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { solarPanel } from '@/lineart/gen/science/ch11-treasures';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { clayHouse, firstAidBox, gondDeer, grainPot, palashTree, tumri } from '@/lineart/gen/class4/evs/kit';
import { DYE_BOIL, NATURE_FESTIVALS, PALASH, TUMRI } from '@/lineart/lessons/class4/evs/ch4';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 4,
  topicId: 'class4.world.4',
  games: [
    {
      id: 'c4-evs-ch4-quiz',
      kind: 'quiz',
      title: bi('Growing up with nature quiz', 'प्रकृति की गोद में: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This tree has flame-like flowers. What is it?', 'इस पेड़ पर ज्वाला जैसे फूल हैं। यह कौन-सा पेड़ है?'),
          options: [bi('Palash', 'पलाश'), bi('Banyan', 'बरगद'), bi('Neem', 'नीम')],
          answer: 0,
          why: bi(`Palash is called the ${PALASH.nickname.en.toLowerCase()}.`, `पलाश को ${PALASH.nickname.hi} कहते हैं।`),
          scene: picture(d => {
            ground(d);
            glyph(d, palashTree, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('What is this village house made of?', 'गाँव का यह घर किससे बना है?'),
          options: [bi('Glass and steel', 'काँच और लोहा'), bi('Clay, hay and cow dung', 'मिट्टी, घास और गोबर'), bi('Plastic', 'प्लास्टिक')],
          answer: 1,
          why: bi('Village houses use natural materials.', 'गाँव के घर प्राकृतिक सामग्री से बनते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, clayHouse, { at: [160, 196], size: 76, standing: true });
          }),
        },
        {
          question: bi('This panel turns sunlight into electricity. What is it called?', 'यह पैनल धूप से बिजली बनाता है। इसे क्या कहते हैं?'),
          options: [bi('Mirror', 'दर्पण'), bi('Window', 'खिड़की'), bi('Solar panel', 'सौर पैनल')],
          answer: 2,
          why: bi('The village became fully solar-powered.', 'गाँव पूरी तरह सौर ऊर्जा से चलने लगा।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [60, 50], size: 22 });
            glyph(d, solarPanel, { at: [180, 140], size: 50 });
          }),
        },
        {
          question: bi('Which art form paints animals and trees on walls with natural colours?', 'कौन-सी कला दीवारों पर प्राकृतिक रंगों से पशु और पेड़ बनाती है?'),
          options: [bi('Gond art', 'गोंड कला'), bi('Photography', 'फ़ोटोग्राफ़ी')],
          answer: 0,
          why: bi('Gond artists paint trees, animals, birds and people.', 'गोंड कलाकार पेड़, पशु, पक्षी और मनुष्य बनाते हैं।'),
          scene: picture(d => glyph(d, gondDeer, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('What lines the inside of this grain pot?', 'अनाज के इस बर्तन के अंदर क्या बिछाया जाता है?'),
          options: [bi('Paper', 'कागज़'), bi('Neem leaves', 'नीम की पत्तियाँ'), bi('Cloth', 'कपड़ा')],
          answer: 1,
          why: bi('Neem leaves keep insects and pests away from grain.', 'नीम की पत्तियाँ अनाज को कीड़ों से बचाती हैं।'),
          scene: picture(d => glyph(d, grainPot, { at: [160, 120], size: 70 })),
        },
        {
          question: bi(`This container is made from a dried bottle gourd. What is it called in ${TUMRI.state.en}?`, `यह पात्र सूखी लौकी से बना है। ${TUMRI.state.hi} में इसे क्या कहते हैं?`),
          options: [bi('Matka', 'मटका'), bi('Tumri', 'तुमड़ी'), bi('Thali', 'थाली')],
          answer: 1,
          why: bi('A tumri is used to store things in Uttarakhand.', 'उत्तराखंड में तुमड़ी में चीज़ें रखी जाती हैं।'),
          scene: picture(d => glyph(d, tumri, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('What do we keep in this box?', 'इस पेटी में हम क्या रखते हैं?'),
          options: [bi('Toys', 'खिलौने'), bi('Clothes', 'कपड़े'), bi('Medicines', 'दवाइयाँ')],
          answer: 2,
          why: bi('A first-aid box holds medicines and a mosquito cream.', 'प्राथमिक उपचार पेटी में दवाइयाँ और मच्छर भगाने वाली क्रीम रहती है।'),
          scene: picture(d => glyph(d, firstAidBox, { at: [160, 120], size: 60 })),
        },
      ],
    },
    {
      id: 'c4-evs-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: nature and us', 'सही या गलत: प्रकृति और हम'),
      rounds: [
        {
          statement: bi('In Gujarat, Palash is called Kesuda.', 'गुजरात में पलाश को केसुदा कहते हैं।'),
          isTrue: true,
          why: bi('Flowers have local names in different places.', 'अलग-अलग जगहों पर फूलों के स्थानीय नाम होते हैं।'),
        },
        {
          statement: bi('Grandmother made her wall paint from plastic.', 'दादी ने दीवार का रंग प्लास्टिक से बनाया।'),
          isTrue: false,
          why: bi('She mixed rice flour and water.', 'उन्होंने चावल का आटा और पानी मिलाया।'),
        },
        {
          statement: bi('Bamboo baskets for grain are coated with cow dung outside.', 'अनाज की बाँस की टोकरियों के बाहर गोबर की परत होती है।'),
          isTrue: true,
          why: bi('The coat keeps insects and pests out.', 'यह परत कीड़ों को दूर रखती है।'),
        },
        {
          statement: bi('The Jenu Kurubas are a tribe from Assam.', 'जेनु कुरुबा असम की एक जनजाति है।'),
          isTrue: false,
          why: bi('They are from Karnataka.', 'वे कर्नाटक से हैं।'),
        },
        {
          statement: bi('Local communities protect sacred groves.', 'स्थानीय समुदाय पवित्र उपवनों की रक्षा करते हैं।'),
          isTrue: true,
          why: bi('The trees and wildlife in them stay safe.', 'उनके पेड़ और वन्यजीव सुरक्षित रहते हैं।'),
        },
        {
          statement: bi('On Hari Jiroti, people cut down fruit trees.', 'हरि जिरोती पर लोग फल वाले पेड़ काटते हैं।'),
          isTrue: false,
          why: bi('They plant fruit trees.', 'वे फल वाले पेड़ लगाते हैं।'),
        },
        {
          statement: bi(`To make a dye, the plant parts are boiled for ${DYE_BOIL.minFrom} to ${DYE_BOIL.minTo} minutes.`, `रंग बनाने के लिए पौधों के भागों को ${DYE_BOIL.minFrom} से ${DYE_BOIL.minTo} मिनट उबाला जाता है।`),
          isTrue: true,
          why: bi('Boil them covered, with help from an elder.', 'किसी बड़े की मदद से ढककर उबालो।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each festival with its plant or animal.', 'हर पर्व को उसके पौधे या जंतु से मिलाओ।'),
          pairs: NATURE_FESTIVALS.map(f => ({ left: f.festival, right: f.with })),
          why: bi('Many festivals show respect for nature.', 'कई पर्व प्रकृति के प्रति सम्मान दिखाते हैं।'),
        },
        {
          prompt: bi('Match each festival with what people do.', 'हर पर्व को लोगों के काम से मिलाओ।'),
          pairs: NATURE_FESTIVALS.map(f => ({ left: f.festival, right: f.activity })),
        },
        {
          prompt: bi('Match each need with what nature gives.', 'हर ज़रूरत को प्रकृति की देन से मिलाओ।'),
          pairs: [
            { left: bi('Eating', 'भोजन'), right: bi('Fruits', 'फल') },
            { left: bi('Clothing', 'वस्त्र'), right: bi('Cotton', 'कपास') },
            { left: bi('Healthcare', 'स्वास्थ्य सुरक्षा'), right: bi('Neem', 'नीम') },
          ],
        },
        {
          prompt: bi('Match each holder with how it keeps grain safe.', 'हर पात्र को अनाज बचाने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Earthen pot', 'मिट्टी का बर्तन'), right: bi('Neem leaves inside', 'अंदर नीम की पत्तियाँ') },
            { left: bi('Bamboo basket', 'बाँस की टोकरी'), right: bi('Cow dung outside', 'बाहर गोबर की परत') },
            { left: bi('Tumri', 'तुमड़ी'), right: bi('Dried bottle gourd', 'सूखी लौकी') },
          ],
        },
        {
          prompt: bi('Match each thing with what it is made from.', 'हर चीज़ को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: bi('Wall paint', 'दीवार का रंग'), right: bi('Rice flour and water', 'चावल का आटा और पानी') },
            { left: bi('Mosquito mixture', 'मच्छर भगाने का मिश्रण'), right: bi('Neem oil', 'नीम का तेल') },
            { left: bi('Village house', 'गाँव का घर'), right: bi('Clay and hay', 'मिट्टी और घास') },
            { left: bi('Cloth paint', 'कपड़े का रंग'), right: bi('Flowers and stones', 'फूल और पत्थर') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch4-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Make a natural dye: put the steps in order.', 'प्राकृतिक रंग बनाओ: चरण क्रम में लगाओ।'),
          items: [bi('Collect flowers or roots', 'फूल या जड़ें इकट्ठा करो'), bi('Boil them, covered', 'ढककर उबालो'), bi('Strain the liquid', 'मिश्रण छानो'), bi('Soak the cloth overnight', 'कपड़ा रातभर भिगोओ'), bi('Squeeze and dry it', 'निचोड़कर सुखाओ')],
        },
        {
          prompt: bi("Put Reena and Amit's day in order.", 'रीना और अमित का दिन क्रम में लगाओ।'),
          items: [bi('Arrive at the village', 'गाँव पहुँचते हैं'), bi('See the Palash trees', 'पलाश के पेड़ देखते हैं'), bi('Play inside the house', 'घर के अंदर खेलते हैं'), bi('Join the evening dance', 'शाम का नृत्य करते हैं')],
        },
        {
          prompt: bi('Put the evening celebration in order.', 'शाम के उत्सव को क्रम में लगाओ।'),
          items: [bi('The village lights up', 'गाँव जगमगाता है'), bi('Everyone gathers in a field', 'सब मैदान में इकट्ठा होते हैं'), bi('Prayers to God and nature', 'ईश्वर और प्रकृति की प्रार्थना'), bi('Drums and dancing', 'ढोल और नृत्य')],
        },
        {
          prompt: bi('How does the village get its lights? Put it in order.', 'गाँव में रोशनी कैसे आती है? क्रम में लगाओ।'),
          items: [bi('The sun shines', 'सूरज चमकता है'), bi('Solar panels catch sunlight', 'सौर पैनल धूप लेते हैं'), bi('They make electricity', 'वे बिजली बनाते हैं'), bi('Lights glow in the evening', 'शाम को बत्तियाँ जलती हैं')],
        },
        {
          prompt: bi('From forest to loss: what happens when wood is overused?', 'लकड़ी के अधिक उपयोग से क्या होता है? क्रम में लगाओ।'),
          items: [bi('Many trees stand', 'बहुत पेड़ हैं'), bi('Too many are cut for wood', 'लकड़ी के लिए बहुत कटते हैं'), bi('The forest shrinks', 'जंगल घटता है')],
        },
      ],
    },
    {
      id: 'c4-evs-ch4-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Does it help nature or harm it?', 'यह प्रकृति की मदद करता है या हानि?'),
          bins: [bi('Helps', 'मदद'), bi('Harms', 'हानि')],
          items: [
            { text: bi('Plant trees', 'पेड़ लगाना'), bin: 0 },
            { text: bi('Water for birds', 'पक्षियों के लिए पानी'), bin: 0 },
            { text: bi('Clean-up drive', 'स्वच्छता अभियान'), bin: 0 },
            { text: bi('Use more plastic', 'अधिक प्लास्टिक'), bin: 1 },
            { text: bi('Waste paper', 'कागज़ व्यर्थ करना'), bin: 1 },
            { text: bi('Cut too much wood', 'बहुत लकड़ी काटना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Natural material or not?', 'प्राकृतिक सामग्री है या नहीं?'),
          bins: [bi('Natural', 'प्राकृतिक'), bi('Not natural', 'प्राकृतिक नहीं')],
          items: [
            { text: bi('Clay', 'मिट्टी'), bin: 0 },
            { text: bi('Hay', 'घास'), bin: 0 },
            { text: bi('Neem leaves', 'नीम की पत्तियाँ'), bin: 0 },
            { text: bi('Bamboo', 'बाँस'), bin: 0 },
            { text: bi('Plastic bag', 'प्लास्टिक थैली'), bin: 1 },
          ],
        },
        {
          prompt: bi('Can it give colour for a natural dye?', 'क्या इससे प्राकृतिक रंग बन सकता है?'),
          bins: [bi('Gives colour', 'रंग देता है'), bi('Not a dye', 'रंग नहीं')],
          items: [
            { text: bi('Beetroot', 'चुकंदर'), bin: 0 },
            { text: bi('Hibiscus', 'गुड़हल'), bin: 0 },
            { text: bi('Marigold', 'गेंदा'), bin: 0 },
            { text: bi('Plastic', 'प्लास्टिक'), bin: 1 },
            { text: bi('Glass', 'काँच'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it about storing grain or about the celebration?', 'यह अनाज रखने से जुड़ा है या उत्सव से?'),
          bins: [bi('Storing grain', 'अनाज रखना'), bi('Celebration', 'उत्सव')],
          items: [
            { text: bi('Earthen pot', 'मिट्टी का बर्तन'), bin: 0 },
            { text: bi('Neem leaves', 'नीम की पत्तियाँ'), bin: 0 },
            { text: bi('Tumri', 'तुमड़ी'), bin: 0 },
            { text: bi('Dhol', 'ढोल'), bin: 1 },
            { text: bi('Colourful lights', 'रंग-बिरंगी रोशनी'), bin: 1 },
            { text: bi('Traditional dance', 'पारंपरिक नृत्य'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which tree or animal is it linked with?', 'यह किस पेड़ या जंतु से जुड़ा है?'),
          bins: [bi('Banyan', 'बरगद'), bi('Elephant', 'हाथी'), bi('Bees', 'मधुमक्खियाँ')],
          items: [
            { text: bi('Vat Purnima', 'वट सावित्री'), bin: 0 },
            { text: bi('Kaziranga festival', 'काजीरंगा महोत्सव'), bin: 1 },
            { text: bi('Jenu Kurubas', 'जेनु कुरुबा'), bin: 2 },
            { text: bi('Honey', 'शहद'), bin: 2 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Palash is called the flame of the ___.', 'पलाश को ___ की ज्वाला कहते हैं।'),
          options: [bi('forest', 'जंगल'), bi('river', 'नदी'), bi('city', 'शहर')],
          answer: 0,
          why: bi('In bloom, the forest looks orange-red from far away.', 'खिलने पर दूर से जंगल नारंगी-लाल दिखता है।'),
        },
        {
          sentence: bi('The village became fully ___-powered.', 'गाँव पूरी तरह ___ ऊर्जा से चलने लगा।'),
          options: [bi('coal', 'कोयला'), bi('solar', 'सौर'), bi('wind', 'पवन')],
          answer: 1,
          why: bi('Solar panels made its electricity.', 'सौर पैनलों से बिजली बनी।'),
        },
        {
          sentence: bi('Jenu means ___.', 'जेनु का अर्थ ___ है।'),
          options: [bi('bee', 'मधुमक्खी'), bi('flower', 'फूल'), bi('honey', 'शहद')],
          answer: 2,
          why: bi('The Jenu Kurubas of Karnataka are named after honey.', 'कर्नाटक के जेनु कुरुबा का नाम शहद से आया है।'),
        },
        {
          sentence: bi('Dada ji’s mixture is made with ___ oil.', 'दादाजी का मिश्रण ___ के तेल से बना है।'),
          options: [bi('neem', 'नीम'), bi('coconut', 'नारियल'), bi('mustard', 'सरसों')],
          answer: 0,
          why: bi('Rubbed on hands and feet, it keeps mosquitoes away.', 'हाथ-पैरों पर मलने से मच्छर दूर रहते हैं।'),
        },
        {
          sentence: bi('Small patches of forest protected by communities are sacred ___.', 'समुदायों द्वारा संरक्षित वन के छोटे भाग पवित्र ___ हैं।'),
          options: [bi('rivers', 'नदियाँ'), bi('groves', 'उपवन'), bi('roads', 'सड़कें')],
          answer: 1,
          why: bi('People gather there to worship and celebrate nature.', 'लोग वहाँ पूजा करने और प्रकृति का उत्सव मनाने आते हैं।'),
        },
        {
          sentence: bi('For clothing, nature gives us ___.', 'वस्त्रों के लिए प्रकृति हमें ___ देती है।'),
          options: [bi('neem', 'नीम'), bi('honey', 'शहद'), bi('cotton', 'कपास')],
          answer: 2,
          why: bi('Cotton from plants is made into cloth.', 'पौधों की कपास से कपड़ा बनता है।'),
        },
      ],
    },
  ],
};

