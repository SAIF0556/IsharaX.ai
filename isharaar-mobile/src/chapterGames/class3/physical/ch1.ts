/**
 * Chapter games for Class 3 Physical Education, chapter 1: Throwing and Catching (फेंकना व लपकना).
 * Book: Khel Yoga, ceky101.pdf / chky101.pdf. Game ids start with `c3-physical-ch1-`.
 * Test: __tests__/chapterGames/class3/physical/ch1.test.ts.
 *
 * The games test the steps of throwing and catching, the rules of the six book games (BM 1 to BM 6), safe play
 * and fair play. The book's whistle is the teacher's flag here too: up = start, down = stop.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { ball, court, jointOf, kid, label, side, target, teacher, wallFront } from '@/lineart/gen/class3/physical/kit';
import { CATCH_STEPS, CH1_POSES, CONES, PICK_UP, THROW_STEPS } from '@/lineart/lessons/class3/physical/ch1';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 3,
  subject: 'physical',
  chapter: 1,
  topicId: 'class3.physical.1',
  games: [
    {
      id: 'c3-physical-ch1-quiz',
      kind: 'quiz',
      title: bi('Throw and catch quiz', 'फेंको और लपको: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which body parts do we use to throw?', 'फेंकने के लिए हम शरीर के किन भागों का उपयोग करते हैं?'),
          options: [bi('Arms, shoulders and torso', 'बाँहें, कंधे और धड़'), bi('Only the feet', 'केवल पैर'), bi('Only the head', 'केवल सिर')],
          answer: 0,
          why: bi('The arms, the shoulders and the middle of the body work together to throw.', 'बाँहें, कंधे और शरीर का बीच का भाग मिलकर फेंकते हैं।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 196], pose: 'armsOut', height: 140 });
          }),
        },
        {
          question: bi('How do you hold the ball before you throw?', 'फेंकने से पहले गेंद कैसे पकड़ते हो?'),
          options: [bi('Tight, with fingers spread', 'मज़बूती से, अँगुलियाँ फैलाकर'), bi('Loose, with one finger', 'ढीला, एक अँगुली से'), bi('Between your feet', 'पैरों के बीच')],
          answer: 0,
          why: bi('Spread fingers hold the ball firmly, so it goes where you aim.', 'फैली अँगुलियों से गेंद मज़बूती से पकड़ में रहती है।'),
          scene: picture(d => {
            ground(d);
            const pose = side(CH1_POSES.grip);
            kid(d, 140, CH1_POSES.grip, { height: 130 });
            const hand = jointOf(pose, [140, 196], 130, 'hand');
            ball(d, [hand[0] + 6, hand[1] - 4], 9, { at: 0.6 });
          }),
        },
        {
          question: bi('How are your knees when you get ready to catch?', 'लपकने के लिए तैयार होते समय घुटने कैसे होते हैं?'),
          options: [bi('A little bent', 'थोड़े मुड़े हुए'), bi('Stiff and straight', 'एकदम सीधे और कड़े'), bi('On the ground', 'ज़मीन पर टिके')],
          answer: 0,
          why: bi('Bent knees keep you ready to move, as if you are about to jump.', 'मुड़े घुटनों से तुम हिलने को तैयार रहते हो, जैसे कूदने वाले हो।'),
          scene: picture(d => {
            ground(d);
            kid(d, 150, CH1_POSES.ready, { height: 130 });
          }),
        },
        {
          question: bi('Where do you catch the ball?', 'गेंद कहाँ लपकते हो?'),
          options: [bi('In front of your eyes', 'आँखों के सामने'), bi('Behind your back', 'पीठ के पीछे'), bi('Under your feet', 'पैरों के नीचे')],
          answer: 0,
          why: bi('The book says to catch the ball softly at eye level.', 'किताब कहती है: गेंद आँखों के सामने नरम हाथों से लपको।'),
          scene: picture(d => {
            ground(d);
            const pose = side(CH1_POSES.eye);
            kid(d, 140, CH1_POSES.eye, { height: 130 });
            const hand = jointOf(pose, [140, 196], 130, 'hand');
            ball(d, [hand[0] + 4, hand[1] - 6], 9, { at: 0.6 });
          }),
        },
        {
          question: bi('Which ball is best for these games?', 'इन खेलों के लिए कौन-सी गेंद सबसे अच्छी है?'),
          options: [bi('A soft ball', 'नरम गेंद'), bi('A stone', 'पत्थर'), bi('A heavy iron ball', 'भारी लोहे का गोला')],
          answer: 0,
          why: bi('A soft ball does not hurt if it hits someone.', 'नरम गेंद किसी को लगे तो चोट नहीं लगती।'),
          scene: picture(d => {
            ball(d, [160, 110], 40);
          }),
        },
        {
          question: bi('The teacher holds the flag up. What does it mean?', 'शिक्षक झंडा ऊपर उठाते हैं। इसका मतलब क्या है?'),
          options: [bi('Start', 'शुरू करो'), bi('Stop', 'रुको'), bi('Go home', 'घर जाओ')],
          answer: 0,
          why: bi('In these games, flag up means start and flag down means stop.', 'इन खेलों में झंडा ऊपर मतलब शुरू, झंडा नीचे मतलब रुको।'),
          scene: picture(d => {
            ground(d);
            teacher(d, 150, 'up', { height: 130 });
          }),
        },
        {
          question: bi('In Hit the Target, what do you aim at?', 'लक्ष्य भेदन में किस पर निशाना लगाते हो?'),
          options: [bi('A circle on the wall', 'दीवार पर बना गोला'), bi('The cones', 'शंकु'), bi('Your partner', 'अपना साथी')],
          answer: 0,
          why: bi('A circle is drawn on the wall. Each hit inside it counts.', 'दीवार पर गोला बनाते हैं। उसके अंदर लगी हर गेंद गिनी जाती है।'),
          scene: picture(d => {
            wallFront(d, [60, 30], [260, 170]);
            target(d, [160, 100], 34, { at: 0.5 });
          }),
        },
        {
          question: bi(`Team A has ${PICK_UP.endA} paper balls on its side and Team B has ${PICK_UP.endB}. Who wins?`, `दल A के भाग में ${PICK_UP.endA} और दल B के भाग में ${PICK_UP.endB} कागज़ की गेंदें हैं। कौन जीता?`),
          options: [bi('Team A', 'दल A'), bi('Team B', 'दल B'), bi('Nobody', 'कोई नहीं')],
          answer: PICK_UP.endA < PICK_UP.endB ? 0 : 1,
          why: bi('In Pick Up and Throw, the team with fewer balls on its side wins.', 'उठाओ और फेंको में जिस दल के भाग में कम गेंदें हों, वह जीतता है।'),
          scene: picture(d => {
            court(d, [30, 60], [290, 190], { centre: 'v' });
            label(d, [95, 46], `A: ${PICK_UP.endA}`, { size: 18 });
            label(d, [225, 46], `B: ${PICK_UP.endB}`, { size: 18 });
            for (let i = 0; i < PICK_UP.endA; i++) {
              ball(d, [64 + i * 30, 125], 8, { at: 0.3 + i * 0.1 });
            }
            for (let i = 0; i < PICK_UP.endB; i++) {
              ball(d, [186 + (i % 4) * 28, 110 + Math.floor(i / 4) * 36], 8, { at: 0.5 + i * 0.1 });
            }
          }),
        },
      ],
    },
    {
      id: 'c3-physical-ch1-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        {
          prompt: bi('Throwing: what comes first?', 'फेंकना: पहले क्या आता है?'),
          items: [...THROW_STEPS],
          why: bi('Hold, swing back, step forward, then throw.', 'पकड़ो, पीछे ले जाओ, कदम आगे बढ़ाओ, फिर फेंको।'),
        },
        {
          prompt: bi('Catching: what comes first?', 'लपकना: पहले क्या आता है?'),
          items: [...CATCH_STEPS],
          why: bi('Get ready, cup the palms, catch, then pull the ball in.', 'तैयार हो, हथेलियाँ प्याले जैसी, लपको, फिर गेंद अंदर खींचो।'),
        },
        {
          prompt: bi('Relay Catching: put the turn in order.', 'रिले कैचिंग: बारी को क्रम में लगाओ।'),
          items: [bi('Leader throws to player 1', 'प्रतिनिधि खिलाड़ी 1 को फेंकता है'), bi('Player 1 catches', 'खिलाड़ी 1 लपकता है'), bi('Player 1 throws it back', 'खिलाड़ी 1 वापस फेंकता है'), bi('Player 1 runs to the end', 'खिलाड़ी 1 अंत में दौड़ता है')],
          why: bi('Catch, throw back, then run to the end so the next player can play.', 'लपको, वापस फेंको, फिर अंत में जाओ ताकि अगला खेल सके।'),
        },
        {
          prompt: bi('Pick Up and Throw: put the game in order.', 'उठाओ और फेंको: खेल को क्रम में लगाओ।'),
          items: [bi('Make paper balls', 'कागज़ की गेंदें बनाओ'), bi('Put the same number in each half', 'हर भाग में बराबर रखो'), bi('Flag up: throw them across', 'झंडा ऊपर: दूसरी ओर फेंको'), bi('Flag down: count the balls', 'झंडा नीचे: गेंदें गिनो')],
          why: bi('First set up the balls, then play, then count when the flag goes down.', 'पहले गेंदें रखो, फिर खेलो, झंडा नीचे होने पर गिनो।'),
        },
        {
          prompt: bi('A games period: what comes first?', 'खेल का पीरियड: पहले क्या आता है?'),
          items: [bi('Warm up', 'वार्म-अप'), bi('Play the game', 'खेल खेलो'), bi('Cool down', 'शरीर को शांत करो'), bi('Sit in a circle and share', 'घेरे में बैठकर बातें करो')],
          why: bi('A warm-up comes first and the circle time comes last.', 'वार्म-अप सबसे पहले और घेरे में बातचीत सबसे बाद में होती है।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: the game rules', 'सही या गलत: खेल के नियम'),
      rounds: [
        { statement: bi('In Pick Up and Throw, the team with more balls on its side wins.', 'उठाओ और फेंको में ज़्यादा गेंदों वाला दल जीतता है।'), isTrue: false, why: bi('It is the other way: fewer balls on your side wins.', 'उल्टा है: अपने भाग में कम गेंदें हों तो जीत होती है।') },
        { statement: bi('In Hit the Target, you may step over the throwing line.', 'लक्ष्य भेदन में फेंकने की रेखा पार कर सकते हैं।'), isTrue: false, why: bi('You must stay behind the line every time you throw.', 'हर बार फेंकते समय रेखा के पीछे रहना है।') },
        { statement: bi('In Knock the Cones, the cones stand in the middle.', 'शंकु दस्तक में शंकु बीच में रखे जाते हैं।'), isTrue: true, why: bi('The cones go in the middle. The two teams stand the same distance from them.', 'शंकु बीच में रखते हैं। दोनों दल उनसे बराबर दूरी पर खड़े होते हैं।') },
        { statement: bi('In Relay Catching, the leader stands facing the team.', 'रिले कैचिंग में प्रतिनिधि दल की ओर मुँह करके खड़ा होता है।'), isTrue: true, why: bi('The leader stands a little away and throws to each player in turn.', 'प्रतिनिधि कुछ दूर खड़ा होकर हर खिलाड़ी को बारी-बारी फेंकता है।') },
        { statement: bi('Soft balls are best for throwing and catching games.', 'फेंकने और लपकने के खेलों के लिए नरम गेंद सबसे अच्छी है।'), isTrue: true, why: bi('A soft ball is safe. It does not hurt anyone.', 'नरम गेंद सुरक्षित है। इससे किसी को चोट नहीं लगती।') },
        { statement: bi('If you get hurt, keep playing and tell nobody.', 'चोट लगे तो खेलते रहो और किसी को मत बताओ।'), isTrue: false, why: bi('Stop at once and show your teacher where it hurts.', 'तुरंत रुको और शिक्षक को दिखाओ कि दर्द कहाँ है।') },
        { statement: bi('In Ball on the Wall, you catch the ball when it comes back off the wall.', 'दीवार पर प्रहार में गेंद दीवार से लौटने पर लपकते हैं।'), isTrue: true, why: bi('You throw at the wall and catch the ball on its way back.', 'गेंद दीवार पर फेंकते हैं और लौटते समय लपकते हैं।') },
      ],
    },
    {
      id: 'c3-physical-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each game with what you aim at.', 'हर खेल को उसके निशाने से मिलाओ।'),
          pairs: [
            { left: bi('Hit the Target', 'लक्ष्य भेदन'), right: bi('A circle on the wall', 'दीवार पर गोला') },
            { left: bi('Knock the Cones', 'शंकु दस्तक'), right: bi('Cones in the middle', 'बीच में रखे शंकु') },
            { left: bi('Pick Up and Throw', 'उठाओ और फेंको'), right: bi("The other team's half", 'दूसरे दल का भाग') },
            { left: bi('Relay Catching', 'रिले कैचिंग'), right: bi('The leader', 'प्रतिनिधि') },
          ],
          why: bi('Each game has its own target: a circle, cones, a half of the court or the leader.', 'हर खेल का अपना निशाना है: गोला, शंकु, कोर्ट का भाग या प्रतिनिधि।'),
        },
        {
          prompt: bi('Match each game with what you need.', 'हर खेल को उसके सामान से मिलाओ।'),
          pairs: [
            { left: bi('Pick Up and Throw', 'उठाओ और फेंको'), right: bi('Old newspaper', 'पुराना अखबार') },
            { left: bi('Hit the Target', 'लक्ष्य भेदन'), right: bi('Chalk and a sock ball', 'चॉक और कपड़े की गेंद') },
            { left: bi('Knock the Cones', 'शंकु दस्तक'), right: bi('Cones and soft balls', 'शंकु और नरम गेंदें') },
            { left: bi('Ball on the Wall', 'दीवार पर प्रहार'), right: bi('A wall and a tennis ball', 'दीवार और टेनिस गेंद') },
          ],
          why: bi('The book lists what each game needs before the rules.', 'किताब में हर खेल के नियमों से पहले उसका सामान लिखा है।'),
        },
        {
          prompt: bi('Match each step with the body part that does it.', 'हर चरण को शरीर के उस भाग से मिलाओ जो उसे करता है।'),
          pairs: [
            { left: bi('Hold the ball', 'गेंद पकड़ना'), right: bi('Fingers', 'अँगुलियाँ') },
            { left: bi('Step forward', 'कदम आगे बढ़ाना'), right: bi('Foot', 'पैर') },
            { left: bi('Pull the ball in', 'गेंद अंदर खींचना'), right: bi('Elbows', 'कोहनियाँ') },
            { left: bi('Watch the ball', 'गेंद को देखना'), right: bi('Eyes', 'आँखें') },
          ],
          why: bi('Every step uses one body part most: fingers grip, feet step, elbows pull, eyes watch.', 'हर चरण में एक भाग मुख्य है: अँगुलियाँ पकड़ती हैं, पैर बढ़ता है, कोहनियाँ खींचती हैं, आँखें देखती हैं।'),
        },
        {
          prompt: bi('Match each throw with how it starts.', 'हर तरह के फेंकने को उसकी शुरुआत से मिलाओ।'),
          pairs: [
            { left: bi('Underarm throw', 'नीचे से फेंकना'), right: bi('Hands start low', 'हाथ नीचे से चलते हैं') },
            { left: bi('Overhead throw', 'सिर के ऊपर से फेंकना'), right: bi('Hands start above the head', 'हाथ सिर के ऊपर से चलते हैं') },
            { left: bi('Bounce pass', 'टप्पे वाला पास'), right: bi('Ball touches the ground once', 'गेंद एक बार ज़मीन छूती है') },
          ],
          why: bi('Under means from below, over means from above, and a bounce touches the ground.', 'नीचे से मतलब नीचे से, ऊपर से मतलब सिर के ऊपर से, और टप्पा ज़मीन छूता है।'),
        },
        {
          prompt: bi('Match each sign of a hurt with what you see.', 'चोट के हर निशान को उससे मिलाओ जो दिखता है।'),
          pairs: [
            { left: bi('Cut', 'कटना'), right: bi('The skin is open', 'त्वचा फट गई है') },
            { left: bi('Bruise', 'नील'), right: bi('A dark patch on the skin', 'त्वचा पर गहरा धब्बा') },
            { left: bi('Rash', 'दाने'), right: bi('Small spots on the skin', 'त्वचा पर छोटे दाने') },
            { left: bi('Pain', 'दर्द'), right: bi('It hurts to move', 'हिलने पर दुखता है') },
          ],
          why: bi('If you see any of these, stop and show the teacher.', 'इनमें से कुछ भी दिखे तो रुको और शिक्षक को दिखाओ।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch1-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      rounds: [
        {
          prompt: bi('Is it a throwing step or a catching step?', 'यह फेंकने का चरण है या लपकने का?'),
          bins: [bi('Throwing', 'फेंकना'), bi('Catching', 'लपकना')],
          items: [
            { text: bi('Swing the hand back', 'हाथ पीछे ले जाओ'), bin: 0 },
            { text: bi('Throw with force', 'बल से फेंको'), bin: 0 },
            { text: bi('Step forward', 'कदम आगे बढ़ाओ'), bin: 0 },
            { text: bi('Palms like a cup', 'हथेलियाँ प्याले जैसी'), bin: 1 },
            { text: bi('Catch at eye level', 'आँखों के सामने लपको'), bin: 1 },
            { text: bi('Pull elbows in', 'कोहनियाँ अंदर खींचो'), bin: 1 },
          ],
          why: bi('Throwing sends the ball away. Catching brings it safely to you.', 'फेंकने में गेंद दूर जाती है। लपकने में गेंद सुरक्षित तुम्हारे पास आती है।'),
        },
        {
          prompt: bi('Is it safe play or not safe?', 'यह सुरक्षित खेल है या नहीं?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'सुरक्षित नहीं')],
          items: [
            { text: bi('Warm up first', 'पहले वार्म-अप करो'), bin: 0 },
            { text: bi('Use a soft ball', 'नरम गेंद लो'), bin: 0 },
            { text: bi('Keep space around you', 'आसपास जगह रखो'), bin: 0 },
            { text: bi('Throw a stone', 'पत्थर फेंको'), bin: 1 },
            { text: bi('Play on when you are hurt', 'चोट लगने पर भी खेलो'), bin: 1 },
            { text: bi('Push a friend', 'मित्र को धक्का दो'), bin: 1 },
          ],
          why: bi('Safe play keeps everyone free from hurt.', 'सुरक्षित खेल से किसी को चोट नहीं लगती।'),
        },
        {
          prompt: bi('Is it fair play or not fair?', 'यह ईमानदार खेल है या नहीं?'),
          bins: [bi('Fair', 'ईमानदारी'), bi('Not fair', 'बेईमानी')],
          items: [
            { text: bi('Wait for your turn', 'अपनी बारी का इंतज़ार करो'), bin: 0 },
            { text: bi('Stay behind the line', 'रेखा के पीछे रहो'), bin: 0 },
            { text: bi('Count the balls honestly', 'गेंदें सच्चाई से गिनो'), bin: 0 },
            { text: bi('Step over the line', 'रेखा पार करो'), bin: 1 },
            { text: bi('Hide a ball', 'गेंद छिपा लो'), bin: 1 },
            { text: bi('Throw before the flag', 'झंडे से पहले फेंको'), bin: 1 },
          ],
          why: bi('Fair play means everyone follows the same rules.', 'ईमानदार खेल का मतलब है सब एक जैसे नियम मानें।'),
        },
        {
          prompt: bi('In which game do you want more, and in which fewer?', 'किस खेल में ज़्यादा चाहिए और किसमें कम?'),
          bins: [bi('More is better', 'ज़्यादा अच्छा'), bi('Fewer is better', 'कम अच्छा')],
          items: [
            { text: bi('Cones knocked down', 'गिराए गए शंकु'), bin: 0 },
            { text: bi('Hits inside the circle', 'गोले के अंदर निशाने'), bin: 0 },
            { text: bi('Catches in Relay Catching', 'रिले कैचिंग में कैच'), bin: 0 },
            { text: bi('Balls left on your side', 'अपने भाग में बची गेंदें'), bin: 1 },
          ],
          why: bi('Only in Pick Up and Throw do you want fewer balls on your side.', 'केवल उठाओ और फेंको में अपने भाग में कम गेंदें चाहिए।'),
        },
        {
          prompt: bi('Does the ball start low or high?', 'गेंद नीचे से चलती है या ऊपर से?'),
          bins: [bi('Underarm', 'नीचे से'), bi('Overhead', 'सिर के ऊपर से')],
          items: [
            { text: bi('Ball starts near the waist', 'गेंद कमर के पास से चलती है'), bin: 0 },
            { text: bi('Arm swings up from below', 'हाथ नीचे से ऊपर आता है'), bin: 0 },
            { text: bi('Ball starts above the head', 'गेंद सिर के ऊपर से चलती है'), bin: 1 },
            { text: bi('Arm comes down from high', 'हाथ ऊपर से नीचे आता है'), bin: 1 },
          ],
          why: bi('An underarm throw starts low. An overhead throw starts above the head.', 'नीचे से फेंकना नीचे से शुरू होता है। सिर के ऊपर से फेंकना ऊपर से।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('To catch, join your palms to make a ___.', 'लपकने के लिए हथेलियाँ जोड़कर ___ बनाओ।'), options: [bi('cup', 'प्याला'), bi('fist', 'मुट्ठी'), bi('flag', 'झंडा')], answer: 0, why: bi('Palms joined like a cup hold the ball softly.', 'प्याले जैसी हथेलियाँ गेंद को नरमी से थामती हैं।') },
        { sentence: bi('Keep your ___ on the ball.', 'अपनी ___ गेंद पर रखो।'), options: [bi('eyes', 'आँखें'), bi('feet', 'पैर'), bi('back', 'पीठ')], answer: 0, why: bi('You can only catch what you watch.', 'जिसे देखते रहो, वही लपक पाते हो।') },
        { sentence: bi('In Pick Up and Throw, the balls are made of old ___.', 'उठाओ और फेंको में गेंदें पुराने ___ से बनती हैं।'), options: [bi('newspaper', 'अखबार'), bi('leaves', 'पत्तों'), bi('stones', 'पत्थरों')], answer: 0, why: bi('Crumpled newspaper makes a light, safe ball.', 'मुड़े-तुड़े अखबार से हल्की, सुरक्षित गेंद बनती है।') },
        { sentence: bi('In Knock the Cones, put an ___ number of cones in the middle.', 'शंकु दस्तक में बीच में ___ संख्या में शंकु रखो।'), options: [bi('odd', 'विषम'), bi('even', 'सम')], answer: 0, why: bi(`An odd number, like ${CONES.total}, is used in the book.`, `किताब में विषम संख्या ली गई है, जैसे ${CONES.total}।`) },
        { sentence: bi('In Relay Catching, the player runs to the ___ of the line.', 'रिले कैचिंग में खिलाड़ी दौड़कर पंक्ति के ___ में जाता है।'), options: [bi('end', 'अंत'), bi('front', 'आगे'), bi('middle', 'बीच')], answer: 0, why: bi('Going to the end lets the next player have a turn.', 'अंत में जाने से अगले खिलाड़ी की बारी आती है।') },
        { sentence: bi('After you catch, pull your ___ towards your body.', 'लपकने के बाद अपनी ___ शरीर की ओर खींचो।'), options: [bi('elbows', 'कोहनियाँ'), bi('knees', 'घुटने'), bi('toes', 'पंजे')], answer: 0, why: bi('Pulling the elbows in keeps the ball safe against you.', 'कोहनियाँ अंदर खींचने से गेंद तुम्हारे पास सुरक्षित रहती है।') },
      ],
    },
  ],
};
