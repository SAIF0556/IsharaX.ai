/**
 * Chapter games for Class 5 Hindi, chapter 8: A Trip to Kaziranga National Park (काजीरंगा राष्ट्रीय उद्यान की
 * यात्रा). Book: Veena, ehve108.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c5-hindi-ch8-`. Test: __tests__/chapterGames/class5/hindi/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground } from '@/lineart/gen/figures';
import { beehive, boar, deer, jeep, keyBunch, logBundle, otter, phumdi, rhino, tiger } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { DEER_KINDS, GROUPS, HERD_BABIES, LOOK_ALIKE, NATIONAL_PARKS_IN_INDIA, ONE_WORD, PHUMDI_BIGGEST_KM2, parkOf } from '@/lineart/lessons/class5/hindi/ch8';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 8,
  topicId: 'class5.hindi.8',
  games: [
    {
      id: 'c5-hindi-ch8-story-quiz',
      kind: 'quiz',
      title: bi('A trip to Kaziranga', 'काजीरंगा की यात्रा'),
      intro: bi('Questions on uncle अरूप’s letter.', 'चाचा अरूप के पत्र पर सवाल।'),
      rounds: [
        {
          question: bi('Who wrote this letter, and to whom?', 'यह पत्र किसने, किसे लिखा?'),
          options: [bi('चाचा अरूप, to the children', 'चाचा अरूप ने बच्चों को'), bi('the children, to their uncle', 'बच्चों ने चाचा को'), bi('the mahout, to the guide', 'महावत ने गाइड को')],
          answer: 0,
          why: bi('It begins "प्रिय बच्चो" and is signed चाचा अरूप.', 'पत्र "प्रिय बच्चो" से शुरू होता है; नीचे चाचा अरूप का नाम है।'),
        },
        {
          question: bi('Which animal made Kaziranga famous worldwide?', 'किस पशु के कारण काजीरंगा दुनिया में प्रसिद्ध है?'),
          options: [bi('the one-horned rhino', 'एक सींग वाला गैंडा'), bi('the tiger', 'बाघ'), bi('the otter', 'ऊदबिलाव')],
          answer: 0,
          why: bi('More than half of these rhinos live there.', 'आधे से ज़्यादा ऐसे गैंडे वहीं रहते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, rhino, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Why did the mahout keep away from the mother rhino?', 'महावत मादा गैंडे से दूर क्यों रहे?'),
          options: [bi('with a baby she may attack', 'बच्चा साथ हो तो वह हमला कर सकती है'), bi('she was asleep', 'वह सो रही थी'), bi('she was very small', 'वह बहुत छोटी थी')],
          answer: 0,
          why: bi('A mother with a baby can turn fierce.', 'बच्चे के साथ मादा गैंडा हिंसक हो जाती है।'),
        },
        {
          question: bi('Why has the number of rhinos fallen?', 'गैंडों की संख्या क्यों घटी?'),
          options: [bi('people hunted them for the horn', 'सींग के लिए उनका शिकार हुआ'), bi('they had no grass', 'उन्हें घास नहीं मिली'), bi('tigers ate them all', 'बाघ सब खा गए')],
          answer: 0,
          why: bi('People wrongly believed the horn was a medicine.', 'लोग गलती से सींग को दवा मानते थे।'),
        },
        {
          question: bi('How did they go out on the second day?', 'दूसरे दिन वे किसमें गए?'),
          options: [bi('in a jeep', 'जीप में'), bi('on elephants', 'हाथियों पर'), bi('in a boat', 'नाव में')],
          answer: 0,
          why: bi('Day 1 was on elephants; day 2 by jeep with a forest guard.', 'पहले दिन हाथी, दूसरे दिन वन संरक्षक के साथ जीप।'),
          scene: picture(d => {
            ground(d);
            glyph(d, jeep, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Why was uncle not satisfied after day 1?', 'पहले दिन के बाद चाचा का मन क्यों नहीं भरा?'),
          options: [bi('the trip ended too soon', 'यात्रा जल्दी खत्म हो गई'), bi('it rained all day', 'दिन भर बारिश हुई'), bi('he saw no animals', 'कोई पशु नहीं दिखा')],
          answer: 0,
          why: bi('It was over quickly, so they went again next day.', 'यात्रा जल्दी पूरी हुई, इसलिए वे अगले दिन फिर गए।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: Kaziranga', 'सही या गलत: काजीरंगा'),
      intro: bi('Think about the letter.', 'पत्र के बारे में सोचो।'),
      rounds: [
        { statement: bi('Kaziranga is on the bank of the ब्रह्मपुत्र.', 'काजीरंगा ब्रह्मपुत्र नदी के किनारे है।'), isTrue: true, why: bi('It is in असम, by that river.', 'यह असम में उसी नदी के तट पर है।') },
        { statement: bi('The rhinos ran away when they saw the elephants.', 'हाथियों को देखकर गैंडे भाग गए।'), isTrue: false, why: bi('The deer and buffaloes moved; the rhinos stayed.', 'हिरण और भैंसें हटीं; गैंडे डटे रहे।') },
        { statement: bi('Scientists proved rhino horn is a medicine.', 'वैज्ञानिकों ने सिद्ध किया कि सींग दवा है।'), isTrue: false, why: bi('They proved it has no such power.', 'उन्होंने सिद्ध किया कि उसमें ऐसा कुछ नहीं।') },
        { statement: bi('The Indian rhino lives only in India and Nepal.', 'भारतीय गैंडा केवल भारत और नेपाल में मिलता है।'), isTrue: true, why: bi('The letter says so.', 'पत्र में यही लिखा है।') },
        { statement: bi('They saw a tiger at the बील.', 'उन्हें बील पर बाघ दिखा।'), isTrue: false, why: bi('Tigers come out at night; they saw none.', 'बाघ रात में निकलते हैं; उन्हें कोई नहीं दिखा।') },
        { statement: bi(`The elephant herd had ${HERD_BABIES[0]} or ${HERD_BABIES[1]} babies.`, `हाथियों के झुंड में ${HERD_BABIES[0]}-${HERD_BABIES[1]} बच्चे थे।`), isTrue: true, why: bi('A big elephant kept watch over them.', 'एक विशाल हाथी उनकी निगरानी करता रहा।') },
      ],
    },
    {
      id: 'c5-hindi-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('A group of what?', 'किसका समूह?'),
          pairs: GROUPS.slice(0, 5).map(g => ({ left: hi(g.word), right: bi(g.of.en, g.of.hi) })),
        },
        {
          prompt: bi('Match the phrase with its one word.', 'वाक्यांश को उसके एक शब्द से मिलाओ।'),
          pairs: ONE_WORD.slice(0, 5).map(o => ({ left: hi(o.phrase), right: hi(o.word) })),
        },
        {
          prompt: bi('Which state is the park in?', 'उद्यान किस राज्य में है?'),
          pairs: (['काजीरंगा', 'पेरियार', 'सुंदरबन', 'रणथंभौर', 'कान्हा'] as const).map(n => ({ left: hi(n), right: hi(parkOf(n).state) })),
        },
        {
          prompt: bi('What is the park famous for?', 'उद्यान किसके लिए प्रसिद्ध है?'),
          pairs: (['काजीरंगा', 'पेरियार', 'कान्हा', 'दुधवा'] as const).map(n => ({ left: hi(n), right: bi(parkOf(n).en, parkOf(n).hi) })),
        },
        {
          prompt: bi('Who did what in the letter?', 'पत्र में किसने क्या किया?'),
          pairs: [
            { left: bi('the mahout', 'महावत'), right: bi('told the rhino story', 'गैंडे की कहानी सुनाई') },
            { left: bi('the driver', 'ड्राइवर'), right: bi('took them to the बील', 'बील पर ले गया') },
            { left: bi('the guide', 'गाइड'), right: bi('said tigers come at night', 'बाघ रात में निकलते हैं, बताया') },
            { left: bi('a huge elephant', 'विशाल हाथी'), right: bi('kept watch', 'निगरानी करता रहा') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch8-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Eats plants or eats meat?', 'शाकाहारी या मांसाहारी?'),
          bins: [hi('शाकाहारी'), hi('मांसाहारी')],
          items: [
            { text: bi('rhino', 'गैंडा'), bin: 0 },
            { text: bi('deer', 'हिरण'), bin: 0 },
            { text: bi('elephant', 'हाथी'), bin: 0 },
            { text: bi('horse', 'घोड़ा'), bin: 0 },
            { text: bi('tiger', 'बाघ'), bin: 1 },
          ],
          why: bi('The tiger eats meat; the others eat grass and leaves.', 'बाघ मांस खाता है; बाकी घास-पत्ते खाते हैं।'),
        },
        {
          prompt: bi('Seen on the trip, or not seen?', 'यात्रा में दिखा या नहीं दिखा?'),
          bins: [bi('seen', 'दिखा'), bi('not seen', 'नहीं दिखा')],
          items: [
            { text: bi('rhino', 'गैंडा'), bin: 0 },
            { text: bi('otter', 'ऊदबिलाव'), bin: 0 },
            { text: bi('wild boar', 'जंगली सूअर'), bin: 0 },
            { text: bi('pelican', 'पेलिकन'), bin: 0 },
            { text: bi('Royal Bengal tiger', 'रॉयल बंगाल टाइगर'), bin: 1 },
          ],
          why: bi('The tiger comes out only at night, so they missed it.', 'बाघ रात में ही निकलता है, इसलिए नहीं दिखा।'),
        },
        {
          prompt: bi('Day 1 or day 2 of the trip?', 'यात्रा का पहला दिन या दूसरा?'),
          bins: [bi('day 1', 'पहला दिन'), bi('day 2', 'दूसरा दिन')],
          items: [
            { text: bi('elephant ride', 'हाथी की सवारी'), bin: 0 },
            { text: bi('mother rhino', 'मादा गैंडा'), bin: 0 },
            { text: bi('jeep', 'जीप'), bin: 1 },
            { text: bi('birds at the बील', 'बील के पक्षी'), bin: 1 },
            { text: bi('wild elephant herd', 'जंगली हाथियों का झुंड'), bin: 1 },
          ],
          why: bi('Day 1 on elephants; day 2 by jeep to the lake and back.', 'पहले दिन हाथी; दूसरे दिन जीप से झील तक और वापस।'),
        },
        {
          prompt: bi('Bird or animal?', 'पक्षी या पशु?'),
          bins: [bi('bird', 'पक्षी'), bi('animal', 'पशु')],
          items: [
            { text: hi('सारस'), bin: 0 },
            { text: hi('बगुला'), bin: 0 },
            { text: hi('कलहोन'), bin: 0 },
            { text: hi('साँभर'), bin: 1 },
            { text: hi('ऊदबिलाव'), bin: 1 },
            { text: hi('गैंडा'), bin: 1 },
          ],
          why: bi('सारस, बगुला, कलहोन fly; the others are animals.', 'सारस, बगुला, कलहोन पक्षी हैं; बाकी पशु।'),
        },
        {
          prompt: bi('लोकतक झील or कूर्ग?', 'लोकतक झील या कूर्ग?'),
          bins: [hi('लोकतक झील'), hi('कूर्ग')],
          items: [
            { text: hi('फुमदी'), bin: 0 },
            { text: hi('संगई हिरण'), bin: 0 },
            { text: hi('मणिपुर'), bin: 0 },
            { text: hi('कॉफ़ी के बागान'), bin: 1 },
            { text: hi('कावेरी नदी'), bin: 1 },
            { text: hi('कर्नाटक'), bin: 1 },
          ],
          why: bi('The lake is in मणिपुर; कूर्ग is in कर्नाटक.', 'झील मणिपुर में है; कूर्ग कर्नाटक में।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch8-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Order the trip as the letter tells it.', 'यात्रा को पत्र के क्रम में लगाओ।'),
          items: [bi('up before sunrise', 'सूरज से पहले उठे'), bi('elephant ride, rhinos', 'हाथी की सवारी, गैंडे'), bi('a mother rhino', 'मादा गैंडा'), bi('jeep to the बील', 'जीप से बील'), bi('wild elephant herd', 'जंगली हाथियों का झुंड')],
        },
        {
          prompt: bi('Order the mahout’s story.', 'महावत की कहानी क्रम से लगाओ।'),
          items: [bi('कृष्ण wants a war rhino', 'कृष्ण युद्ध में गैंडा चाहते हैं'), bi('armour and training', 'कवच और अभ्यास'), bi('it cannot obey', 'गैंडा आदेश नहीं मानता'), bi('sent back to the forest', 'वन में लौटा दिया')],
        },
        {
          prompt: bi('Why are rhinos few? Put it in order.', 'गैंडे कम क्यों हुए? क्रम से लगाओ।'),
          items: [bi('rhinos from पेशावर to असम', 'पेशावर से असम तक गैंडे'), bi('hunted for the horn', 'सींग के लिए शिकार'), bi('only a few are left', 'अब कुछ ही बचे'), bi('half live in Kaziranga', 'आधे काजीरंगा में')],
        },
        {
          prompt: bi('From biggest to smallest.', 'सबसे बड़े से सबसे छोटे तक।'),
          items: [bi('elephant', 'हाथी'), bi('rhino', 'गैंडा'), bi('deer', 'हिरण'), bi('otter', 'ऊदबिलाव')],
        },
        {
          prompt: bi('Order the herd crossing the road.', 'झुंड का रास्ता पार करना क्रम से लगाओ।'),
          items: [bi('a herd comes in sight', 'झुंड दिखता है'), bi('a big elephant stands guard', 'बड़ा हाथी पहरे पर खड़ा'), bi('the babies cross', 'बच्चे पार करते हैं'), bi('the guard goes last', 'पहरेदार हाथी सबसे बाद')],
        },
      ],
    },
    {
      id: 'c5-hindi-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'सही शब्द भरो'),
      intro: bi('Choose the word that fits.', 'जो शब्द ठीक बैठे, उसे चुनो।'),
      rounds: [
        ...LOOK_ALIKE.map(l => ({
          sentence: bi(l.en, l.hi),
          options: l.pair.map(w => hi(w)),
          answer: l.answer,
          why: bi(l.why.en, l.why.hi),
        })),
        {
          sentence: bi('मेले में लोगों की ___ थी। (a crowd)', 'मेले में लोगों की ___ थी।'),
          options: [hi('भीड़'), hi('रेवड़'), hi('छत्ता')],
          answer: 0,
          why: bi('A group of people is a भीड़.', 'लोगों के समूह को भीड़ कहते हैं।'),
        },
        {
          sentence: bi(`India has ___ national parks.`, `भारत में ___ राष्ट्रीय उद्यान हैं।`),
          options: [60, NATIONAL_PARKS_IN_INDIA, 206].map(n => hi(String(n))),
          answer: 1,
          why: bi('So says the Wildlife Institute of India.', 'भारतीय वन्यजीव संस्थान के अनुसार।'),
        },
        {
          sentence: bi(`The biggest फुमदी is ___ square km.`, `सबसे बड़ी फुमदी ___ वर्ग कि.मी. की है।`),
          options: [4, PHUMDI_BIGGEST_KM2, 400].map(n => hi(String(n))),
          answer: 1,
          why: bi('A national park floats on it.', 'उसी पर एक तैरता राष्ट्रीय उद्यान है।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch8-picture-quiz',
      kind: 'quiz',
      title: bi('What is in the picture?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which group word fits this picture?', 'इस चित्र के लिए समूह का कौन-सा शब्द है?'),
          options: [hi('छत्ता'), hi('गट्ठर'), hi('रेवड़')],
          answer: 0,
          why: bi('Bees live in a छत्ता.', 'मधुमक्खियाँ छत्ते में रहती हैं।'),
          scene: picture(d => {
            glyph(d, beehive, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which group word fits this picture?', 'इस चित्र के लिए समूह का कौन-सा शब्द है?'),
          options: [hi('गुच्छा'), hi('भीड़'), hi('झुंड')],
          answer: 0,
          why: bi('Keys on one ring make a गुच्छा.', 'एक छल्ले में चाबियाँ: गुच्छा।'),
          scene: picture(d => {
            glyph(d, keyBunch, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which group word fits this picture?', 'इस चित्र के लिए समूह का कौन-सा शब्द है?'),
          options: [hi('गट्ठर'), hi('छत्ता'), hi('कक्षा')],
          answer: 0,
          why: bi('Logs tied together make a गट्ठर.', 'बँधी हुई लकड़ियाँ: गट्ठर।'),
          scene: picture(d => {
            ground(d);
            glyph(d, logBundle, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Which group word fits this picture?', 'इस चित्र के लिए समूह का कौन-सा शब्द है?'),
          options: [hi('झुंड'), hi('गुच्छा'), hi('गट्ठर')],
          answer: 0,
          why: bi('Elephants together make a झुंड.', 'हाथियों का समूह: झुंड।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'elephant', { at: [90, 196], scale: 1.8 });
            animal(d, 'elephant', { at: [190, 196], scale: 1 });
            animal(d, 'elephant', { at: [260, 196], scale: 1.4 });
          }),
        },
        {
          question: bi('Which animal is this?', 'यह कौन-सा पशु है?'),
          options: [hi('जंगली सूअर'), hi('गैंडा'), hi('हिरण')],
          answer: 0,
          why: bi('A long snout and bristly back: a wild boar.', 'लंबी थूथन और खड़े बाल: जंगली सूअर।'),
          scene: picture(d => {
            ground(d);
            glyph(d, boar, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Which animal is this?', 'यह कौन-सा पशु है?'),
          options: [hi('हिरण'), hi('भैंस'), hi('बाघ')],
          answer: 0,
          why: bi(`Branching antlers: a deer. Kaziranga has ${DEER_KINDS.length} kinds.`, `शाखाओं वाले सींग: हिरण। काजीरंगा में इसकी ${DEER_KINDS.length} जातियाँ हैं।`),
          scene: picture(d => {
            ground(d);
            glyph(d, deer, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Which animal is this?', 'यह कौन-सा पशु है?'),
          options: [hi('ऊदबिलाव'), hi('मछली'), hi('गैंडा')],
          answer: 0,
          why: bi('An otter swims and plays in the water.', 'ऊदबिलाव पानी में तैरता और खेलता है।'),
          scene: picture(d => {
            glyph(d, otter, { at: [160, 120], size: 100 });
          }),
        },
        {
          question: bi('Which animal comes out only at night?', 'कौन-सा पशु केवल रात में निकलता है?'),
          options: [hi('बाघ'), hi('गैंडा'), hi('हाथी')],
          answer: 0,
          why: bi('The guide said tigers come out at night.', 'गाइड के अनुसार बाघ रात में निकलते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, tiger, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('What is this, on लोकतक झील?', 'लोकतक झील पर यह क्या है?'),
          options: [hi('फुमदी'), hi('बील'), hi('नाव')],
          answer: 0,
          why: bi('A floating mat of grass with a hut on it.', 'घास का तैरता टुकड़ा, जिस पर झोंपड़ी है।'),
          scene: picture(d => {
            glyph(d, phumdi, { at: [160, 120], size: 110 });
          }),
        },
      ],
    },
  ],
};
