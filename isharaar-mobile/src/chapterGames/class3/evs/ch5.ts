/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 5: Plants and Animals Live Together
 * (पेड़-पौधे और पशु-पक्षी हैं साथ). Book: Our Wondrous World, ceev105.pdf / chev105.pdf.
 * Game ids start with `c3-evs-ch5-`. Test: __tests__/chapterGames/class3/evs/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { caterpillar } from '@/lineart/gen/science/ch1-glyphs';
import { cocoon } from '@/lineart/gen/science/ch10-life';
import { earthworm } from '@/lineart/gen/science/ch11-treasures';
import { camel } from '@/lineart/gen/science/ch2-living';
import { glyph, ground } from '@/lineart/gen/figures';
import { hollowTrunk, leafOf, owl, tailorNest } from '@/lineart/gen/class3/evs/kit';
import { CATERPILLAR_ORDER } from '@/lineart/lessons/class3/evs/ch5';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 5,
  topicId: 'class3.world.5',
  games: [
    {
      id: 'c3-evs-ch5-quiz',
      kind: 'quiz',
      title: bi('Animals and plants quiz', 'जीव और पौधे: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This bird brings up its young in a tree hollow. Which bird is it?', 'यह पक्षी पेड़ के कोटर में बच्चे पालता है। यह कौन-सा पक्षी है?'),
          options: [bi('Owl', 'उल्लू'), bi('Tailorbird', 'दर्जिन चिड़िया'), bi('Sunbird', 'सनबर्ड')],
          answer: 0,
          why: bi('Owls use hollows in trees to bring up their young.', 'उल्लू बच्चे पालने के लिए पेड़ों के कोटर का उपयोग करते हैं।'),
          scene: picture(d => {
            ground(d);
            hollowTrunk(d, 160, 20, 100);
            glyph(d, owl, { at: [160, 98], size: 20 });
          }),
        },
        {
          question: bi('What is the caterpillar doing on the leaf?', 'इल्ली पत्ती पर क्या कर रही है?'),
          options: [bi('Eating it', 'उसे खा रही है'), bi('Stitching it', 'उसे सिल रही है'), bi('Sleeping in a hollow', 'कोटर में सो रही है')],
          answer: 0,
          why: bi('Caterpillars munch on leaves for food.', 'इल्ली भोजन के लिए पत्तियाँ चबाती है।'),
          scene: picture(d => {
            glyph(d, leafOf('mango'), { at: [160, 110], size: 80, rotate: 70 });
            glyph(d, caterpillar, { at: [160, 104], size: 34 });
          }),
        },
        {
          question: bi('Where does this animal live?', 'यह जीव कहाँ रहता है?'),
          options: [bi('On a tree trunk', 'पेड़ के तने पर'), bi('In the soil', 'मिट्टी में'), bi('On a flower', 'फूल पर')],
          answer: 1,
          why: bi('Earthworms live in old leaves and soil.', 'केंचुए सूखी पत्तियों और मिट्टी में रहते हैं।'),
          scene: picture(d => {
            d.rect([16, 120], [304, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.15, stroke: 1.5 });
            glyph(d, earthworm, { at: [160, 180], size: 60 });
          }),
        },
        {
          question: bi('What does a camel eat from plants?', 'ऊँट पौधों से क्या खाता है?'),
          options: [bi('Nectar', 'रस'), bi('Twigs for a nest', 'घोंसले के तिनके'), bi('Leaves', 'पत्ते')],
          answer: 2,
          why: bi('Camels eat the leaves of plants.', 'ऊँट पौधों के पत्ते खाते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, camel({ humps: 1, leg: 0.45 }), { at: [160, 130], size: 70 });
          }),
        },
        {
          question: bi('Which bird makes this nest by stitching leaves?', 'कौन-सी चिड़िया पत्ते सिलकर यह घोंसला बनाती है?'),
          options: [bi('Tailorbird', 'दर्जिन चिड़िया'), bi('Owl', 'उल्लू'), bi('Woodpecker', 'कठफोड़वा')],
          answer: 0,
          why: bi('Tailorbirds stitch leaves together to build their nests.', 'दर्जिन चिड़िया पत्ते सिलकर घोंसला बनाती है।'),
          scene: picture(d => {
            d.path([[16, 40], [304, 34]], { stroke: 4 });
            glyph(d, tailorNest, { at: [160, 106], size: 66 });
          }),
        },
        {
          question: bi('What is this, hanging from a twig?', 'टहनी से लटकी यह क्या है?'),
          options: [bi('A cocoon', 'कोकून'), bi('A fruit', 'फल'), bi('A nest', 'घोंसला')],
          answer: 0,
          why: bi('The caterpillar forms a cocoon and later comes out as a butterfly.', 'इल्ली कोकून बनाती है और बाद में तितली बनकर निकलती है।'),
          scene: picture(d => {
            d.path([[40, 40], [280, 34]], { stroke: 4 });
            d.line([160, 38], [160, 56], { stroke: 2 });
            glyph(d, cocoon, { at: [160, 110], size: 56 });
          }),
        },
      ],
    },
    {
      id: 'c3-evs-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the animal with how it uses plants.', 'जीव को पौधों के उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Camel', 'ऊँट'), right: bi('Eats leaves', 'पत्ते खाता है') },
            { left: bi('Owl', 'उल्लू'), right: bi('Raises young in a hollow', 'कोटर में बच्चे पालता है') },
            { left: bi('Tailorbird', 'दर्जिन चिड़िया'), right: bi('Stitches leaves', 'पत्ते सिलती है') },
            { left: bi('Sunbird', 'सनबर्ड'), right: bi('Drinks nectar', 'रस चूसती है') },
            { left: bi('Bat', 'चमगादड़'), right: bi('Rests on branches', 'शाखाओं पर आराम') },
          ],
        },
        {
          prompt: bi('Match the animal with where it was.', 'जीव को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: bi('Frog', 'मेंढक'), right: bi('On a leaf', 'पत्ते पर') },
            { left: bi('Woodpecker', 'कठफोड़वा'), right: bi('On a tree trunk', 'पेड़ के तने पर') },
            { left: bi('Earthworm', 'केंचुआ'), right: bi('In the soil', 'मिट्टी में') },
            { left: bi('Squirrel', 'गिलहरी'), right: bi('In a tree hollow', 'कोटर में') },
          ],
        },
        {
          prompt: bi('Match the animal with its food.', 'जीव को उसके भोजन से मिलाओ।'),
          pairs: [
            { left: bi('Monkey', 'बंदर'), right: bi('Fruits', 'फल') },
            { left: bi('Elephant', 'हाथी'), right: bi('Grass', 'घास') },
            { left: bi('Butterfly', 'तितली'), right: bi('Nectar', 'फूलों का रस') },
            { left: bi('Caterpillar', 'इल्ली'), right: bi('Leaves', 'पत्तियाँ') },
          ],
        },
        {
          prompt: bi('Match the animal with its home.', 'जीव को उसके घर से मिलाओ।'),
          pairs: [
            { left: bi('Crow', 'कौआ'), right: bi('A nest of twigs', 'तिनकों का घोंसला') },
            { left: bi('Ants', 'चींटियाँ'), right: bi('A nest of leaves', 'पत्तियों का घर') },
            { left: bi('Barbet', 'बसंत गौरी'), right: bi('A tree hollow', 'पेड़ का कोटर') },
          ],
        },
        {
          prompt: bi('Match when you may see them.', 'मिलाओ, ये कब दिखते हैं।'),
          pairs: [
            { left: bi('Earthworms', 'केंचुए'), right: bi('After rain, in wet soil', 'वर्षा के बाद गीली मिट्टी में') },
            { left: bi('Ants and termites', 'चींटियाँ और दीमक'), right: bi('On top of the soil', 'मिट्टी के ऊपर') },
            { left: bi('A butterfly', 'तितली'), right: bi('After the cocoon', 'कोकून के बाद') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch5-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Does the animal use the plant for food or for a home and rest?', 'जीव पौधे को भोजन के लिए उपयोग करता है या घर और आराम के लिए?'),
          bins: [bi('Food', 'भोजन'), bi('Home, rest', 'घर, आराम')],
          items: [
            { text: bi('Camel eats leaves', 'ऊँट पत्ते खाता है'), bin: 0 },
            { text: bi('Monkey eats fruits', 'बंदर फल खाता है'), bin: 0 },
            { text: bi('Butterfly drinks nectar', 'तितली रस चूसती है'), bin: 0 },
            { text: bi('Owl in a hollow', 'कोटर में उल्लू'), bin: 1 },
            { text: bi('Tailorbird nest', 'दर्जिन चिड़िया का घोंसला'), bin: 1 },
            { text: bi('Bat on a branch', 'शाखा पर चमगादड़'), bin: 1 },
          ],
          why: bi('Plants give animals food, homes and places to rest.', 'पौधे जीवों को भोजन, घर और आराम की जगह देते हैं।'),
        },
        {
          prompt: bi('On top of the soil, or out after rain?', 'मिट्टी के ऊपर या वर्षा के बाद बाहर?'),
          bins: [bi('On top', 'ऊपर'), bi('After rain', 'वर्षा के बाद')],
          items: [
            { text: bi('Ants', 'चींटियाँ'), bin: 0 },
            { text: bi('Termites', 'दीमक'), bin: 0 },
            { text: bi('Grasshoppers', 'टिड्डे'), bin: 0 },
            { text: bi('Earthworms', 'केंचुए'), bin: 1 },
            { text: bi('Millipedes', 'कनखजूरे'), bin: 1 },
          ],
          why: bi('Earthworms and millipedes come out when the soil is wet.', 'मिट्टी गीली होने पर केंचुए और कनखजूरे बाहर आते हैं।'),
        },
        {
          prompt: bi('Seen on a leaf, or on a trunk or hollow?', 'पत्ते पर दिखा या तने या कोटर में?'),
          bins: [bi('Leaf', 'पत्ता'), bi('Trunk, hollow', 'तना, कोटर')],
          items: [
            { text: bi('Frog', 'मेंढक'), bin: 0 },
            { text: bi('Moth', 'पतंगा'), bin: 0 },
            { text: bi('Stink bug', 'रंगीन कीड़ा'), bin: 0 },
            { text: bi('Woodpecker', 'कठफोड़वा'), bin: 1 },
            { text: bi('Squirrel', 'गिलहरी'), bin: 1 },
            { text: bi('Barbet', 'बसंत गौरी'), bin: 1 },
          ],
          why: bi('Some animals rest on leaves; others live on trunks or in hollows.', 'कुछ जीव पत्तों पर, कुछ तनों या कोटरों में रहते हैं।'),
        },
        {
          prompt: bi('Is it a bird or an insect?', 'यह पक्षी है या कीट?'),
          bins: [bi('Bird', 'पक्षी'), bi('Insect', 'कीट')],
          items: [
            { text: bi('Tailorbird', 'दर्जिन चिड़िया'), bin: 0 },
            { text: bi('Woodpecker', 'कठफोड़वा'), bin: 0 },
            { text: bi('Sunbird', 'सनबर्ड'), bin: 0 },
            { text: bi('Moth', 'पतंगा'), bin: 1 },
            { text: bi('Butterfly', 'तितली'), bin: 1 },
            { text: bi('Ant', 'चींटी'), bin: 1 },
          ],
          why: bi('Birds have feathers and beaks; moths, butterflies and ants are insects.', 'पक्षियों के पंख और चोंच होती है; पतंगा, तितली, चींटी कीट हैं।'),
        },
        {
          prompt: bi('Is it part of soil?', 'क्या यह मिट्टी का भाग है?'),
          bins: [bi('In soil', 'मिट्टी में'), bi('Not soil', 'मिट्टी नहीं')],
          items: [
            { text: bi('Broken rocks', 'टूटी चट्टानें'), bin: 0 },
            { text: bi('Old leaves', 'पुरानी पत्तियाँ'), bin: 0 },
            { text: bi('Roots', 'जड़ें'), bin: 0 },
            { text: bi('A cloud', 'बादल'), bin: 1 },
            { text: bi('The sun', 'सूरज'), bin: 1 },
          ],
          why: bi('Soil is made of broken rocks, old leaves, roots, stems and insects.', 'मिट्टी टूटी चट्टानों, पत्तियों, जड़ों, तनों और कीटों से बनी है।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch5-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi("Put the caterpillar's changes in order.", 'इल्ली के बदलावों का क्रम लगाओ।'), items: [...CATERPILLAR_ORDER] },
        { prompt: bi("Put Suma's day in order.", 'सुमा के दिन का क्रम लगाओ।'), items: [bi('Suma finds a caterpillar', 'सुमा इल्ली देखती है'), bi('She watches it eat', 'वह उसे खाते देखती है'), bi('Her mother comes', 'उसकी माँ आती है'), bi('She watches it each day', 'वह रोज उसे देखती है')] },
        { prompt: bi('Look at soil. Put it in order.', 'मिट्टी देखो। क्रम लगाओ।'), items: [bi('Stand near a plant', 'पौधे के पास खड़े हो'), bi('Pick up a little soil', 'थोड़ी मिट्टी उठाओ'), bi('Feel it', 'उसे छूकर देखो'), bi('Look for insects', 'कीट ढूँढो')] },
        { prompt: bi('What happens when it rains? Put it in order.', 'वर्षा होने पर क्या होता है? क्रम लगाओ।'), items: [bi('It rains', 'वर्षा होती है'), bi('The soil gets wet', 'मिट्टी गीली होती है'), bi('Earthworms come out', 'केंचुए बाहर आते हैं')] },
        { prompt: bi('How does a seed in the soil grow? Put it in order.', 'मिट्टी में बीज कैसे उगता है? क्रम लगाओ।'), items: [bi('A seed waits in the soil', 'बीज मिट्टी में पड़ा है'), bi('It rains', 'वर्षा होती है'), bi('The seed sprouts', 'बीज अंकुरित होता है'), bi('A new plant grows', 'नया पौधा बढ़ता है')] },
      ],
    },
    {
      id: 'c3-evs-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Animals are found wherever plants grow.', 'पौधे जहाँ उगते हैं, जीव भी वहीं मिलते हैं।'), isTrue: true, why: bi('Animals live on, around and under plants.', 'जीव पौधों पर, आस-पास और नीचे रहते हैं।') },
        { statement: bi("The Earth's top layer is made of soil.", 'धरती की सबसे ऊपर वाली परत मिट्टी की है।'), isTrue: true, why: bi('Soil covers the top of the Earth.', 'मिट्टी धरती के ऊपर की परत है।') },
        { statement: bi('Earthworms come out when the soil is very dry.', 'मिट्टी बहुत सूखी हो तब केंचुए बाहर आते हैं।'), isTrue: false, why: bi('They come out when rain makes the soil wet.', 'वर्षा से मिट्टी गीली होने पर वे बाहर आते हैं।') },
        { statement: bi('Owls use tree hollows to bring up their young.', 'उल्लू बच्चे पालने के लिए कोटर का उपयोग करते हैं।'), isTrue: true, why: bi('A hollow keeps the young owls safe.', 'कोटर में बच्चे सुरक्षित रहते हैं।') },
        { statement: bi('Tailorbirds dig holes in the soil for nests.', 'दर्जिन चिड़िया घोंसले के लिए मिट्टी खोदती है।'), isTrue: false, why: bi('Tailorbirds stitch leaves together.', 'दर्जिन चिड़िया पत्ते सिलती है।') },
        { statement: bi('Some seeds wait in the soil until it rains.', 'कुछ बीज वर्षा होने तक मिट्टी में पड़े रहते हैं।'), isTrue: true, why: bi('They sprout when they get water.', 'पानी मिलने पर वे अंकुरित होते हैं।') },
        { statement: bi('A butterfly forms a cocoon and then becomes a caterpillar.', 'तितली कोकून बनाती है और फिर इल्ली बनती है।'), isTrue: false, why: bi('The caterpillar forms the cocoon and comes out as a butterfly.', 'इल्ली कोकून बनाती है और तितली बनकर निकलती है।') },
      ],
    },
    {
      id: 'c3-evs-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Monkeys love eating the ___ of plants.', 'बंदर पौधों के ___ खाना पसंद करते हैं।'), options: [bi('fruits', 'फल'), bi('roots', 'जड़ें'), bi('hollows', 'कोटर')], answer: 0, why: bi('Monkeys love fruits.', 'बंदरों को फल पसंद हैं।') },
        { sentence: bi('Sunbirds drink ___ from flowers.', 'सनबर्ड फूलों से ___ चूसती है।'), options: [bi('water', 'पानी'), bi('nectar', 'रस'), bi('milk', 'दूध')], answer: 1, why: bi('Sunbirds and butterflies drink nectar.', 'सनबर्ड और तितलियाँ रस चूसती हैं।') },
        { sentence: bi('Crows use ___ to build their nests.', 'कौए घोंसला बनाने के लिए ___ का उपयोग करते हैं।'), options: [bi('stones', 'पत्थरों'), bi('soil', 'मिट्टी'), bi('twigs', 'तिनकों')], answer: 2, why: bi('Squirrels and crows build nests with twigs.', 'गिलहरियाँ और कौए तिनकों से घोंसले बनाते हैं।') },
        { sentence: bi('Bats rest on the ___ of trees.', 'चमगादड़ पेड़ों की ___ पर आराम करते हैं।'), options: [bi('branches', 'शाखाओं'), bi('roots', 'जड़ों'), bi('flowers', 'फूलों')], answer: 0, why: bi('Bats and leopards rest on branches.', 'चमगादड़ और तेंदुए शाखाओं पर आराम करते हैं।') },
        { sentence: bi('The caterpillar formed a ___.', 'इल्ली ने एक ___ बनाया।'), options: [bi('nest', 'घोंसला'), bi('cocoon', 'कोकून'), bi('hollow', 'कोटर')], answer: 1, why: bi('It formed a cocoon and came out as a butterfly.', 'उसने कोकून बनाया और तितली बनकर निकली।') },
        { sentence: bi('Suma found the caterpillar on a ___ plant.', 'सुमा ने ___ के पौधे पर इल्ली देखी।'), options: [bi('tagar', 'तगर'), bi('tomato', 'टमाटर'), bi('mango', 'आम')], answer: 0, why: bi('It was eating the tender leaves of a tagar plant.', 'वह तगर की कोमल पत्तियाँ खा रही थी।') },
      ],
    },
  ],
};
