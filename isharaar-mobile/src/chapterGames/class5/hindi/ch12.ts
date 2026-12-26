/**
 * Chapter games for Class 5 Hindi, chapter 12: The Story of the Ganga (गंगा की कहानी). Book: Veena, ehve112.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c5-hindi-ch12-`. Test: __tests__/chapterGames/class5/hindi/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { factory, glacier, laptop, robot, rocket } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { AALAY, BRANCHES, COURSE, GAGANYAAN, HONA_SENTENCES, KUMBH, MANY_MEANINGS, withAalay } from '@/lineart/lessons/class5/hindi/ch12';

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 12,
  topicId: 'class5.hindi.12',
  games: [
    {
      id: 'c5-hindi-ch12-story-quiz',
      kind: 'quiz',
      title: bi('The story of the Ganga', 'गंगा की कहानी'),
      intro: bi('Questions on the story.', 'पाठ पर सवाल।'),
      rounds: [
        {
          question: bi('In “मेरा जन्म हिमालय में हुआ”, who is मेरा?', '“मेरा जन्म हिमालय में हुआ” में मेरा कौन है?'),
          options: [bi('the river गंगा', 'गंगा नदी'), hi('गोमुख'), bi('a mountain', 'पर्वत')],
          answer: 0,
          why: bi('The river tells her own story.', 'नदी अपनी कहानी खुद सुना रही है।'),
        },
        {
          question: bi('People are now paying attention to what?', 'अब लोगों का ध्यान किस ओर गया है?'),
          options: [bi('the dirt in गंगा', 'गंगा के प्रदूषण की ओर'), bi('her two streams', 'उसकी दो धाराओं की ओर'), bi('her bright colour', 'उसके चमकीले रंग की ओर')],
          answer: 0,
          why: bi('Work to clean her has begun.', 'उसे साफ़ करने का काम शुरू हुआ है।'),
        },
        {
          question: bi('What pollutes river water?', 'नदी का जल किससे दूषित होता है?'),
          options: [bi('waste from factories, cities', 'कारखानों, शहरों का कचरा'), bi('loud horns', 'तेज़ भोंपू'), bi('the fish', 'मछलियाँ')],
          answer: 0,
          why: bi('Their dirty water pours into it.', 'उनका गंदा पानी नदी में गिरता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, factory, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('In “यमुना से मेरा संगम होता है”, संगम means…', '“यमुना से मेरा संगम होता है” में संगम का भाव है…'),
          options: [bi('rivers meeting', 'नदियों का आपस में मिलना'), bi('a river splitting', 'नदी का दो धाराओं में बँटना'), bi('flowing backwards', 'उलटी दिशा में बहना')],
          answer: 0,
          why: bi('At प्रयागराज the यमुना joins her.', 'प्रयागराज में यमुना उससे मिलती है।'),
        },
        {
          question: bi('Where does गंगा begin?', 'गंगा कहाँ से निकलती है?'),
          options: [hi('गोमुख'), hi('कोलकाता'), hi('कानपुर')],
          answer: 0,
          why: bi('At the mouth of the गंगोत्री glacier.', 'गंगोत्री हिमनद के मुहाने से।'),
          scene: picture(d => {
            glyph(d, glacier, { at: [160, 200], size: 90, standing: true });
          }),
        },
        {
          question: bi('Where does she meet the sea?', 'वह समुद्र से कहाँ मिलती है?'),
          options: [bi('the Bay of Bengal', 'बंगाल की खाड़ी'), bi('the Arabian Sea', 'अरब सागर'), bi('a lake', 'एक झील')],
          answer: 0,
          why: bi('The हुगली flows by कोलकाता into it.', 'हुगली कोलकाता होकर उसी में मिलती है।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: the Ganga', 'सही या गलत: गंगा'),
      intro: bi('Think about the story.', 'पाठ के बारे में सोचो।'),
      rounds: [
        { statement: bi('There are many holy places on गंगा’s banks.', 'गंगा के किनारे कई तीर्थ हैं।'), isTrue: true, why: bi('ऋषिकेश, हरिद्वार, प्रयागराज, वाराणसी…', 'ऋषिकेश, हरिद्वार, प्रयागराज, वाराणसी…') },
        { statement: bi('गंगा is born in the अरावली hills.', 'गंगा का जन्म अरावली की गोद में हुआ।'), isTrue: false, why: bi('She is born in the हिमालय.', 'उसका जन्म हिमालय में हुआ।') },
        { statement: bi('Dirty factory water is polluting गंगा.', 'कारखानों का गंदा पानी गंगा को दूषित कर रहा है।'), isTrue: true, why: bi('By काशी her water turns muddy.', 'काशी तक उसका जल मटमैला हो जाता है।') },
        { statement: bi('One of her names is भागीरथी.', 'गंगा का एक नाम भागीरथी है।'), isTrue: true, why: bi('After King भगीरथ.', 'राजा भगीरथ के नाम पर।') },
        { statement: bi('In पश्चिम बंगाल she splits into three.', 'पश्चिम बंगाल पहुँचकर गंगा तीन धाराओं में बँटती है।'), isTrue: false, why: bi('Two: the पद्मा and the हुगली.', 'दो: पद्मा और हुगली।') },
        { statement: bi(`The कुंभ is held every ${KUMBH.everyYears} years.`, `कुंभ हर ${KUMBH.everyYears} साल में लगता है।`), isTrue: true, why: bi('At हरिद्वार and at प्रयागराज.', 'हरिद्वार में भी और प्रयागराज में भी।') },
      ],
    },
    {
      id: 'c5-hindi-ch12-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match column क with column ख.', 'स्तंभ क को स्तंभ ख से मिलाओ।'),
          pairs: [
            { left: bi('where गंगा begins', 'गंगा का उद्गम'), right: hi('गोमुख') },
            { left: hi('देवप्रयाग'), right: hi('अलकनंदा') },
            { left: bi('industrial city', 'औद्योगिक नगर'), right: hi('कानपुर') },
            { left: hi('बांग्लादेश'), right: bi('the पद्मा', 'पद्मा नदी') },
            { left: bi('holy city', 'तीर्थ स्थल'), right: hi('वाराणसी') },
          ],
        },
        {
          prompt: bi('Match the part with its आलय word.', 'हिस्से को आलय वाले शब्द से मिलाओ।'),
          pairs: AALAY.slice(1).map(a => ({ left: hi(a.part), right: hi(withAalay(a.part)) })),
        },
        {
          prompt: bi('Match the place with what happens there.', 'जगह को वहाँ की बात से मिलाओ।'),
          pairs: COURSE.filter(c => ['गोमुख', 'देवप्रयाग', 'ऋषिकेश', 'प्रयागराज', 'कोलकाता'].includes(c.place)).map(c => ({ left: hi(c.place), right: bi(c.en, c.hi) })),
        },
        {
          prompt: bi('Match the stream with where it goes.', 'धारा को उसकी मंज़िल से मिलाओ।'),
          pairs: [...BRANCHES.map(x => ({ left: hi(x.name), right: hi(x.to) })), { left: hi('गंगानहर'), right: hi('कानपुर तक के खेत') }],
        },
        {
          prompt: bi('Match the word with a meaning.', 'शब्द को उसके एक अर्थ से मिलाओ।'),
          pairs: MANY_MEANINGS.map(m => ({ left: hi(m.word), right: m.meanings[m.meanings.length - 1] ?? bi('?', '?') })),
        },
      ],
    },
    {
      id: 'c5-hindi-ch12-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Hills or plains?', 'पहाड़ में या मैदान में?'),
          bins: [bi('in the hills', 'पहाड़ों में'), bi('on the plains', 'मैदान में')],
          items: [
            ...['गोमुख', 'गंगोत्री', 'देवप्रयाग'].map(p => ({ text: hi(p), bin: 0 })),
            ...['कानपुर', 'प्रयागराज', 'वाराणसी', 'पटना'].map(p => ({ text: hi(p), bin: 1 })),
          ],
          why: bi('At ऋषिकेश she comes down to the plains.', 'ऋषिकेश पहुँचकर वह मैदान में उतरती है।'),
        },
        {
          prompt: bi('Helps the river, or harms it?', 'नदी की मदद या नुकसान?'),
          bins: [bi('helps', 'मदद'), bi('harms', 'नुकसान')],
          items: [
            { text: bi('rubbish in a bin', 'कचरा कूड़ेदान में'), bin: 0 },
            { text: bi('turning off taps', 'नल बंद करना'), bin: 0 },
            { text: bi('cleaning the banks', 'किनारे साफ़ करना'), bin: 0 },
            { text: bi('factory waste in it', 'कारखानों का कचरा'), bin: 1 },
            { text: bi('city drains in it', 'शहर का गंदा पानी'), bin: 1 },
            { text: bi('plastic thrown in', 'प्लास्टिक फेंकना'), bin: 1 },
          ],
          why: bi('Clean water needs us all to help.', 'साफ़ पानी के लिए सबकी मदद चाहिए।'),
        },
        {
          prompt: bi('Which form of होना fits?', 'होना का कौन-सा रूप?'),
          bins: [hi('होती'), hi('होते')],
          items: [
            { text: hi('भीड़ ___ है'), bin: 0 },
            { text: hi('बारिश ___ है'), bin: 0 },
            { text: hi('पूजा ___ है'), bin: 0 },
            { text: hi('लोग इकट्ठे ___ हैं'), bin: 1 },
            { text: hi('मेले ___ हैं'), bin: 1 },
            { text: hi('बच्चे खुश ___ हैं'), bin: 1 },
          ],
          why: bi('होती goes with one feminine noun; होते with many.', 'होती एक स्त्रीलिंग संज्ञा के साथ; होते बहुवचन के साथ।'),
        },
        {
          prompt: bi('गंगा’s story or the गगनयान reading?', 'गंगा की कहानी या गगनयान?'),
          bins: [hi('गंगा'), hi('गगनयान')],
          items: [
            { text: hi('गोमुख'), bin: 0 },
            { text: hi('संगम'), bin: 0 },
            { text: hi('कुंभ'), bin: 0 },
            { text: hi(GAGANYAAN.firstStage), bin: 1 },
            { text: hi('इसरो'), bin: 1 },
            { text: bi('three stages', 'तीन चरण'), bin: 1 },
          ],
          why: bi('The river’s places, then the space mission’s parts.', 'पहले नदी की बातें, फिर अंतरिक्ष मिशन की।'),
        },
        {
          prompt: bi('Made with आलय, or not?', 'आलय से बना या नहीं?'),
          bins: [bi('with आलय', 'आलय वाला'), bi('without', 'बिना आलय')],
          items: [
            ...['हिमालय', 'विद्यालय', 'देवालय', 'मेघालय'].map(w => ({ text: hi(w), bin: 0 })),
            ...['हिमनद', 'गंगानहर', 'तीर्थ', 'संगम'].map(w => ({ text: hi(w), bin: 1 })),
          ],
          why: bi('हिमालय = हिम + आलय; हिमनद is हिम + नद.', 'हिमालय = हिम + आलय; हिमनद = हिम + नद।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch12-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('From the mountains down.', 'पहाड़ों से नीचे की ओर।'),
          items: ['गोमुख', 'देवप्रयाग', 'ऋषिकेश', 'हरिद्वार'].map(p => hi(p)),
        },
        {
          prompt: bi('On across the plains.', 'मैदान में आगे।'),
          items: ['कानपुर', 'प्रयागराज', 'वाराणसी', 'पटना', 'कोलकाता'].map(p => hi(p)),
        },
        {
          prompt: bi('The states, upstream first.', 'राज्य, ऊपर से नीचे।'),
          items: ['उत्तराखंड', 'उत्तर प्रदेश', 'बिहार', 'पश्चिम बंगाल'].map(p => hi(p)),
        },
        {
          prompt: bi('The गगनयान stages.', 'गगनयान के चरण।'),
          items: [bi('first: व्योममित्र flies', 'पहला: व्योममित्र जाएगा'), bi('second: no crew', 'दूसरा: बिना यात्री'), bi('third: three astronauts', 'तीसरा: तीन यात्री'), bi('back to Indian seas', 'भारतीय समुद्र में वापसी')],
        },
        {
          prompt: bi('What happens to her water.', 'उसके जल का क्या होता है?'),
          items: [bi('silver-bright at गंगोत्री', 'गंगोत्री में चाँदी-सा'), bi('dirty water pours in', 'गंदा पानी मिलता है'), bi('muddy by काशी', 'काशी तक मटमैला'), bi('cleaning work begins', 'सफ़ाई का काम शुरू')],
        },
      ],
    },
    {
      id: 'c5-hindi-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'सही शब्द भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        ...HONA_SENTENCES.map(s => ({
          sentence: bi(`${s.hi} (${s.en})`, s.hi),
          options: [s.answer, ...(['होता', 'होती', 'होते', 'हो', 'हुआ'] as const).filter(w => w !== s.answer).slice(0, 2)].map(w => hi(w)),
          answer: 0,
          why: bi(s.hi.replace('___', s.answer), s.hi.replace('___', s.answer)),
        })),
        {
          sentence: bi('हिम + आलय = ___ (home of snow)', 'हिम + आलय = ___'),
          options: [hi('हिमालय'), hi('हिमलय'), hi('हिमआलय')],
          answer: 0,
          why: bi('अ + आ joins as आ: हिमालय.', 'अ और आ मिलकर आ: हिमालय।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch12-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this robot called?', 'इस रोबोट का नाम क्या है?'),
          options: [hi('व्योममित्र'), hi('चंद्रयान'), hi('गगनयान')],
          answer: 0,
          why: bi('ISRO’s human-like robot for the first stage.', 'पहले चरण के लिए इसरो का मनुष्य जैसा रोबोट।'),
          scene: picture(d => {
            ground(d);
            glyph(d, robot, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('How many people will the third stage carry?', 'तीसरे चरण में कितने यात्री जाएँगे?'),
          options: [hi(String(GAGANYAAN.crew)), hi('1'), hi('10')],
          answer: 0,
          why: bi('Three astronauts, for three days.', 'तीन अंतरिक्ष यात्री, तीन दिन के लिए।'),
          scene: picture(d => {
            ground(d);
            glyph(d, rocket, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('The river of ice in these mountains is a…', 'इन पहाड़ों में बर्फ़ की यह नदी कहलाती है…'),
          options: [hi('हिमनद'), hi('गंगानहर'), hi('संगम')],
          answer: 0,
          why: bi('हिमनद: a glacier. गंगा flows out of the गंगोत्री हिमनद.', 'हिमनद यानी बर्फ़ की नदी। गंगा गंगोत्री हिमनद से निकलती है।'),
          scene: picture(d => {
            glyph(d, glacier, { at: [160, 210], size: 95, standing: true });
          }),
        },
        {
          question: bi('This machine can think things out. What is that called?', 'यह मशीन सोच-समझ सकती है। इसे क्या कहते हैं?'),
          options: [hi('कृत्रिम मेधा'), hi('गंगानहर'), hi('हिमनद')],
          answer: 0,
          why: bi('A.I.: artificial intelligence.', 'ए.आई.: कृत्रिम मेधा।'),
          scene: picture(d => {
            glyph(d, laptop, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('कानपुर has many of these. So it is called…', 'कानपुर में ये बहुत हैं, इसलिए वह कहलाता है…'),
          options: [bi('an industrial city', 'औद्योगिक नगर'), bi('a holy city', 'तीर्थ नगर'), bi('a hill town', 'पहाड़ी नगर')],
          answer: 0,
          why: bi('Cloth, leather and iron factories.', 'कपड़े, चमड़े और लोहे के कारखाने।'),
          scene: picture(d => {
            ground(d);
            [90, 230].forEach(x => glyph(d, factory, { at: [x, 196], size: 60, standing: true }));
          }),
        },
      ],
    },
  ],
};
