/**
 * Chapter games for Class 5 Hindi, chapter 4: Sangken (साङकेन). Book: Veena, ehve104.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c5-hindi-ch4-`. Test: __tests__/chapterGames/class5/hindi/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { bambooTemple, bonfire, coconutTree, cymbals, leafFish, mustard, palanquin, seatedBuddha } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { ABC_SORTED, ARUNACHAL, CHAINS, GREETINGS, NUMBER, RELATIVES, SANGKEN_DAYS, STORY_EVENTS, SYNONYMS, everywhere } from '@/lineart/lessons/class5/hindi/ch4';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 4,
  topicId: 'class5.hindi.4',
  games: [
    {
      id: 'c5-hindi-ch4-story-quiz',
      kind: 'quiz',
      title: bi('Sangken', 'साङकेन'),
      intro: bi('Questions on the story. Look at the picture and choose.', 'कहानी पर सवाल। चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('In which state is Chaukham?', 'चौखाम किस राज्य में है?'),
          options: [bi('Assam', 'असम'), bi('Arunachal Pradesh', 'अरुणाचल प्रदेश'), bi('Kerala', 'केरल')],
          answer: 1,
          why: bi('Vallari’s father works in Chaukham, Arunachal Pradesh.', 'वल्लरी के पिताजी अरुणाचल प्रदेश के चौखाम में काम करते हैं।'),
        },
        {
          question: bi('What did people carry on their shoulders?', 'लोग कंधों पर क्या उठाए थे?'),
          options: [hi('पालकियाँ'), hi('बालटियाँ'), hi('टोकरियाँ')],
          answer: 0,
          why: bi('The palanquins held statues of the Buddha.', 'पालकियों में भगवान बुद्ध की मूर्तियाँ थीं।'),
          scene: picture(d => {
            glyph(d, palanquin, { at: [160, 140], size: 70 });
            glyph(d, seatedBuddha, { at: [160, 128], size: 16, start: 0.4 });
          }),
        },
        {
          question: bi('What was the new temple made of?', 'नया मंदिर किससे बना था?'),
          options: [bi('stone', 'पत्थर'), bi('bricks', 'ईंटें'), bi('bamboo', 'बाँस')],
          answer: 2,
          why: bi('Its latticed walls were bamboo and bamboo strips.', 'उसकी जालीदार दीवारें बाँस और खपच्चियों की थीं।'),
          scene: picture(d => {
            glyph(d, bambooTemple, { at: [160, 210], size: 80, standing: true });
          }),
        },
        {
          question: bi('What did people put on each other’s faces?', 'लोगों ने एक-दूसरे के चेहरों पर क्या लगाया?'),
          options: [bi('rice flour', 'चावल का आटा'), bi('mud', 'मिट्टी'), bi('oil', 'तेल')],
          answer: 0,
          why: bi('Rice flour on faces is part of साङकेन.', 'चेहरे पर चावल का आटा लगाना साङकेन का हिस्सा है।'),
        },
        {
          question: bi('Which festival did Vallari think of?', 'वल्लरी को किस त्योहार की याद आई?'),
          options: [bi('Diwali', 'दीपावली'), bi('Holi', 'होली'), bi('Eid', 'ईद')],
          answer: 1,
          why: bi('At Holi too people splash water on each other.', 'होली पर भी लोग एक-दूसरे पर पानी डालते हैं।'),
        },
        {
          question: bi('Where were the statues taken on the third day?', 'तीसरे दिन मूर्तियाँ कहाँ ले जाई गईं?'),
          options: [bi('to the river', 'नदी में'), bi('to Chautan’s home', 'चाऊतान के घर'), bi('back to the vihara', 'वापस बौद्ध-विहार')],
          answer: 2,
          why: bi('The monks set them back in their place in the vihara.', 'भिक्षुओं ने उन्हें विहार में उनकी जगह रख दिया।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about what happened in the story.', 'सोचो, कहानी में क्या हुआ था।'),
      rounds: [
        { statement: bi('Delhi felt calmer than Chaukham to Vallari.', 'वल्लरी को दिल्ली चौखाम से ज़्यादा शांत लगी।'), isTrue: false, why: bi('Chaukham was open and quiet; Delhi was crowded.', 'चौखाम खुला और शांत था; दिल्ली में भीड़ थी।') },
        { statement: bi('Chautan’s father stopped cleaning to welcome the guests.', 'मेहमानों के स्वागत के लिए चाऊतान के पिताजी ने सफ़ाई छोड़ दी।'), isTrue: true, why: bi('He left his work to greet them.', 'उन्होंने काम छोड़कर उनका स्वागत किया।') },
        { statement: bi('The temple stood by the river.', 'मंदिर नदी के किनारे था।'), isTrue: true, why: bi('The villagers built it on the river bank.', 'गाँव वालों ने इसे नदी किनारे बनाया।') },
        { statement: bi('साङकेन is a one-day festival.', 'साङकेन एक दिन का त्योहार है।'), isTrue: false, why: bi(`It goes on for ${SANGKEN_DAYS} days.`, `यह ${SANGKEN_DAYS} दिन चलता है।`) },
        { statement: bi('Vallari and her father got wet.', 'वल्लरी और उसके पिताजी भीग गए।'), isTrue: true, why: bi('Someone poured a bucket of water on them.', 'किसी ने उन पर बालटी भर पानी डाल दिया।') },
        { statement: bi('The new year begins with साङकेन for Chautan’s people.', 'चाऊतान के लोगों का नया साल साङकेन से शुरू होता है।'), isTrue: true, why: bi('Chautan said so himself.', 'चाऊतान ने खुद यह बताया।') },
      ],
    },
    {
      id: 'c5-hindi-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the word with the word of the same meaning.', 'शब्द को उसके समान अर्थ वाले शब्द से मिलाओ।'),
          pairs: SYNONYMS.slice(0, 5).map(s => ({ left: hi(s.word), right: hi(s.same) })),
        },
        {
          prompt: bi('Match each relative with who they are.', 'हर रिश्तेदार को उसकी पहचान से मिलाओ।'),
          pairs: RELATIVES.map(r => ({ left: hi(r.name), right: bi(r.en, r.hi) })),
        },
        {
          prompt: bi('Match one with many.', 'एकवचन को बहुवचन से मिलाओ।'),
          pairs: NUMBER.slice(0, 5).map(n => ({ left: hi(n.one), right: hi(n.many) })),
        },
        {
          prompt: bi('Match the place with its greeting.', 'जगह को उसके अभिवादन से मिलाओ।'),
          pairs: GREETINGS.map(g => ({ left: hi(g.place), right: hi(g.word) })),
        },
        {
          prompt: bi('Match what it is made from with what it becomes.', 'किससे क्या बनता है, मिलाओ।'),
          pairs: [
            { left: hi('आटा'), right: hi('रोटी') },
            { left: hi('दही'), right: hi('लस्सी') },
            { left: hi('गन्ने का रस'), right: hi('गुड़') },
            { left: hi('बेसन'), right: hi('पकौड़े') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch4-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Delhi or Chaukham?', 'दिल्ली या चौखाम?'),
          bins: [hi('दिल्ली'), hi('चौखाम')],
          items: [
            { text: bi('crowded roads', 'भीड़ भरी सड़कें'), bin: 0 },
            { text: bi('honking cars', 'हॉर्न बजाती गाड़ियाँ'), bin: 0 },
            { text: bi('long queues', 'लंबी कतारें'), bin: 0 },
            { text: bi('open and quiet', 'खुला और शांत'), bin: 1 },
            { text: bi('green all around', 'हरियाली ही हरियाली'), bin: 1 },
            { text: bi('smiling faces', 'मुस्कुराते चेहरे'), bin: 1 },
          ],
          why: bi('Vallari found Delhi busy and Chaukham peaceful.', 'वल्लरी को दिल्ली व्यस्त और चौखाम शांत लगा।'),
        },
        {
          prompt: bi('साङकेन or Holi?', 'साङकेन या होली?'),
          bins: [hi('साङकेन'), hi('होली')],
          items: [
            { text: bi('statues of the Buddha', 'बुद्ध की मूर्तियाँ'), bin: 0 },
            { text: bi('rice flour on faces', 'चेहरों पर चावल का आटा'), bin: 0 },
            { text: bi('a bamboo temple', 'बाँस का मंदिर'), bin: 0 },
            { text: bi('coloured water', 'रंगीन पानी'), bin: 1 },
            { text: bi('gulal on faces', 'चेहरों पर गुलाल'), bin: 1 },
            { text: bi('the Holika fire', 'होलिका दहन'), bin: 1 },
          ],
          why: bi('Both bring water and joy, in their own ways.', 'दोनों में पानी और खुशी है, अपने-अपने ढंग से।'),
        },
        {
          prompt: bi('One (एकवचन) or many (बहुवचन)?', 'एकवचन या बहुवचन?'),
          bins: [hi('एकवचन'), hi('बहुवचन')],
          items: [
            { text: hi('नदी'), bin: 0 },
            { text: hi('पालकी'), bin: 0 },
            { text: hi('मिठाई'), bin: 0 },
            { text: hi('मूर्तियाँ'), bin: 1 },
            { text: hi('बालटियाँ'), bin: 1 },
            { text: hi('खपच्चियाँ'), bin: 1 },
          ],
          why: bi('The plurals end in याँ.', 'बहुवचन शब्दों के अंत में याँ है।'),
        },
        {
          prompt: bi('Made from wheat or from milk?', 'गेहूँ से बना या दूध से?'),
          bins: [hi('गेहूँ'), hi('दूध')],
          items: [
            { text: hi('आटा'), bin: 0 },
            { text: hi('दलिया'), bin: 0 },
            { text: hi('रोटी'), bin: 0 },
            { text: hi('दही'), bin: 1 },
            { text: hi('लस्सी'), bin: 1 },
            { text: hi('पनीर'), bin: 1 },
          ],
          why: bi('Flour and porridge come from wheat; curd and paneer from milk.', 'आटा, दलिया गेहूँ से; दही, पनीर दूध से।'),
        },
        {
          prompt: bi('A state of India, or a country next to Arunachal?', 'भारत का राज्य या अरुणाचल का पड़ोसी देश?'),
          bins: [bi('state', 'राज्य'), bi('country', 'देश')],
          items: [...ARUNACHAL.states.map(s => ({ text: hi(s), bin: 0 })), { text: hi('केरल'), bin: 0 }, ...ARUNACHAL.countries.map(c => ({ text: hi(c), bin: 1 }))],
          why: bi('Bhutan, China and Myanmar are other countries.', 'भूटान, चीन और म्यांमार दूसरे देश हैं।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch4-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first, and then?', 'पहले क्या हुआ, फिर क्या?'),
          items: [...STORY_EVENTS],
          why: bi('The visit, the procession, the temple, then the water.', 'मिलना, शोभायात्रा, मंदिर, फिर पानी।'),
        },
        {
          prompt: bi('Order the three days of साङकेन.', 'साङकेन के तीन दिन क्रम से लगाओ।'),
          items: [
            bi('statues come to the temple', 'मूर्तियाँ मंदिर आती हैं'),
            bi('water is poured on them', 'उन पर जल चढ़ता है'),
            bi('monks take them back', 'भिक्षु उन्हें वापस ले जाते हैं'),
            bi('villagers bow at the vihara', 'गाँव वाले विहार में प्रणाम करते हैं'),
          ],
          why: bi('They come, are bathed, go back, and then the blessing.', 'आना, जल चढ़ना, वापस जाना, फिर आशीर्वाद।'),
        },
        {
          prompt: bi('Put these words in alphabetical order.', 'इन शब्दों को वर्णमाला के क्रम में लगाओ।'),
          items: ABC_SORTED.slice(0, 5).map(w => hi(w)),
          why: bi('क, ज, त, न, म: as in the वर्णमाला.', 'क, ज, त, न, म: वर्णमाला के क्रम में।'),
        },
        {
          prompt: bi('From the field to the plate.', 'खेत से थाली तक।'),
          items: [hi(CHAINS[0]?.from ?? 'गेहूँ'), ...(CHAINS[0]?.then ?? []).map(t => hi(t))],
          why: bi('Wheat is ground to flour, and flour is made into roti.', 'गेहूँ पिसकर आटा, आटे से रोटी।'),
        },
        {
          prompt: bi('Solve the milk puzzle in order.', 'दूध की पहेली क्रम से हल करो।'),
          items: [
            bi('fill the 4-litre can', '4 लीटर का बरतन भरो'),
            bi('pour it into the 3-litre can', 'उसे 3 लीटर वाले में डालो'),
            bi('put the 1 litre left in the pot', 'बचा 1 लीटर पतीले में डालो'),
            bi('add 4 litres more', '4 लीटर और डालो'),
          ],
          why: bi('1 litre is left over, and 1 + 4 = 5.', '1 लीटर बचता है, और 1 + 4 = 5।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word or mark that fits.', 'सही शब्द या चिह्न चुनो।'),
      rounds: [
        {
          sentence: bi('समुद्र के किनारे ___ ही पानी!', 'समुद्र के किनारे ___ ही पानी!'),
          options: [hi('पेड़'), hi('पानी'), hi('रेत')],
          answer: 1,
          why: bi(`The pattern is “${everywhere('पानी')}”.`, `ढाँचा है “${everywhere('पानी')}”।`),
        },
        {
          sentence: bi('सारी बालटियाँ भर गईं, बस एक ___ खाली है।', 'सारी बालटियाँ भर गईं, बस एक ___ खाली है।'),
          options: [hi('बालटी'), hi('बालटियाँ'), hi('बालटियों')],
          answer: 0,
          why: bi('After एक we use one: बालटी.', 'एक के बाद एकवचन आता है: बालटी।'),
        },
        {
          sentence: bi('भारत में अनेक पवित्र ___ हैं।', 'भारत में अनेक पवित्र ___ हैं।'),
          options: [hi('नदी'), hi('नदियाँ'), hi('नदिया')],
          answer: 1,
          why: bi('अनेक means many, so नदियाँ.', 'अनेक यानी कई, इसलिए नदियाँ।'),
        },
        {
          sentence: bi('चाऊतान बोला, ___आज साङकेन है।”', 'चाऊतान बोला, ___आज साङकेन है।”'),
          options: [hi('?'), hi('।'), hi('“')],
          answer: 2,
          why: bi('His exact words open with “.', 'उसकी अपनी बात “ से शुरू होती है।'),
        },
        {
          sentence: bi('मेरा ___ चाऊतान मुझे घर बुलाता है।', 'मेरा ___ चाऊतान मुझे घर बुलाता है।'),
          options: [hi('दोस्त'), hi('मंदिर'), hi('पर्व')],
          answer: 0,
          why: bi('दोस्त means the same as मित्र.', 'दोस्त और मित्र का अर्थ एक है।'),
        },
        {
          sentence: bi('पिताजी की बहन को ___ कहते हैं।', 'पिताजी की बहन को ___ कहते हैं।'),
          options: [hi('ताईजी'), hi('मौसी'), hi('बुआजी')],
          answer: 2,
          why: bi('Father’s sister is बुआ; mother’s sister is मौसी.', 'पिताजी की बहन बुआ, माँ की बहन मौसी।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch4-picture-quiz',
      kind: 'quiz',
      title: bi('Look and choose', 'देखो और चुनो'),
      intro: bi('Look at the picture. Choose the right word.', 'चित्र देखो। सही शब्द चुनो।'),
      rounds: [
        {
          question: bi('This fish is made of…', 'यह मछली किससे बनी है?'),
          options: [bi('dry leaves', 'सूखे पत्तों से'), bi('clay', 'मिट्टी से'), bi('paper', 'कागज़ से')],
          answer: 0,
          why: bi('Each part is a dry leaf: body, tail and fins.', 'हर भाग एक सूखा पत्ता है: शरीर, पूँछ और पंख।'),
          scene: picture(d => {
            glyph(d, leafFish, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('ढोलक'), hi('मंजीरे'), hi('बालटी')],
          answer: 1,
          why: bi('Two small cymbals on a cord are मंजीरे.', 'डोरी से बँधी दो छोटी झाँझें मंजीरे हैं।'),
          scene: picture(d => {
            glyph(d, cymbals, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which tree fills Kerala?', 'केरल में कौन-सा पेड़ भरा है?'),
          options: [bi('coconut palm', 'नारियल'), bi('mango', 'आम'), bi('banyan', 'बरगद')],
          answer: 0,
          why: bi(`${everywhere('नारियल के पेड़')}.`, `${everywhere('नारियल के पेड़')}।`),
          scene: picture(d => {
            ground(d);
            glyph(d, coconutTree, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Which crop is in flower in the Holi poem?', 'होली की कविता में कौन-सी फसल फूली है?'),
          options: [hi('धान'), hi('मक्का'), hi('सरसों')],
          answer: 2,
          why: bi('The poem says the mustard has bloomed.', 'कविता कहती है कि सरसों फूल गई है।'),
          scene: picture(d => {
            ground(d);
            [110, 160, 210].forEach((x, i) => glyph(d, mustard, { at: [x, 196], size: 50, standing: true, start: i * 0.3 }));
          }),
        },
        {
          question: bi('What burns at the crossroads at Holi?', 'होली पर चौराहों पर क्या जलता है?'),
          options: [hi('होलिका'), hi('दीया'), hi('मोमबत्ती')],
          answer: 0,
          why: bi('The Holika fire is lit the night before colours.', 'रंगों से पहले की रात होलिका जलाई जाती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, bonfire, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Whose statue is this?', 'यह किसकी मूर्ति है?'),
          options: [bi('the Buddha', 'भगवान बुद्ध'), bi('a king', 'एक राजा'), bi('a bride', 'एक दुल्हन')],
          answer: 0,
          why: bi('The statues came from the Buddhist vihara.', 'मूर्तियाँ बौद्ध-विहार से आई थीं।'),
          scene: picture(d => {
            glyph(d, seatedBuddha, { at: [160, 110], size: 60 });
            thing(d, 'flower', { at: [90, 170], size: 14, start: 0.5 });
            thing(d, 'flower', { at: [230, 170], size: 14, start: 0.6 });
          }),
        },
      ],
    },
  ],
};
