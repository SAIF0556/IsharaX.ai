/**
 * Chapter games for Class 5 Hindi, chapter 9: Justice (न्याय). Book: Veena, ehve109.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c5-hindi-ch9-`. Test: __tests__/chapterGames/class5/hindi/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { crocodile, crown, ginger, monkey, mouse, swan, swanFly, throne } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { card, hi } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { ANUSVARA, CAST, CHANDRABINDU, OPPOSITES, castOf, idiomOf } from '@/lineart/lessons/class5/hindi/ch9';

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 9,
  topicId: 'class5.hindi.9',
  games: [
    {
      id: 'c5-hindi-ch9-story-quiz',
      kind: 'quiz',
      title: bi('Justice: the play', 'न्याय: नाटक'),
      intro: bi('Questions on the play about the swan.', 'हंस वाले नाटक पर सवाल।'),
      rounds: [
        {
          question: bi('Where does the first scene take place?', 'पहला दृश्य कहाँ होता है?'),
          options: [bi('in the royal garden', 'राज-उद्यान में'), bi('in the king’s court', 'राजसभा में'), bi('in a forest', 'वन में')],
          answer: 0,
          why: bi('It is evening in the royal garden.', 'शाम के समय राज-उद्यान का दृश्य है।'),
        },
        {
          question: bi('Who shot the swan?', 'हंस को तीर किसने मारा?'),
          options: [hi('देवदत्त'), hi('सिद्धार्थ'), bi('the friend', 'सखा')],
          answer: 0,
          why: bi('देवदत्त shot it, proud of his aim.', 'देवदत्त ने तीर मारा; उसे अपने निशाने पर गर्व था।'),
          scene: picture(d => {
            glyph(d, swanFly, { at: [180, 90], size: 50 });
            d.line([40, 170], [150, 104], { role: 'accent', stroke: 3 });
          }),
        },
        {
          question: bi('Where did the friend run to?', 'सखा दौड़कर कहाँ गया?'),
          options: [bi('the royal doctor', 'राजवैद्य के पास'), bi('the king', 'महाराज के पास'), bi('देवदत्त’s home', 'देवदत्त के घर')],
          answer: 0,
          why: bi('He fetched ointment (मरहम) for the swan.', 'वह हंस के लिए मरहम लेने गया।'),
        },
        {
          question: bi('Why did देवदत्त go to the king?', 'देवदत्त महाराज के पास क्यों गया?'),
          options: [bi('to ask for justice', 'न्याय माँगने'), bi('to say sorry', 'क्षमा माँगने'), bi('to give a gift', 'उपहार देने')],
          answer: 0,
          why: bi('He said the prince would not give back his swan.', 'उसने कहा कि राजकुमार उसका हंस नहीं लौटाते।'),
          scene: picture(d => {
            ground(d);
            glyph(d, throne, { at: [160, 196], size: 70, standing: true });
            glyph(d, crown, { at: [160, 40], size: 18 });
          }),
        },
        {
          question: bi('Who found a way to settle the quarrel?', 'झगड़ा सुलझाने का रास्ता किसने निकाला?'),
          options: [bi('the minister', 'मंत्री'), bi('the doorkeeper', 'प्रतिहारी'), bi('the friend', 'सखा')],
          answer: 0,
          why: bi('The minister let the swan choose.', 'मंत्री ने हंस को ही चुनने दिया।'),
        },
        {
          question: bi('Why did the swan go to Siddhartha?', 'हंस सिद्धार्थ के पास ही क्यों गया?'),
          options: [bi('he had saved it with love', 'उन्होंने प्यार से उसे बचाया था'), bi('he had food for it', 'उनके पास दाना था'), bi('he was the king', 'वे महाराज थे')],
          answer: 0,
          why: bi('It feared देवदत्त and trusted Siddhartha.', 'वह देवदत्त से डरता था और सिद्धार्थ पर भरोसा करता था।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: the play', 'सही या गलत: नाटक'),
      intro: bi('Think about the play.', 'नाटक के बारे में सोचो।'),
      rounds: [
        { statement: bi('देवदत्त is Siddhartha’s cousin.', 'देवदत्त सिद्धार्थ का चचेरा भाई है।'), isTrue: true, why: bi(`The cast list says: ${castOf('देवदत्त').en}.`, `पात्र परिचय: ${castOf('देवदत्त').hi}।`) },
        { statement: bi('The play begins in the morning.', 'नाटक सुबह के समय शुरू होता है।'), isTrue: false, why: bi('It begins at evening, as birds fly home.', 'यह शाम को शुरू होता है, जब पक्षी लौट रहे हैं।') },
        { statement: bi('The friend said he could never kill the swan.', 'सखा ने कहा कि वह हंस को नहीं मार सकेगा।'), isTrue: true, why: bi('Its gentle eyes moved him.', 'हंस की भोली आँखों ने उसका मन बदल दिया।') },
        { statement: bi('Siddhartha gave the swan back to देवदत्त.', 'सिद्धार्थ ने हंस देवदत्त को लौटा दिया।'), isTrue: false, why: bi('He kept it safe; the king agreed.', 'उन्होंने हंस को अपने पास रखा; महाराज भी सहमत हुए।') },
        { statement: bi('The swan flew to देवदत्त when he called.', 'देवदत्त के बुलाने पर हंस उसके पास उड़ गया।'), isTrue: false, why: bi('It flapped in fear and cried out.', 'वह डरकर फड़फड़ाया और चीखा।') },
        { statement: bi('The king’s seat in court was a little higher.', 'सभा में महाराज का आसन कुछ ऊँचा था।'), isTrue: true, why: bi('The ministers sat in their own seats below.', 'मंत्री नीचे अपने-अपने आसन पर बैठे थे।') },
      ],
    },
    {
      id: 'c5-hindi-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Who is who in the play?', 'नाटक में कौन क्या है?'),
          pairs: CAST.slice(0, 5).map(c => ({ left: hi(c.name), right: bi(c.en, c.hi) })),
        },
        {
          prompt: bi('Match each word with its opposite.', 'हर शब्द को उसके विपरीत से मिलाओ।'),
          pairs: OPPOSITES.slice(0, 5).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match the idiom with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: (['मगरमच्छ के आँसू बहाना', 'नौ दो ग्यारह होना', 'पेट में चूहे कूदना', 'दाँतों तले उँगली दबाना'] as const).map(i => ({ left: hi(i), right: bi(idiomOf(i).en, idiomOf(i).hi) })),
        },
        {
          prompt: bi('Match the idiom with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: (['एक और एक ग्यारह', 'अक्ल बड़ी या भैंस', 'लाल-पीला होना', 'सूरज को दीया दिखाना'] as const).map(i => ({ left: hi(i), right: bi(idiomOf(i).en, idiomOf(i).hi) })),
        },
        {
          prompt: bi('Who said it?', 'यह किसने कहा?'),
          pairs: [
            { left: bi('"I saved it."', '"मैंने बचाया है।"'), right: hi('सिद्धार्थ') },
            { left: bi('"I shot it."', '"मैंने मारा है।"'), right: hi('देवदत्त') },
            { left: bi('"Let us go to the king."', '"महाराज के पास चलें।"'), right: bi('the friend', 'सखा') },
            { left: bi('"The bird has chosen."', '"पक्षी ने चुन लिया।"'), right: bi('the minister', 'मंत्री') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch9-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Dot (ं) or moon and dot (ँ)?', 'अनुस्वार (ं) या चंद्रबिंदु (ँ)?'),
          bins: [bi('anusvara ं', 'अनुस्वार ं'), bi('chandrabindu ँ', 'चंद्रबिंदु ँ')],
          items: [...ANUSVARA.map(w => ({ text: hi(w), bin: 0 })), ...CHANDRABINDU.map(w => ({ text: hi(w), bin: 1 }))],
          why: bi('Look at the mark on top: a dot, or a moon with a dot.', 'ऊपर का चिह्न देखो: केवल बिंदु, या चाँद के साथ बिंदु।'),
        },
        {
          prompt: bi('Scene 1 or scene 2?', 'पहला दृश्य या दूसरा?'),
          bins: [bi('scene 1: garden', 'दृश्य 1: उद्यान'), bi('scene 2: court', 'दृश्य 2: सभा')],
          items: [
            { text: bi('swans fly over', 'हंस उड़ते हैं'), bin: 0 },
            { text: bi('the arrow hits', 'तीर लगता है'), bin: 0 },
            { text: bi('ointment is fetched', 'मरहम आता है'), bin: 0 },
            { text: bi('the doorkeeper', 'प्रतिहारी'), bin: 1 },
            { text: bi('the minister’s test', 'मंत्री की परीक्षा'), bin: 1 },
            { text: bi('the king decides', 'महाराज का निर्णय'), bin: 1 },
          ],
          why: bi('The garden comes first; the court comes after.', 'पहले उद्यान का दृश्य है, फिर सभा का।'),
        },
        {
          prompt: bi('Kind or unkind?', 'दया या निर्दयता?'),
          bins: [bi('kind', 'दया'), bi('unkind', 'निर्दयता')],
          items: [
            { text: bi('water for birds', 'पक्षियों को पानी'), bin: 0 },
            { text: bi('feed a hungry cow', 'गाय को चारा'), bin: 0 },
            { text: bi('close a running tap', 'खुला नल बंद करना'), bin: 0 },
            { text: bi('shoot a flying bird', 'उड़ते पक्षी को तीर'), bin: 1 },
            { text: bi('pluck all the roses', 'सारे गुलाब तोड़ना'), bin: 1 },
          ],
          why: bi('Siddhartha cared for living things; that is kindness.', 'सिद्धार्थ जीवों की देखभाल करते थे; यही दया है।'),
        },
        {
          prompt: bi('Helps birds, or harms them?', 'पक्षियों की मदद या नुकसान?'),
          bins: [bi('helps', 'मदद'), bi('harms', 'नुकसान')],
          items: [
            { text: bi('planting trees', 'पेड़ लगाना'), bin: 0 },
            { text: bi('a bowl of water', 'पानी का बर्तन'), bin: 0 },
            { text: bi('kite string', 'पतंग का मांझा'), bin: 1 },
            { text: bi('cutting trees', 'पेड़ काटना'), bin: 1 },
            { text: bi('smoke and dirty water', 'धुआँ और गंदा पानी'), bin: 1 },
          ],
          why: bi('Trees and water help; string, cutting and smoke harm.', 'पेड़ और पानी मदद करते हैं; मांझा, कटाई और धुआँ नुकसान।'),
        },
        {
          prompt: bi('Said by देवदत्त or by Siddhartha?', 'देवदत्त ने कहा या सिद्धार्थ ने?'),
          bins: [hi('देवदत्त'), hi('सिद्धार्थ')],
          items: [
            { text: bi('my aim is perfect', 'मेरा निशाना सध गया'), bin: 0 },
            { text: bi('my arrow hit it', 'इसे मेरा तीर लगा'), bin: 0 },
            { text: bi('I hit it first', 'मैंने पहले मारा'), bin: 0 },
            { text: bi('is beauty a sin?', 'सुंदर होना पाप है?'), bin: 1 },
            { text: bi('I saved it', 'मैंने बचाया'), bin: 1 },
            { text: bi('come to me, friend', 'आओ मित्र'), bin: 1 },
          ],
          why: bi('देवदत्त boasts of his shot; Siddhartha speaks for the bird.', 'देवदत्त निशाने की बात करता है; सिद्धार्थ पक्षी की।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch9-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Order scene 1.', 'पहले दृश्य को क्रम से लगाओ।'),
          items: [bi('they watch the evening', 'शाम को निहारते हैं'), bi('an arrow hits a swan', 'हंस को तीर लगता है'), bi('arrow pulled out', 'तीर निकाला जाता है'), bi('देवदत्त comes', 'देवदत्त आता है'), bi('off to the king', 'महाराज के पास चलते हैं')],
        },
        {
          prompt: bi('Order scene 2.', 'दूसरे दृश्य को क्रम से लगाओ।'),
          items: [bi('देवदत्त asks for justice', 'देवदत्त न्याय माँगता है'), bi('Siddhartha arrives', 'सिद्धार्थ आते हैं'), bi('both give reasons', 'दोनों तर्क देते हैं'), bi('the minister’s test', 'मंत्री की परीक्षा'), bi('the swan chooses', 'हंस चुनता है')],
        },
        {
          prompt: bi('Order the minister’s test.', 'मंत्री की परीक्षा क्रम से लगाओ।'),
          items: [bi('swan put on a seat', 'हंस आसन पर'), bi('देवदत्त calls', 'देवदत्त बुलाता है'), bi('the swan cries in fear', 'हंस डरकर चीखता है'), bi('Siddhartha calls', 'सिद्धार्थ बुलाते हैं'), bi('it flies to him', 'हंस उनकी गोद में')],
        },
        {
          prompt: bi('Order the sun’s day.', 'सूरज का दिन क्रम से लगाओ।'),
          items: [bi('rises in the east', 'पूरब में उदय'), bi('high at noon', 'दोपहर में ऊँचा'), bi('sets in the west', 'पश्चिम में अस्त'), bi('night', 'रात')],
        },
        {
          prompt: bi('Order the swan’s day.', 'हंस का दिन क्रम से लगाओ।'),
          items: [bi('flying with the flock', 'झुंड के साथ उड़ना'), bi('hit by an arrow', 'तीर लगना'), bi('falls to Siddhartha', 'सिद्धार्थ के पास गिरना'), bi('ointment on the wound', 'घाव पर मरहम'), bi('safe in his arms', 'उनकी गोद में सुरक्षित')],
        },
      ],
    },
    {
      id: 'c5-hindi-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'सही शब्द भरो'),
      intro: bi('Choose the word that fits.', 'जो शब्द ठीक बैठे, उसे चुनो।'),
      rounds: [
        {
          sentence: bi('सूर्य का उदय पूर्व में और ___ पश्चिम में होता है।', 'सूर्य का उदय पूर्व में और ___ पश्चिम में होता है।'),
          options: [hi('अस्त'), hi('उदय'), hi('दोपहर')],
          answer: 0,
          why: bi('The opposite of उदय (rising) is अस्त (setting).', 'उदय का विपरीत अस्त है।'),
        },
        {
          sentence: bi('उसने मारा है परंतु मैंने ___ है।', 'उसने मारा है परंतु मैंने ___ है।'),
          options: [hi('बचाया'), hi('मारा'), hi('देखा')],
          answer: 0,
          why: bi('The opposite of मारना (hurt) is बचाना (save).', 'मारना का विपरीत बचाना है।'),
        },
        {
          sentence: bi('निर्दोष पक्षी को मारने वाला ___ है।', 'निर्दोष पक्षी को मारने वाला ___ है।'),
          options: [hi('दोषी'), hi('निर्दोष'), hi('दयालु')],
          answer: 0,
          why: bi('The opposite of निर्दोष (innocent) is दोषी (guilty).', 'निर्दोष का विपरीत दोषी है।'),
        },
        {
          sentence: bi('इस जटिल समस्या का हल बहुत ___ है।', 'इस जटिल समस्या का हल बहुत ___ है।'),
          options: [hi('आसान'), hi('जटिल'), hi('लंबा')],
          answer: 0,
          why: bi('The minister found the hard problem easy to settle.', 'मंत्री को जटिल समस्या का हल आसान लगा।'),
        },
        {
          sentence: bi('पानी पर बढ़ें तो तैरना, हवा में बढ़ें तो ___।', 'पानी पर बढ़ें तो तैरना, हवा में बढ़ें तो ___।'),
          options: [hi('उड़ना'), hi('दौड़ना'), hi('कूदना')],
          answer: 0,
          why: bi('The friend’s joke: in the air, it is flying.', 'मित्र ने हँसकर बताया: हवा में चलना उड़ना है।'),
        },
        {
          sentence: bi('बचाने वाला मारने वाले से ___ होता है।', 'बचाने वाला मारने वाले से ___ होता है।'),
          options: [hi('बड़ा'), hi('छोटा'), hi('दुखी')],
          answer: 0,
          why: bi('Siddhartha’s answer in court.', 'सभा में सिद्धार्थ का उत्तर।'),
        },
        {
          sentence: bi('खाना देर से मिला तो पेट में ___ कूदने लगे। (very hungry)', 'खाना देर से मिला तो पेट में ___ कूदने लगे।'),
          options: [hi('चूहे'), hi('बंदर'), hi('हंस')],
          answer: 0,
          why: bi(`पेट में चूहे कूदना: ${idiomOf('पेट में चूहे कूदना').en}.`, `पेट में चूहे कूदना: ${idiomOf('पेट में चूहे कूदना').hi}।`),
        },
      ],
    },
    {
      id: 'c5-hindi-ch9-picture-quiz',
      kind: 'quiz',
      title: bi('Which idiom or word?', 'कौन-सा मुहावरा या शब्द?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which idiom does this picture show?', 'यह चित्र कौन-सा मुहावरा दिखाता है?'),
          options: [hi('मगरमच्छ के आँसू'), hi('अक्ल बड़ी या भैंस'), hi('नौ दो ग्यारह')],
          answer: 0,
          why: bi(`Crocodile tears: ${idiomOf('मगरमच्छ के आँसू बहाना').en}.`, `मगरमच्छ के आँसू बहाना: ${idiomOf('मगरमच्छ के आँसू बहाना').hi}।`),
          scene: picture(d => {
            ground(d);
            glyph(d, crocodile, { at: [150, 196], size: 120, standing: true });
            thing(d, 'drop', { at: [212, 128], size: 7 });
          }),
        },
        {
          question: bi('Which idiom does this picture show?', 'यह चित्र कौन-सा मुहावरा दिखाता है?'),
          options: [hi('बंदर क्या जाने अदरक का स्वाद'), hi('पेट में चूहे कूदना'), hi('लाल-पीला होना')],
          answer: 0,
          why: bi(`${idiomOf('बंदर क्या जाने अदरक का स्वाद').en}.`, `${idiomOf('बंदर क्या जाने अदरक का स्वाद').hi}।`),
          scene: picture(d => {
            ground(d);
            glyph(d, monkey, { at: [110, 196], size: 60, standing: true });
            glyph(d, ginger, { at: [230, 170], size: 40 });
          }),
        },
        {
          question: bi('Which idiom does this picture show?', 'यह चित्र कौन-सा मुहावरा दिखाता है?'),
          options: [hi('पेट में चूहे कूदना'), hi('सूरज को दीया दिखाना'), hi('आँख मिचौनी खेलना')],
          answer: 0,
          why: bi(`${idiomOf('पेट में चूहे कूदना').en}.`, `${idiomOf('पेट में चूहे कूदना').hi}।`),
          scene: picture(d => {
            ground(d);
            glyph(d, mouse, { at: [120, 196], size: 40, standing: true });
            glyph(d, mouse, { at: [220, 160], size: 34, standing: true });
          }),
        },
        {
          question: bi('Which idiom does this picture show?', 'यह चित्र कौन-सा मुहावरा दिखाता है?'),
          options: [hi('सूरज को दीया दिखाना'), hi('मगरमच्छ के आँसू'), hi('एक और एक ग्यारह')],
          answer: 0,
          why: bi(`${idiomOf('सूरज को दीया दिखाना').en}.`, `${idiomOf('सूरज को दीया दिखाना').hi}।`),
          scene: picture(d => {
            ground(d);
            thing(d, 'sun', { at: [100, 90], size: 40 });
            thing(d, 'diya', { at: [230, 168], size: 30 });
          }),
        },
        {
          question: bi('Which word names this bird?', 'इस पक्षी का नाम क्या है?'),
          options: [hi('हंस'), hi('हँस'), hi('हस')],
          answer: 0,
          why: bi('The swan is हंस, with the dot (ं).', 'पक्षी का नाम हंस है, अनुस्वार (ं) के साथ।'),
          scene: picture(d => {
            ground(d);
            glyph(d, swan, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('What does this picture show?', 'यह चित्र क्या दिखाता है?'),
          options: [hi('उड़ना'), hi('तैरना'), hi('दौड़ना')],
          answer: 0,
          why: bi('Moving in the air is उड़ना.', 'हवा में चलना उड़ना है।'),
          scene: picture(d => {
            glyph(d, swanFly, { at: [160, 110], size: 90 });
          }),
        },
        {
          question: bi('Which idiom fits two working as one?', 'मिलकर काम करने पर कौन-सा मुहावरा?'),
          options: [hi('एक और एक ग्यारह'), hi('नौ दो ग्यारह होना'), hi('लाल-पीला होना')],
          answer: 0,
          why: bi(`${idiomOf('एक और एक ग्यारह').en}.`, `${idiomOf('एक और एक ग्यारह').hi}।`),
          scene: picture(d => {
            card(d, [50, 120], 50, 56, '1', { size: 32 });
            d.text([100, 132], '+', { size: 32 });
            card(d, [150, 120], 50, 56, '1', { size: 32 });
            d.text([200, 132], '=', { size: 32 });
            card(d, [262, 120], 76, 56, '11', { size: 32, mark: true });
          }),
        },
      ],
    },
  ],
};
