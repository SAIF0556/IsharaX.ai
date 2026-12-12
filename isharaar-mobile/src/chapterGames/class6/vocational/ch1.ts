/**
 * Chapter games for Class 6 Vocational Education, chapter 1: School Kitchen Garden (विद्यालयी रसोई उद्यान).
 * Book: Class_6_Books/vocational/fhkb101.pdf. Guide: docs/chapter-games-authoring.md. Game ids start with `vocational-ch1-`.
 * Test: __tests__/chapterGames/class6/vocational/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { CAN, GLOVE, TROWEL, soil } from '@/lineart/gen/vocational/ch1-common';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi, scene?: ReturnType<typeof picture>) => ({ question, options, answer, why, ...(scene ? { scene } : {}) });
const tf = (statement: Bi, isTrue: boolean, why: Bi) => ({ statement, isTrue, why });
const fb = (sentence: Bi, options: Bi[], answer: number, why: Bi) => ({ sentence, options, answer, why });

const trowelPic = picture(d => {
  soil(d, 40, 280);
  glyph(d, TROWEL, { at: [160, 110], size: 44 });
  d.text([160, 40], bi('Look at the tool', 'औजार को देखिए'), { size: 15 });
});
const canPic = picture(d => {
  soil(d, 40, 280);
  glyph(d, CAN, { at: [110, 110], size: 44 });
  thing(d, 'plant', { at: [220, 196], size: 26 });
  d.text([160, 40], bi('Look at the tool', 'औजार को देखिए'), { size: 15 });
});
const glovePic = picture(d => {
  glyph(d, GLOVE, { at: [160, 110], size: 48 });
  d.text([160, 40], bi('Look at the tool', 'औजार को देखिए'), { size: 15 });
});

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'vocational',
  chapter: 1,
  topicId: 'class6.vocational.1',
  games: [
    {
      id: 'vocational-ch1-garden-quiz',
      kind: 'quiz',
      title: bi('Kitchen garden quiz', 'रसोई उद्यान प्रश्नोत्तरी'),
      intro: bi('Choose the best answer.', 'सबसे अच्छा उत्तर चुनो।'),
      rounds: [
        q(bi('What is a kitchen garden?', 'रसोई उद्यान क्या है?'), [bi('A garden of vegetables, fruit and herbs', 'सब्जियों, फलों और शाक का उद्यान'), bi('A room for cooking', 'खाना पकाने का कमरा'), bi('A flower show', 'फूलों की प्रदर्शनी')], 0, bi('It grows food for the family.', 'इसमें परिवार के लिए भोजन उगाया जाता है।')),
        q(bi('What is this tool used for?', 'इस औजार का उपयोग क्या है?'), [bi('Dig soil, plant seedlings', 'मिट्टी खोदना, पौधे रोपना'), bi('Cut branches', 'शाखाएँ काटना'), bi('Spray liquid', 'तरल छिड़कना')], 0, bi('The trowel (खुरपी) digs and plants.', 'खुरपी से मिट्टी खोदते और पौधे रोपते हैं।'), trowelPic),
        q(bi('What is this tool used for?', 'इस औजार का उपयोग क्या है?'), [bi('Look at the tool', 'औजार को देखिए'), bi('Dig deep holes', 'गहरे गड्ढे खोदना'), bi('Tie the plants', 'पौधे बाँधना')], 0, bi('The watering can (हजारा) gives water.', 'हजारे से पौधों को पानी देते हैं।'), canPic),
        q(bi('Why do we wear garden gloves?', 'हम बागवानी दस्ताने क्यों पहनते हैं?'), [bi('To protect the hands', 'हाथों की सुरक्षा के लिए'), bi('To water plants', 'पानी देने के लिए'), bi('To dig soil', 'मिट्टी खोदने के लिए')], 0, bi('Gloves protect the skin and give a firm grip.', 'दस्ताने त्वचा बचाते हैं और पकड़ मजबूत करते हैं।'), glovePic),
        q(bi('Where do we read how deep to sow a seed?', 'बीज कितनी गहराई में बोना है, यह कहाँ पढ़ें?'), [bi('On the seed packet', 'बीज के पैकेट पर'), bi('On the fence', 'बाड़ पर'), bi('On the bucket', 'बाल्टी पर')], 0, bi('The packet gives depth, distance and time.', 'पैकेट पर गहराई, दूरी और समय लिखा होता है।')),
        q(bi('Why do we put a fence round the garden?', 'उद्यान के चारों ओर बाड़ क्यों लगाते हैं?'), [bi('To keep animals and people off', 'पशुओं और लोगों को रोकने के लिए'), bi('To give water', 'पानी देने के लिए'), bi('To make compost', 'खाद बनाने के लिए')], 0, bi('A fence protects the plants.', 'बाड़ पौधों की रक्षा करती है।')),
        q(bi('What helps a tall tomato plant stand?', 'लंबे टमाटर के पौधे को सीधा खड़ा रखने में क्या सहायक है?'), [bi('A stake and rope', 'डंडा और रस्सी'), bi('A spade', 'फावड़ा'), bi('More weeds', 'अधिक खरपतवार')], 0, bi('Tall or weak plants are tied to a stake.', 'लंबे या कमजोर पौधे डंडे से बाँधे जाते हैं।')),
      ],
    },
    {
      id: 'vocational-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: the garden', 'सही या गलत: उद्यान'),
      rounds: [
        tf(bi('We may lift a very heavy pot alone.', 'बहुत भारी गमला हम अकेले उठा सकते हैं।'), false, bi('Ask for help with a heavy pot.', 'भारी गमले के लिए सहायता लीजिए।')),
        tf(bi('Weeds take food from the plants.', 'खरपतवार पौधों का भोजन ले लेते हैं।'), true, bi('So we remove weeds early.', 'इसलिए खरपतवार जल्दी हटाते हैं।')),
        tf(bi('Water the soil until it floods.', 'मिट्टी में इतना पानी दें कि जल भर जाए।'), false, bi('Too much water harms plants.', 'अधिक पानी पौधों को हानि पहुँचाता है।')),
        tf(bi('Wash and wipe the tools after use.', 'उपयोग के बाद औजारों को धोकर पोंछना चाहिए।'), true, bi('This stops rust.', 'इससे जंग नहीं लगता।')),
        tf(bi('Meat and oily food are good for earthworms.', 'मांस और तैलीय खाना केंचुओं के लिए अच्छा है।'), false, bi('They bring insects or harm the worms.', 'वे कीट बुलाते हैं या केंचुओं को हानि पहुँचाते हैं।')),
        tf(bi('A label shows the plant name and date.', 'सूचक-पत्र पर पौधे का नाम और तारीख होती है।'), true, bi('It helps us watch the plant grow.', 'इससे पौधे की वृद्धि देखना आसान होता है।')),
        tf(bi('We may tell the price by looking at the cost only.', 'मूल्य केवल खर्च देखकर तय होता है।'), false, bi('Add the cost, then check the market price.', 'खर्च जोड़िए, फिर बाजार मूल्य देखिए।')),
      ],
    },
    {
      id: 'vocational-ch1-tool-match',
      kind: 'match',
      title: bi('Match the tool to its job', 'औजार को उसके काम से मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each tool with its job.', 'हर औजार को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Trowel', 'खुरपी'), right: bi('Dig and plant', 'खोदना, रोपना') },
            { left: bi('Watering can', 'हजारा'), right: bi('Water seedlings', 'पानी देना') },
            { left: bi('Gloves', 'दस्ताने'), right: bi('Protect hands', 'हाथ बचाना') },
          ],
        },
        {
          prompt: bi('Match each tool with its job.', 'हर औजार को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Hand cultivator', 'हैंड कल्टीवेटर'), right: bi('Soften soil, remove weeds', 'मिट्टी नरम करना, खरपतवार हटाना') },
            { left: bi('Garden scissors', 'बागवानी कैंची'), right: bi('Cut stems', 'तना काटना') },
            { left: bi('Spade', 'फावड़ा'), right: bi('Dig and move soil', 'मिट्टी खोदना, हटाना') },
            { left: bi('Spray bottle', 'स्प्रे बोतल'), right: bi('Spray a little liquid', 'थोड़ा तरल छिड़कना') },
          ],
        },
        {
          prompt: bi('Match each material with its use.', 'हर सामग्री को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Mulch', 'मल्चिंग सामग्री'), right: bi('Keep the soil damp', 'नमी बनाए रखना') },
            { left: bi('Plant label', 'सूचक-पत्र'), right: bi('Name the plant', 'पौधे की पहचान') },
            { left: bi('Manure', 'खाद'), right: bi('Extra food for plants', 'पौधों को अतिरिक्त पोषण') },
          ],
        },
        {
          prompt: bi('Match each item with its use.', 'हर वस्तु को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Bin and tarpaulin', 'कूड़ेदान और तिरपाल'), right: bi('Make vermicompost', 'वर्मीकंपोस्ट बनाना') },
            { left: bi('Neem leaves', 'नीम की पत्तियाँ'), right: bi('Natural pesticide', 'जैविक कीटनाशक') },
            { left: bi('Bamboo and rope', 'बाँस और रस्सी'), right: bi('Make a fence', 'बाड़ बनाना') },
            { left: bi('Seeds', 'बीज'), right: bi('Grow new plants', 'नए पौधे उगाना') },
          ],
        },
        {
          prompt: bi('Match each plant with how we harvest it.', 'हर पौधे को उसकी कटाई के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Tomato', 'टमाटर'), right: bi('Cut from the vine', 'बेल से काटना') },
            { left: bi('Carrot', 'गाजर'), right: bi('Loosen soil, pull out', 'मिट्टी नरम कर निकालना') },
            { left: bi('Leafy plant', 'पत्तेदार पौधा'), right: bi('Cut the outer leaves', 'बाहर की पत्तियाँ काटना') },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch1-order-steps',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Making vermicompost: put the steps in order.', 'वर्मीकंपोस्ट बनाना: क्रम लगाओ।'),
          items: [bi('Make holes in a bin', 'डिब्बे के तल में छिद्र करो'), bi('Fill with kitchen waste', 'रसोई का अपशिष्ट भरो'), bi('Add earthworms', 'केंचुए डालो'), bi('Sprinkle water, cover', 'पानी छिड़को, ढको'), bi('Take out black compost', 'काली खाद निकालो')],
          why: bi('The bin is made ready before the worms work.', 'पहले डिब्बा तैयार होता है, फिर केंचुए काम करते हैं।'),
        },
        {
          prompt: bi('Sowing seeds: put the steps in order.', 'बीज बोना: क्रम लगाओ।'),
          items: [bi('Read the seed packet', 'बीज का पैकेट पढ़ो'), bi('Make small holes', 'छोटे छिद्र बनाओ'), bi('Drop in the seeds', 'बीज डालो'), bi('Cover with soil', 'मिट्टी से ढको'), bi('Press the soil gently', 'मिट्टी हल्के से दबाओ')],
          why: bi('Read first, then make holes, drop, cover and press.', 'पहले पढ़ो, फिर छिद्र, बीज, ढकना और दबाना।'),
        },
        {
          prompt: bi('Planting a seedling: put the steps in order.', 'पौधारोपण: क्रम लगाओ।'),
          items: [bi('Dig a hole', 'गड्ढा खोदो'), bi('Take out the seedling', 'पौधा निकालो'), bi('Put it in the hole', 'गड्ढे में रखो'), bi('Fill with soil, press', 'मिट्टी भरो, दबाओ'), bi('Write the label', 'लेबल लिखो')],
          why: bi('The hole is ready before the plant goes in.', 'पौधा रखने से पहले गड्ढा तैयार होता है।'),
        },
        {
          prompt: bi('Getting the bed ready: put the steps in order.', 'क्यारी तैयार करना: क्रम लगाओ।'),
          items: [bi('Clear stones and rubbish', 'कंकड़ और मलबा हटाओ'), bi('Mix in manure', 'खाद मिलाओ'), bi('Read the seed packet', 'बीज का पैकेट पढ़ो'), bi('Sow the seeds', 'बीज बोओ')],
          why: bi('Clean the bed, feed the soil, then sow.', 'पहले क्यारी साफ करो, मिट्टी में खाद मिलाओ, फिर बोओ।'),
        },
        {
          prompt: bi('From garden to market: put in order.', 'उद्यान से बाजार तक: क्रम लगाओ।'),
          items: [bi('Grow the plants', 'पौधे उगाओ'), bi('Watch and care', 'देखभाल करो'), bi('Harvest the crop', 'फसल काटो'), bi('Add up the cost', 'खर्च जोड़ो'), bi('Fix the price', 'मूल्य तय करो')],
          why: bi('We harvest first, then work out the price.', 'पहले कटाई, फिर मूल्य तय करते हैं।'),
        },
      ],
    },
    {
      id: 'vocational-ch1-sort',
      kind: 'sort',
      title: bi('Sort the garden things', 'उद्यान की चीजें बाँटो'),
      rounds: [
        {
          prompt: bi('Sort: tool or material?', 'बाँटो: औजार या सामग्री?'),
          bins: [bi('Tool', 'औजार'), bi('Material', 'सामग्री')],
          items: [
            { text: bi('Trowel', 'खुरपी'), bin: 0 },
            { text: bi('Spade', 'फावड़ा'), bin: 0 },
            { text: bi('Seeds', 'बीज'), bin: 1 },
            { text: bi('Manure', 'खाद'), bin: 1 },
            { text: bi('Garden scissors', 'बागवानी कैंची'), bin: 0 },
            { text: bi('Mulch', 'मल्चिंग सामग्री'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort: good or bad for earthworms?', 'बाँटो: केंचुओं के लिए ठीक या नहीं?'),
          bins: [bi('Good', 'ठीक'), bi('Not good', 'ठीक नहीं')],
          items: [
            { text: bi('Vegetable peels', 'सब्जी के छिलके'), bin: 0 },
            { text: bi('Fruit peels', 'फल के छिलके'), bin: 0 },
            { text: bi('Meat', 'मांस'), bin: 1 },
            { text: bi('Oily food', 'तैलीय खाना'), bin: 1 },
            { text: bi('Dairy food', 'डेयरी पदार्थ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort: safe or unsafe?', 'बाँटो: सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi('Wear gloves', 'दस्ताने पहनना'), bin: 0 },
            { text: bi('Lift a heavy pot alone', 'भारी गमला अकेले उठाना'), bin: 1 },
            { text: bi('Ask when unsure', 'न पता हो तो पूछना'), bin: 0 },
            { text: bi('Leave tools lying about', 'औजार इधर-उधर छोड़ना'), bin: 1 },
            { text: bi('Wipe tools and store them', 'औजार पोंछकर रखना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: plant care or plant harm?', 'बाँटो: देखभाल या हानि?'),
          bins: [bi('Care', 'देखभाल'), bi('Harm', 'हानि')],
          items: [
            { text: bi('Water in the morning', 'सुबह पानी देना'), bin: 0 },
            { text: bi('Remove weeds', 'खरपतवार हटाना'), bin: 0 },
            { text: bi('Flood the soil', 'मिट्टी में जल भराव'), bin: 1 },
            { text: bi('Step on the plants', 'पौधों पर पैर रखना'), bin: 1 },
            { text: bi('Tie to a stake', 'डंडे से बाँधना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: dug out or cut?', 'बाँटो: निकालना या काटना?'),
          bins: [bi('Pull out', 'निकालना'), bi('Cut', 'काटना')],
          items: [
            { text: bi('Carrot', 'गाजर'), bin: 0 },
            { text: bi('Radish', 'मूली'), bin: 0 },
            { text: bi('Tomato', 'टमाटर'), bin: 1 },
            { text: bi('Outer leaves of leafy plants', 'पत्तेदार पौधे की बाहरी पत्तियाँ'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fb(bi('The food a garden gives is called the ___.', 'उद्यान से मिलने वाले भोजन को ___ कहते हैं।'), [bi('yield', 'उपज'), bi('fence', 'बाड़'), bi('label', 'लेबल')], 0, bi('Yield (उपज) means the produce.', 'उपज का अर्थ है उत्पादन।')),
        fb(bi('Earthworms make ___ from kitchen waste.', 'केंचुए रसोई के अपशिष्ट से ___ बनाते हैं।'), [bi('vermicompost', 'वर्मीकंपोस्ट'), bi('rope', 'रस्सी')], 0, bi('Worms turn waste into compost.', 'केंचुए अपशिष्ट को खाद बनाते हैं।')),
        fb(bi('Water the plants in the morning or ___ noon.', 'पौधों को सुबह या दोपहर ___ पानी दीजिए।'), [bi('after', 'के बाद'), bi('before', 'से पहले')], 0, bi('Then less water is lost to the sun.', 'तब धूप से पानी कम उड़ता है।')),
        fb(bi('A natural pesticide is made of neem, garlic and ___.', 'जैविक कीटनाशक नीम, लहसुन और ___ से बनता है।'), [bi('chilli', 'मिर्च'), bi('sugar', 'चीनी'), bi('salt', 'नमक')], 0, bi('It keeps insects away.', 'यह कीटों को दूर रखता है।')),
        fb(bi('To fix a price, add the ___ and check the market price.', 'मूल्य तय करने के लिए ___ जोड़िए और बाजार का मूल्य देखिए।'), [bi('cost', 'खर्च'), bi('weeds', 'खरपतवार')], 0, bi('Seeds, manure and tools cost money.', 'बीज, खाद और उपकरणों पर खर्च होता है।')),
      ],
    },
  ],
};
