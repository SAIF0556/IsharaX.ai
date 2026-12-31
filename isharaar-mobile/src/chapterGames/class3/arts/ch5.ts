/**
 * Chapter games for Class 3 Arts, chapter 5: Festivals, Occasions, and Celebrations (त्योहार, उत्सव और समारोह).
 * Book: Bansuri – I, cebu105.pdf / chbu105.pdf. Game ids start with `c3-arts-ch5-`.
 * Test: __tests__/chapterGames/class3/arts/ch5.test.ts.
 * The games test ways to celebrate, rangoli from dots, the toran pattern and steps, the paper lantern cylinder,
 * the clay lamp steps and the paper bracelet steps.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { bracelet, deepak, dotGrid, gridPoints, joinDots, lantern, toran } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { BRACELET_STEPS, LAMP_STEPS, RANGOLI_LINES, TORAN_STEPS, WAYS } from '@/lineart/lessons/class3/arts/ch5';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 5,
  topicId: 'class3.arts.5',
  games: [
    {
      id: 'c3-arts-ch5-festival-quiz',
      kind: 'quiz',
      title: bi('Festival art quiz', 'त्योहार की कला: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this, made by joining dots?', 'बिंदुओं को जोड़कर बना यह क्या है?'),
          options: [bi('A rangoli', 'रंगोली'), bi('A lantern', 'कंदील'), bi('A bracelet', 'कंगन')],
          answer: 0,
          why: bi('A rangoli can be made by joining dots with lines.', 'रंगोली बिंदुओं को रेखाओं से जोड़कर बनाई जा सकती है।'),
          scene: picture(d => {
            const pts = gridPoints([160, 120], 3, 60);
            dotGrid(d, pts);
            joinDots(d, pts, RANGOLI_LINES, { at: 0.5 });
          }),
        },
        {
          question: bi('What hangs over a door like this?', 'दरवाज़े पर ऐसे क्या लटकता है?'),
          options: [bi('A kite', 'पतंग'), bi('A toran', 'तोरण'), bi('A clay lamp', 'मिट्टी का दीपक')],
          answer: 1,
          why: bi('A toran of flowers and leaves hangs at the entrance.', 'फूल-पत्तियों का तोरण प्रवेश द्वार पर लगता है।'),
          scene: picture(d => toran(d, [30, 80], [290, 80], 9)),
        },
        {
          question: bi('What is this made of paper?', 'कागज़ से बनी यह क्या चीज़ है?'),
          options: [bi('A clay pot', 'मिट्टी का घड़ा'), bi('A drum', 'ढोल'), bi('A paper lantern', 'कागज़ का कंदील')],
          answer: 2,
          why: bi('Paper rolled into a cylinder with a handle and tassels is a lantern.', 'हत्थे और झालर वाला बेलन जैसा कागज़ कंदील है।'),
          scene: picture(d => lantern(d, 160, 60, 160, 90)),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [bi('A clay lamp', 'मिट्टी का दीपक'), bi('A cup of tea', 'चाय का कप'), bi('A shoe', 'जूता')],
          answer: 0,
          why: bi('A small clay bowl with a spout and a flame is a lamp (deepak).', 'नोक और लौ वाली मिट्टी की छोटी कटोरी दीपक है।'),
          scene: picture(d => {
            ground(d);
            deepak(d, [150, 196], 100, { flame: true, dots: true });
          }),
        },
        {
          question: bi('What did we make from paper strips?', 'कागज़ की पट्टियों से हमने क्या बनाया?'),
          options: [bi('A hat', 'टोपी'), bi('Bracelets', 'कंगन')],
          answer: 1,
          why: bi('Strips wrapped round the wrist make bracelets.', 'कलाई पर लपेटी पट्टियाँ कंगन बन जाती हैं।'),
          scene: picture(d => {
            bracelet(d, [100, 120], 50, 26, 'dots');
            bracelet(d, [230, 120], 50, 26, 'triangles', { at: 0.8 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: festivals', 'सही या गलत: त्योहार'),
      rounds: [
        {
          statement: bi('We decorate our homes for festivals.', 'त्योहारों पर हम अपने घर सजाते हैं।'),
          isTrue: true,
          why: bi('Rangoli, torans, lanterns and lamps make homes festive.', 'रंगोली, तोरण, कंदील और दीपक घर को त्योहार जैसा बनाते हैं।'),
        },
        {
          statement: bi('A rangoli can be made by joining dots.', 'रंगोली बिंदुओं को जोड़कर बनाई जा सकती है।'),
          isTrue: true,
          why: bi('Make rows of dots, then join them with lines.', 'बिंदुओं की पंक्तियाँ बनाओ, फिर उन्हें रेखाओं से जोड़ो।'),
        },
        {
          statement: bi('You paint a clay lamp before it dries.', 'मिट्टी का दीपक सूखने से पहले रंगते हैं।'),
          isTrue: false,
          why: bi('First dry it in the sun, then paint it.', 'पहले धूप में सुखाओ, फिर रंगो।'),
        },
        {
          statement: bi('A paper lantern is made by joining two edges of paper.', 'कागज़ के दो किनारे जोड़कर कंदील बनता है।'),
          isTrue: true,
          why: bi('Joining two edges turns the paper into a cylinder.', 'दो किनारे जोड़ने से कागज़ बेलन बन जाता है।'),
        },
        {
          statement: bi('A toran is hung on the floor.', 'तोरण फर्श पर लगाया जाता है।'),
          isTrue: false,
          why: bi('A toran hangs over a door or entrance. Rangoli goes on the floor.', 'तोरण दरवाज़े पर लगता है। रंगोली फर्श पर बनती है।'),
        },
        {
          statement: bi('You can give the jewellery you make as a gift.', 'अपने बनाए आभूषण उपहार में दे सकते हो।'),
          isTrue: true,
          why: bi('Swap them with classmates or give them as gifts.', 'उन्हें सहपाठियों से बदलो या उपहार में दो।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch5-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each festive art to where it goes.', 'हर त्योहार की कला को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: bi('Rangoli', 'रंगोली'), right: bi('On the floor', 'फर्श पर') },
            { left: bi('Toran', 'तोरण'), right: bi('Over the door', 'दरवाज़े पर') },
            { left: bi('Bracelet', 'कंगन'), right: bi('On the wrist', 'कलाई पर') },
          ],
          why: bi('Each decoration has its own place.', 'हर सजावट की अपनी जगह होती है।'),
        },
        {
          prompt: bi('Match each thing to what it is made of.', 'हर चीज़ को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: bi('Deepak', 'दीपक'), right: bi('Clay', 'मिट्टी') },
            { left: bi('Lantern', 'कंदील'), right: bi('Paper', 'कागज़') },
            { left: bi('Toran', 'तोरण'), right: bi('Flowers, leaves, thread', 'फूल, पत्ती, धागा') },
          ],
          why: bi('Look at the material each one uses.', 'हर एक की सामग्री देखो।'),
        },
        {
          prompt: bi('Match the tool to its job.', 'औज़ार को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Scissors', 'कैंची'), right: bi('Cut paper', 'कागज़ काटना') },
            { left: bi('Glue', 'गोंद'), right: bi('Stick edges', 'किनारे चिपकाना') },
            { left: bi('Crayons', 'क्रेयॉन'), right: bi('Colour strips', 'पट्टियाँ रंगना') },
          ],
          why: bi('Each tool helps in one step.', 'हर औज़ार एक चरण में मदद करता है।'),
        },
        {
          prompt: bi('Match the step to what comes after it.', 'चरण को उसके बाद वाले चरण से मिलाओ।'),
          pairs: [
            { left: bi('Make dots', 'बिंदु बनाओ'), right: bi('Join them', 'उन्हें जोड़ो') },
            { left: bi('Shape the clay', 'मिट्टी को आकार दो'), right: bi('Dry it in the sun', 'धूप में सुखाओ') },
            { left: bi('Roll the paper', 'कागज़ मोड़ो'), right: bi('Glue the edges', 'किनारे चिपकाओ') },
          ],
          why: bi('Making things goes step by step.', 'चीज़ें चरण-दर-चरण बनती हैं।'),
        },
        {
          prompt: bi('Match the way to celebrate to an example.', 'त्योहार मनाने के तरीके को उदाहरण से मिलाओ।'),
          pairs: [
            { left: WAYS[0], right: bi('Sweets', 'मिठाई') },
            { left: WAYS[1], right: bi('Lamps and torans', 'दीपक और तोरण') },
            { left: WAYS[2], right: bi('Drums and dancing', 'ढोल और नाच') },
            { left: WAYS[3], right: bi('A new kurta', 'नया कुर्ता') },
          ],
          why: bi('We show joy in many ways.', 'हम कई तरह से खुशी दिखाते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch5-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the steps in the right order.', 'चरणों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make a toran.', 'तोरण बनाओ।'), items: [...TORAN_STEPS], why: bi('Thread, then the pattern, then hang it.', 'धागा, फिर पैटर्न, फिर लगाओ।') },
        { prompt: bi('Make a clay lamp.', 'मिट्टी का दीपक बनाओ।'), items: [...LAMP_STEPS], why: bi('Shape, dry, paint, decorate.', 'आकार, सुखाना, रंगना, सजाना।') },
        { prompt: bi('Make a paper bracelet.', 'कागज़ का कंगन बनाओ।'), items: [...BRACELET_STEPS], why: bi('Strips, colours, designs, then wrap.', 'पट्टियाँ, रंग, डिज़ाइन, फिर लपेटो।') },
        {
          prompt: bi('Make a rangoli from dots.', 'बिंदुओं से रंगोली बनाओ।'),
          items: [bi('Make rows of dots', 'बिंदुओं की पंक्तियाँ बनाओ'), bi('Join the dots with lines', 'बिंदुओं को रेखाओं से जोड़ो'), bi('Add petals', 'पंखुड़ियाँ जोड़ो'), bi('Fill in colours', 'रंग भरो')],
          why: bi('Dots first, then lines, then decoration.', 'पहले बिंदु, फिर रेखाएँ, फिर सजावट।'),
        },
        {
          prompt: bi('Make a paper lantern.', 'कागज़ का कंदील बनाओ।'),
          items: [bi('Cut a jali pattern in paper', 'कागज़ में जाली काटो'), bi('Roll the paper', 'कागज़ मोड़ो'), bi('Glue two edges together', 'दो किनारे चिपकाओ'), bi('Add a handle and tassels', 'हत्था और झालर लगाओ')],
          why: bi('Cut, roll, join, then finish.', 'काटो, मोड़ो, जोड़ो, फिर पूरा करो।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch5-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Made of paper or made of clay?', 'कागज़ से बना या मिट्टी से बना?'),
          bins: [bi('Paper', 'कागज़'), bi('Clay', 'मिट्टी')],
          items: [
            { text: bi('Lantern', 'कंदील'), bin: 0 },
            { text: bi('Deepak', 'दीपक'), bin: 1 },
            { text: bi('Paper bracelet', 'कागज़ का कंगन'), bin: 0 },
            { text: bi('Clay pot', 'मिट्टी का घड़ा'), bin: 1 },
            { text: bi('Paper jali', 'कागज़ की जाली'), bin: 0 },
          ],
          why: bi('Lanterns, jalis and these bracelets are paper. Lamps and pots are clay.', 'कंदील, जाली और ये कंगन कागज़ के हैं। दीपक और घड़े मिट्टी के।'),
        },
        {
          prompt: bi('Good for a toran or not?', 'तोरण के लिए अच्छा या नहीं?'),
          bins: [bi('Good', 'अच्छा'), bi('Not good', 'अच्छा नहीं')],
          items: [
            { text: bi('Flowers', 'फूल'), bin: 0 },
            { text: bi('Leaves', 'पत्तियाँ'), bin: 0 },
            { text: bi('Thread', 'धागा'), bin: 0 },
            { text: bi('A heavy brick', 'भारी ईंट'), bin: 1 },
            { text: bi('Water', 'पानी'), bin: 1 },
          ],
          why: bi('A toran needs light things on a thread.', 'तोरण के लिए धागे पर हल्की चीज़ें चाहिए।'),
        },
        {
          prompt: bi('On the floor or over the door?', 'फर्श पर या दरवाज़े पर?'),
          bins: [bi('Floor', 'फर्श'), bi('Door', 'दरवाज़ा')],
          items: [
            { text: bi('Rangoli', 'रंगोली'), bin: 0 },
            { text: bi('Toran', 'तोरण'), bin: 1 },
            { text: bi('Dot design', 'बिंदुओं का डिज़ाइन'), bin: 0 },
            { text: bi('Hanging garland', 'लटकती माला'), bin: 1 },
          ],
          why: bi('Rangoli is drawn on the floor. Torans hang at the door.', 'रंगोली फर्श पर बनती है। तोरण दरवाज़े पर लटकते हैं।'),
        },
        {
          prompt: bi('Can it decorate a clay lamp?', 'क्या इससे दीपक सजा सकते हैं?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            { text: bi('Paint', 'रंग'), bin: 0 },
            { text: bi('Small mirrors', 'छोटे काँच'), bin: 0 },
            { text: bi('Bindis', 'बिंदियाँ'), bin: 0 },
            { text: bi('Mud and water', 'कीचड़ और पानी'), bin: 1 },
            { text: bi('A rubber', 'रबर'), bin: 1 },
          ],
          why: bi('Paint, mirrors, tape and bindis decorate a lamp.', 'रंग, काँच, टेप और बिंदियाँ दीपक सजाते हैं।'),
        },
        {
          prompt: bi('A way to celebrate, or not?', 'त्योहार मनाने का तरीका है या नहीं?'),
          bins: [bi('Celebrate', 'त्योहार'), bi('Not', 'नहीं')],
          items: [
            { text: WAYS[0], bin: 0 },
            { text: WAYS[3], bin: 0 },
            { text: WAYS[4], bin: 0 },
            { text: bi('Fighting', 'झगड़ा करना'), bin: 1 },
            { text: bi('Wasting food', 'खाना बर्बाद करना'), bin: 1 },
          ],
          why: bi('Food, dress and meeting people bring joy. Fights and waste do not.', 'भोजन, पोशाक और मिलना खुशी लाते हैं। झगड़ा और बर्बादी नहीं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Join two edges of paper to make a ___.', 'कागज़ के दो किनारे जोड़कर ___ बनाओ।'),
          options: [bi('cylinder', 'बेलन'), bi('triangle', 'त्रिभुज'), bi('star', 'तारा')],
          answer: 0,
          why: bi('Rolled and joined paper is a cylinder.', 'मोड़कर जोड़ा कागज़ बेलन है।'),
        },
        {
          sentence: bi('Dry the clay lamp in the ___.', 'मिट्टी के दीपक को ___ में सुखाओ।'),
          options: [bi('rain', 'बारिश'), bi('sun', 'धूप'), bi('river', 'नदी')],
          answer: 1,
          why: bi('The sun dries and hardens the clay.', 'धूप मिट्टी को सुखाकर सख्त करती है।'),
        },
        {
          sentence: bi('A rangoli can be made by joining ___.', 'रंगोली ___ को जोड़कर बनाई जा सकती है।'),
          options: [bi('stones', 'पत्थरों'), bi('shoes', 'जूतों'), bi('dots', 'बिंदुओं')],
          answer: 2,
          why: bi('Lines from dot to dot make the rangoli.', 'बिंदु से बिंदु तक की रेखाएँ रंगोली बनाती हैं।'),
        },
        {
          sentence: bi('For a toran, take a thread as long as your ___.', 'तोरण के लिए अपने ___ जितना लंबा धागा लो।'),
          options: [bi('arm', 'हाथ'), bi('finger', 'उँगली'), bi('room', 'कमरे')],
          answer: 0,
          why: bi('About an arm’s length is right for a toran.', 'तोरण के लिए लगभग हाथ भर लंबा धागा ठीक है।'),
        },
        {
          sentence: bi('Wrap the paper strip round your ___.', 'कागज़ की पट्टी अपनी ___ पर लपेटो।'),
          options: [bi('knee', 'घुटने'), bi('wrist', 'कलाई'), bi('nose', 'नाक')],
          answer: 1,
          why: bi('A strip round the wrist is a bracelet.', 'कलाई पर लिपटी पट्टी कंगन है।'),
        },
      ],
    },
  ],
};
