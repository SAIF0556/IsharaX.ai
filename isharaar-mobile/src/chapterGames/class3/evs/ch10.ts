/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 10: This World of Things (वस्तुओं की दुनिया).
 * Book: Our Wondrous World, ceev110.pdf / chev110.pdf. Game ids start with `c3-evs-ch10-`.
 * Test: __tests__/chapterGames/class3/evs/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { balloon, door, iceCube, lampShade, nail, sandHeap, umbrella, windowPane } from '@/lineart/gen/class3/evs/kit';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 10,
  topicId: 'class3.world.10',
  games: [
    {
      id: 'c3-evs-ch10-quiz',
      kind: 'quiz',
      title: bi('Things quiz', 'वस्तुएँ: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this door made of?', 'यह दरवाजा किससे बना है?'),
          options: [bi('Wood', 'लकड़ी'), bi('Glass', 'काँच'), bi('Cloth', 'कपड़ा')],
          answer: 0,
          why: bi("Khushi's list says the table, chair and door are wood.", 'खुशी की सूची में मेज, कुर्सी, दरवाजा लकड़ी के हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, door, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Nails are made of…', 'कीलें किससे बनती हैं?'),
          options: [bi('Plastic', 'प्लास्टिक'), bi('Metal', 'धातु'), bi('Paper', 'कागज')],
          answer: 1,
          why: bi('Nails, hinges and latches are metal.', 'कीलें, कब्जे और कुंडियाँ धातु की हैं।'),
          scene: picture(d => {
            glyph(d, nail, { at: [130, 120], size: 50 });
            glyph(d, nail, { at: [190, 120], size: 50 });
          }),
        },
        {
          question: bi('Glass is made mostly of this. What is it?', 'काँच अधिकतर इससे बनता है। यह क्या है?'),
          options: [bi('Salt', 'नमक'), bi('Sugar', 'चीनी'), bi('Sand', 'रेत')],
          answer: 2,
          why: bi('The book says glass is made mostly of sand.', 'किताब कहती है कि काँच अधिकतर रेत से बनता है।'),
          scene: picture(d => glyph(d, sandHeap, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('You can see the flower clearly through the window. The glass is…', 'खिड़की से फूल साफ दिखता है। काँच है…'),
          options: [bi('Transparent', 'पारदर्शी'), bi('Opaque', 'अपारदर्शी'), bi('Translucent', 'पारभासी')],
          answer: 0,
          why: bi('We can see clearly through transparent things.', 'पारदर्शी चीजों के आर-पार साफ दिखता है।'),
          scene: picture(d => {
            thing(d, 'flower', { at: [160, 126], size: 26 });
            glyph(d, windowPane, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('You see the light only partly through this paper shade. It is…', 'कागज के शेड से रोशनी थोड़ी दिखती है। यह है…'),
          options: [bi('Transparent', 'पारदर्शी'), bi('Translucent', 'पारभासी'), bi('Opaque', 'अपारदर्शी')],
          answer: 1,
          why: bi('Things we see through only partly are translucent.', 'जिनसे थोड़ा-थोड़ा दिखे, वे पारभासी हैं।'),
          scene: picture(d => glyph(d, lampShade, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('Why is a paper umbrella an odd pair?', 'कागज का छाता बेमेल जोड़ी क्यों है?'),
          options: [bi('Paper is too heavy', 'कागज बहुत भारी है'), bi('Paper tears when wet', 'गीला होकर कागज फटता है'), bi('Paper is shiny', 'कागज चमकदार है')],
          answer: 1,
          why: bi('Paper gets wet in the rain and tears.', 'बारिश में कागज गीला होकर फट जाता है।'),
          scene: picture(d => glyph(d, umbrella(true), { at: [160, 130], size: 80 })),
        },
        {
          question: bi('Ice keeps its shape. It is a…', 'बर्फ अपना आकार नहीं बदलती। यह है…'),
          options: [bi('Gas', 'गैस'), bi('Liquid', 'द्रव'), bi('Solid', 'ठोस')],
          answer: 2,
          why: bi('Things that keep their shape are solids.', 'जो चीजें आकार नहीं बदलतीं, वे ठोस हैं।'),
          scene: picture(d => glyph(d, iceCube, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('Air goes in and out of this. Air is a…', 'हवा इसमें भरती और निकलती है। हवा है…'),
          options: [bi('Gas', 'गैस'), bi('Solid', 'ठोस'), bi('Liquid', 'द्रव')],
          answer: 0,
          why: bi('Air is a gas, so a cup cannot hold it in.', 'हवा गैस है, इसलिए गिलास उसे रोककर नहीं रख सकता।'),
          scene: picture(d => glyph(d, balloon, { at: [160, 120], size: 90 })),
        },
      ],
    },
    {
      id: 'c3-evs-ch10-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Tray, bottle or balloon? Solid, liquid or gas?', 'ट्रे, बोतल या गुब्बारा? ठोस, द्रव या गैस?'),
          bins: [bi('Solid', 'ठोस'), bi('Liquid', 'द्रव'), bi('Gas', 'गैस')],
          items: [
            { text: bi('Stone', 'पत्थर'), bin: 0 },
            { text: bi('Ice', 'बर्फ'), bin: 0 },
            { text: bi('Spoon', 'चम्मच'), bin: 0 },
            { text: bi('Ink', 'स्याही'), bin: 1 },
            { text: bi('Honey', 'शहद'), bin: 1 },
            { text: bi('Water', 'पानी'), bin: 1 },
            { text: bi('Smoke', 'धुआँ'), bin: 2 },
            { text: bi('Steam', 'भाप'), bin: 2 },
          ],
          why: bi('Solids keep their shape, liquids flow, gases float in and out.', 'ठोस आकार रखते हैं, द्रव बहते हैं, गैस अंदर-बाहर तैरती है।'),
        },
        {
          prompt: bi('Natural or artificial?', 'प्राकृतिक या कृत्रिम?'),
          bins: [bi('Natural', 'प्राकृतिक'), bi('Artificial', 'कृत्रिम')],
          items: [
            { text: bi('Mango tree', 'आम का पेड़'), bin: 0 },
            { text: bi('Bird', 'चिड़िया'), bin: 0 },
            { text: bi('Rocks', 'चट्टानें'), bin: 0 },
            { text: bi('Air', 'हवा'), bin: 0 },
            { text: bi('Clothes', 'कपड़े'), bin: 1 },
            { text: bi('Shoes', 'जूते'), bin: 1 },
            { text: bi('Table', 'मेज'), bin: 1 },
          ],
          why: bi('Natural things are found in nature; artificial things are made by people.', 'प्राकृतिक चीजें प्रकृति में मिलती हैं; कृत्रिम चीजें मनुष्य बनाते हैं।'),
        },
        {
          prompt: bi('Can you see through it?', 'क्या इसके आर-पार दिखता है?'),
          bins: [bi('Transparent', 'पारदर्शी'), bi('Translucent', 'पारभासी'), bi('Opaque', 'अपारदर्शी')],
          items: [
            { text: bi('Window glass', 'खिड़की का काँच'), bin: 0 },
            { text: bi('Spectacle glass', 'चश्मे का काँच'), bin: 0 },
            { text: bi('Paper lamp shade', 'कागज का लैंप शेड'), bin: 1 },
            { text: bi('Wooden door', 'लकड़ी का दरवाजा'), bin: 2 },
            { text: bi('A plate', 'थाली'), bin: 2 },
          ],
          why: bi('Clear glass is transparent, a paper shade is translucent, wood and plates are opaque.', 'काँच पारदर्शी, कागज का शेड पारभासी, लकड़ी और थाली अपारदर्शी।'),
        },
        {
          prompt: bi('Alive or not alive? (natural things)', 'सजीव या निर्जीव? (प्राकृतिक चीजें)'),
          bins: [bi('Alive', 'सजीव'), bi('Not alive', 'निर्जीव')],
          items: [
            { text: bi('Plants', 'पेड़-पौधे'), bin: 0 },
            { text: bi('Animals', 'जानवर'), bin: 0 },
            { text: bi('A bird', 'चिड़िया'), bin: 0 },
            { text: bi('Rocks', 'चट्टानें'), bin: 1 },
            { text: bi('Water', 'पानी'), bin: 1 },
            { text: bi('Air', 'हवा'), bin: 1 },
          ],
          why: bi('Plants and animals are alive; rocks, water and air are not.', 'पेड़-पौधे और जानवर सजीव हैं; चट्टान, पानी, हवा निर्जीव।'),
        },
        {
          prompt: bi('Rigid or flexible?', 'कड़ा या लचीला?'),
          bins: [bi('Rigid', 'कड़ा'), bi('Flexible', 'लचीला')],
          items: [
            { text: bi('Wooden table', 'लकड़ी की मेज'), bin: 0 },
            { text: bi('Wooden chair', 'लकड़ी की कुर्सी'), bin: 0 },
            { text: bi('Stone', 'पत्थर'), bin: 0 },
            { text: bi('Cloth curtain', 'कपड़े का परदा'), bin: 1 },
            { text: bi('Clothes', 'पोशाक'), bin: 1 },
          ],
          why: bi('Wood is hard and rigid; fabric is soft and flexible.', 'लकड़ी कठोर और कड़ी; कपड़ा मुलायम और लचीला।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the material with where it comes from.', 'पदार्थ को उसके स्रोत से मिलाओ।'),
          pairs: [
            { left: bi('Wood', 'लकड़ी'), right: bi('Trees', 'पेड़') },
            { left: bi('Metal', 'धातु'), right: bi('Ore from the Earth', 'धरती से अयस्क') },
            { left: bi('Glass', 'काँच'), right: bi('Mostly sand', 'अधिकतर रेत') },
          ],
        },
        {
          prompt: bi('Match the word with an example.', 'शब्द को उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Transparent', 'पारदर्शी'), right: bi('Glass in spectacles', 'चश्मे का काँच') },
            { left: bi('Translucent', 'पारभासी'), right: bi('Paper lamp shade', 'कागज का लैंप शेड') },
            { left: bi('Opaque', 'अपारदर्शी'), right: bi('A plate', 'थाली') },
          ],
        },
        {
          prompt: bi("Match the object with its material (Khushi's list).", 'वस्तु को उसके पदार्थ से मिलाओ (खुशी की सूची)।'),
          pairs: [
            { left: bi('Table and chair', 'मेज और कुर्सी'), right: bi('Wood', 'लकड़ी') },
            { left: bi('Door hinges', 'दरवाजे के कब्जे'), right: bi('Metal', 'धातु') },
            { left: bi('Windowpanes', 'खिड़की के पल्ले'), right: bi('Glass', 'काँच') },
            { left: bi('Electric switches', 'बिजली के बटन'), right: bi('Plastic', 'प्लास्टिक') },
          ],
        },
        {
          prompt: bi('Match the group with how it behaves.', 'समूह को उसके गुण से मिलाओ।'),
          pairs: [
            { left: bi('Solid', 'ठोस'), right: bi('Keeps its shape', 'आकार नहीं बदलता') },
            { left: bi('Liquid', 'द्रव'), right: bi('Flows, stays in a cup', 'बहता है, गिलास में रहता है') },
            { left: bi('Gas', 'गैस'), right: bi('Floats in and out', 'अंदर-बाहर होती है') },
          ],
        },
        {
          prompt: bi('Match the odd pair with why it fails.', 'बेमेल जोड़ी को कारण से मिलाओ।'),
          pairs: [
            { left: bi('Paper umbrella', 'कागज का छाता'), right: bi('Tears in the rain', 'बारिश में फटता है') },
            { left: bi('Water wall', 'पानी की दीवार'), right: bi('Will fall', 'गिर जाएगी') },
            { left: bi('Wooden clothes', 'लकड़ी के कपड़े'), right: bi('Too rigid to wear', 'पहनने के लिए बहुत कड़े') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch10-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('From the tree to the table.', 'पेड़ से मेज तक।'), items: [bi('A tree grows', 'पेड़ उगता है'), bi('We get wood', 'लकड़ी मिलती है'), bi('A table is made', 'मेज बनती है')] },
        { prompt: bi('From the Earth to a nail.', 'धरती से कील तक।'), items: [bi('Ore is inside the Earth', 'धरती में अयस्क है'), bi('Ore is dug up', 'अयस्क खोदा जाता है'), bi('Metal is taken out', 'धातु निकाली जाती है'), bi('A nail is made', 'कील बनती है')] },
        { prompt: bi('From sand to a window.', 'रेत से खिड़की तक।'), items: [bi('Sand', 'रेत'), bi('Glass is made', 'काँच बनता है'), bi('A windowpane is fitted', 'खिड़की में पल्ला लगता है')] },
        { prompt: bi("Khushi's morning: put it in order.", 'खुशी की सुबह: क्रम लगाओ।'), items: [bi('Khushi reaches school early', 'खुशी जल्दी स्कूल पहुँचती है'), bi('Sunlight shines in', 'धूप अंदर आती है'), bi('She draws her classroom', 'वह कक्षा का चित्र बनाती है'), bi('She wonders what things are made of', 'वह सोचती है चीजें किससे बनीं')] },
        { prompt: bi('From clearest to not see-through.', 'सबसे साफ से बिल्कुल न दिखने तक।'), items: [bi('Window glass', 'खिड़की का काँच'), bi('Paper lamp shade', 'कागज का लैंप शेड'), bi('Wooden door', 'लकड़ी का दरवाजा')] },
      ],
    },
    {
      id: 'c3-evs-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Wood comes from trees.', 'लकड़ी पेड़ों से मिलती है।'), isTrue: true, why: bi('Tables and chairs are made of wood from trees.', 'मेज-कुर्सी पेड़ की लकड़ी से बनती हैं।') },
        { statement: bi('It is fine to keep looking at the sun through glass.', 'काँच से सूरज को लगातार देखना ठीक है।'), isTrue: false, why: bi('Never keep looking at the sun; it harms the eyes.', 'सूरज को लगातार कभी मत देखो; आँखों को नुकसान होता है।') },
        { statement: bi('Wood is opaque.', 'लकड़ी अपारदर्शी है।'), isTrue: true, why: bi('We cannot see through wood.', 'लकड़ी के आर-पार नहीं दिखता।') },
        { statement: bi('A metal spoon feels warm and rough.', 'धातु का चम्मच गरम और खुरदरा लगता है।'), isTrue: false, why: bi('A metal spoon is smooth, shiny and cold to touch.', 'धातु का चम्मच चिकना, चमकदार और छूने में ठंडा है।') },
        { statement: bi('Fabric is soft and flexible.', 'कपड़ा मुलायम और लचीला होता है।'), isTrue: true, why: bi('That is why clothes and curtains are made of fabric.', 'इसीलिए पोशाक और परदे कपड़े से बनते हैं।') },
        { statement: bi('Air stays in a cup like water.', 'हवा पानी की तरह गिलास में रुकती है।'), isTrue: false, why: bi('Air floats in and out; it is a gas.', 'हवा अंदर-बाहर होती है; यह गैस है।') },
        { statement: bi('Shoes are artificial.', 'जूते कृत्रिम हैं।'), isTrue: true, why: bi('People make shoes, so they are artificial.', 'जूते मनुष्य बनाते हैं, इसलिए कृत्रिम हैं।') },
      ],
    },
    {
      id: 'c3-evs-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Metals come from rock dug up from the Earth, called ___.', 'धरती से खोदी गई जिस चट्टान से धातु मिलती है, उसे ___ कहते हैं।'), options: [bi('ore', 'अयस्क'), bi('sand', 'रेत'), bi('clay', 'मिट्टी')], answer: 0, why: bi('Metals are taken out of ore.', 'धातुएँ अयस्क से निकाली जाती हैं।') },
        { sentence: bi('Most kinds of glass are ___.', 'अधिकतर काँच ___ होते हैं।'), options: [bi('opaque', 'अपारदर्शी'), bi('transparent', 'पारदर्शी'), bi('soft', 'मुलायम')], answer: 1, why: bi('We can see clearly through most glass.', 'अधिकतर काँच के आर-पार साफ दिखता है।') },
        { sentence: bi('Walls need ___ things like stones and bricks.', 'दीवार के लिए पत्थर और ईंट जैसी ___ चीजें चाहिए।'), options: [bi('liquid', 'द्रव'), bi('gas', 'गैसीय'), bi('solid', 'ठोस')], answer: 2, why: bi('Solids keep their shape, so walls stand.', 'ठोस आकार नहीं बदलते, इसलिए दीवार टिकती है।') },
        { sentence: bi('Water does not keep its shape; it ___.', 'पानी का कोई आकार नहीं होता; यह ___ है।'), options: [bi('flows', 'बहता'), bi('breaks', 'टूटता'), bi('bends', 'मुड़ता')], answer: 0, why: bi('Water flows; it is a liquid.', 'पानी बहता है; यह द्रव है।') },
        { sentence: bi('Things made by people are called ___.', 'मनुष्यों की बनाई चीजें ___ कहलाती हैं।'), options: [bi('natural', 'प्राकृतिक'), bi('artificial', 'कृत्रिम'), bi('alive', 'सजीव')], answer: 1, why: bi('Clothes, shoes and tables are artificial.', 'कपड़े, जूते और मेज कृत्रिम हैं।') },
        { sentence: bi('Electric switches in Khushi\'s list are made of ___.', 'खुशी की सूची में बिजली के बटन ___ के बने हैं।'), options: [bi('wood', 'लकड़ी'), bi('plastic', 'प्लास्टिक'), bi('glass', 'काँच')], answer: 1, why: bi('Khushi listed switches under plastic.', 'खुशी ने बटनों को प्लास्टिक में रखा।') },
      ],
    },
  ],
};
