/**
 * Chapter games for Class 6 Hindi, chapter 7: Keep Lighting the Lamps (जलाते चलो).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch7-`.
 * Test: __tests__/chapterGames/class6/hindi/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { BULB, moonPhase } from '@/lineart/gen/hindi/ch567-glyphs';
import { CAL, KRISHNA_DAYS, SAPTAMI_GAP } from '@/lineart/lessons/hindi/ch7';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 7,
  topicId: 'class6.hindi.7',
  games: [
    {
      id: 'hindi-ch7-poem-quiz',
      kind: 'quiz',
      title: bi('Poem quiz', 'कविता प्रश्नोत्तरी'),
      intro: bi('Read each question and choose one answer.', 'हर प्रश्न पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote "Jalate Chalo"?', '"जलाते चलो" किसने लिखी?'),
          options: [bi('Dwarika Prasad Maheshwari', 'द्वारिका प्रसाद माहेश्वरी'), bi('Rahim', 'रहीम'), bi('Ramprasad Bismil', 'रामप्रसाद बिस्मिल')],
          answer: 0,
          why: bi('The poem is by Dwarika Prasad Maheshwari.', 'यह कविता द्वारिका प्रसाद माहेश्वरी की है।'),
        },
        {
          question: bi('To whom is "Jala deep pehla tumhin ne" said?', '"जला दीप पहला तुम्हीं ने" किससे कहा गया है?'),
          options: [bi('The lamps', 'दीपकों से'), bi('The storm', 'तूफ़ान से'), bi('The darkness', 'तिमिर से'), bi('Human beings', 'मनुष्यों से')],
          answer: 0,
          why: bi('The poet speaks to the lamps.', 'कवि दीपकों से बात कर रहा है।'),
          scene: picture(d => {
            thing(d, 'diya', { at: [110, 130], size: 30 });
            thing(d, 'diya', { at: [210, 130], size: 30, start: 0.6 });
          }),
        },
        {
          question: bi('What does the poem mainly say?', 'कविता में मुख्य रूप से क्या कहा गया है?'),
          options: [bi('Keep doing good deeds', 'भलाई के कार्य करते रहना'), bi('Light Diwali lamps', 'दीपावली के दीपक जलाना'), bi('Remove dark with bulbs', 'बल्ब से अंधकार दूर करना')],
          answer: 0,
          why: bi('The lamp stands for kind work for all.', 'दीपक सबके लिए भलाई के कार्य का प्रतीक है।'),
        },
        {
          question: bi('What will the lamp-boat reach one day?', 'दीप की नाव को कभी क्या मिलेगा?'),
          options: [bi('The shore of the dark', 'तिमिर का किनारा'), bi('The sun', 'सूर्य'), bi('A mountain', 'पहाड़')],
          answer: 0,
          why: bi('"Kabhi to timir ka kinara milega."', '"कभी तो तिमिर का किनारा मिलेगा।"'),
        },
        {
          question: bi('Which lamps does the poet want put out?', 'कवि किन दीपों को बुझाने को कहता है?'),
          options: [bi('Electric lamps without love', 'बिना स्नेह के विद्युत-दिये'), bi('Clay lamps', 'मिट्टी के दीये'), bi('Lamps in temples', 'मंदिर के दीये')],
          answer: 0,
          why: bi('Light without love does not show the path.', 'बिना स्नेह के उजाला पथ नहीं दिखाता।'),
          scene: picture(d => {
            glyph(d, BULB, { at: [110, 110], size: 38 });
            d.at(0.6).line([70, 70], [150, 150], { role: 'accent', stroke: 4 });
            d.at(0.8).line([70, 150], [150, 70], { role: 'accent', stroke: 4 });
            thing(d, 'diya', { at: [230, 125], size: 28, start: 1.2 });
          }),
        },
        {
          question: bi('What blew out the lamps?', 'दीपों को किसने बुझाया?'),
          options: [bi('The wind (pawan)', 'पवन ने'), bi('The rain', 'वर्षा ने'), bi('The children', 'बच्चों ने')],
          answer: 0,
          why: bi('"Anagin tumhare pawan ne bujhaye."', '"अनगिन तुम्हारे पवन ने बुझाए।"'),
        },
      ],
    },
    {
      id: 'hindi-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: the poem and the moon', 'सही या गलत: कविता और चंद्रमा'),
      rounds: [
        { statement: bi('Amavasya is the night when we cannot see the moon.', 'अमावस्या की रात चंद्रमा दिखाई नहीं देता।'), isTrue: true, why: bi('On amavasya the moon is not seen.', 'अमावस्या को चाँद दिखाई नहीं देता।') },
        { statement: bi('The moon has its own light.', 'चंद्रमा का अपना प्रकाश होता है।'), isTrue: false, why: bi('It shines by the light of the sun.', 'वह सूर्य के प्रकाश से चमकता है।') },
        { statement: bi('The earth goes around the moon.', 'पृथ्वी चंद्रमा की परिक्रमा करती है।'), isTrue: false, why: bi('The moon goes around the earth.', 'चंद्रमा पृथ्वी की परिक्रमा करता है।') },
        { statement: bi('Shukla paksha is when the moon grows.', 'शुक्ल पक्ष में चंद्रमा बढ़ता है।'), isTrue: true, why: bi('Shukla means bright; the moon grows.', 'शुक्ल यानी उजला; चंद्रमा बढ़ता है।') },
        { statement: bi('Krishna paksha is when the moon grows.', 'कृष्ण पक्ष में चंद्रमा बढ़ता है।'), isTrue: false, why: bi('In krishna paksha the moon shrinks.', 'कृष्ण पक्ष में चंद्रमा घटता है।') },
        { statement: bi('In the poem, "nisha" can mean sorrow.', 'कविता में "निशा" का अर्थ दुख भी हो सकता है।'), isTrue: true, why: bi('Nisha stands for dark, sad times.', 'निशा अँधेरे, दुख भरे समय का प्रतीक है।') },
        { statement: bi('There are three yugs in the book.', 'पुस्तक में तीन युग बताए गए हैं।'), isTrue: false, why: bi('The book names four yugs.', 'पुस्तक में चार युग बताए गए हैं।') },
      ],
    },
    {
      id: 'hindi-ch7-word-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Amavas', 'अमावस'), right: bi('Night with no moon', 'चाँद न दिखने वाली रात') },
            { left: bi('Purnima', 'पूर्णिमा'), right: bi('Night of the full moon', 'पूरे चाँद की रात') },
            { left: bi('Vidyut-diye', 'विद्युत-दिये'), right: bi('Electric lamps', 'बिजली के दीपक') },
            { left: bi('Yug', 'युग'), right: bi('A long age of time', 'समय का लंबा दौर') },
          ],
        },
        {
          prompt: bi('Same meaning, different word.', 'एक अर्थ, अलग शब्द।'),
          pairs: [
            { left: bi('Pawan', 'पवन'), right: bi('Hawa', 'हवा') },
            { left: bi('Dhara', 'धरा'), right: bi('Dharti', 'धरती') },
            { left: bi('Nisha', 'निशा'), right: bi('Raat', 'रात') },
            { left: bi('Diya', 'दिया'), right: bi('Deepak', 'दीपक') },
          ],
        },
        {
          prompt: bi('Nisha and savera stand for...', 'निशा और सवेरा का भाव...'),
          pairs: [
            { left: bi('Nisha', 'निशा'), right: bi('Dark, sorrow', 'अँधेरा, दुख') },
            { left: bi('Savera', 'सवेरा'), right: bi('Light, hope', 'उजाला, आशा') },
            { left: bi('Diya', 'दीया'), right: bi('A good deed', 'एक अच्छा कार्य') },
          ],
        },
        {
          prompt: bi('Match the line with its feeling.', 'पंक्ति को उसके भाव से मिलाओ।'),
          pairs: [
            { left: bi('"Kabhi to timir ka kinara milega"', '"कभी तो तिमिर का किनारा मिलेगा"'), right: bi('Troubles will end', 'समस्याओं से छुटकारा मिलेगा') },
            { left: bi('"Jalate chalo ye diye sneh bhar-bhar"', '"जलाते चलो ये दिये स्नेह भर-भर"'), right: bi('Keep working for others', 'दूसरों के सुख के लिए प्रयास करो') },
            { left: bi('"Bina sneh vidyut-diye"', '"बिना स्नेह विद्युत-दिये"'), right: bi('Progress without care is no use', 'भलाई बिना प्रगति से लाभ नहीं') },
          ],
        },
        {
          prompt: bi('Match the yug names.', 'युगों के नाम पहचानो।'),
          pairs: [
            { left: bi('First yug', 'पहला युग'), right: bi('Satyug', 'सत्ययुग') },
            { left: bi('Second yug', 'दूसरा युग'), right: bi('Treta yug', 'त्रेता युग') },
            { left: bi('Third yug', 'तीसरा युग'), right: bi('Dwapar yug', 'द्वापर युग') },
            { left: bi('Fourth yug', 'चौथा युग'), right: bi('Kaliyug', 'कलियुग') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'सही क्रम'),
      rounds: [
        {
          prompt: bi('The moon from amavasya to purnima.', 'अमावस्या से पूर्णिमा तक चंद्रमा।'),
          items: [bi('No moon seen', 'चाँद दिखाई नहीं देता'), bi('Thin crescent', 'पतली कला'), bi('Half moon', 'आधा चाँद'), bi('Almost full', 'लगभग पूरा'), bi('Full moon', 'पूरा चाँद')],
          why: bi('In shukla paksha the lit part grows.', 'शुक्ल पक्ष में चमकता भाग बढ़ता है।'),
        },
        {
          prompt: bi('The lamp and the dark, in the poem.', 'कविता में दीप और अँधेरे की बात।'),
          items: [bi('First lamp is lit', 'पहला दीप जलता है'), bi('Lamp is made a boat', 'दीप की नाव बनती है'), bi('Wind blows many out', 'पवन अनेक बुझाती है'), bi('One lamp is left', 'एक दीया बचा रहता है'), bi('Night meets morning', 'रात को सवेरा मिलता है')],
        },
        {
          prompt: bi('The moon from purnima to amavasya.', 'पूर्णिमा से अमावस्या तक चंद्रमा।'),
          items: [bi('Full moon', 'पूरा चाँद'), bi('Almost full', 'लगभग पूरा'), bi('Half moon', 'आधा चाँद'), bi('Thin crescent', 'पतली कला'), bi('No moon seen', 'चाँद दिखाई नहीं देता')],
          why: bi('In krishna paksha the lit part shrinks.', 'कृष्ण पक्ष में चमकता भाग घटता है।'),
        },
        {
          prompt: bi('Order of the four yugs.', 'चार युगों का क्रम।'),
          items: [bi('Satyug', 'सत्ययुग'), bi('Treta yug', 'त्रेता युग'), bi('Dwapar yug', 'द्वापर युग'), bi('Kaliyug', 'कलियुग')],
        },
        {
          prompt: bi('Who goes around whom.', 'कौन किसके चारों ओर घूमता है।'),
          items: [bi('Moon goes around the earth', 'चंद्रमा पृथ्वी के चारों ओर घूमता है'), bi('Earth goes around the sun', 'पृथ्वी सूर्य के चारों ओर घूमती है'), bi('Moon shines by sunlight', 'चंद्रमा सूर्य के प्रकाश से चमकता है')],
        },
      ],
    },
    {
      id: 'hindi-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('The moon goes around the ___.', 'चंद्रमा ___ की परिक्रमा करता है।'), options: [bi('earth', 'पृथ्वी'), bi('sun', 'सूर्य'), bi('star', 'तारे')], answer: 0, why: bi('The moon orbits the earth.', 'चंद्रमा पृथ्वी की परिक्रमा करता है।') },
        { sentence: bi('Days when the moon shrinks are ___ paksha.', 'चंद्रमा के घटने के दिन ___ पक्ष हैं।'), options: [bi('krishna', 'कृष्ण'), bi('shukla', 'शुक्ल')], answer: 0, why: bi('Krishna also means dark.', 'कृष्ण का अर्थ काला भी है।') },
        { sentence: bi('Pawan means ___.', 'पवन का अर्थ ___ है।'), options: [bi('wind', 'हवा'), bi('water', 'जल'), bi('fire', 'आग')], answer: 0, why: bi('Pawan is another word for wind.', 'पवन हवा का दूसरा नाम है।') },
        { sentence: bi('Before "si" for likeness we put a ___.', 'समानता वाले "सी" से पहले ___ लगाते हैं।'), options: [bi('hyphen', 'योजक चिह्न'), bi('full stop', 'पूर्ण विराम'), bi('question mark', 'प्रश्नवाचक चिह्न')], answer: 0, why: bi('Example: swarn-si, phool-sa.', 'जैसे: स्वर्ण-सी, फूल-सा।') },
        { sentence: bi('The days of the moon growing are ___ paksha.', 'चंद्रमा के बढ़ने के दिन ___ पक्ष हैं।'), options: [bi('shukla', 'शुक्ल'), bi('krishna', 'कृष्ण')], answer: 0, why: bi('Shukla means bright.', 'शुक्ल का अर्थ उजला है।') },
        { sentence: bi('The poet asks the lamps to be filled with ___.', 'कवि दीयों में ___ भरने को कहता है।'), options: [bi('love (sneh)', 'स्नेह'), bi('water', 'जल'), bi('sand', 'रेत')], answer: 0, why: bi('"Sneh bhar-bhar" means filled with love.', '"स्नेह भर-भर" यानी प्रेम से भरकर।') },
      ],
    },
    {
      id: 'hindi-ch7-calendar-quiz',
      kind: 'quiz',
      title: bi('Calendar quiz', 'तिथिपत्र प्रश्नोत्तरी'),
      rounds: [
        {
          question: bi('How many days are in January 2023?', 'जनवरी 2023 में कुल कितने दिन हैं?'),
          options: [bi(`${CAL.days}`, `${CAL.days}`), bi('30', '30'), bi('28', '28')],
          answer: 0,
          why: bi('The calendar page runs from 1 to 31.', 'तिथिपत्र में 1 से 31 तक तिथियाँ हैं।'),
        },
        {
          question: bi('On which date is purnima?', 'पूर्णिमा किस दिनाँक को है?'),
          options: [bi(`${CAL.purnima} January`, `${CAL.purnima} जनवरी`), bi('21 January', '21 जनवरी'), bi('1 January', '1 जनवरी')],
          answer: 0,
          why: bi('Purnima is written on 6, a Friday.', 'पूर्णिमा 6 तारीख को, शुक्रवार को है।'),
        },
        {
          question: bi('On which date is amavasya?', 'अमावस्या किस दिनाँक को है?'),
          options: [bi(`${CAL.amavasya} January`, `${CAL.amavasya} जनवरी`), bi('6 January', '6 जनवरी'), bi('28 January', '28 जनवरी')],
          answer: 0,
          why: bi('Amavasya is on 21, a Saturday.', 'अमावस्या 21 तारीख को, शनिवार को है।'),
        },
        {
          question: bi('How many days apart are the two saptamis (7 and 28)?', 'दोनों सप्तमी (7 और 28) में कितने दिनों का अंतर है?'),
          options: [bi(`${SAPTAMI_GAP}`, `${SAPTAMI_GAP}`), bi('15', '15'), bi('14', '14')],
          answer: 0,
          why: bi('28 minus 7 is 21.', '28 में से 7 घटाने पर 21 आता है।'),
        },
        {
          question: bi('How many days of krishna paksha (7 to 21)?', 'कृष्ण पक्ष (7 से 21) के कितने दिन?'),
          options: [bi(`${KRISHNA_DAYS}`, `${KRISHNA_DAYS}`), bi('14', '14'), bi('16', '16')],
          answer: 0,
          why: bi('Counting 7 to 21 gives 15 days.', '7 से 21 तक गिनने पर 15 दिन होते हैं।'),
        },
        {
          question: bi('Which moon is this?', 'यह कौन-सा चाँद है?'),
          options: [bi('Purnima (full moon)', 'पूर्णिमा'), bi('Amavasya (no moon)', 'अमावस्या'), bi('Half moon', 'आधा चाँद')],
          answer: 0,
          why: bi('The whole moon is lit.', 'पूरा चंद्रमा चमक रहा है।'),
          scene: picture(d => {
            ground(d, 200);
            moonPhase(d, [160, 110], 55, 1);
          }),
        },
      ],
    },
  ],
};
