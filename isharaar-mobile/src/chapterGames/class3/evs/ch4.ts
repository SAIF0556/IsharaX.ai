/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 4: Getting to Know Plants (कुछ खोज पेड़-पौधों की).
 * Book: Our Wondrous World, ceev104.pdf / chev104.pdf. Game ids start with `c3-evs-ch4-`.
 * Test: __tests__/chapterGames/class3/evs/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { bigTree, climber, creeper, herb, shrub } from '@/lineart/gen/science/ch2-living';
import { glyph, ground } from '@/lineart/gen/figures';
import { leafOf, stalk } from '@/lineart/gen/class3/evs/kit';
import { KINDS } from '@/lineart/lessons/class3/evs/ch4';

const { tree, shrub: shrubKind, herb: herbKind, climber: climberKind, creeper: creeperKind } = KINDS;

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 4,
  topicId: 'class3.world.4',
  games: [
    {
      id: 'c3-evs-ch4-quiz',
      kind: 'quiz',
      title: bi('What kind of plant?', 'कौन-सा पौधा?'),
      intro: bi('Look at each plant and choose one answer.', 'हर पौधे को देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('It has one big woody trunk and branches high up. What is it?', 'इसका एक बड़ा, सख्त तना है और ऊपर शाखाएँ हैं। यह क्या है?'),
          options: [tree.name, shrubKind.name, herbKind.name],
          answer: 0,
          why: bi('A tree has a big trunk of wood with branches.', 'पेड़ में लकड़ी का बड़ा तना और शाखाएँ होती हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, bigTree, { at: [160, 196], size: 90, standing: true });
          }),
        },
        {
          question: bi('It has many woody stems close to the ground. What is it?', 'इसमें धरती के पास से कई सख्त तने निकलते हैं। यह क्या है?'),
          options: [tree.name, shrubKind.name, creeperKind.name],
          answer: 1,
          why: bi('A shrub has several woody stems near the ground.', 'झाड़ी में धरती के पास से कई तने निकलते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, shrub, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('It is small with a soft, green stem. What is it?', 'यह छोटा है और इसका तना कोमल और हरा है। यह क्या है?'),
          options: [herbKind.name, tree.name, shrubKind.name],
          answer: 0,
          why: bi('Herbs have soft stems that never become woody.', 'जड़ी-बूटियों के तने कोमल होते हैं, कभी सख्त नहीं होते।'),
          scene: picture(d => {
            ground(d);
            glyph(d, herb, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('Its thin stem winds up a stick. What is it?', 'इसका पतला तना एक डंडी पर लिपटकर चढ़ता है। यह क्या है?'),
          options: [creeperKind.name, climberKind.name, herbKind.name],
          answer: 1,
          why: bi('A climber grows up by holding on to a support.', 'लता सहारा पकड़कर ऊपर चढ़ती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, climber, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Its stem spreads along the ground. What is it?', 'इसका तना धरती पर फैलता है। यह क्या है?'),
          options: [climberKind.name, shrubKind.name, creeperKind.name],
          answer: 2,
          why: bi('A creeper grows by creeping along the ground.', 'बेल धरती पर फैलकर बढ़ती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, creeper, { at: [160, 196], size: 110, standing: true });
          }),
        },
        {
          question: bi('This tall grass has joints on its stem. It is the tallest grass. What is it?', 'इस लंबी घास के तने पर गाँठें हैं। यह सबसे लंबी घास है। यह क्या है?'),
          options: [bi('Bamboo', 'बाँस'), bi('Wheat', 'गेहूँ'), bi('Mint', 'पुदीना')],
          answer: 0,
          why: bi('Bamboo is the tallest grass.', 'बाँस सबसे लंबी घास है।'),
          scene: picture(d => {
            ground(d);
            stalk(d, 150, 170, 8, { w: 8 });
            stalk(d, 176, 156, 7, { w: 8 });
          }),
        },
        {
          question: bi('Which tree has this heart-shaped leaf with a long tip?', 'लंबी नोक वाली यह दिल जैसी पत्ती किस पेड़ की है?'),
          options: [bi('Peepal', 'पीपल'), bi('Lotus', 'कमल'), bi('Khejri', 'खेजड़ी')],
          answer: 0,
          why: bi('The peepal leaf is shaped like a heart with a long tip.', 'पीपल की पत्ती लंबी नोक वाले दिल जैसी होती है।'),
          scene: picture(d => glyph(d, leafOf('peepal'), { at: [160, 110], size: 80 })),
        },
      ],
    },
    {
      id: 'c3-evs-ch4-sort',
      kind: 'sort',
      title: bi('Sort the plants', 'पौधों को छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Tree, shrub or herb?', 'पेड़, झाड़ी या जड़ी-बूटी?'),
          bins: [tree.name, shrubKind.name, herbKind.name],
          items: [
            { text: bi('Mango', 'आम'), bin: 0 },
            { text: bi('Banyan', 'बरगद'), bin: 0 },
            { text: bi('Hibiscus', 'गुड़हल'), bin: 1 },
            { text: bi('Tulsi', 'तुलसी'), bin: 1 },
            { text: bi('Mint', 'पुदीना'), bin: 2 },
            { text: bi('Coriander', 'धनिया'), bin: 2 },
          ],
          why: bi('Trees have big trunks, shrubs many woody stems, herbs soft stems.', 'पेड़ का बड़ा तना, झाड़ी के कई सख्त तने, जड़ी-बूटी का कोमल तना।'),
        },
        {
          prompt: bi('Climber or creeper?', 'लता या बेल?'),
          bins: [climberKind.name, creeperKind.name],
          items: [
            { text: bi('Money plant', 'मनी प्लांट'), bin: 0 },
            { text: bi('Jasmine', 'चमेली'), bin: 0 },
            { text: bi('Bottle gourd', 'लौकी'), bin: 0 },
            { text: bi('Watermelon', 'तरबूज'), bin: 1 },
            { text: bi('Pumpkin', 'कद्दू'), bin: 1 },
          ],
          why: bi('Climbers grow up on a support; creepers spread on the ground.', 'लताएँ सहारे से ऊपर चढ़ती हैं; बेलें धरती पर फैलती हैं।'),
        },
        {
          prompt: bi('Seeds of shrubs (dal) or seeds of grasses (grain)?', 'झाड़ी के बीज (दाल) या घास के बीज (अनाज)?'),
          bins: [bi('Dal', 'दाल'), bi('Grain', 'अनाज')],
          items: [
            { text: bi('Toor', 'अरहर'), bin: 0 },
            { text: bi('Masoor', 'मसूर'), bin: 0 },
            { text: bi('Moong', 'मूँग'), bin: 0 },
            { text: bi('Urad', 'उड़द'), bin: 0 },
            { text: bi('Paddy', 'धान'), bin: 1 },
            { text: bi('Wheat', 'गेहूँ'), bin: 1 },
            { text: bi('Bajra', 'बाजरा'), bin: 1 },
            { text: bi('Ragi', 'रागी'), bin: 1 },
          ],
          why: bi('Dals are seeds of shrubs; grains are seeds of large grasses.', 'दालें झाड़ियों के बीज हैं; अनाज बड़ी घासों के बीज हैं।'),
        },
        {
          prompt: bi('Is it a grass?', 'क्या यह घास है?'),
          bins: [bi('Grass', 'घास'), bi('Not a grass', 'घास नहीं')],
          items: [
            { text: bi('Bamboo', 'बाँस'), bin: 0 },
            { text: bi('Sugarcane', 'गन्ना'), bin: 0 },
            { text: bi('Wheat', 'गेहूँ'), bin: 0 },
            { text: bi('Rose', 'गुलाब'), bin: 1 },
            { text: bi('Mango', 'आम'), bin: 1 },
            { text: bi('Pumpkin', 'कद्दू'), bin: 1 },
          ],
          why: bi('Bamboo, sugarcane and wheat are grasses.', 'बाँस, गन्ना और गेहूँ घास हैं।'),
        },
        {
          prompt: bi('Woody stem or soft stem?', 'सख्त तना या कोमल तना?'),
          bins: [bi('Woody', 'सख्त'), bi('Soft', 'कोमल')],
          items: [
            { text: bi('Jamun tree', 'जामुन का पेड़'), bin: 0 },
            { text: bi('Rose', 'गुलाब'), bin: 0 },
            { text: bi('Curry leaf', 'मीठा नीम'), bin: 0 },
            { text: bi('Tomato', 'टमाटर'), bin: 1 },
            { text: bi('Mint', 'पुदीना'), bin: 1 },
            { text: bi('Grass', 'घास'), bin: 1 },
          ],
          why: bi('Trees and shrubs are woody; herbs and grasses have soft stems.', 'पेड़ और झाड़ियाँ सख्त हैं; जड़ी-बूटियों और घास के तने कोमल हैं।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the plant with its kind.', 'पौधे को उसके प्रकार से मिलाओ।'),
          pairs: [
            { left: bi('Tulsi', 'तुलसी'), right: shrubKind.name },
            { left: bi('Mint', 'पुदीना'), right: herbKind.name },
            { left: bi('Peepal', 'पीपल'), right: tree.name },
            { left: bi('Pumpkin', 'कद्दू'), right: creeperKind.name },
            { left: bi('Jasmine', 'चमेली'), right: climberKind.name },
          ],
        },
        {
          prompt: bi('Match the tree part with what it is.', 'पेड़ के भाग को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Roots', 'जड़ें'), right: bi('Go deep into the soil', 'धरती में गहरी जाती हैं') },
            { left: bi('Trunk', 'तना'), right: bi('Big and made of wood', 'बड़ा और लकड़ी का') },
            { left: bi('Bark', 'छाल'), right: bi('Hard outer covering', 'सख्त बाहरी आवरण') },
            { left: bi('Branches', 'शाखाएँ'), right: bi('Spread out with leaves', 'पत्तियों के साथ फैली') },
          ],
        },
        {
          prompt: bi('Match the jamun with its colour.', 'जामुन को उसके रंग से मिलाओ।'),
          pairs: [
            { left: bi('Tiny flowers', 'छोटे फूल'), right: bi('White', 'सफेद') },
            { left: bi('Little new fruits', 'छोटे नए फल'), right: bi('Green', 'हरे') },
            { left: bi('Ripe fruits', 'पके फल'), right: bi('Purple', 'जामुनी') },
          ],
        },
        {
          prompt: bi('Match what we eat with the plant.', 'हम जो खाते हैं, उसे पौधे से मिलाओ।'),
          pairs: [
            { left: bi('Sugar', 'गुड़'), right: bi('Sugarcane stem', 'गन्ने का तना') },
            { left: bi('Dal', 'दाल'), right: bi('Seeds of shrubs', 'झाड़ियों के बीज') },
            { left: bi('Rice', 'चावल'), right: bi('Seeds of paddy', 'धान के बीज') },
          ],
        },
        {
          prompt: bi('Match the friend with what they said.', 'दोस्त को उसकी बात से मिलाओ।'),
          pairs: [
            { left: bi('Simmi', 'सिम्मी'), right: bi('Our tulsi is a shrub', 'हमारी तुलसी झाड़ी है') },
            { left: bi('Raj', 'राज'), right: bi('The jamun is my tree', 'जामुन मेरा पेड़ है') },
            { left: bi('Gopu', 'गोपू'), right: bi("George's money plant", 'जॉर्ज का मनी प्लांट') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: plants', 'सही या गलत: पौधे'),
      rounds: [
        { statement: bi('All plants grow tall like trees.', 'सभी पौधे पेड़ों जितने लंबे होते हैं।'), isTrue: false, why: bi('Shrubs, herbs and grasses are smaller than trees.', 'झाड़ियाँ, जड़ी-बूटियाँ और घास पेड़ों से छोटी होती हैं।') },
        { statement: bi('Grasses are a kind of herb.', 'घास एक तरह की जड़ी-बूटी है।'), isTrue: true, why: bi('Grasses have soft stems like herbs.', 'घास के तने जड़ी-बूटियों जैसे कोमल होते हैं।') },
        { statement: bi('The stem of a grass is hollow.', 'घास का तना खोखला होता है।'), isTrue: true, why: bi('Grass stems are hollow and their leaves thin and flat.', 'घास के तने खोखले और पत्तियाँ पतली, चपटी होती हैं।') },
        { statement: bi('A money plant can stand up by itself.', 'मनी प्लांट अपने आप खड़ा रह सकता है।'), isTrue: false, why: bi('It needs a wall or plant to climb, or it creeps.', 'उसे चढ़ने के लिए सहारा चाहिए, नहीं तो वह फैल जाता है।') },
        { statement: bi('Bamboo lives for more than one year.', 'बाँस एक वर्ष से अधिक जीवित रहता है।'), isTrue: true, why: bi('Bamboo is a special grass that stays alive for years.', 'बाँस एक खास घास है जो कई वर्ष जीवित रहती है।') },
        { statement: bi('All leaves smell the same.', 'सभी पत्तियों की गंध एक जैसी होती है।'), isTrue: false, why: bi('Tulsi, mint and coriander leaves smell different.', 'तुलसी, पुदीना और धनिया की गंध अलग होती है।') },
        { statement: bi('Rafflesia is as big as an umbrella.', 'रेफलेशिया एक छाते जितना बड़ा होता है।'), isTrue: true, why: bi('It is the biggest flower.', 'यह सबसे बड़ा फूल है।') },
      ],
    },
    {
      id: 'c3-evs-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The roots of a tree go deep into the ___.', 'पेड़ की जड़ें ___ में गहराई तक जाती हैं।'), options: [bi('soil', 'धरती'), bi('sky', 'आसमान'), bi('leaves', 'पत्तियों')], answer: 0, why: bi('Roots grow down into the soil.', 'जड़ें मिट्टी में नीचे बढ़ती हैं।') },
        { sentence: bi('Plants with soft stems that never become woody are ___.', 'जिन पौधों के तने कोमल रहते हैं, वे ___ हैं।'), options: [bi('trees', 'पेड़'), bi('herbs', 'जड़ी-बूटियाँ'), bi('shrubs', 'झाड़ियाँ')], answer: 1, why: bi('Herbs have soft, green stems.', 'जड़ी-बूटियों के तने कोमल और हरे होते हैं।') },
        { sentence: bi('Toor, moong and urad dals are seeds of ___.', 'अरहर, मूँग और उड़द ___ के बीज हैं।'), options: [bi('grasses', 'घासों'), bi('trees', 'पेड़ों'), bi('shrubs', 'झाड़ियों')], answer: 2, why: bi('The dals we eat are seeds of shrubs.', 'हम जो दालें खाते हैं, वे झाड़ियों के बीज हैं।') },
        { sentence: bi('Bark is the hard covering of a tree ___.', 'छाल पेड़ के ___ का सख्त आवरण है।'), options: [bi('trunk', 'तने'), bi('flower', 'फूल'), bi('seed', 'बीज')], answer: 0, why: bi('Bark covers the outside of the trunk.', 'छाल तने के बाहर का आवरण है।') },
        { sentence: bi('Ripe jamun fruits are ___.', 'पके जामुन ___ होते हैं।'), options: [bi('white', 'सफेद'), bi('green', 'हरे'), bi('purple', 'जामुनी')], answer: 2, why: bi('Green fruits turn red and then purple.', 'हरे फल लाल और फिर जामुनी होते हैं।') },
        { sentence: bi('The seeds of a tomato are inside the ___.', 'टमाटर के बीज ___ के अंदर होते हैं।'), options: [bi('fruit', 'फल'), bi('root', 'जड़'), bi('stem', 'तने')], answer: 0, why: bi('Cut a tomato and you see the seeds.', 'टमाटर काटो तो बीज दिखते हैं।') },
      ],
    },
    {
      id: 'c3-evs-ch4-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('How does a jamun grow? Put it in order.', 'जामुन कैसे बनता है? क्रम लगाओ।'), items: [bi('Tiny white flowers', 'छोटे सफेद फूल'), bi('Little green fruits', 'छोटे हरे फल'), bi('Red fruits', 'लाल फल'), bi('Ripe purple fruits', 'पके जामुनी फल')] },
        { prompt: bi('Put the plants from smallest to tallest.', 'पौधों को सबसे छोटे से सबसे लंबे तक लगाओ।'), items: [bi('Herb', 'जड़ी-बूटी'), bi('Shrub', 'झाड़ी'), bi('Tree', 'पेड़')] },
        { prompt: bi('Make friends with a plant. Put it in order.', 'पौधे से मित्रता करो। क्रम लगाओ।'), items: [bi('Choose a plant', 'पौधा चुनो'), bi('Give it a name', 'उसका नाम रखो'), bi('Water it every day', 'रोज पानी दो'), bi('Watch it grow', 'उसे बढ़ते देखो')] },
        { prompt: bi('Make a bark pattern. Put it in order.', 'छाल का छापा बनाओ। क्रम लगाओ।'), items: [bi('Press paper on the bark', 'छाल पर कागज दबाओ'), bi('Rub a crayon on it', 'उस पर रंग रगड़ो'), bi('Write the tree name', 'पेड़ का नाम लिखो'), bi('Guess the tree', 'पेड़ पहचानो')] },
        { prompt: bi('What do the friends see on their walk? Put it in order.', 'दोस्त रास्ते में क्या देखते हैं? क्रम लगाओ।'), items: [bi("Raj's jamun tree", 'राज का जामुन का पेड़'), bi('A shrub with red flowers', 'लाल फूलों वाली झाड़ी'), bi('Many kinds of grass', 'तरह-तरह की घास'), bi('A vine on a tall tree', 'ऊँचे पेड़ पर लिपटी लता')] },
      ],
    },
  ],
};
