/**
 * Chapter games for Class 3 Physical Education, chapter 4: Little Steps (नन्हे कदम).
 * Book: Khel Yoga, ceky104.pdf / chky104.pdf. Game ids start with `c3-physical-ch4-`.
 * Test: __tests__/chapterGames/class3/physical/ch4.test.ts.
 *
 * The games test small goals, balance, planks done safely, the flag cues, and the rules of BM 19 to BM 27.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { ball, flag, hoopTop, kid, spot, teacher, timer } from '@/lineart/gen/class3/physical/kit';
import { CH4_POSES, GOALS, HOLD_SECONDS, PLANK_SECONDS, SHUTTLE } from '@/lineart/lessons/class3/physical/ch4';

const P = CH4_POSES;

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 3,
  subject: 'physical',
  chapter: 4,
  topicId: 'class3.physical.4',
  games: [
    {
      id: 'c3-physical-ch4-quiz',
      kind: 'quiz',
      title: bi('Little steps quiz', 'नन्हे कदम: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The teacher puts the flag down in Hold your Ground. What do you do?', 'संतुलन साधना में शिक्षक झंडा नीचे करते हैं। तुम क्या करोगे?'),
          options: [bi('Stop and do my box exercise', 'रुककर बक्से का व्यायाम'), bi('Run faster', 'और तेज़ दौड़ो'), bi('Go home', 'घर जाओ')],
          answer: 0,
          why: bi('Flag down means stop: do the exercise of the box you are in.', 'झंडा नीचे मतलब रुको: जिस बक्से में हो, उसका व्यायाम करो।'),
          scene: picture(d => {
            ground(d);
            teacher(d, 100, 'down', { height: 120 });
            front(d, { at: [230, 196], pose: 'oneLeg', height: 120, start: 0.5 });
          }),
        },
        {
          question: bi('In Chor-Police, the guard turns round. What must the thieves do?', 'चोर-पुलिस में पहरेदार मुड़ता है। चोरों को क्या करना है?'),
          options: [bi('Freeze like statues', 'मूर्ति की तरह जम जाना'), bi('Run to the object', 'वस्तु की ओर दौड़ना'), bi('Sit down and talk', 'बैठकर बातें करना')],
          answer: 0,
          why: bi('Anyone the guard sees moving is out.', 'जो हिलता दिखे, वह बाहर हो जाता है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 70, P.statueA, { height: 100 });
            kid(d, 130, P.statueB, { height: 100, look: 'girl' });
            ball(d, [200, 188], 8);
            kid(d, 262, P.stand, { height: 110, facing: 'left' });
          }),
        },
        {
          question: bi('How many players can stand in one hoop in Find the House?', 'घर में प्रवेश में एक हूप में कितने खिलाड़ी आ सकते हैं?'),
          options: [bi('One', 'एक'), bi('Three', 'तीन'), bi('As many as like', 'जितने चाहें')],
          answer: 0,
          why: bi('One player per hoop, so a player with no hoop is out.', 'एक हूप में एक खिलाड़ी, इसलिए बिना हूप वाला बाहर।'),
          scene: picture(d => {
            d.circle([160, 125], 90, { stroke: 2.5 });
            ([[130, 95], [190, 95], [130, 155], [190, 155]] as const).forEach(p => {
              hoopTop(d, [p[0], p[1]]);
              spot(d, [p[0], p[1]], 'A', { r: 7 });
            });
          }),
        },
        {
          question: bi('Starting planks, what is the easy way?', 'प्लैंक शुरू करते समय आसान तरीका क्या है?'),
          options: [bi('Knees on the mat', 'घुटने चटाई पर'), bi('One hand only', 'केवल एक हाथ'), bi('Hold for 5 minutes', '5 मिनट तक रुको')],
          answer: 0,
          why: bi(`Start on the knees for ${PLANK_SECONDS.start} seconds, then build up.`, `घुटनों पर ${PLANK_SECONDS.start} सेकंड से शुरू करो, फिर बढ़ाओ।`),
          scene: picture(d => {
            d.rect([60, 170], [260, 175], { role: 'accent', fill: 'accent', fillOpacity: 0.25, stroke: 2 });
            d.circle([78, 132], 10, { stroke: 3 });
            d.path([[96, 140], [148, 152], [182, 167], [210, 154]], { stroke: 3.5 });
            d.path([[96, 140], [96, 167], [70, 167]], { stroke: 3.5, role: 'primary' });
          }),
        },
        {
          question: bi('In Shuttle Run, how does player 1 move to the far hoop?', 'शटल रन में खिलाड़ी 1 दूर वाले हूप तक कैसे जाता है?'),
          options: [bi('Skips like a horse', 'घोड़े की तरह उछलकर'), bi('Crawls slowly', 'धीरे रेंगकर'), bi('Rolls on the ground', 'ज़मीन पर लुढ़ककर')],
          answer: 0,
          why: bi('The book asks for a horse-like skip there and back.', 'किताब में आते-जाते घोड़े जैसी उछाल है।'),
          scene: picture(d => {
            ground(d);
            flag(d, [30, 70], 'up');
            kid(d, 160, P.run, { height: 120 });
          }),
        },
        {
          question: bi('You held a stick for 4 seconds yesterday. What is a good goal today?', 'कल तुमने छड़ी 4 सेकंड संभाली। आज का अच्छा लक्ष्य क्या है?'),
          options: [bi('5 seconds', '5 सेकंड'), bi('1 hour', '1 घंटा'), bi('0 seconds', '0 सेकंड')],
          answer: 0,
          why: bi('A good goal is a little more than last time.', 'अच्छा लक्ष्य पिछली बार से थोड़ा ज़्यादा होता है।'),
          scene: picture(d => {
            timer(d, [160, 110], 50, 5);
          }),
        },
      ],
    },
    {
      id: 'c3-physical-ch4-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        {
          prompt: bi('Reaching a goal: put it in order.', 'लक्ष्य पाना: क्रम में लगाओ।'),
          items: [bi('Pick a small goal', 'एक छोटा लक्ष्य चुनो'), bi('Try it', 'कोशिश करो'), bi('Note your time', 'अपना समय लिखो'), bi('Try to beat it next time', 'अगली बार उसे सुधारो')],
          why: bi('Little steps: choose, try, note, improve.', 'नन्हे कदम: चुनो, करो, लिखो, सुधारो।'),
        },
        {
          prompt: bi('Planks: put the steps in order.', 'प्लैंक: चरणों को क्रम में लगाओ।'),
          items: [bi('Lie on your tummy', 'पेट के बल लेटो'), bi('Lift up on your elbows', 'कोहनियों पर उठो'), bi('Rest on your toes', 'पंजों पर टिको'), bi('Hold with a straight body', 'सीधे शरीर से रुको')],
          why: bi('Lie down, push up on the elbows, lift onto the toes, hold straight.', 'लेटो, कोहनियों पर उठो, पंजों पर टिको, सीधे रुको।'),
        },
        {
          prompt: bi('Hold your Ground: put it in order.', 'संतुलन साधना: क्रम में लगाओ।'),
          items: [bi('Draw four boxes', 'चार बक्से बनाओ'), bi('Flag up: move around', 'झंडा ऊपर: घूमो'), bi('Flag down: stop in a box', 'झंडा नीचे: बक्से में रुको'), bi(`Hold for ${HOLD_SECONDS}+ seconds`, `${HOLD_SECONDS}+ सेकंड थामो`)],
          why: bi('Set up, move, stop at the flag, then hold the exercise.', 'तैयारी, घूमना, झंडे पर रुकना, फिर व्यायाम थामना।'),
        },
        {
          prompt: bi('Find the House: put it in order.', 'घर में प्रवेश: क्रम में लगाओ।'),
          items: [bi('Put hoops in a big circle', 'बड़े घेरे में हूप रखो'), bi('Flag up: run round', 'झंडा ऊपर: चारों ओर दौड़ो'), bi('Flag down: jump in a hoop', 'झंडा नीचे: हूप में कूदो'), bi('Take one hoop away', 'एक हूप हटाओ')],
          why: bi('Each round ends with one hoop fewer.', 'हर दौर के बाद एक हूप कम होता है।'),
        },
        {
          prompt: bi('Shuttle Run: put one turn in order.', 'शटल रन: एक बारी को क्रम में लगाओ।'),
          items: [bi('Skip to the far hoop', 'दूर वाले हूप तक उछलो'), bi('Pick up one ball', 'एक गेंद उठाओ'), bi('Skip back', 'उछलते हुए लौटो'), bi("Drop it in your team's hoop", 'अपने दल के हूप में डालो'), bi('Next player goes', 'अगला खिलाड़ी जाता है')],
          why: bi('One ball per turn, and the next player waits for the drop.', 'हर बारी में एक गेंद, और अगला खिलाड़ी गेंद गिरने तक रुकता है।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: little steps', 'सही या गलत: नन्हे कदम'),
      rounds: [
        { statement: bi('Everyone must have the same goal.', 'सबका लक्ष्य एक जैसा होना चाहिए।'), isTrue: false, why: bi('Each child has their own goal; compare with yourself.', 'हर बच्चे का अपना लक्ष्य है; खुद से तुलना करो।') },
        { statement: bi(`Balancing on one leg for ${GOALS.oneLegMin} to ${GOALS.oneLegMax} seconds is a goal in this chapter.`, `एक पैर पर ${GOALS.oneLegMin} से ${GOALS.oneLegMax} सेकंड संतुलन इस अध्याय का एक लक्ष्य है।`), isTrue: true, why: bi('The chapter starts with goals like this one.', 'अध्याय ऐसे ही लक्ष्यों से शुरू होता है।') },
        { statement: bi('In a plank, your body is straight like a plank of wood.', 'प्लैंक में शरीर लकड़ी के तख्ते की तरह सीधा रहता है।'), isTrue: true, why: bi('Head, back and heels make one straight line.', 'सिर, पीठ और एड़ियाँ एक सीधी रेखा में।') },
        { statement: bi('Keep holding a plank even when it hurts.', 'दर्द हो तब भी प्लैंक करते रहो।'), isTrue: false, why: bi('Stop and rest if anything hurts.', 'कहीं दर्द हो तो रुककर आराम करो।') },
        { statement: bi('In Keep on Moving, the ring may touch the middle player.', 'चलते रहो में घेरा बीच वाले को छू सकता है।'), isTrue: false, why: bi('The ring must move without touching the middle player.', 'घेरे को बीच वाले को छुए बिना चलना है।') },
        { statement: bi('In Dodging, each runner who reaches the finish scores a point.', 'चकमा खेल में समाप्ति तक पहुँचने वाला हर धावक एक अंक लाता है।'), isTrue: true, why: bi('The team score is the number of runners who get through.', 'दल के अंक = पार पहुँचे धावकों की संख्या।') },
        { statement: bi('In Vaccine Vijayate, the group that takes more time wins.', 'वैक्सीन विजयते में ज़्यादा समय लेने वाला समूह जीतता है।'), isTrue: false, why: bi('The faster group, with less time, wins.', 'कम समय लेने वाला, तेज़ समूह जीतता है।') },
      ],
    },
    {
      id: 'c3-physical-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each game with what you need.', 'हर खेल को उसके सामान से मिलाओ।'),
          pairs: [
            { left: bi('Balancing the Stick', 'छड़ी को संतुलित करना'), right: bi('A stick', 'एक छड़ी') },
            { left: bi('Planks', 'प्लैंक'), right: bi('A mat', 'चटाई') },
            { left: bi('Find the House', 'घर में प्रवेश'), right: bi('Hoops', 'हूप') },
            { left: bi('Vaccine Vijayate', 'वैक्सीन विजयते'), right: bi('Name tags', 'नाम के कार्ड') },
          ],
          why: bi('Each game lists its things in the book.', 'किताब में हर खेल का सामान लिखा है।'),
        },
        {
          prompt: bi('Match each flag sign with what to do.', 'हर झंडा संकेत को काम से मिलाओ।'),
          pairs: [
            { left: bi('Hold your Ground: flag up', 'संतुलन साधना: झंडा ऊपर'), right: bi('Move round the boxes', 'बक्सों के चारों ओर घूमो') },
            { left: bi('Hold your Ground: flag down', 'संतुलन साधना: झंडा नीचे'), right: bi('Do the box exercise', 'बक्से का व्यायाम') },
            { left: bi('Find the House: flag down', 'घर में प्रवेश: झंडा नीचे'), right: bi('Jump into a hoop', 'हूप में कूदो') },
          ],
          why: bi('The flag shows the start and stop signs that the book gives with music or a whistle.', 'किताब में संगीत या सीटी से दिए संकेत झंडा दिखाता है।'),
        },
        {
          prompt: bi('Match each player with the job.', 'हर खिलाड़ी को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Police guard', 'पुलिस पहरेदार'), right: bi('Turns and looks', 'मुड़कर देखता है') },
            { left: bi('Thieves', 'चोर'), right: bi('Creep and freeze', 'खिसको और जमो') },
            { left: bi('Chasers', 'पकड़ने वाले'), right: bi('Wait on the centre line', 'केंद्र रेखा पर') },
            { left: bi('Runners', 'धावक'), right: bi('Dodge to the finish', 'चकमा देकर समाप्ति तक') },
          ],
          why: bi('Each game has players with different jobs.', 'हर खेल में खिलाड़ियों के अलग-अलग काम हैं।'),
        },
        {
          prompt: bi('Match each goal with its time.', 'हर लक्ष्य को उसके समय से मिलाओ।'),
          pairs: [
            { left: bi('Plank', 'प्लैंक'), right: bi(`${GOALS.plank} seconds`, `${GOALS.plank} सेकंड`) },
            { left: bi('One-leg balance', 'एक पैर पर संतुलन'), right: bi(`${GOALS.oneLegMin} to ${GOALS.oneLegMax} seconds`, `${GOALS.oneLegMin} से ${GOALS.oneLegMax} सेकंड`) },
            { left: bi('Skipping', 'रस्सी कूद'), right: bi('1 minute', '1 मिनट') },
          ],
          why: bi('These are the example goals in the chapter.', 'ये अध्याय के उदाहरण लक्ष्य हैं।'),
        },
        {
          prompt: bi('Match each disease tag with its vaccine tag.', 'हर रोग कार्ड को उसके टीके के कार्ड से मिलाओ।'),
          pairs: [
            { left: bi('Polio', 'पोलियो'), right: bi('Polio drops', 'पोलियो ड्रॉप्स') },
            { left: bi('Measles', 'खसरा'), right: bi('Measles vaccine', 'खसरे का टीका') },
            { left: bi('Disease group', 'रोग समूह'), right: bi('Is chased first', 'पहले पकड़ा जाता है') },
          ],
          why: bi('Each Vaccine player chases the matching Disease player.', 'हर टीका खिलाड़ी अपने मेल वाले रोग खिलाड़ी को पकड़ता है।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch4-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      rounds: [
        {
          prompt: bi('Is it a balance game or a running game?', 'यह संतुलन का खेल है या दौड़ का?'),
          bins: [bi('Balance', 'संतुलन'), bi('Running', 'दौड़')],
          items: [
            { text: bi('Balancing the Stick', 'छड़ी को संतुलित करना'), bin: 0 },
            { text: bi('Hold your Ground', 'संतुलन साधना'), bin: 0 },
            { text: bi('Planks', 'प्लैंक'), bin: 0 },
            { text: bi('Shuttle Run', 'शटल रन'), bin: 1 },
            { text: bi('Dodging', 'चकमा'), bin: 1 },
            { text: bi('Vaccine Vijayate', 'वैक्सीन विजयते'), bin: 1 },
          ],
          why: bi('Some games hold still; others need quick feet.', 'कुछ खेलों में स्थिर रहना है; कुछ में तेज़ कदम।'),
        },
        {
          prompt: bi('Is it a good goal habit or not?', 'यह लक्ष्य की अच्छी आदत है या नहीं?'),
          bins: [bi('Good habit', 'अच्छी आदत'), bi('Not good', 'अच्छी नहीं')],
          items: [
            { text: bi('Write down your time', 'अपना समय लिखो'), bin: 0 },
            { text: bi('Try a little more', 'थोड़ा और कोशिश'), bin: 0 },
            { text: bi('Cheer a friend on', 'मित्र का हौसला बढ़ाओ'), bin: 0 },
            { text: bi('Give up after one try', 'एक बार में हार मानो'), bin: 1 },
            { text: bi('Laugh at a slow friend', 'धीमे मित्र पर हँसो'), bin: 1 },
            { text: bi('Keep going when it hurts', 'दर्द में भी करते रहो'), bin: 1 },
          ],
          why: bi('Little steps, kind words and safe rest help everyone grow.', 'नन्हे कदम, अच्छे शब्द और सुरक्षित आराम से सब बढ़ते हैं।'),
        },
        {
          prompt: bi('Flag up or flag down?', 'झंडा ऊपर या नीचे?'),
          bins: [bi('Flag up', 'झंडा ऊपर'), bi('Flag down', 'झंडा नीचे')],
          items: [
            { text: bi('Start running round', 'घूमना शुरू'), bin: 0 },
            { text: bi('Shuttle Run starts', 'शटल रन शुरू'), bin: 0 },
            { text: bi('Chase begins', 'पीछा शुरू'), bin: 0 },
            { text: bi('Jump into a hoop', 'हूप में कूदो'), bin: 1 },
            { text: bi('Stop in a box', 'बक्से में रुको'), bin: 1 },
          ],
          why: bi('Up means go; down means stop.', 'ऊपर मतलब चलो; नीचे मतलब रुको।'),
        },
        {
          prompt: bi('Safe plank or not safe?', 'सुरक्षित प्लैंक या नहीं?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'सुरक्षित नहीं')],
          items: [
            { text: bi('Use a mat', 'चटाई पर करो'), bin: 0 },
            { text: bi('Start on your knees', 'घुटनों से शुरू'), bin: 0 },
            { text: bi('Stop if it hurts', 'दर्द हो तो रुको'), bin: 0 },
            { text: bi('Hold your breath', 'साँस रोके रखो'), bin: 1 },
            { text: bi('Do it on stones', 'पत्थरों पर करो'), bin: 1 },
            { text: bi('Hold for ages at first', 'पहली बार बहुत देर'), bin: 1 },
          ],
          why: bi('A soft mat, an easy start and rest keep planks safe.', 'नरम चटाई, आसान शुरुआत और आराम से प्लैंक सुरक्षित है।'),
        },
        {
          prompt: bi('Is it fair play or not fair?', 'यह ईमानदार खेल है या नहीं?'),
          bins: [bi('Fair', 'ईमानदारी'), bi('Not fair', 'बेईमानी')],
          items: [
            { text: bi('Go out when seen moving', 'हिलते दिखे तो बाहर जाओ'), bin: 0 },
            { text: bi('Wait for the drop', 'गेंद गिरने का इंतज़ार'), bin: 0 },
            { text: bi('Swap roles after a turn', 'बारी के बाद भूमिका बदलो'), bin: 0 },
            { text: bi('Take two balls at once', 'एक साथ दो गेंदें लो'), bin: 1 },
            { text: bi('Push a player out of a hoop', 'हूप से धक्का देकर निकालो'), bin: 1 },
            { text: bi('Peek before the flag', 'झंडे से पहले चल पड़ो'), bin: 1 },
          ],
          why: bi('Fair players follow the rules and the flag.', 'ईमानदार खिलाड़ी नियम और झंडा मानते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('In Balancing the Stick, the stick stands on your ___.', 'छड़ी को संतुलित करना में छड़ी तुम्हारी ___ पर खड़ी होती है।'), options: [bi('palm', 'हथेली'), bi('head', 'सिर'), bi('foot', 'पैर')], answer: 0, why: bi('Keep the stick upright on an open palm.', 'खुली हथेली पर छड़ी सीधी रखो।') },
        { sentence: bi('In Keep on Moving, groups have ___ players.', 'चलते रहो में समूह में ___ खिलाड़ी होते हैं।'), options: [bi('4', '4'), bi('2', '2'), bi('10', '10')], answer: 0, why: bi('Three in the ring and one in the middle.', 'तीन घेरे में और एक बीच में।') },
        { sentence: bi(`In Hold your Ground, hold the exercise for more than ___ seconds.`, `संतुलन साधना में व्यायाम ___ सेकंड से ज़्यादा थामो।`), options: [bi(String(HOLD_SECONDS), String(HOLD_SECONDS)), bi('100', '100'), bi('1', '1')], answer: 0, why: bi('Holding more than 10 seconds takes you to the next round.', '10 सेकंड से ज़्यादा थामने पर अगला दौर।') },
        { sentence: bi('In a plank, you rest on your elbows and your ___.', 'प्लैंक में कोहनियों और ___ पर टिकते हो।'), options: [bi('toes', 'पंजों'), bi('head', 'सिर'), bi('back', 'पीठ')], answer: 0, why: bi('Elbows in front, toes behind, body straight.', 'आगे कोहनियाँ, पीछे पंजे, शरीर सीधा।') },
        { sentence: bi(`In Shuttle Run, each far hoop holds ___ balls.`, `शटल रन में दूर वाले हर हूप में ___ गेंदें होती हैं।`), options: [bi(String(SHUTTLE.balls), String(SHUTTLE.balls)), bi('1', '1'), bi('9', '9')], answer: 0, why: bi('One ball for each of the four players.', 'चार खिलाड़ियों में हर एक के लिए एक गेंद।') },
        { sentence: bi('Vaccines help keep us ___ from some diseases.', 'टीके हमें कुछ बीमारियों से ___ रखने में मदद करते हैं।'), options: [bi('safe', 'सुरक्षित'), bi('sleepy', 'सुस्त'), bi('hungry', 'भूखा')], answer: 0, why: bi('That is why we get vaccines on time.', 'इसीलिए हम समय पर टीके लगवाते हैं।') },
      ],
    },
  ],
};
