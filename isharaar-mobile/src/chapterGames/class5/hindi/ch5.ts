/**
 * Chapter games for Class 5 Hindi, chapter 5: Sundariya (सुंदरिया). Book: Veena, ehve105.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c5-hindi-ch5-`. Test: __tests__/chapterGames/class5/hindi/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { boat, crossingSign, helmet, peg, stopSign, tortoise, trafficLight, trough } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import {
  CHHATAK_IN_SEER,
  COW_QUALITIES,
  HIRA_QUALITIES,
  IDIOMS,
  MILK_ANIMALS,
  NO_MILK,
  OLD_WORDS,
  PAID_FIRST,
  PAID_LATER,
  ROAD_DONTS,
  ROAD_RULES,
  SEER_IN_MAN,
  STORY_EVENTS,
  SYNONYMS,
  TOTAL_PAID,
  WHO,
} from '@/lineart/lessons/class5/hindi/ch5';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 5,
  topicId: 'class5.hindi.5',
  games: [
    {
      id: 'c5-hindi-ch5-story-quiz',
      kind: 'quiz',
      title: bi('Sundariya', 'सुंदरिया'),
      intro: bi('Questions on the story. Look at the picture and choose.', 'कहानी पर सवाल। चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('In which state did Hira Singh live?', 'हीरासिंह किस राज्य में रहता था?'),
          options: [bi('Haryana', 'हरियाणा'), bi('Kerala', 'केरल'), bi('Assam', 'असम')],
          answer: 0,
          why: bi('He was a farmer in a Haryana village.', 'वह हरियाणा के एक गाँव का किसान था।'),
        },
        {
          question: bi('What did Jawahar Singh call the cow?', 'जवाहरसिंह गाय को क्या कहता था?'),
          options: [hi('दादी'), hi('मौसी'), hi('बुआ')],
          answer: 1,
          why: bi('He called her मौसी, like a family member.', 'वह उसे मौसी कहता था, परिवार की तरह।'),
        },
        {
          question: bi('Why was Hira worried about the cow at home?', 'घर पर हीरासिंह को गाय की क्या चिंता थी?'),
          options: [bi('she was ill', 'वह बीमार थी'), bi('she ran away', 'वह भाग जाती थी'), bi('he could not buy her fodder', 'वह उसका चारा नहीं खरीद पाता था')],
          answer: 2,
          why: bi('He was too poor to feed her.', 'वह इतना गरीब था कि उसे खिला नहीं पाता था।'),
          scene: picture(d => {
            ground(d);
            glyph(d, trough, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('Who did the cow give milk to happily?', 'गाय किसे खुशी से दूध देती थी?'),
          options: [bi('Hira Singh', 'हीरासिंह'), bi('the घोसी', 'घोसी'), bi('the seth', 'सेठ जी')],
          answer: 0,
          why: bi('She gave Hira over thirteen सेर, the घोसी under five.', 'हीरासिंह को तेरह सेर से ज़्यादा, घोसी को पाँच से कम।'),
        },
        {
          question: bi('What did Hira find tied at the peg each night?', 'रात को खूँटे से कौन बँधा होता था?'),
          options: [bi('the cow', 'गाय'), bi('a dog', 'कुत्ता'), bi('a horse', 'घोड़ा')],
          answer: 0,
          why: bi('The घोसी tied the cow, yet she reached Hira’s door.', 'घोसी गाय को बाँधता था, फिर भी वह हीरासिंह के दरवाज़े पहुँची।'),
          scene: picture(d => {
            ground(d);
            glyph(d, peg, { at: [90, 196], size: 40, standing: true });
            animal(d, 'cow', { at: [210, 196], scale: 1.6, start: 0.4 });
          }),
        },
        {
          question: bi('How did the story end?', 'कहानी का अंत कैसे हुआ?'),
          options: [bi('the seth kept the cow', 'सेठ ने गाय रख ली'), bi('Hira took the cow home', 'हीरासिंह गाय को घर ले गया'), bi('the cow was sold again', 'गाय फिर बिक गई')],
          answer: 1,
          why: bi('He would work off the money, but the cow went home.', 'वह काम करके रुपए चुकाएगा, पर गाय घर गई।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about what happened in the story.', 'सोचो, कहानी में क्या हुआ था।'),
      rounds: [
        { statement: bi('People were jealous of Sundariya.', 'लोग सुंदरिया को देखकर जलते थे।'), isTrue: true, why: bi('She was big and beautiful.', 'वह बड़ी और सुंदर थी।') },
        { statement: bi('Hira hid from the seth that the cow was his.', 'हीरासिंह ने सेठ से छिपाया कि गाय उसकी है।'), isTrue: false, why: bi('He told the seth plainly that she was his own.', 'उसने साफ़ बता दिया कि गाय उसकी अपनी है।') },
        { statement: bi(`The seth paid ${TOTAL_PAID} rupees in all.`, `सेठ ने कुल ${TOTAL_PAID} रुपए दिए।`), isTrue: true, why: bi(`${PAID_FIRST} first and ${PAID_LATER} later.`, `पहले ${PAID_FIRST}, बाद में ${PAID_LATER}।`) },
        { statement: bi('The cow happily went with the घोसी.', 'गाय खुशी-खुशी घोसी के साथ गई।'), isTrue: false, why: bi('She did not want to leave Hira.', 'वह हीरासिंह को छोड़ना नहीं चाहती थी।') },
        { statement: bi('Hira gave the money back at once.', 'हीरासिंह ने रुपए तुरंत लौटा दिए।'), isTrue: false, why: bi('He had sent it home; it was cut from his pay.', 'वह रुपए घर भेज चुका था; तनख्वाह से कटने थे।') },
        { statement: bi('The seth called Hira an honest guard.', 'सेठ ने हीरासिंह को ईमानदार चौकीदार कहा।'), isTrue: true, why: bi('He did not want to lose such a guard.', 'वह ऐसा चौकीदार खोना नहीं चाहते थे।') },
      ],
    },
    {
      id: 'c5-hindi-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the idiom with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: IDIOMS.slice(0, 5).map(m => ({ left: hi(m.phrase), right: bi(m.en, m.hi) })),
        },
        {
          prompt: bi('Match words of like meaning.', 'मिलते-जुलते अर्थ वाले शब्द मिलाओ।'),
          pairs: SYNONYMS.map(s => ({ left: hi(s.word), right: hi(s.same) })),
        },
        {
          prompt: bi('Match the pronoun’s sentence with the person.', 'वाक्य को उस व्यक्ति से मिलाओ जिसके लिए सर्वनाम है।'),
          pairs: [WHO[0], WHO[2], WHO[3]].map(w => ({ left: hi(w?.sentence ?? ''), right: hi(w?.who ?? '') })),
        },
        {
          prompt: bi('Match the old word with its meaning.', 'पुराने शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            ...OLD_WORDS.map(w => ({ left: hi(w.word), right: hi(w.means) })),
            { left: hi('ड्योढ़ी'), right: bi('the gateway of a house', 'घर का दरवाज़ा') },
          ],
        },
        {
          prompt: bi('Match the old unit with how much it is.', 'पुरानी इकाई को उसके माप से मिलाओ।'),
          pairs: [
            { left: hi('1 मन'), right: hi(`${SEER_IN_MAN} सेर`) },
            { left: hi('1 सेर'), right: hi(`${CHHATAK_IN_SEER} छटाँक`) },
            { left: hi('15 सेर'), right: bi('about 14 kg', 'लगभग 14 किलो') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch5-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it about the cow or about Hira?', 'यह गाय की विशेषता है या हीरासिंह की?'),
          bins: [hi('सुंदरिया'), hi('हीरासिंह')],
          items: [...COW_QUALITIES.slice(0, 3).map(q => ({ text: hi(q), bin: 0 })), ...HIRA_QUALITIES.slice(0, 3).map(q => ({ text: hi(q), bin: 1 }))],
          why: bi('The cow is beautiful and loving; Hira is honest and hard-working.', 'गाय सुंदर और प्यार करने वाली; हीरासिंह ईमानदार और मेहनती।'),
        },
        {
          prompt: bi('Do we drink its milk?', 'क्या हम इसका दूध पीते हैं?'),
          bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')],
          items: [...MILK_ANIMALS.map(a => ({ text: hi(a), bin: 0 })), ...NO_MILK.map(a => ({ text: hi(a), bin: 1 }))],
          why: bi('Cows, buffaloes, goats and camels give milk; hens, parrots and fish do not.', 'गाय, भैंस, बकरी, ऊँटनी दूध देती हैं; मुर्गी, तोता, मछली नहीं।'),
        },
        {
          prompt: bi('Safe or unsafe on the road?', 'सड़क पर सुरक्षित या खतरनाक?'),
          bins: [bi('safe', 'सुरक्षित'), bi('unsafe', 'खतरनाक')],
          items: [...ROAD_RULES.slice(0, 4).map(r => ({ text: r, bin: 0 })), ...ROAD_DONTS.map(r => ({ text: r, bin: 1 })), { text: bi('ride with no helmet', 'बिना हेलमेट चलाना'), bin: 1 }],
          why: bi('Use the footpath and zebra crossing; never run or chat while crossing.', 'फुटपाथ और ज़ेब्रा क्रॉसिंग अपनाओ; पार करते समय न दौड़ो, न बातें करो।'),
        },
        {
          prompt: bi('Did it happen in the village or in Delhi?', 'यह गाँव में हुआ या दिल्ली में?'),
          bins: [bi('village', 'गाँव'), bi('Delhi', 'दिल्ली')],
          items: [
            { text: bi('no money for fodder', 'चारे के पैसे नहीं'), bin: 0 },
            { text: bi('Jawahar calls her मौसी', 'जवाहर उसे मौसी कहता'), bin: 0 },
            { text: bi('the house is repaired', 'मकान की मरम्मत'), bin: 0 },
            { text: bi('Hira guards the gate', 'हीरासिंह ड्योढ़ी पर पहरा देता'), bin: 1 },
            { text: bi('the घोसी milks the cow', 'घोसी गाय दुहता'), bin: 1 },
            { text: bi('milk spilt at the gate', 'ड्योढ़ी में बिखरा दूध'), bin: 1 },
          ],
          why: bi('The story starts in the village and moves to the seth’s house in Delhi.', 'कहानी गाँव से शुरू होकर दिल्ली में सेठ के घर पहुँचती है।'),
        },
        {
          prompt: bi('Does the pronoun stand for a he or a she?', 'सर्वनाम पुरुष के लिए है या स्त्री के लिए?'),
          bins: [bi('he', 'पुरुष'), bi('she', 'स्त्री')],
          items: [
            { text: hi('वह चाहता था'), bin: 0 },
            { text: hi('वह बोला'), bin: 0 },
            { text: hi('वह गया'), bin: 0 },
            { text: hi('वह चाहती थी'), bin: 1 },
            { text: hi('वह बोली'), bin: 1 },
            { text: hi('वह गई'), bin: 1 },
          ],
          why: bi('The verb ending shows it: ा for he, ी for she.', 'क्रिया का अंत बताता है: पुरुष के लिए ा, स्त्री के लिए ी।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch5-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first, and then?', 'पहले क्या हुआ, फिर क्या?'),
          items: [...STORY_EVENTS],
          why: bi('Poverty, a job, the sale, little milk, and home again.', 'गरीबी, नौकरी, बिक्री, कम दूध, और फिर घर।'),
        },
        {
          prompt: bi('Order the night the milk was spilt.', 'दूध बिखरने वाली रात को क्रम से लगाओ।'),
          items: [
            bi('the cow is tied to her peg', 'गाय खूँटे से बँधी है'),
            bi('a rubbing sound at Hira’s door', 'हीरासिंह के दरवाज़े पर रगड़'),
            bi('Hira finds Sundariya there', 'हीरासिंह को वहाँ सुंदरिया मिलती है'),
            bi('he hugs her and cries', 'वह उससे लिपटकर रोता है'),
          ],
          why: bi('Tied up, the sound, the cow at the door, then tears.', 'बँधी गाय, आवाज़, दरवाज़े पर गाय, फिर आँसू।'),
        },
        {
          prompt: bi('Order the money from least to most.', 'रकम को कम से ज़्यादा के क्रम में लगाओ।'),
          items: [hi(`₹${PAID_FIRST}`), hi(`₹${PAID_LATER}`), hi('₹200'), hi('₹205'), hi(`₹${TOTAL_PAID}`)],
          why: bi(`${PAID_FIRST} < ${PAID_LATER} < 200 < 205 < ${TOTAL_PAID}.`, `${PAID_FIRST} < ${PAID_LATER} < 200 < 205 < ${TOTAL_PAID}।`),
        },
        {
          prompt: bi('Order the units from small to big.', 'इकाइयों को छोटी से बड़ी के क्रम में लगाओ।'),
          items: [hi('छटाँक'), hi('सेर'), hi('मन')],
          why: bi(`${CHHATAK_IN_SEER} छटाँक make a सेर; ${SEER_IN_MAN} सेर make a मन.`, `${CHHATAK_IN_SEER} छटाँक का सेर; ${SEER_IN_MAN} सेर का मन।`),
        },
        {
          prompt: bi('Order the steps to cross a road.', 'सड़क पार करने के कदम क्रम से लगाओ।'),
          items: [
            bi('go to the zebra crossing', 'ज़ेब्रा क्रॉसिंग तक जाओ'),
            bi('wait till vehicles stop', 'गाड़ियाँ रुकने तक रुको'),
            bi('look both ways', 'दोनों ओर देखो'),
            bi('walk across, holding hands', 'हाथ पकड़कर पार करो'),
          ],
          why: bi('Find the crossing, wait, look, then walk.', 'क्रॉसिंग ढूँढ़ो, रुको, देखो, फिर चलो।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('सुंदरिया को देखकर लोगों को ___ होती थी।', 'सुंदरिया को देखकर लोगों को ___ होती थी।'),
          options: [hi('प्रसन्नता'), hi('ईर्ष्या'), hi('नींद')],
          answer: 1,
          why: bi('ईर्ष्या means jealousy, like जलन.', 'ईर्ष्या यानी जलन।'),
        },
        {
          sentence: bi('थका हुआ हीरासिंह लेटा और उसकी ___ लग गई।', 'थका हुआ हीरासिंह लेटा और उसकी ___ लग गई।'),
          options: [hi('आँख'), hi('नाक'), hi('बात')],
          answer: 0,
          why: bi('आँख लगना means to fall asleep.', 'आँख लगना यानी नींद आ जाना।'),
        },
        {
          sentence: bi('यह गाय दूध देने में ___ है।', 'यह गाय दूध देने में ___ है।'),
          options: [hi('कमज़ोर'), hi('धीमी'), hi('कामधेनु')],
          answer: 2,
          why: bi('कामधेनु is the wish-giving cow: plenty of milk.', 'कामधेनु यानी मन चाहा देने वाली गाय: खूब दूध।'),
        },
        {
          sentence: bi('सेठ ने गाय घोसी के ___ कर दी।', 'सेठ ने गाय घोसी के ___ कर दी।'),
          options: [hi('सिपुर्द'), hi('मसनूई'), hi('रुसवाई')],
          answer: 0,
          why: bi('सिपुर्द करना means to hand over.', 'सिपुर्द करना यानी सौंपना।'),
        },
        {
          sentence: bi('मोटरसाइकिल पर हमेशा ___ पहनो।', 'मोटरसाइकिल पर हमेशा ___ पहनो।'),
          options: [hi('टोपी'), hi('हेलमेट'), hi('चश्मा')],
          answer: 1,
          why: bi('A helmet protects the head.', 'हेलमेट सिर को बचाता है।'),
        },
        {
          sentence: bi('गाय घोसी के साथ जाना नहीं ___ थी।', 'गाय घोसी के साथ जाना नहीं ___ थी।'),
          options: [hi('चाहता'), hi('चाहते'), hi('चाहती')],
          answer: 2,
          why: bi('गाय is feminine, so चाहती.', 'गाय स्त्रीलिंग है, इसलिए चाहती।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch5-picture-quiz',
      kind: 'quiz',
      title: bi('Look and choose', 'देखो और चुनो'),
      intro: bi('Look at the picture. Choose the right answer.', 'चित्र देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('It lives in water and on land and walks slowly. What is it?', 'पानी और ज़मीन पर रहता है, धीरे चलता है। यह क्या है?'),
          options: [hi('मछली'), hi('कछुआ'), hi('मेंढक')],
          answer: 1,
          why: bi('A tortoise carries its shell like a shield.', 'कछुआ अपना खोल ढाल की तरह रखता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, tortoise, { at: [160, 150], size: 80 });
          }),
        },
        {
          question: bi('A wooden house that carries people across water. What is it?', 'लकड़ी का घर जो लोगों को पानी के पार ले जाए। यह क्या है?'),
          options: [hi('नाव'), hi('बस'), hi('पुल')],
          answer: 0,
          why: bi('A boat floats and carries people across.', 'नाव तैरती है और लोगों को पार ले जाती है।'),
          scene: picture(d => {
            glyph(d, boat, { at: [160, 130], size: 80 });
          }),
        },
        {
          question: bi('What should you wear on a motorbike?', 'मोटरसाइकिल पर क्या पहनना चाहिए?'),
          options: [hi('मफ़लर'), hi('दस्ताने'), hi('हेलमेट')],
          answer: 2,
          why: bi('A helmet keeps the head safe in a fall.', 'गिरने पर हेलमेट सिर को बचाता है।'),
          scene: picture(d => {
            glyph(d, helmet, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('The top lamp is lit. What do vehicles do?', 'ऊपर की बत्ती जली है। गाड़ियाँ क्या करती हैं?'),
          options: [bi('stop', 'रुकती हैं'), bi('speed up', 'तेज़ चलती हैं'), bi('turn back', 'वापस मुड़ती हैं')],
          answer: 0,
          why: bi('The top lamp means stop.', 'ऊपर की बत्ती का अर्थ है रुको।'),
          scene: picture(d => {
            glyph(d, trafficLight(0), { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What does this sign tell you?', 'यह संकेत क्या कहता है?'),
          options: [bi('stop', 'रुको'), bi('a crossing ahead', 'आगे क्रॉसिंग है'), bi('wear a helmet', 'हेलमेट पहनो')],
          answer: 1,
          why: bi('The zebra stripes in the triangle mark a crossing.', 'त्रिकोण में धारियाँ क्रॉसिंग बताती हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, crossingSign, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('What does this sign tell you?', 'यह संकेत क्या कहता है?'),
          options: [bi('go fast', 'तेज़ चलो'), bi('a crossing ahead', 'आगे क्रॉसिंग है'), bi('stop', 'रुको')],
          answer: 2,
          why: bi('It says रुको: stop.', 'इस पर लिखा है रुको।'),
          scene: picture(d => {
            ground(d);
            glyph(d, stopSign, { at: [160, 196], size: 80, standing: true });
            thing(d, 'tree', { at: [270, 196], size: 30, start: 0.4 });
          }),
        },
      ],
    },
  ],
};
