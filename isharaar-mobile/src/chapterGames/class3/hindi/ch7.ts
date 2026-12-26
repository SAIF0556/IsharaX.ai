/**
 * Chapter games for Class 3 Hindi, chapter 7: A Letter to a Friend (मित्र को पत्र). Book: Veena, chve107.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch7-`. Test: __tests__/chapterGames/class3/hindi/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { batBall, boat, envelope, island } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { CHAIN, CITY, FRIEND, ISLAND, LETTER_PARTS, NAMING, NORTH_EAST, NOT_NAMING, POST_THINGS, RIVER, SHRA_WORDS, TRA_WORDS, WRITER } from '@/lineart/lessons/class3/hindi/ch7';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 7,
  topicId: 'class3.hindi.7',
  games: [
    {
      id: 'c3-hindi-ch7-letter-quiz',
      kind: 'quiz',
      title: bi(`${WRITER}’s letter`, `${WRITER} का पत्र`),
      intro: bi('Questions on the letter.', 'पत्र पर सवाल।'),
      rounds: [
        {
          question: bi(`To whom does ${WRITER} write?`, `${WRITER} ने पत्र किसे लिखा?`),
          options: [bi(`his friend ${FRIEND}`, `मित्र ${FRIEND} को`), bi('his teacher', 'अध्यापक को'), bi('his नानी', 'नानी को')],
          answer: 0,
          why: bi('It starts: प्रिय मित्र अभिषेक.', 'पत्र प्रिय मित्र अभिषेक से शुरू होता है।'),
          scene: picture(d => {
            glyph(d, envelope, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi(`Where is ${WRITER} for the holidays?`, `${WRITER} छुट्टियों में कहाँ है?`),
          options: [hi(CITY), hi('दिल्ली'), hi('मुंबई')],
          answer: 0,
          why: bi(`At his grandparents’ home in ${CITY}.`, `${CITY} में अपने नाना-नानी के घर।`),
        },
        {
          question: bi(`What is ${ISLAND}?`, `${ISLAND} क्या है?`),
          options: [bi(`a big island in the ${RIVER}`, `${RIVER} में बड़ा द्वीप`), bi('a temple', 'एक मंदिर'), bi('a game', 'एक खेल')],
          answer: 0,
          why: bi('It is India’s largest island in a river.', 'यह नदी में बना भारत का सबसे बड़ा द्वीप है।'),
          scene: picture(d => {
            glyph(d, island, { at: [160, 120], size: 120 });
          }),
        },
        {
          question: bi('Which dance did they watch?', 'उन्होंने कौन-सा नृत्य देखा?'),
          options: [hi('सत्रिया'), hi('भांगड़ा'), hi('गरबा')],
          answer: 0,
          why: bi('सत्रिया, a classical dance of असम.', 'सत्रिया, असम का शास्त्रीय नृत्य।'),
        },
        {
          question: bi('How did they reach the उमानंद temple?', 'वे उमानंद मंदिर कैसे पहुँचे?'),
          options: [bi('by boat and on foot', 'नाव से और पैदल'), bi('by bus', 'बस से'), bi('by train', 'रेल से')],
          answer: 0,
          why: bi('A boat across the water, then a short walk.', 'नाव से पानी पार, फिर थोड़ा पैदल।'),
          scene: picture(d => {
            glyph(d, boat, { at: [160, 120], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: the letter', 'सही या गलत: पत्र'),
      intro: bi('Think about what रूपम wrote.', 'सोचो, रूपम ने क्या लिखा।'),
      rounds: [
        { statement: bi(`${CITY} is on the bank of the ${RIVER}.`, `${CITY} ${RIVER} के किनारे है।`), isTrue: true, why: bi('The city is on its bank.', 'शहर उसके किनारे बसा है।') },
        { statement: bi('The कामाख्या temple is on नीलांचल hill.', 'कामाख्या मंदिर नीलांचल पहाड़ी पर है।'), isTrue: true, why: bi('Near the city, on the hill.', 'शहर के पास पहाड़ी पर।') },
        { statement: bi('नानी says games are a waste of time.', 'नानी कहती हैं कि खेल समय की बर्बादी है।'), isTrue: false, why: bi('She says play keeps us healthy.', 'वे कहती हैं खेल से हम स्वस्थ रहते हैं।') },
        { statement: bi('रूपम went there in the winter holidays.', 'रूपम सर्दी की छुट्टियों में गया।'), isTrue: false, why: bi('It was the summer holidays.', 'गरमी की छुट्टियाँ थीं।') },
        { statement: bi('The letter ends with the writer’s name.', 'पत्र के अंत में लिखने वाले का नाम है।'), isTrue: true, why: bi('तुम्हारा मित्र, रूपम.', 'तुम्हारा मित्र, रूपम।') },
      ],
    },
    {
      id: 'c3-hindi-ch7-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('त्र or श्र?', 'त्र या श्र?'),
          bins: [hi('त्र'), hi('श्र')],
          items: [...TRA_WORDS.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), ...SHRA_WORDS.map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('Naming word or not?', 'नाम वाला शब्द है या नहीं?'),
          bins: [bi('naming', 'नाम वाला'), bi('not naming', 'नाम नहीं')],
          items: [...NAMING.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), ...NOT_NAMING.slice(0, 4).map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('A north-eastern state or not?', 'पूर्वोत्तर का राज्य है या नहीं?'),
          bins: [bi('north-east', 'पूर्वोत्तर'), bi('not north-east', 'पूर्वोत्तर नहीं')],
          items: [...NORTH_EAST.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), { text: hi('पंजाब'), bin: 1 }, { text: hi('गुजरात'), bin: 1 }, { text: hi('केरल'), bin: 1 }],
        },
        {
          prompt: bi('Top of the letter, or end?', 'पत्र की शुरुआत में या अंत में?'),
          bins: [bi('top', 'शुरुआत'), bi('end', 'अंत')],
          items: [
            { text: hi(LETTER_PARTS[0][1]), bin: 0 },
            { text: hi(LETTER_PARTS[1][1]), bin: 0 },
            { text: hi(LETTER_PARTS[3][1]), bin: 1 },
            { text: hi(LETTER_PARTS[4][1]), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a game or a place?', 'खेल है या जगह?'),
          bins: [bi('game', 'खेल'), bi('place', 'जगह')],
          items: [
            { text: hi('खो-खो'), bin: 0 },
            { text: hi('पिट्ठू'), bin: 0 },
            { text: hi('फुटबॉल'), bin: 0 },
            { text: hi(CITY), bin: 1 },
            { text: hi(ISLAND), bin: 1 },
            { text: hi('नीलांचल'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the place with what it is.', 'जगह को उसकी पहचान से मिलाओ।'),
          pairs: [
            { left: hi(CITY), right: bi('a big city', 'बड़ा शहर') },
            { left: hi(RIVER), right: bi('a wide river', 'चौड़ी नदी') },
            { left: hi(ISLAND), right: bi('a river island', 'नदी का द्वीप') },
            { left: hi('नीलांचल'), right: bi('a hill', 'पहाड़ी') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('मित्र'), right: bi('friend', 'दोस्त') },
            { left: hi('पत्र'), right: bi('letter', 'चिट्ठी') },
            { left: hi('द्वीप'), right: bi('island', 'पानी से घिरी ज़मीन') },
            { left: hi('श्रम'), right: bi('hard work', 'मेहनत') },
          ],
        },
        {
          prompt: bi('Which word comes next in the chain?', 'लड़ी में अगला शब्द कौन-सा?'),
          pairs: CHAIN.slice(0, 4).map((w, i) => ({ left: hi(w), right: hi(CHAIN[i + 1] ?? '') })),
        },
        {
          prompt: bi('Match the half letter and र with the joined letter.', 'आधे अक्षर और र को संयुक्त अक्षर से मिलाओ।'),
          pairs: [
            { left: hi('त् + र'), right: hi('त्र') },
            { left: hi('श् + र'), right: hi('श्र') },
            { left: hi('क् + र'), right: hi('क्र') },
          ],
        },
        {
          prompt: bi('Match the thing with its job.', 'चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi(POST_THINGS[1]), right: bi('holds the letter', 'पत्र रखते हैं') },
            { left: hi(POST_THINGS[2]), right: bi('pays for the post', 'डाक का पैसा') },
            { left: hi('डाक पेटी'), right: bi('we drop letters in it', 'पत्र डालते हैं') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Set out the letter, top to bottom.', 'पत्र ऊपर से नीचे तक लगाओ।'), items: LETTER_PARTS.slice(0, 5).map(([en, h]) => bi(en, h)) },
        { prompt: bi('Build the word chain.', 'शब्द लड़ी बनाओ।'), items: CHAIN.slice(0, 5).map(hi) },
        {
          prompt: bi('Sending a letter, step by step.', 'पत्र भेजना, क्रम से।'),
          items: [bi('write the letter', 'पत्र लिखो'), bi('put it in the envelope', 'लिफाफे में रखो'), bi('stick the stamp', 'टिकट लगाओ'), bi('post it', 'डाक में डालो')],
        },
        {
          prompt: bi('The trip to उमानंद, in order.', 'उमानंद की यात्रा, क्रम से।'),
          items: [bi('get into the boat', 'नाव में बैठे'), bi('cross the river', 'नदी पार की'), bi('walk a little', 'थोड़ा पैदल चले'), bi('reach the temple', 'मंदिर पहुँचे')],
        },
        { prompt: bi('Make a sentence: play keeps us healthy.', 'वाक्य बनाओ: खेल से हम स्वस्थ रहते हैं।'), items: [hi('खेल से'), hi('हम'), hi('स्वस्थ'), hi('रहते हैं')] },
      ],
    },
    {
      id: 'c3-hindi-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('A letter to a friend starts: ___ मित्र.', 'मित्र को पत्र ऐसे शुरू करें: ___ मित्र।'), options: [hi('प्रिय'), hi('आदरणीय'), hi('श्रीमान')], answer: 0, why: bi('प्रिय means dear.', 'प्रिय यानी प्यारा।') },
        { sentence: bi(`${CITY} is on the bank of the ___.`, `${CITY} ___ के किनारे है।`), options: [hi(RIVER), hi('गंगा'), hi('कावेरी')], answer: 0, why: bi(`The ${RIVER} flows by the city.`, `${RIVER} शहर के पास बहती है।`) },
        { sentence: bi('मित्र and पत्र both have ___.', 'मित्र और पत्र दोनों में ___ है।'), options: [hi('त्र'), hi('श्र'), hi('क्र')], answer: 0, why: bi('त् + र = त्र.', 'त् + र = त्र।') },
        { sentence: bi('A healthy mind lives in a healthy ___.', 'स्वस्थ मन स्वस्थ ___ में रहता है।'), options: [hi('शरीर'), hi('घर'), hi('नदी')], answer: 0, why: bi('नानी’s words: स्वस्थ तन, स्वस्थ मन.', 'नानी की सीख: स्वस्थ तन, स्वस्थ मन।') },
        { sentence: bi('The north-east has ___ states.', 'पूर्वोत्तर में ___ राज्य हैं।'), options: [hi(String(NORTH_EAST.length)), hi('5'), hi('10')], answer: 0, why: bi('Eight states.', 'आठ राज्य।') },
      ],
    },
    {
      id: 'c3-hindi-ch7-games-quiz',
      kind: 'quiz',
      title: bi('Games and words', 'खेल और शब्द'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which game uses a bat and a ball?', 'किस खेल में बल्ला और गेंद होते हैं?'),
          options: [hi('क्रिकेट'), hi('खो-खो'), hi('कबड्डी')],
          answer: 0,
          why: bi('Cricket (क्रिकेट) is played with a bat and ball.', 'क्रिकेट बल्ले और गेंद से खेलते हैं।'),
          scene: picture(d => {
            glyph(d, batBall, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Which word starts with श्र?', 'कौन-सा शब्द श्र से शुरू होता है?'),
          options: [hi('श्रम'), hi('शहर'), hi('मित्र')],
          answer: 0,
          why: bi('श्रम begins with श्र.', 'श्रम श्र से शुरू होता है।'),
        },
        {
          question: bi('Which is a naming word?', 'इनमें नाम वाला शब्द कौन-सा है?'),
          options: [hi('गुवाहाटी'), hi('देखा'), hi('हम')],
          answer: 0,
          why: bi('गुवाहाटी names a city.', 'गुवाहाटी एक शहर का नाम है।'),
        },
        {
          question: bi('Which word can follow रस्सी in the chain?', 'लड़ी में रस्सी के बाद कौन-सा शब्द आएगा?'),
          options: [hi('सीटी'), hi('घर'), hi('काजल')],
          answer: 0,
          why: bi('रस्सी ends in सी; सीटी starts with सी.', 'रस्सी का अंत सी, सीटी की शुरुआत सी।'),
        },
        {
          question: bi('Which state is in the north-east?', 'कौन-सा राज्य पूर्वोत्तर में है?'),
          options: [hi('मेघालय'), hi('राजस्थान'), hi('गोवा')],
          answer: 0,
          why: bi('मेघालय is one of the eight.', 'मेघालय आठ में से एक है।'),
        },
      ],
    },
  ],
};
