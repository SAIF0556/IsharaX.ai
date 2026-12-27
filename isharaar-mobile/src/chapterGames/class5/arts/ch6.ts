/**
 * Chapter games for Class 5 Arts, chapter 6: Create a Scene (दृश्य की परिकल्पना). Book: Bansuri, eebu106.pdf /
 * ehbu106.pdf. Game ids start with `c5-arts-ch6-`. Test: __tests__/chapterGames/class5/arts/ch6.test.ts.
 * The games test what a scene is, stage etiquette, and how a scene shows where, when and who. Speaking on stage is
 * always 'signing and acting'; dialogue is written in speech bubbles.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { audience, backOfHead, bubble, chair, faceOn, label } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { PLACE_SETS, SCENE_QUESTIONS, STAGE_DONTS, STAGE_DOS, TIME_PERIODS, TIMES_OF_DAY } from '@/lineart/lessons/class5/arts/ch6';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 6,
  topicId: 'class5.arts.6',
  games: [
    {
      id: 'c5-arts-ch6-scene-quiz',
      kind: 'quiz',
      title: bi('Read the scene', 'दृश्य पढ़ो'),
      intro: bi('Look at each scene. Choose the right answer.', 'हर दृश्य देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where is this scene happening?', 'यह दृश्य कहाँ हो रहा है?'),
          options: [bi('A vegetable market', 'सब्ज़ी बाज़ार'), bi('An office', 'कार्यालय'), bi('A forest', 'जंगल')],
          answer: 0,
          why: bi('Sellers on mats with baskets of vegetables show a market.', 'चटाई पर सब्ज़ियों की टोकरियों वाले विक्रेता बाज़ार दिखाते हैं।'),
          scene: picture(d => {
            ground(d, 200);
            thing(d, 'mat', { at: [110, 200], size: 70, start: 0 });
            front(d, { at: [90, 196], pose: 'sitCrossed', look: 'woman', height: 100, start: 0.2 });
            thing(d, 'basket', { at: [150, 198], size: 22, start: 0.5 });
            thing(d, 'carrot', { at: [146, 172], size: 9, start: 0.6 });
            thing(d, 'apple', { at: [158, 174], size: 8, start: 0.7 });
            person(d, { at: [240, 200], pose: 'hold', look: 'adult', height: 120, facing: 'left', start: 0.9 });
          }),
        },
        {
          question: bi('What time of day does this scene show?', 'यह दृश्य दिन का कौन-सा समय दिखाता है?'),
          options: [bi('Morning', 'प्रातःकाल'), bi('Afternoon', 'दोपहर'), bi('Night', 'रात्रिकाल')],
          answer: 2,
          why: bi('A big yawn, a bed and the moon all show night.', 'बड़ी जम्हाई, बिस्तर और चाँद रात दिखाते हैं।'),
          scene: picture(d => {
            ground(d, 200);
            front(d, { at: [100, 200], pose: 'armsUp', look: 'adult', height: 150, start: 0 });
            faceOn(d, [100, 200], 150, 'tired', { at: 0.5 });
            thing(d, 'bed', { at: [220, 200], size: 50, start: 0.8 });
            thing(d, 'moon', { at: [270, 50], size: 18, start: 1 });
          }),
        },
        {
          question: bi('What is this actor doing wrong?', 'यह कलाकार क्या गलत कर रहा है?'),
          options: [bi('Waiting for a turn', 'बारी की प्रतीक्षा'), bi('Back to the audience', 'दर्शकों की ओर पीठ'), bi('Staying in character', 'भूमिका में बने रहना')],
          answer: 1,
          why: bi('An actor should face the audience, turned a little to the side.', 'कलाकार को दर्शकों की ओर, थोड़ा तिरछा होकर रहना चाहिए।'),
          scene: picture(d => {
            d.line([20, 160], [300, 160], { stroke: 3, at: 0 });
            front(d, { at: [160, 158], pose: 'armsOut', look: 'boy', height: 120, start: 0.2 });
            backOfHead(d, [160, 158], 120, { at: 0.7 });
            audience(d, 40, 280, 196, 7, { at: 0.9 });
          }),
        },
        {
          question: bi('What is wrong on this stage?', 'इस मंच पर क्या गलत है?'),
          options: [bi('One actor blocks another', 'एक कलाकार दूसरे को ढक रहा है'), bi('The stage is too big', 'मंच बहुत बड़ा है'), bi('Nothing is wrong', 'कुछ गलत नहीं')],
          answer: 0,
          why: bi('Every actor must be seen. Stand where you do not block others.', 'हर कलाकार दिखना चाहिए। ऐसे खड़े हो कि दूसरे न ढकें।'),
          scene: picture(d => {
            d.line([20, 160], [300, 160], { stroke: 3, at: 0 });
            front(d, { at: [154, 150], pose: 'wave', look: 'girl', height: 96, start: 0.2 });
            front(d, { at: [160, 160], pose: 'armsOut', look: 'boy', height: 116, start: 0.5 });
            audience(d, 40, 280, 196, 7, { at: 0.9 });
          }),
        },
        {
          question: bi('This set has chairs around a centre table. Which place is it?', 'इस सेट में बीच की मेज़ के आसपास कुर्सियाँ हैं। यह कौन-सा स्थान है?'),
          options: [bi('A railway station', 'रेलवे स्टेशन'), bi('An ocean', 'समुद्र'), bi('A house', 'घर')],
          answer: 2,
          why: bi('A few chairs and a centre table are enough to show a house.', 'कुछ कुर्सियाँ और बीच की मेज़ घर दिखाने को काफ़ी हैं।'),
          scene: picture(d => {
            ground(d, 200);
            chair(d, [90, 200], 28, { at: 0 });
            d.line([126, 170], [194, 170], { stroke: 3, at: 0.3 });
            d.line([132, 170], [132, 200], { stroke: 2.5, at: 0.3 });
            d.line([188, 170], [188, 200], { stroke: 2.5, at: 0.3 });
            thing(d, 'bowl', { at: [160, 162], size: 10, start: 0.5 });
            chair(d, [230, 200], 28, { flip: true, at: 0.6 });
          }),
        },
        {
          question: bi('Ramesh signs this to Radha. What time is it?', 'रमेश राधा से यह संकेत करता है। कौन-सा समय है?'),
          options: [bi('Night', 'रात्रिकाल'), bi('Morning', 'प्रातःकाल'), bi('Evening', 'संध्याकाल')],
          answer: 1,
          why: bi('The time comes out in the scene itself, not by an announcement.', 'समय दृश्य में ही सामने आता है, घोषणा से नहीं।'),
          scene: picture(d => {
            ground(d, 210);
            person(d, { at: [90, 210], pose: 'say', look: 'adult', height: 110, start: 0 });
            person(d, { at: [220, 210], pose: 'walk', look: 'girl', height: 100, facing: 'left', start: 0.3 });
            bubble(d, [180, 70], 140, 32, [114, 100], { at: 0.6 });
            label(d, [180, 76], bi('So early, Radha?', 'इतनी सुबह, राधा?'), { at: 0.8, size: 14 });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: on stage', 'सही या गलत: मंच पर'),
      rounds: [
        {
          statement: bi('A scene happens in a particular place and time.', 'दृश्य एक विशेष स्थान और समय पर होता है।'),
          isTrue: true,
          why: bi('Place and time are part of every scene.', 'स्थान और समय हर दृश्य का भाग हैं।'),
        },
        {
          statement: bi('When it is not your turn, you can stop being your character.', 'जब तुम्हारी बारी न हो, तो तुम पात्र बनना छोड़ सकते हो।'),
          isTrue: false,
          why: bi('On stage you stay in character all the time, even while others act.', 'मंच पर तुम हर समय पात्र में रहते हो, दूसरे अभिनय करें तब भी।'),
        },
        {
          statement: bi('Chatting backstage can distract the actors on stage.', 'नेपथ्य में बातें मंच के कलाकारों का ध्यान भटका सकती हैं।'),
          isTrue: true,
          why: bi('Sit quietly while you wait or after your part.', 'प्रतीक्षा के समय या अपनी भूमिका के बाद शांत बैठो।'),
        },
        {
          statement: bi('An actor should announce, “This is a night scene”.', 'कलाकार को घोषणा करनी चाहिए, “यह रात का दृश्य है”।'),
          isTrue: false,
          why: bi('Show the time through actions or dialogue inside the scene.', 'समय दृश्य के अंदर कार्यों या संवाद से दिखाओ।'),
        },
        {
          statement: bi('A school bag can stand for a sack of vegetables in a scene.', 'दृश्य में स्कूल बस्ता सब्ज़ी की बोरी बन सकता है।'),
          isTrue: true,
          why: bi('This is object improvisation: one object shows another.', 'यह वस्तु का अन्य उपयोग है: एक वस्तु दूसरी दिखाती है।'),
        },
        {
          statement: bi('Costumes can show only the place, never the time period.', 'वेशभूषा केवल स्थान दिखा सकती है, काल कभी नहीं।'),
          isTrue: false,
          why: bi('Costumes, props and language also show long ago, today or the future.', 'वेशभूषा, सामग्री और भाषा अतीत, वर्तमान या भविष्य भी दिखाते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch6-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each place to the set that shows it.', 'हर स्थान को उसे दिखाने वाले सेट से मिलाओ।'),
          pairs: PLACE_SETS.map(p => ({ left: p.place, right: p.set })),
          why: bi('Set and props tell the audience where the scene is.', 'सेट और सामग्री दर्शकों को बताते हैं कि दृश्य कहाँ है।'),
        },
        {
          prompt: bi('Match each question to what it tells.', 'हर प्रश्न को उसके उत्तर के विषय से मिलाओ।'),
          pairs: [
            { left: SCENE_QUESTIONS[0], right: bi('The place', 'स्थान') },
            { left: SCENE_QUESTIONS[1], right: bi('The time', 'समय') },
            { left: SCENE_QUESTIONS[2], right: bi('The characters', 'पात्र') },
          ],
          why: bi('A good scene answers where, when and who.', 'अच्छा दृश्य कहाँ, कब और कौन का उत्तर देता है।'),
        },
        {
          prompt: bi('Match each stage rule to its reason.', 'हर मंच नियम को उसके कारण से मिलाओ।'),
          pairs: [
            { left: STAGE_DOS[0], right: bi('The last row can see you', 'अंतिम पंक्ति तुम्हें देख सके') },
            { left: STAGE_DONTS[1], right: bi('So no one is distracted', 'ताकि किसी का ध्यान न भटके') },
            { left: STAGE_DONTS[2], right: bi('So every actor is seen', 'ताकि हर कलाकार दिखे') },
          ],
          why: bi('Stage etiquette makes the show pleasant for all.', 'मंच शिष्टाचार प्रस्तुति को सबके लिए सुखद बनाता है।'),
        },
        {
          prompt: bi('Match each action to the time of day it shows.', 'हर कार्य को उसके दिखाए दिन के समय से मिलाओ।'),
          pairs: [
            { left: bi('Rushing breakfast before school', 'विद्यालय से पहले जल्दी नाश्ता'), right: TIMES_OF_DAY[0] },
            { left: bi('Coming home as the sun sets', 'सूरज ढलते घर लौटना'), right: TIMES_OF_DAY[1] },
            { left: bi('Yawning and going to bed', 'जम्हाई लेकर सोने जाना'), right: TIMES_OF_DAY[2] },
          ],
          why: bi('Actions inside the scene show the time of day.', 'दृश्य के अंदर के कार्य दिन का समय दिखाते हैं।'),
        },
        {
          prompt: bi('Match each costume clue to its time period.', 'हर वेशभूषा संकेत को उसके काल से मिलाओ।'),
          pairs: [
            { left: bi('A king’s crown', 'राजा का मुकुट'), right: TIME_PERIODS[0] },
            { left: bi('A school bag', 'स्कूल बस्ता'), right: TIME_PERIODS[1] },
            { left: bi('A space helmet', 'अंतरिक्ष हेलमेट'), right: TIME_PERIODS[2] },
          ],
          why: bi('Costumes and props help the audience know the time period.', 'वेशभूषा और सामग्री दर्शकों को काल बताती हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch6-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the Guess Where activity in order.', '‘सोचो—कहाँ?’ गतिविधि को क्रम में लगाओ।'),
          items: [
            bi('Make groups of 6 or 7', '6 या 7 के समूह बनाओ'),
            bi('Get a secret place', 'एक गुप्त स्थान पाओ'),
            bi('Act out the place', 'स्थान का अभिनय करो'),
            bi('Others guess the place', 'दूसरे स्थान का अनुमान लगाएँ'),
          ],
          why: bi('Groups get a secret place, act it, and the others guess.', 'समूहों को गुप्त स्थान मिलता है, वे अभिनय करते हैं, दूसरे अनुमान लगाते हैं।'),
        },
        {
          prompt: bi('Put the actual scene activity in order.', 'वास्तविक दृश्य गतिविधि को क्रम में लगाओ।'),
          items: [
            bi('Pick a topic', 'विषय चुनो'),
            bi('Plan the scene', 'दृश्य की योजना बनाओ'),
            bi('Practise it', 'अभ्यास करो'),
            bi('Show it to the others', 'दूसरों को दिखाओ'),
            bi('Talk about what was hard', 'कठिनाइयों पर चर्चा करो'),
          ],
          why: bi('Plan and practise before you present, then reflect.', 'प्रस्तुति से पहले योजना और अभ्यास, फिर चर्चा।'),
        },
        {
          prompt: bi('Put the times of day in order.', 'दिन के समय क्रम में लगाओ।'),
          items: [...TIMES_OF_DAY],
          why: bi('Morning comes first, then evening, then night.', 'पहले प्रातःकाल, फिर संध्याकाल, फिर रात्रिकाल।'),
        },
        {
          prompt: bi('Put the time periods in order, oldest first.', 'काल को क्रम में लगाओ, सबसे पुराना पहले।'),
          items: [...TIME_PERIODS],
          why: bi('Long ago comes before today, and the future comes last.', 'अतीत वर्तमान से पहले, और भविष्य सबसे बाद।'),
        },
        {
          prompt: bi('Put an actor’s turn on stage in order.', 'मंच पर कलाकार की बारी को क्रम में लगाओ।'),
          items: [
            bi('Wait quietly backstage', 'नेपथ्य में शांत प्रतीक्षा'),
            bi('Enter in character', 'भूमिका में प्रवेश'),
            bi('Act facing the audience', 'दर्शकों की ओर अभिनय'),
            bi('Exit in character', 'भूमिका में प्रस्थान'),
          ],
          why: bi('Stay in character from your entry to your exit.', 'प्रवेश से प्रस्थान तक भूमिका में रहो।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch6-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Should you do it on stage or not?', 'मंच पर यह करना चाहिए या नहीं?'),
          bins: [bi('Do', 'करो'), bi('Do not', 'मत करो')],
          items: [...STAGE_DOS.map(t => ({ text: t, bin: 0 })), ...STAGE_DONTS.map(t => ({ text: t, bin: 1 }))],
          why: bi('These six rules are stage etiquette.', 'ये छह नियम मंच शिष्टाचार हैं।'),
        },
        {
          prompt: bi('Does it belong in an office or a park?', 'यह कार्यालय का है या उद्यान का?'),
          bins: [bi('Office', 'कार्यालय'), bi('Park', 'उद्यान')],
          items: [
            { text: bi('Files and papers', 'फ़ाइलें और काग़ज़'), bin: 0 },
            { text: bi('A laptop on a table', 'मेज़ पर लैपटॉप'), bin: 0 },
            { text: bi('Formal clothes', 'औपचारिक कपड़े'), bin: 0 },
            { text: bi('Trees and a bench', 'पेड़ और बेंच'), bin: 1 },
            { text: bi('Casual clothes', 'आरामदायक कपड़े'), bin: 1 },
            { text: bi('A ball to play with', 'खेलने की गेंद'), bin: 1 },
          ],
          why: bi('Props and costumes tell the audience the place.', 'सामग्री और वेशभूषा दर्शकों को स्थान बताती हैं।'),
        },
        {
          prompt: bi('Does it show morning or night?', 'यह प्रातःकाल दिखाता है या रात्रिकाल?'),
          bins: [TIMES_OF_DAY[0], TIMES_OF_DAY[2]],
          items: [
            { text: bi('Eating breakfast', 'नाश्ता करना'), bin: 0 },
            { text: bi('Packing a school bag', 'स्कूल बस्ता तैयार करना'), bin: 0 },
            { text: bi('The sun rising', 'सूरज उगना'), bin: 0 },
            { text: bi('Yawning in bed', 'बिस्तर में जम्हाई'), bin: 1 },
            { text: bi('The moon and stars', 'चाँद और तारे'), bin: 1 },
            { text: bi('Switching off the light', 'बत्ती बुझाना'), bin: 1 },
          ],
          why: bi('Actions in a scene show the time of day.', 'दृश्य के कार्य दिन का समय दिखाते हैं।'),
        },
        {
          prompt: bi('Basic or advanced level of Guess Where?', '‘सोचो—कहाँ?’ का आधारभूत स्तर या विकसित?'),
          bins: [bi('Basic', 'आधारभूत'), bi('Advanced', 'विकसित')],
          items: [
            { text: bi('A railway station', 'रेलवे स्टेशन'), bin: 0 },
            { text: bi('A bus stand', 'बस स्टैंड'), bin: 0 },
            { text: bi('Using signs and words', 'संकेत और शब्दों से'), bin: 0 },
            { text: bi('A forest', 'जंगल'), bin: 1 },
            { text: bi('The ocean', 'समुद्र'), bin: 1 },
            { text: bi('No words at all', 'बिल्कुल बिना शब्दों के'), bin: 1 },
          ],
          why: bi('Advanced means unfamiliar places shown with no words.', 'विकसित का अर्थ है अपरिचित स्थान, बिना शब्दों के।'),
        },
        {
          prompt: bi('Does it show what a character looks like, or what she is like inside?', 'यह पात्र का रूप दिखाता है या उसका स्वभाव?'),
          bins: [bi('Looks', 'रूप'), bi('Nature', 'स्वभाव')],
          items: [
            { text: bi('Her costume', 'उसकी वेशभूषा'), bin: 0 },
            { text: bi('The bag she carries', 'उसका थैला'), bin: 0 },
            { text: bi('Helping a hurt dog', 'घायल कुत्ते की मदद'), bin: 1 },
            { text: bi('Neighbours praising her', 'पड़ोसियों की प्रशंसा'), bin: 1 },
          ],
          why: bi('Costume shows the look. Actions and others’ words show the nature.', 'वेशभूषा रूप दिखाती है। कार्य और दूसरों की बातें स्वभाव।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch6-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The basic rules of behaviour on stage are called stage ___.', 'मंच पर व्यवहार के मूल नियम मंच ___ कहलाते हैं।'),
          options: [bi('lights', 'प्रकाश'), bi('etiquette', 'शिष्टाचार'), bi('curtains', 'परदे')],
          answer: 1,
          why: bi('Stage etiquette makes the show pleasant for actors and audience.', 'मंच शिष्टाचार प्रस्तुति को कलाकारों और दर्शकों के लिए सुखद बनाता है।'),
        },
        {
          sentence: bi('Using one object to show another is called object ___.', 'एक वस्तु से दूसरी दिखाना वस्तु का अन्य ___ है।'),
          options: [bi('improvisation', 'उपयोग'), bi('cleaning', 'सफ़ाई'), bi('painting', 'रंगाई')],
          answer: 0,
          why: bi('Pencils can become beans, and a bag can become a sack.', 'पेंसिलें फलियाँ और बस्ता बोरी बन सकता है।'),
        },
        {
          sentence: bi('Vidushaka is a jolly ___ from old Indian theatre.', 'विदूषक पुराने भारतीय नाटकों का एक हँसमुख ___ है।'),
          options: [bi('king', 'राजा'), bi('tiger', 'बाघ'), bi('character', 'पात्र')],
          answer: 2,
          why: bi('Vidushaka is a funny character who guides children in theatre.', 'विदूषक एक मज़ेदार पात्र है जो बच्चों को नाट्यकला में राह दिखाता है।'),
        },
        {
          sentence: bi('Do not turn your ___ to the audience.', 'दर्शकों की ओर अपनी ___ मत करो।'),
          options: [bi('face', 'आँख'), bi('back', 'पीठ'), bi('hand', 'हथेली')],
          answer: 1,
          why: bi('Face the audience, turned a little to the side.', 'दर्शकों की ओर मुँह करो, थोड़ा तिरछे।'),
        },
        {
          sentence: bi('For Guess Where, make groups of 6 or ___.', '‘सोचो—कहाँ?’ के लिए 6 या ___ के समूह बनाओ।'),
          options: [bi('2', '2'), bi('7', '7'), bi('20', '20')],
          answer: 1,
          why: bi('The book asks for groups of 6 or 7.', 'किताब 6 या 7 के समूह बताती है।'),
        },
      ],
    },
  ],
};
