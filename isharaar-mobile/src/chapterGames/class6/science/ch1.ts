/**
 * Chapter games for Class 6 Science, chapter 1: The Wonderful World of Science (विज्ञान का अनूठा संसार).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch1-`.
 * Test: __tests__/chapterGames/class6/science/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { questionMark } from '@/lineart/gen/science/ch1-3-common';
import { bulb, refill, wallSwitch, wheel } from '@/lineart/gen/science/ch1-glyphs';
import { METHOD } from '@/lineart/lessons/science/ch1';
import type { Pt } from '@/lineart/scene';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 1,
  topicId: 'class6.science.1',
  games: [
    {
      id: 'science-ch1-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और उत्तर दो'),
      intro: bi('Look at the picture and choose one answer.', 'चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The girl looks at the stars and asks why they shine. What does she show?', 'बच्ची तारों को देखकर पूछती है कि वे क्यों चमकते हैं। वह क्या दिखा रही है?'),
          options: [bi('Curiosity', 'जिज्ञासा'), bi('Anger', 'गुस्सा'), bi('Sleepiness', 'नींद')],
          answer: 0,
          why: bi('Wanting to know and asking questions is curiosity.', 'जानने की इच्छा और प्रश्न पूछना ही जिज्ञासा है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'moon', { at: [250, 50], size: 18 });
            ([[60, 40], [130, 70], [190, 36], [290, 100]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 9, start: 0.3 + i * 0.2 }));
            d.at(1.2);
            person(d, { at: [90, 196], pose: 'wave', look: 'girl', height: 100 });
            d.after(0.5);
            questionMark(d, [150, 115], { r: 15 });
          }),
        },
        {
          question: bi('You open your pen. The refill is full of ink. Was "the ink is finished" right?', 'आपने कलम खोली। रिफिल में स्याही भरी है। क्या ‘स्याही समाप्त हो गई’ अनुमान सही था?'),
          options: [bi('No, make a new guess', 'नहीं, नया अनुमान लगाएँ'), bi('Yes, it was right', 'हाँ, सही था')],
          answer: 0,
          why: bi('The test shows ink is there, so we make a new guess: maybe the ink dried.', 'जाँच में स्याही मिली, इसलिए नया अनुमान लगाते हैं— शायद स्याही सूख गई।'),
          scene: picture(d => {
            glyph(d, refill(0.75), { at: [160, 110], size: 90 });
          }),
        },
        {
          question: bi('What is the cycle repairer trying to find?', 'साइकिल की मरम्मत करने वाला क्या ढूँढ़ रहा है?'),
          options: [bi('Where the air came out', 'हवा कहाँ से निकली'), bi('The colour of the tyre', 'टायर का रंग'), bi('How fast the cycle goes', 'साइकिल कितनी तेज चलती है')],
          answer: 0,
          why: bi('The tyre is flat. He asks where the air came out.', 'टायर की हवा निकल गई है। वह पूछता है कि हवा कहाँ से निकली।'),
          scene: picture(d => {
            ground(d);
            glyph(d, wheel(true), { at: [210, 160], size: 40 });
            person(d, { at: [80, 196], pose: 'bend', look: 'adult', height: 100, start: 0.5 });
          }),
        },
        {
          question: bi('The bulb does not glow. Where may the problem be?', 'बल्ब नहीं जल रहा। समस्या कहाँ हो सकती है?'),
          options: [bi('Table or chair', 'मेज या कुर्सी'), bi('Bulb or switch', 'बल्ब या स्विच'), bi('Roof or floor', 'छत या फर्श')],
          answer: 1,
          why: bi('The electrician checks the bulb and the switch.', 'बिजली ठीक करने वाला बल्ब और स्विच की जाँच करता है।'),
          scene: picture(d => {
            glyph(d, bulb(false), { at: [120, 90], size: 36 });
            glyph(d, wallSwitch, { at: [230, 130], size: 26, start: 0.4 });
            d.path([[120, 117], [120, 135], [230, 135]], { role: 'grid', stroke: 2, at: 0.6 });
          }),
        },
        {
          question: bi('Which is the only planet with life?', 'जीवन वाला एकमात्र ग्रह कौन-सा है?'),
          options: [bi('The Moon', 'चंद्रमा'), bi('The Sun', 'सूर्य'), bi('Earth', 'पृथ्वी')],
          answer: 2,
          why: bi('Earth is the only planet on which there is life.', 'पृथ्वी एकमात्र ऐसा ग्रह है जिस पर जीवन है।'),
          scene: picture(d => {
            thing(d, 'globe', { at: [160, 110], size: 55 });
            animal(d, 'bird', { at: [60, 80], scale: 0.6, start: 0.6 });
            thing(d, 'plant', { at: [270, 200], size: 22, start: 0.8 });
          }),
        },
        {
          question: bi('What does water do when we heat it?', 'जल को गरम करने पर क्या होता है?'),
          options: [bi('It becomes ice', 'वह बर्फ बन जाता है'), bi('It starts to boil', 'वह उबलने लगता है'), bi('It turns into sand', 'वह रेत बन जाता है')],
          answer: 1,
          why: bi('Heated water boils. Cooled water becomes ice.', 'गरम करने पर जल उबलता है। ठंडा करने पर बर्फ बनता है।'),
          scene: picture(d => {
            thing(d, 'pot', { at: [160, 140], size: 34 });
            thing(d, 'arrow', { at: [160, 90], size: 18, rotate: -90, start: 0.6 });
          }),
        },
      ],
    },
    {
      id: 'science-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: science', 'सही या गलत: विज्ञान'),
      rounds: [
        { statement: bi('Science is only remembering facts.', 'विज्ञान केवल तथ्य याद करना है।'), isTrue: false, why: bi('Science helps us find answers step by step.', 'विज्ञान चरण-दर-चरण हमारे प्रश्नों के उत्तर ढूँढ़ने में सहायक है।') },
        { statement: bi('Curiosity is the most important thing for learning science.', 'विज्ञान सीखने के लिए जिज्ञासा सबसे महत्वपूर्ण है।'), isTrue: true, why: bi('Curious people ask how and why.', 'जिज्ञासु होने पर हम कैसे और क्यों पूछते हैं।') },
        { statement: bi('Scientists always work alone.', 'वैज्ञानिक हमेशा अकेले कार्य करते हैं।'), isTrue: false, why: bi('Scientists often work together in big groups.', 'वैज्ञानिक प्रायः बड़े-बड़े समूहों में साथ कार्य करते हैं।') },
        { statement: bi('Only scientists use the scientific method.', 'केवल वैज्ञानिक ही वैज्ञानिक विधि का प्रयोग करते हैं।'), isTrue: false, why: bi('A cook or a cycle repairer can use it too.', 'भोजन पकाने वाला या साइकिल ठीक करने वाला भी इसका प्रयोग करता है।') },
        { statement: bi('We can ask questions about the Sun, the Moon and the stars.', 'हम सूर्य, चंद्रमा और तारों पर भी प्रश्न पूछ सकते हैं।'), isTrue: true, why: bi('Our questions need not stop at Earth.', 'हमारे प्रश्न केवल पृथ्वी तक सीमित नहीं हैं।') },
        { statement: bi('Water becomes ice when we heat it.', 'गरम करने पर जल बर्फ बन जाता है।'), isTrue: false, why: bi('Water becomes ice when cooled; it boils when heated.', 'ठंडा करने पर जल बर्फ बनता है; गरम करने पर उबलता है।') },
        { statement: bi('A new discovery adds a piece to the puzzle of science.', 'हर नई खोज विज्ञान की पहेली में एक टुकड़ा जोड़ती है।'), isTrue: true, why: bi('Science is like a jigsaw puzzle with no end.', 'विज्ञान एक अंतहीन जिग्सॉ पहेली जैसा है।') },
      ],
    },
    {
      id: 'science-ch1-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the steps of the scientific method.', 'वैज्ञानिक विधि के चरणों को क्रम में लगाओ।'),
          items: METHOD.map(m => ({ ...m })),
          why: bi('We observe, ask, guess, test and then analyse.', 'हम अवलोकन, प्रश्न, अनुमान, परीक्षण और फिर विश्लेषण करते हैं।'),
        },
        {
          prompt: bi('Order the pen story.', 'कलम की कहानी को क्रम में लगाओ।'),
          items: [bi('The pen stops writing', 'कलम लिखना बंद करती है'), bi('Guess: the ink is finished', 'अनुमान: स्याही समाप्त है'), bi('Open the pen and check the refill', 'कलम खोलकर रिफिल जाँचें'), bi('Ink is there: make a new guess', 'स्याही है: नया अनुमान लगाएँ')],
          why: bi('A question, a guess, a test, then a new guess.', 'पहले प्रश्न, फिर अनुमान, फिर जाँच और फिर नया अनुमान।'),
        },
        {
          prompt: bi('What comes first?', 'पहले क्या आता है?'),
          items: [bi('Observe', 'अवलोकन करें'), bi('Ask a question', 'प्रश्न पूछें'), bi('Guess an answer', 'उत्तर का अनुमान लगाएँ')],
          why: bi('What we observe makes us ask; then we guess.', 'अवलोकन से प्रश्न आता है; फिर हम अनुमान लगाते हैं।'),
        },
        {
          prompt: bi('What comes after the guess?', 'अनुमान के बाद क्या आता है?'),
          items: [bi('Make a guess', 'अनुमान लगाएँ'), bi('Test it with experiments', 'प्रयोगों से जाँचें'), bi('Analyse the results', 'परिणामों का विश्लेषण करें')],
          why: bi('A guess is tested, then the results are analysed.', 'अनुमान की जाँच होती है, फिर परिणामों का विश्लेषण।'),
        },
        {
          prompt: bi('How does a plant grow?', 'पौधा कैसे बढ़ता है?'),
          items: [bi('Seed', 'बीज'), bi('Small sprout', 'छोटा अंकुर'), bi('Big plant', 'बड़ा पौधा')],
          why: bi('A seed grows into a plant.', 'बीज बढ़कर पौधा बन जाता है।'),
        },
      ],
    },
    {
      id: 'science-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Who asks which question?', 'कौन-सा प्रश्न कौन पूछता है?'),
          pairs: [
            { left: bi('Cook', 'भोजन पकाने वाला'), right: bi('Too much water in the cooker?', 'कुकर में अधिक पानी?') },
            { left: bi('Cycle repairer', 'साइकिल ठीक करने वाला'), right: bi('Where did the air come out?', 'हवा कहाँ से निकली?') },
            { left: bi('Electrician', 'बिजली ठीक करने वाला'), right: bi('Is it the bulb or the switch?', 'बल्ब में या स्विच में?') },
            { left: bi('Student', 'विद्यार्थी'), right: bi('Is my pen out of ink?', 'कलम की स्याही समाप्त?') },
          ],
          why: bi('Everyone who asks and checks works like a scientist.', 'जो भी प्रश्न पूछकर जाँच करता है, वह वैज्ञानिक जैसा कार्य करता है।'),
        },
        {
          prompt: bi('Match the word to its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Observe', 'अवलोकन'), right: bi('Look carefully', 'ध्यान से देखना') },
            { left: bi('Guess', 'अनुमान'), right: bi('A possible answer', 'संभावित उत्तर') },
            { left: bi('Test', 'परीक्षण'), right: bi('Check with an experiment', 'प्रयोग से जाँचना') },
            { left: bi('Analyse', 'विश्लेषण'), right: bi('Study the results', 'परिणामों को समझना') },
          ],
          why: bi('These are the steps of the scientific method.', 'ये वैज्ञानिक विधि के चरण हैं।'),
        },
        {
          prompt: bi('What does it change into?', 'यह किसमें बदलता है?'),
          pairs: [
            { left: bi('Seed', 'बीज'), right: bi('Plant', 'पौधा') },
            { left: bi('Caterpillar', 'इल्ली'), right: bi('Butterfly', 'तितली') },
            { left: bi('Cooled water', 'ठंडा किया जल'), right: bi('Ice', 'बर्फ') },
          ],
          why: bi('The book shows these changes around us.', 'पुस्तक हमारे आस-पास के ये परिवर्तन दिखाती है।'),
        },
        {
          prompt: bi('Match the thing to what it is made of.', 'वस्तु को उसके पदार्थ से मिलाओ।'),
          pairs: [
            { left: bi('Key', 'चाबी'), right: bi('Metal', 'धातु') },
            { left: bi('Ruler', 'पैमाना'), right: bi('Plastic', 'प्लास्टिक') },
            { left: bi('Notebook page', 'कॉपी का पन्ना'), right: bi('Paper', 'कागज') },
          ],
          why: bi('A metal key, a plastic ruler and paper we write on.', 'धातु की चाबी, प्लास्टिक का पैमाना और लिखने का कागज।'),
        },
        {
          prompt: bi('Where do we see it?', 'इसे हम कहाँ देखते हैं?'),
          pairs: [
            { left: bi('Stars', 'तारे'), right: bi('Night sky', 'रात का आकाश') },
            { left: bi('Fish', 'मछली'), right: bi('Deep ocean', 'महासागर की गहराई') },
            { left: bi('Food cooking', 'पकता भोजन'), right: bi('Kitchen', 'रसोई') },
            { left: bi('Games', 'खेल'), right: bi('Playground', 'खेल का मैदान') },
          ],
          why: bi('Science is everywhere around us.', 'विज्ञान हमारे आस-पास सर्वत्र है।'),
        },
      ],
    },
    {
      id: 'science-ch1-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Where is it found?', 'यह कहाँ मिलता है?'),
          bins: [bi('On Earth', 'पृथ्वी पर'), bi('In the sky', 'आकाश में')],
          items: [
            { text: bi('Plants', 'पौधे'), bin: 0 },
            { text: bi('Stars', 'तारे'), bin: 1 },
            { text: bi('Rivers', 'नदियाँ'), bin: 0 },
            { text: bi('The Moon', 'चंद्रमा'), bin: 1 },
            { text: bi('Animals', 'जंतु'), bin: 0 },
            { text: bi('The Sun', 'सूर्य'), bin: 1 },
          ],
          why: bi('We ask about Earth and also about the sky beyond it.', 'हम पृथ्वी के बारे में और उससे परे आकाश के बारे में भी पूछते हैं।'),
        },
        {
          prompt: bi('Is it a step of the scientific method?', 'क्या यह वैज्ञानिक विधि का चरण है?'),
          bins: [bi('A step', 'चरण है'), bi('Not a step', 'चरण नहीं है')],
          items: [
            { text: bi('Observe', 'अवलोकन करना'), bin: 0 },
            { text: bi('Copy answers', 'उत्तर नकल करना'), bin: 1 },
            { text: bi('Guess an answer', 'अनुमान लगाना'), bin: 0 },
            { text: bi('Give up', 'हार मान लेना'), bin: 1 },
            { text: bi('Test with experiments', 'प्रयोग से जाँचना'), bin: 0 },
            { text: bi('Analyse results', 'परिणामों का विश्लेषण'), bin: 0 },
          ],
          why: bi('The steps are: observe, ask, guess, test, analyse.', 'चरण हैं: अवलोकन, प्रश्न, अनुमान, परीक्षण, विश्लेषण।'),
        },
        {
          prompt: bi('A question or a guess?', 'प्रश्न है या अनुमान?'),
          bins: [bi('Question', 'प्रश्न'), bi('Guess', 'अनुमान')],
          items: [
            { text: bi('Why did my pen stop?', 'मेरी कलम क्यों रुकी?'), bin: 0 },
            { text: bi('Maybe the ink is finished', 'शायद स्याही समाप्त है'), bin: 1 },
            { text: bi('Why does it rain?', 'बारिश क्यों होती है?'), bin: 0 },
            { text: bi('Maybe the ink has dried', 'शायद स्याही सूख गई'), bin: 1 },
            { text: bi('Where did the air go?', 'हवा कहाँ से निकली?'), bin: 0 },
            { text: bi('Maybe too much water', 'शायद पानी अधिक था'), bin: 1 },
          ],
          why: bi('A question asks why or how; a guess is a possible answer.', 'प्रश्न क्यों या कैसे पूछता है; अनुमान एक संभावित उत्तर है।'),
        },
        {
          prompt: bi('Cooling or heating?', 'ठंडा करना या गरम करना?'),
          bins: [bi('Cooling', 'ठंडा करना'), bi('Heating', 'गरम करना')],
          items: [
            { text: bi('Water becomes ice', 'जल बर्फ बनता है'), bin: 0 },
            { text: bi('Water boils', 'जल उबलता है'), bin: 1 },
            { text: bi('Cold water in summer', 'गरमी में ठंडा जल'), bin: 0 },
            { text: bi('Hot bath water in winter', 'सर्दी में नहाने का गरम जल'), bin: 1 },
          ],
          why: bi('Cooling makes water cold or ice; heating makes it hot or boil.', 'ठंडा करने से जल ठंडा या बर्फ बनता है; गरम करने से वह उबलता है।'),
        },
        {
          prompt: bi('What is it made of?', 'यह किससे बना है?'),
          bins: [bi('Metal', 'धातु'), bi('Plastic', 'प्लास्टिक'), bi('Paper', 'कागज')],
          items: [
            { text: bi('Key', 'चाबी'), bin: 0 },
            { text: bi('Ruler', 'पैमाना'), bin: 1 },
            { text: bi('Notebook page', 'कॉपी का पन्ना'), bin: 2 },
            { text: bi('Iron nail', 'लोहे की कील'), bin: 0 },
            { text: bi('Newspaper', 'समाचार पत्र'), bin: 2 },
            { text: bi('Plastic bottle', 'प्लास्टिक की बोतल'), bin: 1 },
          ],
          why: bi('Things around us are made of different materials.', 'हमारे आस-पास की वस्तुएँ विभिन्न पदार्थों से बनी हैं।'),
        },
      ],
    },
    {
      id: 'science-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली स्थान भरो'),
      rounds: [
        {
          sentence: bi('Our science book is named ___.', 'हमारी विज्ञान की पुस्तक का नाम ___ है।'),
          options: [bi('Jigyasa', 'जिज्ञासा'), bi('Malhar', 'मल्हार'), bi('Poorvi', 'पूर्वी')],
          answer: 0,
          why: bi('Its name comes from curiosity, jigyasa.', 'इसका नाम जिज्ञासा शब्द से आया है।'),
        },
        {
          sentence: bi('Earth is the only planet with ___.', 'पृथ्वी एकमात्र ऐसा ग्रह है जिस पर ___ है।'),
          options: [bi('stars', 'तारे'), bi('life', 'जीवन'), bi('rings', 'छल्ले')],
          answer: 1,
          why: bi('Life is found only on Earth.', 'जीवन केवल पृथ्वी पर है।'),
        },
        {
          sentence: bi('A possible answer to a question is called a ___.', 'किसी प्रश्न के संभावित उत्तर को ___ कहते हैं।'),
          options: [bi('result', 'परिणाम'), bi('test', 'परीक्षण'), bi('guess', 'अनुमान')],
          answer: 2,
          why: bi('First we guess; then we test the guess.', 'पहले अनुमान लगाते हैं; फिर उसकी जाँच करते हैं।'),
        },
        {
          sentence: bi('Science is like a jigsaw ___ with no end.', 'विज्ञान एक अंतहीन जिग्सॉ ___ जैसा है।'),
          options: [bi('puzzle', 'पहेली'), bi('song', 'गीत'), bi('race', 'दौड़')],
          answer: 0,
          why: bi('Each discovery adds a new piece.', 'हर खोज एक नया टुकड़ा जोड़ती है।'),
        },
        {
          sentence: bi('When we ask questions and find answers, we work like ___.', 'जब हम प्रश्न पूछकर उत्तर ढूँढ़ते हैं, तो हम ___ जैसा कार्य करते हैं।'),
          options: [bi('scientists', 'वैज्ञानिकों'), bi('painters', 'चित्रकारों'), bi('drivers', 'चालकों')],
          answer: 0,
          why: bi('Using the scientific method, we all work like scientists.', 'वैज्ञानिक विधि अपनाकर हम सब वैज्ञानिकों जैसा कार्य करते हैं।'),
        },
        {
          sentence: bi('We check a guess with experiments and more ___.', 'हम अनुमान की जाँच प्रयोगों और अधिक ___ से करते हैं।'),
          options: [bi('observations', 'अवलोकनों'), bi('stories', 'कहानियों'), bi('games', 'खेलों')],
          answer: 0,
          why: bi('Experiments and observations test the guess.', 'प्रयोग और अवलोकन अनुमान की जाँच करते हैं।'),
        },
      ],
    },
  ],
};
