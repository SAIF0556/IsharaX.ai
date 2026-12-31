/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 7: How Things Work (वस्तुएँ कैसे कार्य करती हैं?).
 * Book: Our Wondrous World, deev107.pdf / dhev107.pdf. Game ids start with `c4-evs-ch7-`.
 * Test: __tests__/chapterGames/class4/evs/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { charkha, coconutBoat, coin, lattu, nail, pottersWheel, spinner, waterTub } from '@/lineart/gen/class4/evs/kit';
import { BOATS, FOIL, SPINNING_THINGS } from '@/lineart/lessons/class4/evs/ch7';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 7,
  topicId: 'class4.world.7',
  games: [
    {
      id: 'c4-evs-ch7-quiz',
      kind: 'quiz',
      title: bi('How things work quiz', 'वस्तुएँ कैसे कार्य करती हैं: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Meera spins this. What happens as it slows down?', 'मीरा इसे घुमाती है। धीमा होने पर क्या होता है?'),
          options: [bi('It wobbles', 'डगमगाता है'), bi('It flies up', 'ऊपर उड़ता है'), bi('It breaks', 'टूट जाता है')],
          answer: 0,
          why: bi('A spinning coin starts to shake as it slows.', 'घूमता सिक्का धीमा होते ही डगमगाने लगता है।'),
          scene: picture(d => {
            glyph(d, coin, { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('Which spinner stays upright and spins?', 'कौन-सी चकरी सीधी खड़ी रहकर घूमती है?'),
          options: [bi('Toothpick at the centre', 'केंद्र में टूथपिक'), bi('Toothpick at the edge', 'किनारे पर टूथपिक'), bi('No toothpick', 'बिना टूथपिक')],
          answer: 0,
          why: bi('With the hole at the centre, it looks the same from all sides.', 'केंद्र में छेद हो तो यह सभी ओर से एक जैसी दिखती है।'),
          scene: picture(d => {
            ground(d, 170);
            spinner(d, [160, 130], 110);
          }),
        },
        {
          question: bi('This big wheel twists cotton into thread. What is it?', 'यह बड़ा चक्र कपास को ऐंठकर धागा बनाता है। यह क्या है?'),
          options: [bi('Charkha', 'चरखा'), bi('Ceiling fan', 'छत का पंखा'), bi('Bicycle', 'साइकिल')],
          answer: 0,
          why: bi('Mahatma Gandhi used the charkha to make cloth.', 'महात्मा गाँधी ने कपड़ा बनाने के लिए चरखे का उपयोग किया।'),
          scene: picture(d => {
            glyph(d, charkha, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What is this popular Indian top usually made of?', 'यह लोकप्रिय भारतीय लट्टू प्रायः किससे बनता है?'),
          options: [bi('Wood', 'लकड़ी'), bi('Glass', 'काँच'), bi('Paper', 'कागज़')],
          answer: 0,
          why: bi('Long ago tops were made of clay; the lattu is usually wooden.', 'पहले लट्टू मिट्टी के बनते थे; अब प्रायः लकड़ी के।'),
          scene: picture(d => {
            ground(d);
            glyph(d, lattu, { at: [160, 160], size: 50 });
          }),
        },
        {
          question: bi('The potter shapes a pot on this. What does it do?', 'कुम्हार इस पर बर्तन बनाता है। यह क्या करता है?'),
          options: [bi('It spins', 'घूमता है'), bi('It floats', 'तैरता है'), bi('It melts', 'पिघलता है')],
          answer: 0,
          why: bi(`A ${SPINNING_THINGS[1].en.toLowerCase()} is one of many spinning things.`, `${SPINNING_THINGS[1].hi} घूमने वाली कई वस्तुओं में से एक है।`),
          scene: picture(d => {
            glyph(d, pottersWheel, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which one sinks in water?', 'पानी में कौन डूबता है?'),
          options: [bi('Iron nail', 'लोहे की कील'), bi('Leaf', 'पत्ता'), bi('Paper boat', 'कागज़ की नाव')],
          answer: 0,
          why: bi('The heavy iron nail sinks; a light leaf floats.', 'भारी लोहे की कील डूबती है; हल्का पत्ता तैरता है।'),
          scene: picture(d => {
            const w = waterTub(d, 40, 280, 60, 210);
            thing(d, 'leaf', { at: [110, w - 4], size: 22 });
            glyph(d, nail, { at: [210, 186], size: 18 });
          }),
        },
        {
          question: bi('This boat is made of half a shell. What shell is it?', 'यह नाव आधे खोल से बनी है। यह कौन-सा खोल है?'),
          options: [bi('Coconut shell', 'नारियल का खोल'), bi('Egg shell', 'अंडे का छिलका'), bi('Snail shell', 'घोंघे का खोल')],
          answer: 0,
          why: bi(`The book shows boats of ${BOATS[0].en.toLowerCase()}, a coconut shell and walnut shells.`, `पुस्तक में ${BOATS[0].hi}, नारियल के खोल और अखरोट के छिलकों की नावें हैं।`),
          scene: picture(d => {
            const w = waterTub(d, 40, 280, 80, 210);
            glyph(d, coconutBoat, { at: [160, w - 8], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'c4-evs-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      rounds: [
        {
          statement: bi('A coin and a bangle can spin.', 'सिक्का और चूड़ी घूम सकते हैं।'),
          isTrue: true,
          why: bi('An eraser does not spin properly, though.', 'पर रबड़ ठीक से नहीं घूमता।'),
        },
        {
          statement: bi('A square card spinner looks square while it spins.', 'चौकोर चकरी घूमते समय चौकोर दिखती है।'),
          isTrue: false,
          why: bi('It looks round while spinning.', 'घूमते समय यह गोल दिखती है।'),
        },
        {
          statement: bi('Indian children have played with tops for thousands of years.', 'भारत में हज़ारों वर्षों से लट्टू का उपयोग होता आया है।'),
          isTrue: true,
          why: bi('Early tops were made of clay.', 'पहले के लट्टू मिट्टी के बने होते थे।'),
        },
        {
          statement: bi('Every paper boat floats properly.', 'हर कागज़ की नाव ठीक से तैरती है।'),
          isTrue: false,
          why: bi('Some floated and some flipped over.', 'कुछ तैरीं और कुछ पलट गईं।'),
        },
        {
          statement: bi('Weight alone decides if a thing floats or sinks.', 'केवल भार से तय होता है कि वस्तु तैरेगी या डूबेगी।'),
          isTrue: false,
          why: bi('Other things, like shape, matter too.', 'दूसरी बातें, जैसे आकार, भी मायने रखती हैं।'),
        },
        {
          statement: bi('Aluminium foil spread out flat floats on water.', 'फैली हुई एल्युमिनियम पन्नी पानी पर तैरती है।'),
          isTrue: true,
          why: bi('Pressed into a tight ball, it sinks.', 'कसकर गेंद बनाने पर यह डूब जाती है।'),
        },
        {
          statement: bi('We should guess first, then drop the thing in water to check.', 'पहले अनुमान लगाएँ, फिर वस्तु पानी में डालकर जाँचें।'),
          isTrue: true,
          why: bi('Then compare your guess with what you saw.', 'फिर अपने अनुमान की तुलना देखे गए परिणाम से करो।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each foil shape with what it does.', 'पन्नी के हर आकार को उसके परिणाम से मिलाओ।'),
          pairs: FOIL.map(f => ({ left: f.shape, right: f.floats ? bi('Floats', 'तैरती है') : bi('Sinks', 'डूबती है') })).slice(0, 2).concat([{ left: bi('Leaf', 'पत्ता'), right: bi('Light, floats', 'हल्का, तैरता है') }]),
        },
        {
          prompt: bi('Match each thing with what it helps us do.', 'हर वस्तु को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Pencil', 'पेंसिल'), right: bi('Write', 'लिखना') },
            { left: bi('Bag', 'बस्ता'), right: bi('Carry books', 'किताबें ले जाना') },
            { left: bi('Charkha', 'चरखा'), right: bi('Make thread', 'धागा बनाना') },
            { left: bi("Potter's wheel", 'कुम्हार का चाक'), right: bi('Shape pots', 'बर्तन बनाना') },
          ],
        },
        {
          prompt: bi('Match each top with what it was made of.', 'हर लट्टू को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: bi('Tops long ago', 'पुराने लट्टू'), right: bi('Clay', 'मिट्टी') },
            { left: bi('Lattu today', 'आज का लट्टू'), right: bi('Wood', 'लकड़ी') },
            { left: bi('Card spinner', 'चकरी'), right: bi('Cardboard', 'गत्ता') },
          ],
        },
        {
          prompt: bi('Match each spinner with what happens.', 'हर चकरी को उसके परिणाम से मिलाओ।'),
          pairs: [
            { left: bi('Toothpick at the centre', 'केंद्र में टूथपिक'), right: bi('Spins upright', 'सीधी घूमती है') },
            { left: bi('Toothpick off centre', 'केंद्र से दूर टूथपिक'), right: bi('Does not spin well', 'ठीक से नहीं घूमती') },
            { left: bi('Square card', 'चौकोर गत्ता'), right: bi('Looks round', 'गोल दिखती है') },
          ],
        },
        {
          prompt: bi('Match each boat with what it is made of.', 'हर नाव को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: bi('Paper boat', 'कागज़ की नाव'), right: bi('Old newspaper', 'पुराना अख़बार') },
            { left: bi('Stick boat', 'डंडियों की नाव'), right: bi('Ice-cream sticks', 'कुल्फी की डंडियाँ') },
            { left: bi('Shell boat', 'खोल की नाव'), right: bi('Coconut shell', 'नारियल का खोल') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch7-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Test floating and sinking: put the steps in order.', 'तैरने-डूबने की जाँच: चरण क्रम में लगाओ।'),
          items: [bi('Fill a bucket with water', 'बाल्टी में पानी भरो'), bi('Guess: float or sink?', 'अनुमान: तैरेगा या डूबेगा?'), bi('Drop the thing in', 'वस्तु डालो'), bi('Write what you saw', 'जो देखा, लिखो')],
        },
        {
          prompt: bi('Make a card spinner: put the steps in order.', 'चकरी बनाओ: चरण क्रम में लगाओ।'),
          items: [bi('Cut a piece of card', 'गत्ते का टुकड़ा काटो'), bi('Find its centre', 'उसका केंद्र ढूँढो'), bi('Push a toothpick through', 'टूथपिक आर-पार लगाओ'), bi('Spin it and watch', 'घुमाओ और देखो')],
        },
        {
          prompt: bi("Meera and Dhruv's rainy day: put it in order.", 'मीरा और ध्रुव का बरसाती दिन: क्रम में लगाओ।'),
          items: [bi('It starts to rain', 'वर्षा शुरू होती है'), bi('They splash in the rain', 'वे पानी में छपछप करते हैं'), bi('They make paper boats', 'वे कागज़ की नावें बनाते हैं'), bi('They float them in a puddle', 'वे गड्ढे के पानी में तैराते हैं')],
        },
        {
          prompt: bi('A spinning coin: put it in order.', 'घूमता सिक्का: क्रम में लगाओ।'),
          items: [bi('Stand the coin on its edge', 'सिक्के को किनारे पर खड़ा करो'), bi('Spin it fast', 'तेज़ी से घुमाओ'), bi('It slows down', 'वह धीमा होता है'), bi('It wobbles and falls', 'डगमगाकर गिर जाता है')],
        },
        {
          prompt: bi('Make a group boat: put the steps in order.', 'समूह की नाव बनाओ: चरण क्रम में लगाओ।'),
          items: [bi('Make a group', 'समूह बनाओ'), bi('Think and draw a boat', 'सोचो और नाव का चित्र बनाओ'), bi('Build the boat', 'नाव बनाओ'), bi('Show it at the class exhibition', 'कक्षा की प्रदर्शनी में दिखाओ')],
        },
      ],
    },
    {
      id: 'c4-evs-ch7-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Float or sink, as the book found?', 'पुस्तक के अनुसार तैरता है या डूबता है?'),
          bins: [bi('Floats', 'तैरता है'), bi('Sinks', 'डूबता है')],
          items: [
            { text: bi('Leaf', 'पत्ता'), bin: 0 },
            { text: bi('Flat foil', 'फैली पन्नी'), bin: 0 },
            { text: bi('Foil cup', 'पन्नी का कप'), bin: 0 },
            { text: bi('Iron nail', 'लोहे की कील'), bin: 1 },
            { text: bi('Tight foil ball', 'पन्नी की कसी गेंद'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it spin well?', 'क्या यह ठीक से घूमता है?'),
          bins: [bi('Spins', 'घूमता है'), bi('Does not spin well', 'ठीक से नहीं घूमता')],
          items: [
            { text: bi('Coin', 'सिक्का'), bin: 0 },
            { text: bi('Bangle', 'चूड़ी'), bin: 0 },
            { text: bi('Lattu', 'लट्टू'), bin: 0 },
            { text: bi('Eraser', 'रबड़'), bin: 1 },
            { text: bi('Off-centre spinner', 'केंद्र से हटी चकरी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it about spinning or floating?', 'यह घूमने से जुड़ा है या तैरने से?'),
          bins: [bi('Spinning', 'घूमना'), bi('Floating', 'तैरना')],
          items: [
            { text: bi('Ceiling fan', 'छत का पंखा'), bin: 0 },
            { text: bi('Charkha', 'चरखा'), bin: 0 },
            { text: bi("Potter's wheel", 'कुम्हार का चाक'), bin: 0 },
            { text: bi('Paper boat', 'कागज़ की नाव'), bin: 1 },
            { text: bi('Walnut-shell boat', 'अखरोट की नाव'), bin: 1 },
            { text: bi('Leaf on water', 'पानी पर पत्ता'), bin: 1 },
          ],
        },
        {
          prompt: bi('What can you use to make a boat?', 'नाव बनाने के लिए क्या ले सकते हो?'),
          bins: [bi('Boat material', 'नाव की सामग्री'), bi('Not for a boat', 'नाव के लिए नहीं')],
          items: [
            { text: bi('Ice-cream sticks', 'कुल्फी की डंडियाँ'), bin: 0 },
            { text: bi('Cardboard', 'गत्ता'), bin: 0 },
            { text: bi('Coconut shell', 'नारियल का खोल'), bin: 0 },
            { text: bi('Iron nail', 'लोहे की कील'), bin: 1 },
            { text: bi('Tight foil ball', 'पन्नी की कसी गेंद'), bin: 1 },
          ],
        },
        {
          prompt: bi('Light or heavy?', 'हल्का या भारी?'),
          bins: [bi('Light', 'हल्का'), bi('Heavy', 'भारी')],
          items: [
            { text: bi('Leaf', 'पत्ता'), bin: 0 },
            { text: bi('Paper boat', 'कागज़ की नाव'), bin: 0 },
            { text: bi('Newspaper', 'अख़बार'), bin: 0 },
            { text: bi('Iron nail', 'लोहे की कील'), bin: 1 },
            { text: bi('Stone', 'पत्थर'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('A square card spinner looks ___ while it spins.', 'चौकोर चकरी घूमते समय ___ दिखती है।'),
          options: [bi('round', 'गोल'), bi('square', 'चौकोर'), bi('flat', 'चपटी')],
          answer: 0,
          why: bi('Try other shapes and see.', 'दूसरी आकृतियाँ भी घुमाकर देखो।'),
        },
        {
          sentence: bi('A charkha twists cotton fibre into ___.', 'चरखा कपास के रेशे को ऐंठकर ___ बनाता है।'),
          options: [bi('thread', 'धागा'), bi('paper', 'कागज़'), bi('rope bridges', 'पुल')],
          answer: 0,
          why: bi('Its big wheel is turned by hand.', 'इसका बड़ा चक्र हाथ से घुमाया जाता है।'),
        },
        {
          sentence: bi('Meera and Dhruv made paper boats from old ___.', 'मीरा और ध्रुव ने पुराने ___ से कागज़ की नावें बनाईं।'),
          options: [bi('newspapers', 'अख़बारों'), bi('leaves', 'पत्तों'), bi('clothes', 'कपड़ों')],
          answer: 0,
          why: bi('Meera brought old newspapers.', 'मीरा पुराने अख़बार लाई।'),
        },
        {
          sentence: bi('Pressed into a tight ball, aluminium foil ___.', 'कसकर गेंद बनाने पर एल्युमिनियम पन्नी ___ है।'),
          options: [bi('sinks', 'डूबती'), bi('floats', 'तैरती'), bi('spins', 'घूमती')],
          answer: 0,
          why: bi('Shape can change floating and sinking.', 'आकार से तैरना-डूबना बदल सकता है।'),
        },
        {
          sentence: bi('With the toothpick at the ___, the spinner spins well.', 'टूथपिक ___ में हो तो चकरी ठीक से घूमती है।'),
          options: [bi('centre', 'केंद्र'), bi('edge', 'किनारे'), bi('corner', 'कोने')],
          answer: 0,
          why: bi('Then the spinner stays upright.', 'तब चकरी सीधी खड़ी रहती है।'),
        },
        {
          sentence: bi('Before dropping a thing in water, first make a ___.', 'वस्तु पानी में डालने से पहले ___ लगाओ।'),
          options: [bi('guess', 'अनुमान'), bi('boat', 'नाव'), bi('spinner', 'चकरी')],
          answer: 0,
          why: bi('Then check your guess by watching.', 'फिर देखकर अपना अनुमान जाँचो।'),
        },
      ],
    },
  ],
};
