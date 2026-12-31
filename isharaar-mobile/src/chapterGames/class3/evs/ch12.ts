/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 12: Taking Charge of Waste (क्या और कैसे करें इसका?).
 * Book: Our Wondrous World, ceev112.pdf / chev112.pdf. Game ids start with `c3-evs-ch12-`.
 * Test: __tests__/chapterGames/class3/evs/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground } from '@/lineart/gen/figures';
import { clothBag, eggShell, giftBox, metalBottle, mosquito, quilt, tinCan, wrapper } from '@/lineart/gen/class3/evs/kit';

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 12,
  topicId: 'class3.world.12',
  games: [
    {
      id: 'c3-evs-ch12-quiz',
      kind: 'quiz',
      title: bi('Waste quiz', 'कचरा: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which dustbin is this egg shell for?', 'यह अंडे का छिलका किस कूड़ेदान में जाएगा?'),
          options: [bi('Green bin', 'हरा कूड़ेदान'), bi('Blue bin', 'नीला कूड़ेदान'), bi('No bin, the road', 'सड़क पर')],
          answer: 0,
          why: bi('Egg shells rot easily, so they go in the green bin.', 'अंडे के छिलके जल्दी सड़ते हैं, इसलिए हरे कूड़ेदान में।'),
          scene: picture(d => glyph(d, eggShell, { at: [160, 120], size: 60 })),
        },
        {
          question: bi('Which dustbin is this tin for?', 'यह टिन का डिब्बा किस कूड़ेदान में जाएगा?'),
          options: [bi('Green bin', 'हरा कूड़ेदान'), bi('Blue bin', 'नीला कूड़ेदान'), bi('Into a pond', 'तालाब में')],
          answer: 1,
          why: bi('Metal goes in the blue bin so it can be recycled.', 'धातु पुनर्चक्रण के लिए नीले कूड़ेदान में जाती है।'),
          scene: picture(d => glyph(d, tinCan, { at: [160, 120], size: 60 })),
        },
        {
          question: bi('What can happen to a cow that eats this?', 'यह खाने से गाय को क्या हो सकता है?'),
          options: [bi('It grows strong', 'वह ताकतवर होगी'), bi('Nothing at all', 'कुछ नहीं'), bi('It can die', 'वह मर सकती है')],
          answer: 2,
          why: bi('Plastic hidden in food scraps can kill a cow that swallows it.', 'खाने के बचे हिस्से में छिपा प्लास्टिक निगलने से गाय की जान जा सकती है।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'cow', { at: [120, 176], scale: 1.4 });
            glyph(d, wrapper, { at: [230, 180], size: 24 });
          }),
        },
        {
          question: bi('Puddles of wastewater bring more of these. What are they?', 'गंदे पानी के गड्ढों से ये बढ़ते हैं। ये क्या हैं?'),
          options: [bi('Mosquitoes', 'मच्छर'), bi('Butterflies', 'तितलियाँ'), bi('Birds', 'पक्षी')],
          answer: 0,
          why: bi('Mosquitoes increase near wastewater; their bites can cause disease.', 'गंदे पानी से मच्छर बढ़ते हैं; उनके काटने से बीमारी हो सकती है।'),
          scene: picture(d => {
            glyph(d, mosquito, { at: [120, 110], size: 40 });
            glyph(d, mosquito, { at: [210, 140], size: 30 });
          }),
        },
        {
          question: bi('Which bag should we carry to the market?', 'बाजार कौन-सा थैला ले जाना चाहिए?'),
          options: [bi('A new plastic bag', 'नया प्लास्टिक थैला'), bi('A cloth bag', 'कपड़े का थैला'), bi('A wrapper', 'रैपर')],
          answer: 1,
          why: bi('A cloth bag in place of plastic bags reduces waste.', 'प्लास्टिक की जगह कपड़े का थैला कचरा कम करता है।'),
          scene: picture(d => glyph(d, clothBag, { at: [160, 110], size: 60 })),
        },
        {
          question: bi('Grandparents made this from old sarees. What is it?', 'दादा-दादी ने पुरानी साड़ियों से यह बनाया। यह क्या है?'),
          options: [bi('A quilt', 'रजाई'), bi('A brick', 'ईंट'), bi('A bottle', 'बोतल')],
          answer: 0,
          why: bi('Reusing old sarees as quilts cuts waste.', 'पुरानी साड़ियों से रजाई बनाना कचरा कम करता है।'),
          scene: picture(d => glyph(d, quilt, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('What is this gift wrapped in?', 'यह उपहार किसमें लपेटा है?'),
          options: [bi('Plastic', 'प्लास्टिक'), bi('Metal', 'धातु'), bi('Newspaper', 'अखबार')],
          answer: 2,
          why: bi('Newspaper gift wrap is an eco-friendly way to reuse paper.', 'अखबार से उपहार लपेटना कागज का दोबारा उपयोग है।'),
          scene: picture(d => glyph(d, giftBox, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('Instead of buying water, we can refill this. What is it made of?', 'पानी खरीदने के बजाय इसे भरो। यह किससे बनी है?'),
          options: [bi('Steel or copper', 'स्टील या ताँबा'), bi('Paper', 'कागज'), bi('Clay', 'मिट्टी')],
          answer: 0,
          why: bi('The book says to refill a bottle of steel or copper.', 'किताब कहती है कि स्टील या ताँबे की बोतल बार-बार भरो।'),
          scene: picture(d => glyph(d, metalBottle, { at: [160, 120], size: 80 })),
        },
      ],
    },
    {
      id: 'c3-evs-ch12-sort',
      kind: 'sort',
      title: bi('Sort the waste', 'कचरा छाँटो'),
      intro: bi('Put each card in the right dustbin.', 'हर कार्ड को सही कूड़ेदान में रखो।'),
      rounds: [
        {
          prompt: bi('Green bin or blue bin?', 'हरा कूड़ेदान या नीला?'),
          bins: [bi('Green bin', 'हरा कूड़ेदान'), bi('Blue bin', 'नीला कूड़ेदान')],
          items: [
            { text: bi('Dried leaves', 'सूखी पत्तियाँ'), bin: 0 },
            { text: bi('Fruit peels', 'फलों के छिलके'), bin: 0 },
            { text: bi('Egg shells', 'अंडे के छिलके'), bin: 0 },
            { text: bi('Glass jar', 'काँच का जार'), bin: 1 },
            { text: bi('Old newspaper', 'पुराना अखबार'), bin: 1 },
            { text: bi('Tin can', 'टिन का डिब्बा'), bin: 1 },
          ],
          why: bi('Things that rot go green; metal, glass, plastic and paper go blue.', 'सड़ने वाली चीजें हरे में; धातु, काँच, प्लास्टिक, कागज नीले में।'),
        },
        {
          prompt: bi('Separate your waste.', 'अपना कचरा अलग करो।'),
          bins: [bi('Green bin', 'हरा कूड़ेदान'), bi('Blue bin', 'नीला कूड़ेदान')],
          items: [
            { text: bi('Onion peels', 'प्याज के छिलके'), bin: 0 },
            { text: bi('Rotten fruit', 'सड़े फल'), bin: 0 },
            { text: bi('Leaves', 'पत्तियाँ'), bin: 0 },
            { text: bi('Plastic bottle', 'प्लास्टिक की बोतल'), bin: 1 },
            { text: bi('Paper', 'कागज'), bin: 1 },
            { text: bi('Plastic milk packet', 'दूध की प्लास्टिक थैली'), bin: 1 },
          ],
          why: bi('Peels, fruit and leaves become compost; plastic and paper are recycled.', 'छिलके, फल, पत्तियाँ खाद बनते हैं; प्लास्टिक और कागज का पुनर्चक्रण होता है।'),
        },
        {
          prompt: bi('Reduce or reuse?', 'कम करना या फिर से उपयोग?'),
          bins: [bi('Reduce', 'कम करना'), bi('Reuse', 'फिर से उपयोग')],
          items: [
            { text: bi('Carry a cloth bag', 'कपड़े का थैला लो'), bin: 0 },
            { text: bi('Avoid wrapped food', 'रैपर वाला खाना न लो'), bin: 0 },
            { text: bi('Buy only what you need', 'बस जरूरत भर खरीदो'), bin: 0 },
            { text: bi('Quilt from old sarees', 'पुरानी साड़ी से रजाई'), bin: 1 },
            { text: bi('Rough work on used paper', 'पुराने कागज पर रफ काम'), bin: 1 },
            { text: bi('Gift wrap in newspaper', 'अखबार में उपहार'), bin: 1 },
          ],
          why: bi('Reduce means making less waste; reuse means using old things again.', 'कम करना यानी कम कचरा बनाना; फिर से उपयोग यानी पुरानी चीज दोबारा काम लेना।'),
        },
        {
          prompt: bi('Good for our surroundings or harmful?', 'आस-पास के लिए अच्छा या हानिकारक?'),
          bins: [bi('Good', 'अच्छा'), bi('Harmful', 'हानिकारक')],
          items: [
            { text: bi('Separating waste', 'कचरा अलग करना'), bin: 0 },
            { text: bi('Sharing old toys', 'पुराने खिलौने बाँटना'), bin: 0 },
            { text: bi('Making compost', 'खाद बनाना'), bin: 0 },
            { text: bi('Burning plastic', 'प्लास्टिक जलाना'), bin: 1 },
            { text: bi('Trash on the roadside', 'सड़क किनारे कचरा'), bin: 1 },
            { text: bi('Wastewater puddles', 'गंदे पानी के गड्ढे'), bin: 1 },
          ],
          why: bi('Burning plastic, trash and wastewater make people ill; sorting and sharing help.', 'प्लास्टिक जलाना, कचरा और गंदा पानी बीमार करते हैं; छाँटना और बाँटना मदद करते हैं।'),
        },
        {
          prompt: bi('Village or city known for cleanliness?', 'सफाई के लिए जाना गया गाँव या शहर?'),
          bins: [bi('Village', 'गाँव'), bi('City', 'शहर')],
          items: [
            { text: bi('Silluk', 'सिल्लुक'), bin: 0 },
            { text: bi('Chhota Narena', 'छोटा नरेना'), bin: 0 },
            { text: bi('Indore', 'इंदौर'), bin: 1 },
            { text: bi('Mysuru', 'मैसूरु'), bin: 1 },
          ],
          why: bi('Silluk and Chhota Narena are villages; Indore and Mysuru are clean cities.', 'सिल्लुक और छोटा नरेना गाँव हैं; इंदौर और मैसूरु साफ शहर हैं।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch12-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the old thing with how to reuse it.', 'पुरानी चीज को उसके नए उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Old sarees', 'पुरानी साड़ियाँ'), right: bi('Quilts', 'रजाई') },
            { left: bi('Old clothes', 'पुराने कपड़े'), right: bi('Bags', 'थैले') },
            { left: bi('Old newspaper', 'पुराना अखबार'), right: bi('Gift wrap', 'उपहार लपेटना') },
            { left: bi('Paper used on one side', 'एक तरफ लिखा कागज'), right: bi('Rough work', 'रफ काम') },
          ],
        },
        {
          prompt: bi('Match the problem with what it causes.', 'समस्या को उसके नतीजे से मिलाओ।'),
          pairs: [
            { left: bi('Plastic in food', 'खाने में प्लास्टिक'), right: bi('Cows can die', 'गाय मर सकती है') },
            { left: bi('Burning plastic', 'प्लास्टिक जलाना'), right: bi('Harmful gases', 'हानिकारक गैसें') },
            { left: bi('Wastewater puddles', 'गंदे पानी के गड्ढे'), right: bi('More mosquitoes', 'ज्यादा मच्छर') },
          ],
        },
        {
          prompt: bi('Match the thing with what happens next.', 'चीज को आगे के काम से मिलाओ।'),
          pairs: [
            { left: bi('Green bin', 'हरा कूड़ेदान'), right: bi('Compost for plants', 'पौधों के लिए खाद') },
            { left: bi('Blue bin', 'नीला कूड़ेदान'), right: bi('Recycling into new things', 'पुनर्चक्रण से नई चीजें') },
            { left: bi('Old toys and books', 'पुराने खिलौने और किताबें'), right: bi('Shared with children in need', 'जरूरतमंद बच्चों को दिए') },
          ],
        },
        {
          prompt: bi('Match the place with what it is known for.', 'जगह को उसकी पहचान से मिलाओ।'),
          pairs: [
            { left: bi('Silluk', 'सिल्लुक'), right: bi('Zero waste village', 'कचरा मुक्त गाँव') },
            { left: bi('Chhota Narena', 'छोटा नरेना'), right: bi('An early waste-free village', 'शुरुआती कचरा मुक्त गाँव') },
            { left: bi('Indore and Mysuru', 'इंदौर और मैसूरु'), right: bi('Clean cities', 'साफ शहर') },
          ],
        },
        {
          prompt: bi('Match the waste with its bin.', 'कचरे को उसके कूड़ेदान से मिलाओ।'),
          pairs: [
            { left: bi('Vegetable waste', 'सब्जियों का कचरा'), right: bi('Green bin', 'हरा कूड़ेदान') },
            { left: bi('Glass bottle', 'काँच की बोतल'), right: bi('Blue bin', 'नीला कूड़ेदान') },
            { left: bi('Broken glass', 'टूटा काँच'), right: bi('Wrap it first', 'पहले लपेटो') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch12-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('From the green bin to the plants.', 'हरे कूड़ेदान से पौधों तक।'), items: [bi('Put peels in the green bin', 'छिलके हरे कूड़ेदान में'), bi('They rot', 'वे सड़ते हैं'), bi('They mix with soil', 'मिट्टी में मिलते हैं'), bi('Compost feeds plants', 'खाद पौधों का भोजन')] },
        { prompt: bi('From the blue bin to something new.', 'नीले कूड़ेदान से नई चीज तक।'), items: [bi('Put a bottle in the blue bin', 'बोतल नीले कूड़ेदान में'), bi('It is sent away', 'उसे भेजा जाता है'), bi('It is recycled', 'उसका पुनर्चक्रण होता है'), bi('A new thing is made', 'नई चीज बनती है')] },
        { prompt: bi('How garbage makes people ill.', 'कचरा बीमार कैसे करता है।'), items: [bi('Wastewater collects', 'गंदा पानी जमा होता है'), bi('Mosquitoes increase', 'मच्छर बढ़ते हैं'), bi('Mosquitoes bite', 'मच्छर काटते हैं'), bi('People fall ill', 'लोग बीमार होते हैं')] },
        { prompt: bi('Make a gift and say thanks.', 'उपहार बनाओ और धन्यवाद कहो।'), items: [bi('Take old newspaper', 'पुराना अखबार लो'), bi('Fold a paper bag', 'कागज का थैला मोड़ो'), bi('Give it to a cleaner', 'सफाई करने वाले को दो'), bi('Say "Thank you"', '"धन्यवाद" कहो')] },
        { prompt: bi('The rules in book order.', 'किताब के क्रम में नियम।'), items: [bi('Reduce', 'कम करो'), bi('Reuse', 'फिर से उपयोग करो'), bi('Separate the waste', 'कचरा अलग करो')] },
      ],
    },
    {
      id: 'c3-evs-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('National Cleanliness Day is on 30 January.', 'राष्ट्रीय स्वच्छता दिवस 30 जनवरी को है।'), isTrue: true, why: bi('The book gives 30 January.', 'किताब में 30 जनवरी बताया गया है।') },
        { statement: bi('Burning plastic is a safe way to get rid of it.', 'प्लास्टिक जलाना उसे हटाने का सुरक्षित तरीका है।'), isTrue: false, why: bi('Burning plastic gives off harmful gases.', 'प्लास्टिक जलाने से हानिकारक गैसें निकलती हैं।') },
        { statement: bi('The more things we buy, the more waste we make.', 'जितना ज्यादा खरीदेंगे, उतना ज्यादा कचरा बनेगा।'), isTrue: true, why: bi('Buy only what you need to make less waste.', 'कम कचरे के लिए बस जरूरत भर खरीदो।') },
        { statement: bi('Egg shells go in the blue bin.', 'अंडे के छिलके नीले कूड़ेदान में जाते हैं।'), isTrue: false, why: bi('Egg shells rot, so they go in the green bin.', 'अंडे के छिलके सड़ते हैं, इसलिए हरे कूड़ेदान में।') },
        { statement: bi('Making new things from old metal, glass, plastic or paper is called recycling.', 'पुरानी धातु, काँच, प्लास्टिक या कागज से नई चीजें बनाना पुनर्चक्रण है।'), isTrue: true, why: bi('Blue-bin waste is sent for recycling.', 'नीले कूड़ेदान का कचरा पुनर्चक्रण के लिए जाता है।') },
        { statement: bi('Silluk is a village full of garbage.', 'सिल्लुक कचरे से भरा गाँव है।'), isTrue: false, why: bi('Silluk is a zero waste village with clean roads.', 'सिल्लुक साफ सड़कों वाला कचरा मुक्त गाँव है।') },
        { statement: bi('We should wrap broken glass before throwing it away.', 'टूटा काँच फेंकने से पहले लपेटना चाहिए।'), isTrue: true, why: bi('Wrapping sharp things keeps cleaning workers safe.', 'नुकीली चीजें लपेटने से सफाई करने वाले सुरक्षित रहते हैं।') },
      ],
    },
    {
      id: 'c3-evs-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The first rule to manage waste is ___.', 'कचरा प्रबंधन का पहला नियम है: ___।'), options: [bi('reduce', 'कम करो'), bi('burn', 'जलाओ'), bi('hide', 'छिपाओ')], answer: 0, why: bi('Reduce the waste you create, then reuse.', 'पहले कचरा कम करो, फिर दोबारा उपयोग करो।') },
        { sentence: bi('Green-bin waste turns into ___ for plants.', 'हरे कूड़ेदान का कचरा पौधों के लिए ___ बनता है।'), options: [bi('plastic', 'प्लास्टिक'), bi('compost', 'खाद'), bi('glass', 'काँच')], answer: 1, why: bi('It rots and mixes with soil as compost.', 'यह सड़कर मिट्टी में खाद बन जाता है।') },
        { sentence: bi('Metal, glass, plastic and paper go in the ___ bin.', 'धातु, काँच, प्लास्टिक और कागज ___ कूड़ेदान में जाते हैं।'), options: [bi('green', 'हरे'), bi('kitchen', 'रसोई के'), bi('blue', 'नीले')], answer: 2, why: bi('Blue-bin waste can be recycled into new things.', 'नीले कूड़ेदान के कचरे से नई चीजें बनती हैं।') },
        { sentence: bi('Silluk is in ___.', 'सिल्लुक ___ में है।'), options: [bi('Arunachal Pradesh', 'अरुणाचल प्रदेश'), bi('Kerala', 'केरल'), bi('Rajasthan', 'राजस्थान')], answer: 0, why: bi('Silluk is a zero waste village in Arunachal Pradesh.', 'सिल्लुक अरुणाचल प्रदेश का कचरा मुक्त गाँव है।') },
        { sentence: bi('Many people use ___ bags in place of plastic bags.', 'कई लोग प्लास्टिक की जगह ___ के थैले लेते हैं।'), options: [bi('paper-thin plastic', 'पतले प्लास्टिक'), bi('cloth', 'कपड़े'), bi('glass', 'काँच')], answer: 1, why: bi('Cloth bags reduce plastic waste.', 'कपड़े के थैले प्लास्टिक कचरा कम करते हैं।') },
        { sentence: bi('Our aim: want not, ___ not.', 'हमारा उद्देश्य: अधिक से बचें, ___ न करें।'), options: [bi('waste', 'बर्बाद'), bi('play', 'खेल'), bi('share', 'साझा')], answer: 0, why: bi('"Want not, waste not" means use only what you need.', 'इसका अर्थ है: जरूरत भर लो, बर्बाद मत करो।') },
      ],
    },
  ],
};
