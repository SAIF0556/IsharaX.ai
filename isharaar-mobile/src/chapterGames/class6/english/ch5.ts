/**
 * Chapter games for Class 6 English, chapter 5: Culture and Tradition (संस्कृति और परंपरा).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `english-ch5-`.
 * Test: __tests__/chapterGames/class6/english/ch5.test.ts.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, ground } from '@/lineart/gen/figures';
import { kite, reel } from '@/lineart/gen/english/ch5-kit';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'english',
  chapter: 5,
  topicId: 'class6.english.5',
  games: [
    {
      id: 'english-ch5-ila-quiz',
      kind: 'quiz',
      title: bi('Ila Sachani quiz', 'इला सचानी: प्रश्नोत्तरी'),
      intro: bi('Think about Ila\'s story and choose one answer.', 'इला की कहानी याद करो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which embroidery does Ila Sachani make?', 'इला सचानी कौन-सी कढ़ाई करती है?'),
          options: [bi('Kathiawar embroidery', 'कठियावाड़ी कढ़ाई'), bi('Aipan', 'ऐपण'), bi('Dhokra', 'ढोकरा')],
          answer: 0,
          why: bi('Ila is very good at Kathiawar embroidery.', 'इला कठियावाड़ी कढ़ाई में बहुत माहिर है।'),
        },
        {
          question: bi('What does Ila use to embroider?', 'इला कढ़ाई किससे करती है?'),
          options: [bi('Her feet', 'अपने पैरों से'), bi('A machine', 'मशीन से'), bi('Her teeth', 'अपने दाँतों से')],
          answer: 0,
          why: bi('She learned to make patterns with her feet.', 'उसने पैरों से डिज़ाइन बनाना सीखा।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 196], pose: 'stand', height: 110 });
            d.rect([200, 170], [270, 196], { stroke: 3 });
            d.line([208, 183], [262, 183], { stroke: 2, dash: true });
          }),
        },
        {
          question: bi('Who taught Ila the art?', 'इला को यह कला किसने सिखाई?'),
          options: [bi('Her mother and grandmother', 'उसकी माँ और दादी'), bi('Her teacher', 'उसकी शिक्षिका'), bi('A government officer', 'एक सरकारी अधिकारी')],
          answer: 0,
          why: bi('Her mother and grandmother knew Kathiawar embroidery.', 'उसकी माँ और दादी कठियावाड़ी कढ़ाई जानती थीं।'),
        },
        {
          question: bi('Where was her work first shown?', 'उसका काम पहली बार कहाँ दिखाया गया?'),
          options: [bi('At a state exhibition', 'राज्य प्रदर्शनी में'), bi('At a cricket match', 'क्रिकेट मैच में'), bi('On a kite', 'पतंग पर')],
          answer: 0,
          why: bi('The Surat government office showed her work at a state exhibition.', 'सूरत के सरकारी कार्यालय ने उसका काम राज्य प्रदर्शनी में दिखाया।'),
        },
        {
          question: bi('Which honour did Ila receive?', 'इला को कौन-सा सम्मान मिला?'),
          options: [bi('The President\'s Medal', 'राष्ट्रपति पदक'), bi('A sports cup', 'खेल का कप'), bi('A film award', 'फ़िल्म पुरस्कार')],
          answer: 0,
          why: bi('She received many awards, including the President\'s Medal.', 'उसे कई पुरस्कार मिले, राष्ट्रपति पदक भी।'),
        },
        {
          question: bi('What does Ila\'s story teach us?', 'इला की कहानी हमें क्या सिखाती है?'),
          options: [bi('Challenges can become victories', 'कठिनाइयाँ जीत बन सकती हैं'), bi('Give up when it is hard', 'कठिन हो तो छोड़ दो'), bi('Art is only for rich people', 'कला केवल अमीरों के लिए है')],
          answer: 0,
          why: bi('With hard work and never giving up, challenges become victories.', 'मेहनत और हार न मानने से कठिनाइयाँ जीत बन जाती हैं।'),
        },
      ],
    },
    {
      id: 'english-ch5-art-match',
      kind: 'match',
      title: bi('Art form and state', 'कला और राज्य'),
      intro: bi('Match each art form with its state.', 'हर कला को उसके राज्य से मिलाओ।'),
      rounds: [
        {
          prompt: bi('Match the art form to the state.', 'कला को उसके राज्य से मिलाओ।'),
          pairs: [
            { left: same('Aipan'), right: bi('Uttarakhand', 'उत्तराखंड') },
            { left: same('Dhokra'), right: bi('Odisha', 'ओडिशा') },
            { left: bi('Coconut shell craft', 'नारियल के खोल की कला'), right: bi('Kerala', 'केरल') },
            { left: same('Kondapalli'), right: bi('Andhra Pradesh', 'आंध्र प्रदेश') },
          ],
          why: bi('These are the four art forms in the video.', 'ये वीडियो में बताई चार कलाएँ हैं।'),
        },
        {
          prompt: bi('Match the art form to what is used.', 'कला को उसमें लगने वाली चीज़ से मिलाओ।'),
          pairs: [
            { left: same('Aipan'), right: bi('White rice flour paste', 'चावल के आटे का घोल') },
            { left: same('Dhokra'), right: bi('Wax and brass', 'मोम और पीतल') },
            { left: bi('Coconut shell craft', 'नारियल के खोल की कला'), right: bi('Sandpaper and polish', 'रेगमाल और पॉलिश') },
            { left: same('Kondapalli'), right: bi('Soft wood and makku', 'नरम लकड़ी और मक्कू') },
          ],
          why: bi('Each art form uses its own materials.', 'हर कला की अपनी सामग्री होती है।'),
        },
        {
          prompt: bi('Match the word to its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: same('geru'), right: bi('red clay used as colour', 'रंग के लिए लाल मिट्टी') },
            { left: same('stable'), right: bi('not able to move', 'जो हिले-डुले नहीं') },
            { left: same('carve'), right: bi('to make a design with a sharp tool', 'नुकीले औज़ार से डिज़ाइन बनाना') },
            { left: same('sawdust'), right: bi('dust of wood', 'लकड़ी का बुरादा') },
          ],
          why: bi('These meanings are given beside the passage.', 'ये अर्थ पाठ के पास दिए गए हैं।'),
        },
        {
          prompt: bi('Match the festival word to its place.', 'त्योहार को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: same('Uttarayan'), right: bi('Gujarat', 'गुजरात') },
            { left: same('Baisakhi'), right: bi('Punjab', 'पंजाब') },
            { left: same('Makar Sankranti'), right: bi('January', 'जनवरी') },
          ],
          why: bi('The Kite Festival talk names these.', 'पतंग महोत्सव की बातचीत में ये आए हैं।'),
        },
        {
          prompt: bi('Match the parts of a kite.', 'पतंग के हिस्सों को मिलाओ।'),
          pairs: [
            { left: same('reel'), right: bi('winds the kite line', 'डोर लपेटती है') },
            { left: same('tail'), right: bi('hangs at the end', 'नीचे लटकती है') },
            { left: same('cover'), right: bi('the coloured paper', 'रंगीन कागज़') },
            { left: same('nose'), right: bi('the tip at the top', 'ऊपर की नोक') },
          ],
          why: bi('These are the kite parts in the book.', 'ये किताब में बताए पतंग के हिस्से हैं।'),
        },
      ],
    },
    {
      id: 'english-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: kites and art', 'सही या गलत: पतंगें और कला'),
      rounds: [
        { statement: bi('In the poem, the kites are like coloured birds.', 'कविता में पतंगें रंगीन पक्षियों जैसी हैं।'), isTrue: true, why: bi('The poet writes "like coloured birds".', 'कवि ने लिखा है "like coloured birds"।') },
        { statement: bi('The poem is about a rainy day.', 'कविता बरसात के दिन की है।'), isTrue: false, why: bi('It is about wind and kites flying in the sky.', 'यह हवा और आसमान में उड़ती पतंगों की है।') },
        { statement: bi('The child wishes to climb on a kite.', 'बच्चा पतंग पर चढ़ना चाहता है।'), isTrue: true, why: bi('The child says: "I would climb on a kite".', 'बच्चा कहता है: "I would climb on a kite"।') },
        { statement: bi('The people below would not look up.', 'नीचे के लोग ऊपर नहीं देखेंगे।'), isTrue: false, why: bi('They would stand and stare.', 'वे खड़े होकर देखेंगे (stand and stare)।') },
        { statement: bi('Aipan is made with white rice flour paste.', 'ऐपण सफ़ेद चावल के आटे के घोल से बनती है।'), isTrue: true, why: bi('It is drawn on walls coloured with geru.', 'यह गेरू से रंगी दीवारों पर बनती है।') },
        { statement: bi('Dhokra is a very new craft.', 'ढोकरा बहुत नई कला है।'), isTrue: false, why: bi('It is about 4000 years old.', 'यह लगभग 4000 साल पुरानी है।') },
        { statement: bi('The Kite Festival is celebrated in January.', 'पतंग महोत्सव जनवरी में मनाया जाता है।'), isTrue: true, why: bi('It takes place at Makar Sankranti in January.', 'यह जनवरी में मकर संक्रांति पर होता है।') },
      ],
    },
    {
      id: 'english-ch5-dhokra-order',
      kind: 'order',
      title: bi('Order the steps', 'चरणों का क्रम'),
      rounds: [
        {
          prompt: bi('Put the Dhokra steps in order.', 'ढोकरा के चरणों को सही क्रम में लगाओ।'),
          items: [
            bi('Make a clay figure', 'मिट्टी की आकृति बनाओ'),
            bi('Cover it with wax and carve', 'मोम चढ़ाकर नक्काशी करो'),
            bi('Cover with clay and heat in fire', 'मिट्टी चढ़ाकर आग में रखो'),
            bi('Pour in melted brass', 'पिघला पीतल डालो'),
            bi('Remove the clay and finish', 'मिट्टी हटाकर पूरा करो'),
          ],
          why: bi('The wax melts out before the brass goes in.', 'पीतल डालने से पहले मोम पिघलकर निकलता है।'),
        },
        {
          prompt: bi('Put the coconut shell steps in order.', 'नारियल के खोल की कला के चरण क्रम में लगाओ।'),
          items: [
            bi('Clean the shell', 'खोल साफ़ करो'),
            bi('Make it smooth', 'उसे चिकना करो'),
            bi('Give it a shape', 'आकार दो'),
            bi('Fix a base', 'आधार लगाओ'),
            bi('Polish it', 'पॉलिश करो'),
          ],
          why: bi('We polish at last to make it shine.', 'अंत में पॉलिश से चमकाते हैं।'),
        },
        {
          prompt: bi('Put the Kondapalli steps in order.', 'कोंडापल्ली के चरण क्रम में लगाओ।'),
          items: [
            bi('Take soft wood', 'नरम लकड़ी लो'),
            bi('Carve each part', 'हर हिस्सा तराशो'),
            bi('Join with makku', 'मक्कू से जोड़ो'),
            bi('Add details', 'बारीकियाँ जोड़ो'),
            bi('Colour the toy', 'खिलौने को रंगो'),
          ],
          why: bi('The toy is coloured finally.', 'खिलौना अंत में रंगा जाता है।'),
        },
        {
          prompt: bi('Order Ila\'s story.', 'इला की कहानी का क्रम लगाओ।'),
          items: [
            bi('Ila is born with hands hanging loose', 'इला के हाथ ढीले लटके थे'),
            bi('Mother and grandmother teach her', 'माँ और दादी उसे सिखाती हैं'),
            bi('Her work is shown at an exhibition', 'उसका काम प्रदर्शनी में दिखता है'),
            bi('She wins the President\'s Medal', 'उसे राष्ट्रपति पदक मिलता है'),
          ],
          why: bi('First the challenge, then learning, then fame.', 'पहले कठिनाई, फिर सीखना, फिर प्रसिद्धि।'),
        },
        {
          prompt: bi('Put the order words in order.', 'क्रम बताने वाले शब्द सही क्रम में लगाओ।'),
          items: [same('first'), same('then'), same('next'), same('finally')],
          why: bi('"First" begins and "finally" ends.', '"First" से शुरू होता है और "finally" पर खत्म।'),
        },
      ],
    },
    {
      id: 'english-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Aipan is a folk art from ___.', 'Aipan is a folk art from ___.'),
          options: [bi('Uttarakhand', 'Uttarakhand'), bi('Kerala', 'Kerala'), bi('Odisha', 'Odisha')],
          answer: 0,
          why: bi('Aakansha from Uttarakhand told us about Aipan.', 'उत्तराखंड की आकांक्षा ने ऐपण के बारे में बताया।'),
        },
        {
          sentence: bi('A base makes the coconut shell ___.', 'A base makes the coconut shell ___.'),
          options: [bi('stable', 'stable'), bi('sweet', 'sweet'), bi('wet', 'wet')],
          answer: 0,
          why: bi('A base keeps it from moving.', 'आधार से वह हिलता नहीं, यानी स्थिर रहता है।'),
        },
        {
          sentence: bi('She ___ a story every day.', 'She ___ a story every day.'),
          options: [bi('tells', 'tells'), bi('tell', 'tell')],
          answer: 0,
          why: bi('With "she" the verb takes -s.', '"she" के साथ क्रिया में -s लगता है।'),
        },
        {
          sentence: bi('The kite is "like coloured ___".', 'The kite is "like coloured ___".'),
          options: [bi('birds', 'birds'), bi('fish', 'fish'), bi('flowers', 'flowers')],
          answer: 0,
          why: bi('The poem compares kites with birds.', 'कविता में पतंगों की तुलना पक्षियों से की गई है।'),
        },
        {
          sentence: bi('The antonym of "tough" is ___.', 'The antonym of "tough" is ___.'),
          options: [bi('easy', 'easy'), bi('hard', 'hard'), bi('difficult', 'difficult')],
          answer: 0,
          why: bi('Tough means hard, so easy is the opposite.', 'Tough यानी कठिन; उसका उलटा easy है।'),
        },
        {
          sentence: bi('How ___ milk do you want?', 'How ___ milk do you want?'),
          options: [bi('much', 'much'), bi('many', 'many')],
          answer: 0,
          why: bi('Milk cannot be counted, so we use "much".', 'दूध गिना नहीं जाता, इसलिए "much" आता है।'),
        },
      ],
    },
    {
      id: 'english-ch5-kite-quiz',
      kind: 'quiz',
      title: bi('Kite picture quiz', 'पतंग: चित्र प्रश्नोत्तरी'),
      rounds: [
        {
          question: bi('What is this part of the kite called?', 'पतंग के इस हिस्से को क्या कहते हैं?'),
          options: [bi('Reel', 'रील (reel)'), bi('Tail', 'पूँछ (tail)'), bi('Cover', 'कवर (cover)')],
          answer: 0,
          why: bi('The reel winds the kite line.', 'रील पर पतंग की डोर लिपटी होती है।'),
          scene: picture(d => {
            reel(d, 160, 110, 40);
          }),
        },
        {
          question: bi('What is the long part hanging at the bottom?', 'नीचे लटका लंबा हिस्सा क्या है?'),
          options: [bi('Tail', 'पूँछ (tail)'), bi('Nose', 'नोक (nose)'), bi('Reel', 'रील (reel)')],
          answer: 0,
          why: bi('The tail hangs at the end of the kite.', 'पूँछ पतंग के अंत में लटकती है।'),
          scene: picture(d => {
            kite(d, 160, 70, { s: 36 });
          }),
        },
        {
          question: bi('The poem says the kites are like what?', 'कविता में पतंगें किसके जैसी हैं?'),
          options: [bi('Coloured birds', 'रंगीन पक्षी'), bi('Clouds', 'बादल'), bi('Boats', 'नावें')],
          answer: 0,
          why: bi('"Like coloured birds" is a simile.', '"Like coloured birds" एक उपमा है।'),
          scene: picture(d => {
            kite(d, 90, 80, { s: 24 });
            animal(d, 'bird', { at: [230, 110], scale: 0.9 });
          }),
        },
        {
          question: bi('Which word compares two things?', 'कौन-सा शब्द दो चीज़ों की तुलना करता है?'),
          options: [bi('like', 'like'), bi('but', 'but'), bi('then', 'then')],
          answer: 0,
          why: bi('A simile uses "like" or "as".', 'उपमा "like" या "as" का प्रयोग करती है।'),
        },
        {
          question: bi('"Big bright blue bag" is an example of what?', '"Big bright blue bag" किसका उदाहरण है?'),
          options: [bi('Alliteration', 'अनुप्रास (alliteration)'), bi('Simile', 'उपमा (simile)'), bi('Rhyme', 'तुक (rhyme)')],
          answer: 0,
          why: bi('The words begin with the same sound, b.', 'सभी शब्द एक ही ध्वनि b से शुरू होते हैं।'),
        },
      ],
    },
    {
      id: 'english-ch5-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्दों को बाँटो'),
      rounds: [
        {
          prompt: bi('Which words are order words and which are kite parts?', 'कौन-से शब्द क्रम बताते हैं और कौन-से पतंग के हिस्से?'),
          bins: [bi('Order words', 'क्रम वाले शब्द'), bi('Kite parts', 'पतंग के हिस्से')],
          items: [
            { text: same('first'), bin: 0 },
            { text: same('finally'), bin: 0 },
            { text: same('next'), bin: 0 },
            { text: same('reel'), bin: 1 },
            { text: same('tail'), bin: 1 },
            { text: same('spine'), bin: 1 },
          ],
          why: bi('Order words show the steps; reel, tail and spine are parts of a kite.', 'क्रम वाले शब्द चरण बताते हैं; reel, tail, spine पतंग के हिस्से हैं।'),
        },
        {
          prompt: bi('Sort the nouns: countable or not countable.', 'संज्ञाओं को बाँटो: गिन सकते हैं या नहीं।'),
          bins: [bi('Countable (many)', 'गिनती वाली (many)'), bi('Not countable (much)', 'बिना गिनती वाली (much)')],
          items: [
            { text: bi('buses', 'बसें'), bin: 0 },
            { text: bi('flowers', 'फूल'), bin: 0 },
            { text: bi('examples', 'उदाहरण'), bin: 0 },
            { text: bi('milk', 'दूध'), bin: 1 },
            { text: bi('rice', 'चावल'), bin: 1 },
            { text: bi('energy', 'ऊर्जा'), bin: 1 },
          ],
          why: bi('We count buses and flowers but not milk or rice.', 'बसें और फूल गिने जाते हैं, दूध और चावल नहीं।'),
        },
        {
          prompt: bi('Words for "tiny": same or opposite?', '"tiny" के समानार्थी और विलोम शब्द बाँटो।'),
          bins: [bi('Same (synonym)', 'समानार्थी'), bi('Opposite (antonym)', 'विलोम')],
          items: [
            { text: same('small'), bin: 0 },
            { text: same('little'), bin: 0 },
            { text: same('huge'), bin: 1 },
            { text: same('giant'), bin: 1 },
          ],
          why: bi('Small and little mean tiny; huge and giant are the opposite.', 'small और little का अर्थ tiny जैसा है; huge और giant उलटे हैं।'),
        },
        {
          prompt: bi('Sort the words: kites or Aipan.', 'शब्द बाँटो: पतंग या ऐपण।'),
          bins: [bi('Kite words', 'पतंग से जुड़े'), bi('Aipan words', 'ऐपण से जुड़े')],
          items: [
            { text: same('reel'), bin: 0 },
            { text: same('Uttarayan'), bin: 0 },
            { text: same('geru'), bin: 1 },
            { text: bi('rice flour', 'चावल का आटा'), bin: 1 },
          ],
          why: bi('Reel and Uttarayan belong to kites; geru and rice flour to Aipan.', 'Reel और Uttarayan पतंग से; geru और चावल का आटा ऐपण से जुड़े हैं।'),
        },
        {
          prompt: bi('Which sentences are correct?', 'कौन-से वाक्य सही हैं और कौन-से गलत?'),
          bins: [bi('Correct', 'सही'), bi('Wrong', 'गलत')],
          items: [
            { text: same('She draws.'), bin: 0 },
            { text: same('He speaks loudly.'), bin: 0 },
            { text: same('She draw.'), bin: 1 },
            { text: same('It make.'), bin: 1 },
          ],
          why: bi('He, she and it need -s on the verb.', 'he, she, it के साथ क्रिया में -s चाहिए।'),
        },
        {
          prompt: bi('Sort the things by place.', 'चीज़ों को जगह के अनुसार बाँटो।'),
          bins: [bi('Odisha / Kerala', 'ओडिशा / केरल'), bi('Uttarakhand / Andhra', 'उत्तराखंड / आंध्र')],
          items: [
            { text: same('Dhokra'), bin: 0 },
            { text: bi('Coconut shell', 'नारियल का खोल'), bin: 0 },
            { text: same('Aipan'), bin: 1 },
            { text: same('Kondapalli'), bin: 1 },
          ],
          why: bi('Dhokra is from Odisha, coconut craft from Kerala.', 'ढोकरा ओडिशा का और नारियल की कला केरल की है।'),
        },
      ],
    },
  ],
};
