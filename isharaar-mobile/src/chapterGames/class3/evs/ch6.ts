/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 6: Living in Harmony (निर्भरता एक-दूसरे पर).
 * Book: Our Wondrous World, ceev106.pdf / chev106.pdf. Game ids start with `c3-evs-ch6-`.
 * Test: __tests__/chapterGames/class3/evs/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { monkey } from '@/lineart/gen/social/ch7-9-kit';
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import { antTop, nut, peaks, spider, squirrel, wagtail } from '@/lineart/gen/class3/evs/kit';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 6,
  topicId: 'class3.world.6',
  games: [
    {
      id: 'c3-evs-ch6-quiz',
      kind: 'quiz',
      title: bi('Living together quiz', 'साथ-साथ: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The monkey ate a mango and threw out the seed. What can grow from it?', 'बंदर ने आम खाकर गुठली फेंकी। उससे क्या उग सकता है?'),
          options: [bi('A new plant', 'नया पौधा'), bi('A new monkey', 'नया बंदर'), bi('A stone', 'पत्थर')],
          answer: 0,
          why: bi('A new mango plant can grow from the seed.', 'गुठली से आम का नया पौधा उग सकता है।'),
          scene: picture(d => {
            ground(d);
            d.path([[16, 60], [220, 70]], { stroke: 5 });
            glyph(d, monkey, { at: [130, 92], size: 32 });
            d.circle([220, 190], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2 });
          }),
        },
        {
          question: bi('The squirrel buries nuts and forgets them. What can happen?', 'गिलहरी मेवे दबाकर भूल जाती है। क्या हो सकता है?'),
          options: [bi('The nuts turn to stone', 'मेवे पत्थर बन जाते हैं'), bi('New trees grow', 'नए पेड़ उगते हैं'), bi('The soil goes away', 'मिट्टी चली जाती है')],
          answer: 1,
          why: bi('Thousands of trees are planted by squirrels this way.', 'इस तरह गिलहरियाँ हजारों पेड़ लगा देती हैं।'),
          scene: picture(d => {
            d.rect([16, 196], [304, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.15, stroke: 1.5 });
            ground(d);
            glyph(d, squirrel, { at: [130, 170], size: 32 });
            glyph(d, nut, { at: [180, 216], size: 10 });
          }),
        },
        {
          question: bi('What do we get from a cow?', 'गाय से हमें क्या मिलता है?'),
          options: [bi('Wood', 'लकड़ी'), bi('Fibre', 'रेशे'), bi('Milk', 'दूध')],
          answer: 2,
          why: bi('Cows, buffaloes and goats give us milk.', 'गाय, भैंस और बकरियों से हमें दूध मिलता है।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'cow', { at: [130, 196], scale: 1.3 });
            thing(d, 'glass', { at: [250, 166], size: 24 });
          }),
        },
        {
          question: bi('Gopa is acting out a card. Which card did he get?', 'गोपा एक कार्ड का अभिनय कर रहा है। उसे कौन-सा कार्ड मिला?'),
          options: [bi('Peepal tree', 'पीपल का पेड़'), bi('Frog', 'मेंढक'), bi('Bird', 'पक्षी')],
          answer: 1,
          why: bi('He squats low like a frog, ready to hop.', 'वह मेंढक की तरह नीचे बैठा है, कूदने को तैयार।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 184], pose: 'squat', look: 'boy', height: 110 });
          }),
        },
        {
          question: bi('Count the legs. How many legs does this ant have?', 'पैर गिनो। इस चींटी के कितने पैर हैं?'),
          options: [bi('4', '4'), bi('6', '6'), bi('8', '8')],
          answer: 1,
          why: bi('An ant has six legs, three on each side.', 'चींटी के छह पैर होते हैं, हर ओर तीन।'),
          scene: picture(d => glyph(d, antTop, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('Count the legs. How many legs does this spider have?', 'पैर गिनो। इस मकड़ी के कितने पैर हैं?'),
          options: [bi('6', '6'), bi('2', '2'), bi('8', '8')],
          answer: 2,
          why: bi('A spider has eight legs, four on each side.', 'मकड़ी के आठ पैर होते हैं, हर ओर चार।'),
          scene: picture(d => glyph(d, spider, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('In winter, Grey Wagtails fly to Valparai. Where do they come from?', 'सर्दियों में ग्रे वाग्टेल वल्पराई आती हैं। वे कहाँ से आती हैं?'),
          options: [bi('The sea', 'समुद्र से'), bi('The mountains', 'पहाड़ों से'), bi('The desert', 'रेगिस्तान से')],
          answer: 1,
          why: bi('When the mountains get cold, they fly down to warmer places in India.', 'पहाड़ों पर ठंड बढ़ने पर वे उड़कर भारत की गर्म जगहों पर आती हैं।'),
          scene: picture(d => {
            ground(d);
            peaks(d, 196, [[70, 120, 56], [140, 90, 44]], { at: 0 });
            glyph(d, wagtail, { at: [250, 100], size: 30 });
          }),
        },
      ],
    },
    {
      id: 'c3-evs-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match what we get from plants with its use.', 'पौधों से मिली चीज़ को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Fibre', 'रेशे'), right: bi('Clothes', 'वस्त्र') },
            { left: bi('Wood', 'लकड़ी'), right: bi('Houses', 'घर') },
            { left: bi('Fruit', 'फल'), right: bi('Food', 'भोजन') },
            { left: bi('Shade', 'छाया'), right: bi('A cool place to sit', 'बैठने की ठंडी जगह') },
          ],
        },
        {
          prompt: bi('Match the animal with its number of legs.', 'जीव को उसके पैरों की संख्या से मिलाओ।'),
          pairs: [
            { left: bi('Hen', 'मुर्गी'), right: bi('2 legs', '2 पैर') },
            { left: bi('Cow', 'गाय'), right: bi('4 legs', '4 पैर') },
            { left: bi('Ant', 'चींटी'), right: bi('6 legs', '6 पैर') },
            { left: bi('Spider', 'मकड़ी'), right: bi('8 legs', '8 पैर') },
          ],
        },
        {
          prompt: bi('Match the person with the story.', 'व्यक्ति को कहानी से मिलाओ।'),
          pairs: [
            { left: bi('Shambhu', 'शंभु'), right: bi('Sat under a mango tree', 'आम के पेड़ के नीचे बैठा') },
            { left: bi('Gopa', 'गोपा'), right: bi('Acted like a frog', 'मेंढक का अभिनय किया') },
            { left: bi('Sukhiya', 'सुखिया'), right: bi('Acted like a peepal tree', 'पीपल का अभिनय किया') },
            { left: bi('Valparai children', 'वल्पराई के बच्चे'), right: bi('Welcomed the wagtails', 'वाग्टेल का स्वागत किया') },
          ],
        },
        {
          prompt: bi('Match the food with its kind.', 'खाने को उसके प्रकार से मिलाओ।'),
          pairs: [
            { left: bi('Jaggery', 'गुड़'), right: bi('Sweet', 'मीठा') },
            { left: bi('Murukku', 'मुरक्कू'), right: bi('Fried', 'तला हुआ') },
            { left: bi('Idli', 'इडली'), right: bi('Cooked', 'पका हुआ') },
          ],
        },
        {
          prompt: bi('Match the animal with how it helps.', 'जीव को उसकी मदद से मिलाओ।'),
          pairs: [
            { left: bi('Monkey', 'बंदर'), right: bi('Throws out mango seeds', 'आम की गुठली फेंकता है') },
            { left: bi('Squirrel', 'गिलहरी'), right: bi('Buries nuts', 'मेवे दबाती है') },
            { left: bi('Cow', 'गाय'), right: bi('Gives milk', 'दूध देती है') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Do we get it from plants or from animals?', 'यह हमें पौधों से मिलता है या पशुओं से?'),
          bins: [bi('Plants', 'पौधे'), bi('Animals', 'पशु')],
          items: [
            { text: bi('Wood', 'लकड़ी'), bin: 0 },
            { text: bi('Fibre', 'रेशे'), bin: 0 },
            { text: bi('Fruit', 'फल'), bin: 0 },
            { text: bi('Fresh air', 'ताजी हवा'), bin: 0 },
            { text: bi('Milk', 'दूध'), bin: 1 },
            { text: bi('Loving company', 'प्यारा साथ'), bin: 1 },
          ],
          why: bi('Plants give wood, fibre, fruit and air; cows and goats give milk and company.', 'पौधे लकड़ी, रेशे, फल, हवा देते हैं; गाय-बकरी दूध और साथ देती हैं।'),
        },
        {
          prompt: bi('How many legs?', 'कितने पैर?'),
          bins: [bi('2 legs', '2 पैर'), bi('4 legs', '4 पैर'), bi('More than 4', '4 से ज़्यादा')],
          items: [
            { text: bi('Hen', 'मुर्गी'), bin: 0 },
            { text: bi('Sparrow', 'गौरैया'), bin: 0 },
            { text: bi('Cow', 'गाय'), bin: 1 },
            { text: bi('Dog', 'कुत्ता'), bin: 1 },
            { text: bi('Goat', 'बकरी'), bin: 1 },
            { text: bi('Ant', 'चींटी'), bin: 2 },
            { text: bi('Spider', 'मकड़ी'), bin: 2 },
          ],
          why: bi('Birds have 2 legs, cows and dogs 4, ants 6 and spiders 8.', 'पक्षियों के 2, गाय-कुत्ते के 4, चींटी के 6 और मकड़ी के 8 पैर।'),
        },
        {
          prompt: bi('Sweet, fried or cooked food?', 'मीठा, तला हुआ या पका हुआ खाना?'),
          bins: [bi('Sweet', 'मीठा'), bi('Fried', 'तला हुआ'), bi('Cooked', 'पका हुआ')],
          items: [
            { text: bi('Sugar', 'चीनी'), bin: 0 },
            { text: bi('Jaggery', 'गुड़'), bin: 0 },
            { text: bi('Papad', 'पापड़'), bin: 1 },
            { text: bi('Murukku', 'मुरक्कू'), bin: 1 },
            { text: bi('Chapati', 'चपाती'), bin: 2 },
            { text: bi('Idli', 'इडली'), bin: 2 },
            { text: bi('Rice', 'चावल'), bin: 2 },
          ],
          why: bi('These are the three kinds of food in the ants activity.', 'चींटियों वाली गतिविधि में ये तीन तरह के खाने हैं।'),
        },
        {
          prompt: bi('Who helps whom?', 'कौन किसकी मदद करता है?'),
          bins: [bi('Animals help plants', 'जीव पौधों की मदद'), bi('Plants help animals', 'पौधे जीवों की मदद')],
          items: [
            { text: bi('Spread seeds', 'बीज बिखेरना'), bin: 0 },
            { text: bi('Make soil fertile', 'मिट्टी उपजाऊ बनाना'), bin: 0 },
            { text: bi('Bury nuts', 'मेवे दबाना'), bin: 0 },
            { text: bi('Give food', 'भोजन देना'), bin: 1 },
            { text: bi('Give shelter', 'आश्रय देना'), bin: 1 },
            { text: bi('Give shade', 'छाया देना'), bin: 1 },
          ],
          why: bi('Plants and animals need each other for food and a home.', 'पौधों और जीवों को खाने और घर के लिए एक-दूसरे की जरूरत है।'),
        },
        {
          prompt: bi('Is it kind to animals?', 'क्या यह जानवरों के प्रति दयालु है?'),
          bins: [bi('Kind', 'दयालु'), bi('Not kind', 'दयालु नहीं')],
          items: [
            { text: bi('Give water', 'पानी देना'), bin: 0 },
            { text: bi('Give food', 'भोजन देना'), bin: 0 },
            { text: bi('Give shelter', 'आश्रय देना'), bin: 0 },
            { text: bi('Throw stones', 'पत्थर मारना'), bin: 1 },
            { text: bi('Pull a tail', 'पूँछ खींचना'), bin: 1 },
          ],
          why: bi('We care for animals with water, food and shelter, and never hurt them.', 'हम जानवरों को पानी, भोजन, आश्रय देते हैं और कभी चोट नहीं पहुँचाते।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch6-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Put The Mango Tree story in order.', '"आम का पेड़" कहानी का क्रम लगाओ।'), items: [bi('They walk in the forest', 'वे जंगल से जाते हैं'), bi('They sit in the shade', 'वे छाया में बैठते हैं'), bi('A monkey throws a seed', 'बंदर गुठली फेंकता है'), bi('Father talks about the seed', 'पिता गुठली के बारे में बताते हैं'), bi('Shambhu picks up a mango', 'शंभु एक आम उठाता है')] },
        { prompt: bi('From mango seed to tree. Put it in order.', 'गुठली से पेड़ तक। क्रम लगाओ।'), items: [bi('A monkey eats a mango', 'बंदर आम खाता है'), bi('It throws out the seed', 'वह गुठली फेंकता है'), bi('A new plant grows', 'नया पौधा उगता है'), bi('It becomes a mango tree', 'वह आम का पेड़ बनता है')] },
        { prompt: bi('How do squirrels plant trees? Put it in order.', 'गिलहरी पेड़ कैसे लगाती है? क्रम लगाओ।'), items: [bi('It finds a nut', 'उसे मेवा मिलता है'), bi('It buries the nut', 'वह मेवा दबाती है'), bi('It forgets where', 'वह जगह भूल जाती है'), bi('A tree grows there', 'वहाँ पेड़ उगता है')] },
        { prompt: bi('Do the ants activity. Put it in order.', 'चींटियों वाली गतिविधि। क्रम लगाओ।'), items: [bi('Bring three kinds of food', 'तीन तरह का खाना लाओ'), bi('Keep them in a line', 'उन्हें एक रेखा में रखो'), bi('Make a guess', 'अनुमान लगाओ'), bi('Watch who comes', 'देखो कौन आता है')] },
        { prompt: bi('The wagtail story. Put it in order.', 'वाग्टेल की कहानी। क्रम लगाओ।'), items: [bi('Winter comes', 'सर्दियाँ आती हैं'), bi('Wagtails leave the mountains', 'वाग्टेल पहाड़ छोड़ती हैं'), bi('The first wagtail arrives', 'पहली वाग्टेल पहुँचती है'), bi('Children put up posters', 'बच्चे पोस्टर लगाते हैं')] },
      ],
    },
    {
      id: 'c3-evs-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('We give some animals and plants water, food and shelter.', 'हम कुछ पशु-पक्षियों और पौधों को पानी, भोजन और आश्रय देते हैं।'), isTrue: true, why: bi('We take care of them in our homes.', 'हम अपने घरों में उनका ध्यान रखते हैं।') },
        { statement: bi('Animals hurt us even when they feel safe.', 'जानवर सुरक्षित महसूस करते हुए भी हमें चोट पहुँचाते हैं।'), isTrue: false, why: bi('An animal usually attacks only when it feels in danger.', 'जानवर आम तौर पर तभी हमला करता है जब उसे खतरा लगे।') },
        { statement: bi("Shambhu's mango tree was home to many animals.", 'शंभु वाला आम का पेड़ बहुत से जीवों का घर था।'), isTrue: true, why: bi('Birds, squirrels and monkeys lived in it.', 'उसमें पक्षी, गिलहरियाँ और बंदर रहते थे।') },
        { statement: bi('We get medicine from plants.', 'हमें पौधों से दवाएँ मिलती हैं।'), isTrue: true, why: bi('Plants give medicine, fibre, wood, fruit and more.', 'पौधे दवाएँ, रेशे, लकड़ी, फल और बहुत कुछ देते हैं।') },
        { statement: bi('Squirrels always remember where they hide nuts.', 'गिलहरियों को हमेशा याद रहता है कि मेवे कहाँ छिपाए।'), isTrue: false, why: bi('They forget, and trees grow from the nuts.', 'वे भूल जाती हैं, और उन मेवों से पेड़ उगते हैं।') },
        { statement: bi('Animal waste makes the soil fertile.', 'जीवों की विष्ठा मिट्टी को उपजाऊ बनाती है।'), isTrue: true, why: bi('This helps plants grow.', 'इससे पौधों को बढ़ने में मदद मिलती है।') },
        { statement: bi('Grey Wagtails come to Valparai in summer.', 'ग्रे वाग्टेल गर्मियों में वल्पराई आती हैं।'), isTrue: false, why: bi('They come in the cold winter months.', 'वे सर्दियों के महीनों में आती हैं।') },
      ],
    },
    {
      id: 'c3-evs-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Shambhu and his father sat in the ___ of a mango tree.', 'शंभु और उसके पिता आम के पेड़ की ___ में बैठे।'), options: [bi('shade', 'छाया'), bi('hollow', 'कोटर'), bi('roots', 'जड़ों')], answer: 0, why: bi('A huge mango tree gave them shade.', 'आम के विशाल पेड़ ने उन्हें छाया दी।') },
        { sentence: bi('We get ___ for clothes from plants.', 'हमें पौधों से वस्त्रों के लिए ___ मिलते हैं।'), options: [bi('stones', 'पत्थर'), bi('fibre', 'रेशे'), bi('milk', 'दूध')], answer: 1, why: bi('Plant fibre is used to make clothes.', 'पौधों के रेशों से वस्त्र बनते हैं।') },
        { sentence: bi('Cows, buffaloes and goats give us ___.', 'गाय, भैंस और बकरियाँ हमें ___ देती हैं।'), options: [bi('wood', 'लकड़ी'), bi('fruit', 'फल'), bi('milk', 'दूध')], answer: 2, why: bi('They give us milk and loving company.', 'वे हमें दूध और प्यारा साथ देती हैं।') },
        { sentence: bi('Animals help plants by spreading ___.', 'जीव ___ बिखेरकर पौधों की मदद करते हैं।'), options: [bi('seeds', 'बीज'), bi('stones', 'पत्थर'), bi('water', 'पानी')], answer: 0, why: bi('Seeds spread near and far and grow into plants.', 'बीज दूर-दूर फैलते हैं और पौधे बनते हैं।') },
        { sentence: bi('Keep the foods for the ants one ___ apart.', 'चींटियों के लिए खाना एक ___ की दूरी पर रखो।'), options: [bi('metre', 'मीटर'), bi('foot', 'फुट'), bi('hand', 'हाथ')], answer: 1, why: bi('The book asks for one foot between the foods.', 'किताब खानों के बीच एक फुट दूरी रखने को कहती है।') },
        { sentence: bi('When you feel sad, visit your plant ___.', 'उदास होने पर अपने ___ पेड़ के पास जाओ।'), options: [bi('friend', 'मित्र'), bi('seed', 'बीज'), bi('pot', 'गमले')], answer: 0, why: bi('You can share your feelings with your plant friend.', 'तुम अपने मित्र पेड़ से अपनी भावनाएँ बाँट सकते हो।') },
      ],
    },
  ],
};
