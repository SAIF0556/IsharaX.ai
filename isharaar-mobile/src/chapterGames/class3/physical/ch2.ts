/**
 * Chapter games for Class 3 Physical Education, chapter 2: Kicking and Receiving (किकिंग और रिसीविंग).
 * Book: Khel Yoga, ceky102.pdf / chky102.pdf. Game ids start with `c3-physical-ch2-`.
 * Test: __tests__/chapterGames/class3/physical/ch2.test.ts.
 *
 * The games test the steps of kicking and receiving, the parts of the foot, and the rules of BM 7 to BM 12.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, person } from '@/lineart/gen/figures';
import { ball, box, GROUND, jointOf, kid, side, spot } from '@/lineart/gen/class3/physical/kit';
import { CH2_POSES, KICK_STEPS, RECEIVE_STEPS } from '@/lineart/lessons/class3/physical/ch2';

const P = CH2_POSES;

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 3,
  subject: 'physical',
  chapter: 2,
  topicId: 'class3.physical.2',
  games: [
    {
      id: 'c3-physical-ch2-quiz',
      kind: 'quiz',
      title: bi('Kick and receive quiz', 'किक और रिसीव: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this child doing?', 'यह बच्चा क्या कर रहा है?'),
          options: [bi('Kicking the ball', 'गेंद पर किक मार रहा है'), bi('Catching the ball', 'गेंद लपक रहा है'), bi('Sitting down', 'बैठ रहा है')],
          answer: 0,
          why: bi('The leg swings forward and sends the ball away with the foot.', 'पैर आगे घूमता है और गेंद को दूर भेजता है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 110, P.follow, { height: 130 });
            const foot = jointOf(side(P.follow), [110, GROUND], 130, 'foot');
            ball(d, [foot[0] + 40, foot[1] - 10], 9, { at: 0.6 });
          }),
        },
        {
          question: bi('Before you kick, where do you look?', 'किक मारने से पहले कहाँ देखते हो?'),
          options: [bi('At the ball', 'गेंद पर'), bi('At the sky', 'आसमान में'), bi('Behind you', 'पीछे')],
          answer: 0,
          why: bi('Your eyes stay on the ball from step 1.', 'गेंद के पीछे खड़े होकर आँखें उस पर रखो।'),
          scene: picture(d => {
            ground(d);
            kid(d, 120, P.behind, { height: 130 });
            ball(d, [210, GROUND - 9], 9, { at: 0.5 });
          }),
        },
        {
          question: bi('Which part of the foot receives a rolling ball?', 'लुढ़कती गेंद को पैर का कौन-सा भाग रोकता है?'),
          options: [bi('The inside of the foot', 'पैर का अंदर वाला भाग'), bi('The heel', 'एड़ी'), bi('The toes only', 'केवल पंजे की नोक')],
          answer: 0,
          why: bi('The inside of the foot is wide and flat, so the ball stops there.', 'पैर का अंदर वाला भाग चौड़ा और सपाट है, गेंद वहाँ रुक जाती है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 120, P.takeBack, { height: 130 });
            const foot = jointOf(side(P.takeBack), [120, GROUND], 130, 'foot');
            ball(d, [foot[0] + 19, GROUND - 9], 9, { at: 0.5 });
          }),
        },
        {
          question: bi('In Monkey in the Middle, who tries to stop the ball?', 'बीच का बंदर में गेंद को कौन रोकने की कोशिश करता है?'),
          options: [bi('The player in the middle', 'बीच वाला खिलाड़ी'), bi('The teacher', 'शिक्षक'), bi('Nobody', 'कोई नहीं')],
          answer: 0,
          why: bi('The middle player, the "monkey", tries to block each pass.', 'बीच वाला खिलाड़ी, यानी "बंदर", हर पास को रोकना चाहता है।'),
          scene: picture(d => {
            d.circle([160, 118], 76, { role: 'grid', dash: true, stroke: 1.5 });
            for (let i = 0; i < 7; i++) {
              const a = ((-90 + (360 * i) / 7) * Math.PI) / 180;
              spot(d, [160 + 76 * Math.cos(a), 118 + 76 * Math.sin(a)], 'A', { at: 0.1 * i });
            }
            spot(d, [160, 118], 'B', { r: 10, at: 0.8 });
          }),
        },
        {
          question: bi('In Sit and Rise, a player receives the ball. What do the players beside them do?', 'बैठक और उठक में एक खिलाड़ी गेंद लेता है। उसके बगल वाले क्या करते हैं?'),
          options: [bi('Sit down at once', 'तुरंत बैठ जाते हैं'), bi('Run away', 'भाग जाते हैं'), bi('Kick the ball', 'गेंद पर किक मारते हैं')],
          answer: 0,
          why: bi('Both neighbours must sit as soon as the ball is received.', 'गेंद लेते ही दोनों पड़ोसियों को बैठना होता है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 160, P.takeBack, { height: 112 });
            person(d, { at: [60, GROUND], pose: 'squat', height: 112, start: 0.6 });
            person(d, { at: [260, GROUND], pose: 'squat', height: 112, facing: 'left', start: 0.6 });
          }),
        },
        {
          question: bi('In Flick in the Box, which team wins?', 'बक्से में उछालना में कौन-सा दल जीतता है?'),
          options: [bi('The team with more balls in the box', 'जिसकी ज़्यादा गेंदें बक्से में हों'), bi('The team that kicks hardest', 'जो सबसे ज़ोर से किक करे'), bi('The team that finishes first', 'जो सबसे पहले खत्म करे')],
          answer: 0,
          why: bi('Count the balls in the box. More balls means a win.', 'बक्से की गेंदें गिनो। ज़्यादा गेंदें मतलब जीत।'),
          scene: picture(d => {
            box(d, [160, 180], 100, 60);
            ball(d, [140, 150], 9, { at: 0.5 });
            ball(d, [170, 156], 9, { at: 0.8 });
          }),
        },
      ],
    },
    {
      id: 'c3-physical-ch2-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        { prompt: bi('Kicking: what comes first?', 'किकिंग: पहले क्या आता है?'), items: [...KICK_STEPS], why: bi('Look, move in, kick, and let the leg follow.', 'देखो, आगे बढ़ो, किक मारो, और पैर को आगे जाने दो।') },
        { prompt: bi('Receiving: what comes first?', 'रिसीविंग: पहले क्या आता है?'), items: [...RECEIVE_STEPS], why: bi('Get ready, lift the foot, take the ball, then balance.', 'तैयार हो, पैर उठाओ, गेंद लो, फिर संतुलन बनाओ।') },
        {
          prompt: bi('Shadow Ball: put the game in order.', 'शैडो बॉल: खेल को क्रम में लगाओ।'),
          items: [bi('Leader walks with the ball', 'आगे वाला गेंद लेकर चलता है'), bi('Partner follows', 'साथी पीछे चलता है'), bi('Flag up: face each other', 'झंडा ऊपर: आमने-सामने'), bi('Kick the ball to the partner', 'साथी को गेंद किक करो'), bi('Swap roles', 'भूमिका बदलो')],
          why: bi('Walk and follow, turn at the flag, kick, then swap.', 'चलो और पीछे चलो, झंडे पर मुड़ो, किक करो, फिर बदलो।'),
        },
        {
          prompt: bi('Sit and Rise: put the game in order.', 'बैठक और उठक: खेल को क्रम में लगाओ।'),
          items: [bi('Make a circle', 'गोला बनाओ'), bi('Centre player passes', 'केंद्र वाला पास करता है'), bi('A player receives with a foot', 'एक खिलाड़ी पैर से गेंद लेता है'), bi('Both neighbours sit', 'दोनों पड़ोसी बैठते हैं')],
          why: bi('The circle comes first, then the pass, the receive and the quick sit.', 'पहले गोला, फिर पास, गेंद लेना और तुरंत बैठना।'),
        },
        {
          prompt: bi('Flick in the Box: put the game in order.', 'बक्से में उछालना: खेल को क्रम में लगाओ।'),
          items: [bi('Put a box on the ground', 'ज़मीन पर बक्सा रखो'), bi('Teams stand in a line', 'दल पंक्ति में खड़े हों'), bi('Each player flicks the ball', 'हर खिलाड़ी गेंद उछाले'), bi('Count the balls in the box', 'बक्से की गेंदें गिनो')],
          why: bi('Set up, line up, play, then count.', 'तैयारी, पंक्ति, खेल, फिर गिनती।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: kick and receive', 'सही या गलत: किक और रिसीव'),
      rounds: [
        { statement: bi('In football, we kick the ball with our feet.', 'फुटबॉल में हम पैरों से गेंद पर किक मारते हैं।'), isTrue: true, why: bi('Kicking means sending the ball with a foot.', 'किक का मतलब पैर से गेंद भेजना है।') },
        { statement: bi('When you kick, both feet leave the ground.', 'किक मारते समय दोनों पैर ज़मीन छोड़ देते हैं।'), isTrue: false, why: bi('One foot stays beside the ball while the other kicks.', 'एक पैर गेंद के बगल में टिका रहता है, दूसरा किक मारता है।') },
        { statement: bi('Your arms help you keep your balance after a kick.', 'किक के बाद हाथ संतुलन बनाने में मदद करते हैं।'), isTrue: true, why: bi('Moving the arms keeps the body steady.', 'हाथ हिलाने से शरीर स्थिर रहता है।') },
        { statement: bi('To receive, you move your foot back a little as the ball comes.', 'रिसीव करते समय गेंद आने पर पैर थोड़ा पीछे ले जाते हैं।'), isTrue: true, why: bi('Moving the foot back softens the ball so it stays close.', 'पैर पीछे ले जाने से गेंद धीमी होकर पास रहती है।') },
        { statement: bi('In Pass the Ball, you hold the ball in your hands.', 'गेंद पास करना में गेंद हाथों में रखते हैं।'), isTrue: false, why: bi('The ball stays between your feet and moves from foot to foot.', 'गेंद पैरों के बीच रहती है और एक पैर से दूसरे पैर तक जाती है।') },
        { statement: bi('In Monkey in the Middle, the passer whose ball is stopped goes to the middle.', 'बीच का बंदर में जिसका पास रुक जाए, वह बीच में जाता है।'), isTrue: true, why: bi('That player becomes the new monkey.', 'वही खिलाड़ी नया बंदर बनता है।') },
        { statement: bi('In Flick the Ball, you only ever use one foot.', 'गेंद उछालना में हमेशा एक ही पैर का उपयोग करते हैं।'), isTrue: false, why: bi('Try both feet, one after the other.', 'दोनों पैरों से बारी-बारी कोशिश करो।') },
      ],
    },
    {
      id: 'c3-physical-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each game with what you do.', 'हर खेल को उसमें किए जाने वाले काम से मिलाओ।'),
          pairs: [
            { left: bi('Pass the Ball', 'गेंद पास करना'), right: bi('Tap the ball between your feet', 'पैरों के बीच गेंद सरकाओ') },
            { left: bi('Shadow Ball', 'शैडो बॉल'), right: bi('Follow the leader', 'आगे वाले के पीछे चलो') },
            { left: bi('Flick the Ball', 'गेंद उछालना'), right: bi('Lift the ball to a partner', 'साथी की ओर गेंद उछालो') },
            { left: bi('Flick in the Box', 'बक्से में उछालना'), right: bi('Aim at a box', 'बक्से पर निशाना') },
          ],
          why: bi('Each game practises one way of using the feet with a ball.', 'हर खेल में पैरों से गेंद खेलने का एक तरीका है।'),
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Kick', 'किक'), right: bi('Send the ball with a foot', 'पैर से गेंद भेजना') },
            { left: bi('Receive', 'रिसीव'), right: bi('Stop the ball with a foot', 'पैर से गेंद रोकना') },
            { left: bi('Flick', 'उछालना'), right: bi('Lift the ball up', 'गेंद ऊपर उठाना') },
            { left: bi('Pass', 'पास'), right: bi('Send the ball to a friend', 'मित्र को गेंद देना') },
          ],
          why: bi('These are the words of this chapter.', 'ये इस अध्याय के शब्द हैं।'),
        },
        {
          prompt: bi('Sit and Rise: match each player with the job.', 'बैठक और उठक: हर खिलाड़ी को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Centre player', 'केंद्र वाला'), right: bi('Passes the ball', 'गेंद पास करता है') },
            { left: bi('Receiver', 'गेंद लेने वाला'), right: bi('Takes it with a foot', 'पैर से गेंद लेता है') },
            { left: bi('Neighbours', 'पड़ोसी'), right: bi('Sit down at once', 'तुरंत बैठते हैं') },
          ],
          why: bi('Everyone has a job, so everyone must watch the ball.', 'सबका काम है, इसलिए सबको गेंद देखनी है।'),
        },
        {
          prompt: bi('Monkey in the Middle: match each player with the job.', 'बीच का बंदर: हर खिलाड़ी को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('The monkey', 'बंदर'), right: bi('Tries to stop the ball', 'गेंद रोकने की कोशिश') },
            { left: bi('Circle players', 'गोले के खिलाड़ी'), right: bi('Pass with their feet', 'पैरों से पास करते हैं') },
            { left: bi('A stopped passer', 'जिसका पास रुका'), right: bi('Goes to the middle', 'बीच में जाता है') },
          ],
          why: bi('The roles change each time the monkey stops the ball.', 'बंदर के गेंद रोकते ही भूमिकाएँ बदल जाती हैं।'),
        },
        {
          prompt: bi('Match each step with its number.', 'हर चरण को उसकी संख्या से मिलाओ।'),
          pairs: [
            { left: bi('Kicking step 1', 'किकिंग चरण 1'), right: KICK_STEPS[0] },
            { left: bi('Kicking step 4', 'किकिंग चरण 4'), right: KICK_STEPS[3] },
            { left: bi('Receiving step 1', 'रिसीविंग चरण 1'), right: RECEIVE_STEPS[0] },
            { left: bi('Receiving step 2', 'रिसीविंग चरण 2'), right: RECEIVE_STEPS[1] },
          ],
          why: bi('These match the numbered steps in the book.', 'ये किताब के क्रमवार चरणों से मिलते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch2-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      rounds: [
        {
          prompt: bi('Is it a kicking step or a receiving step?', 'यह किकिंग का चरण है या रिसीविंग का?'),
          bins: [bi('Kicking', 'किकिंग'), bi('Receiving', 'रिसीविंग')],
          items: [
            { text: bi('Stand behind the ball', 'गेंद के पीछे खड़े हो'), bin: 0 },
            { text: bi('Swing the leg to kick', 'किक के लिए पैर घुमाओ'), bin: 0 },
            { text: bi('Leg follows the ball', 'पैर गेंद के पीछे जाए'), bin: 0 },
            { text: bi('Face the coming ball', 'आती गेंद की ओर मुँह'), bin: 1 },
            { text: bi('Lift one foot to meet it', 'एक पैर उठाकर गेंद लो'), bin: 1 },
            { text: bi('Move the foot back a little', 'पैर थोड़ा पीछे करो'), bin: 1 },
          ],
          why: bi('A kick sends the ball away; receiving stops it near you.', 'किक गेंद को दूर भेजती है; रिसीव उसे पास रोकता है।'),
        },
        {
          prompt: bi('Is it safe or not safe?', 'यह सुरक्षित है या नहीं?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'सुरक्षित नहीं')],
          items: [
            { text: bi('Kick a soft ball', 'नरम गेंद पर किक'), bin: 0 },
            { text: bi('Kick low along the ground', 'नीचे ज़मीन के साथ किक'), bin: 0 },
            { text: bi('Look before you kick', 'किक से पहले देखो'), bin: 0 },
            { text: bi('Kick a stone', 'पत्थर पर किक'), bin: 1 },
            { text: bi('Kick when a friend is close', 'मित्र पास हो तब किक'), bin: 1 },
            { text: bi('Kick a ball at a face', 'चेहरे पर गेंद मारना'), bin: 1 },
          ],
          why: bi('Safe kicks are soft, low and away from people.', 'सुरक्षित किक नरम, नीची और लोगों से दूर होती है।'),
        },
        {
          prompt: bi('How do the players stand?', 'खिलाड़ी कैसे खड़े होते हैं?'),
          bins: [bi('In a circle', 'गोले में'), bi('In pairs', 'जोड़ी में'), bi('In a team line', 'दल की पंक्ति में')],
          items: [
            { text: bi('Monkey in the Middle', 'बीच का बंदर'), bin: 0 },
            { text: bi('Sit and Rise', 'बैठक और उठक'), bin: 0 },
            { text: bi('Shadow Ball', 'शैडो बॉल'), bin: 1 },
            { text: bi('Flick the Ball', 'गेंद उछालना'), bin: 1 },
            { text: bi('Flick in the Box', 'बक्से में उछालना'), bin: 2 },
          ],
          why: bi('Circle games have a player in the middle; pairs play face to face.', 'गोले वाले खेलों में एक बीच में होता है; जोड़ी आमने-सामने खेलती है।'),
        },
        {
          prompt: bi('Which part of the foot?', 'पैर का कौन-सा भाग?'),
          bins: [bi('Top of the foot', 'पैर का ऊपरी भाग'), bi('Inside of the foot', 'पैर का अंदर वाला भाग')],
          items: [
            { text: bi('Flick the ball up', 'गेंद ऊपर उछालना'), bin: 0 },
            { text: bi('Flick it into a box', 'बक्से में उछालना'), bin: 0 },
            { text: bi('Stop a rolling ball', 'लुढ़कती गेंद रोकना'), bin: 1 },
            { text: bi('Receive in Sit and Rise', 'बैठक-उठक में गेंद लेना'), bin: 1 },
          ],
          why: bi('The top of the foot lifts the ball; the inside stops it.', 'पैर का ऊपरी भाग गेंद उठाता है; अंदर वाला भाग रोकता है।'),
        },
        {
          prompt: bi('Is it fair play or not fair?', 'यह ईमानदार खेल है या नहीं?'),
          bins: [bi('Fair', 'ईमानदारी'), bi('Not fair', 'बेईमानी')],
          items: [
            { text: bi('Wait for the flag', 'झंडे का इंतज़ार करो'), bin: 0 },
            { text: bi('Pass to every player', 'हर खिलाड़ी को पास दो'), bin: 0 },
            { text: bi('Go to the middle when caught', 'पकड़े जाने पर बीच में जाओ'), bin: 0 },
            { text: bi('Pick up the ball with hands', 'हाथ से गेंद उठाओ'), bin: 1 },
            { text: bi('Say you did not miss', 'कहो कि गेंद नहीं छूटी'), bin: 1 },
            { text: bi('Push the monkey', 'बंदर को धक्का दो'), bin: 1 },
          ],
          why: bi('Fair players follow the rules even when nobody is looking.', 'ईमानदार खिलाड़ी नियम मानते हैं, चाहे कोई देखे या नहीं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Before you kick, stand ___ the ball.', 'किक से पहले गेंद के ___ खड़े हो।'), options: [bi('behind', 'पीछे'), bi('on', 'ऊपर'), bi('far from', 'बहुत दूर')], answer: 0, why: bi('Step 1 of kicking: stand behind the ball.', 'किकिंग का चरण 1: गेंद के पीछे खड़े हो।') },
        { sentence: bi('Use your ___ to keep your balance after a kick.', 'किक के बाद संतुलन के लिए अपने ___ का उपयोग करो।'), options: [bi('arms', 'हाथों'), bi('ears', 'कानों'), bi('eyes', 'आँखों')], answer: 0, why: bi('Arms moving out help the body stay steady.', 'हाथ बाहर फैलाने से शरीर स्थिर रहता है।') },
        { sentence: bi('In Flick the Ball, lift the ball with the ___ of your foot.', 'गेंद उछालना में पैर के ___ भाग से गेंद उठाओ।'), options: [bi('top', 'ऊपरी'), bi('heel', 'एड़ी वाले'), bi('side', 'बाहरी')], answer: 0, why: bi('The top of the foot lifts the ball up.', 'पैर का ऊपरी भाग गेंद को ऊपर उठाता है।') },
        { sentence: bi('In Flick in the Box, teams have ___ players.', 'बक्से में उछालना में हर दल में ___ खिलाड़ी होते हैं।'), options: [bi('4', '4'), bi('10', '10'), bi('2', '2')], answer: 0, why: bi('The book makes teams of four.', 'किताब में चार-चार खिलाड़ियों के दल बनते हैं।') },
        { sentence: bi('In Monkey in the Middle, you pass the ball with your ___.', 'बीच का बंदर में गेंद ___ से पास करते हो।'), options: [bi('feet', 'पैरों'), bi('hands', 'हाथों'), bi('head only', 'केवल सिर')], answer: 0, why: bi('It is a football game, so you pass with your feet.', 'यह फुटबॉल का खेल है, इसलिए पैरों से पास करते हैं।') },
        { sentence: bi('In Sit and Rise, the neighbours must ___ at once.', 'बैठक और उठक में पड़ोसियों को तुरंत ___ है।'), options: [bi('sit down', 'बैठना'), bi('run', 'दौड़ना'), bi('jump', 'कूदना')], answer: 0, why: bi('The game is named for this quick sit.', 'खेल का नाम इसी तुरंत बैठने से है।') },
      ],
    },
  ],
};
