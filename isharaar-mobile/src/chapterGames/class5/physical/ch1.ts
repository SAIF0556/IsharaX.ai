/**
 * Chapter games for Class 5 Physical Education, chapter 1: Basic Motor Movements (आधारभूत गत्यात्मक क्रियाएँ).
 * Book: Khel Yoga, eeky101.pdf (Unit 1). Game ids start with `c5-physical-ch1-`.
 * Test: __tests__/chapterGames/class5/physical/ch1.test.ts.
 *
 * The games test the five key movements (throw, catch, kick, receive, strike) by picture and by step order, the
 * rules of the BM games, safe and fair play, and the Little Steps goals. Called-out words stay cards, as in the
 * lessons.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import {
  ball,
  ballFlies,
  court,
  flight,
  fpose,
  GROUND,
  groundBall,
  handOf,
  kid,
  mat,
  POSE,
  racquetIn,
  signCard,
  skel,
  target,
} from '@/lineart/gen/class5/physical/play-kit';
import type { Pt } from '@/lineart/scene';
import { BM, CATCH_STEPS, CH1_DRAW, KICK_STEPS, OVERHEAD_STEPS, RECEIVE_STEPS, STRIKE_STEPS, THROW_STEPS } from '@/lineart/lessons/class5/physical/ch1';

const n = (k: number) => bi(String(k), String(k));

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 5,
  subject: 'physical',
  chapter: 1,
  topicId: 'class5.physical.1',
  games: [
    {
      id: 'c5-physical-ch1-quiz',
      kind: 'quiz',
      title: bi('Movement picture quiz', 'गति चित्र प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The arm comes over the top and the ball flies to the target. Which movement is this?', 'हाथ ऊपर से आता है और गेंद निशाने तक जाती है। यह कौन-सी क्रिया है?'),
          options: [bi('Throw', 'फेंकना'), bi('Kick', 'किक करना'), bi('Receive', 'प्राप्त करना')],
          answer: 0,
          why: bi('A throw: run up, arm back, arm forward, then let the ball go.', 'फेंकना: दौड़ो, हाथ पीछे, हाथ आगे, फिर गेंद छोड़ो।'),
          scene: picture(d => {
            ground(d);
            kid(d, 90, POSE.throwIt, { height: 110 });
            target(d, [276, 100], 18);
            ballFlies(d, flight(handOf(POSE.throwIt, 90, 110), [272, 100], 24), { at: 0.5 });
          }),
        },
        {
          question: bi('One foot is planted beside the ball and the other swings at it. Which movement is this?', 'एक पैर गेंद के बगल में जमा है और दूसरा उस पर घूमता है। यह कौन-सी क्रिया है?'),
          options: [bi('Catch', 'लपकना'), bi('Kick', 'किक करना'), bi('Strike', 'प्रहार करना')],
          answer: 1,
          why: bi('A kick: the standing foot goes beside the ball, the kicking foot swings through.', 'किक: टिका पैर गेंद के बगल में, किक वाला पैर आगे घूमता है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 150, POSE.kickSwing, { height: 120 });
            groundBall(d, 176);
          }),
        },
        {
          question: bi('The racquet swings forward to meet the ball. Which movement is this?', 'रैकेट गेंद से मिलने आगे घूमता है। यह कौन-सी क्रिया है?'),
          options: [bi('Throw', 'फेंकना'), bi('Receive', 'प्राप्त करना'), bi('Strike', 'प्रहार करना')],
          answer: 2,
          why: bi('A strike: hit a moving object with a bat or racquet, then follow through.', 'प्रहार: चलती चीज़ को बल्ले या रैकेट से मारो, फिर पूरा घुमाओ।'),
          scene: picture(d => {
            ground(d);
            kid(d, 130, POSE.strikeHit, { height: 120 });
            const hand = racquetIn(d, POSE.strikeHit, 130, 120, 60);
            ballFlies(d, flight([hand[0] + 30, hand[1] - 30], [300, 50], 10), { at: 0.5 });
          }),
        },
        {
          question: bi('Palms join above the head like an upside-down cup. What is the child doing?', 'हथेलियाँ सिर के ऊपर उल्टी कटोरी जैसी जुड़ी हैं। बच्चा क्या कर रहा है?'),
          options: [bi('Catching over the head', 'सिर के ऊपर लपकना'), bi('Throwing underarm', 'नीचे से फेंकना'), bi('Kicking', 'किक करना')],
          answer: 0,
          why: bi('For a high ball, the palms meet over the head and the elbows bend to bring it in.', 'ऊँची गेंद के लिए हथेलियाँ सिर के ऊपर मिलती हैं और कोहनियाँ मुड़कर गेंद अंदर लाती हैं।'),
          scene: picture(d => {
            ground(d);
            kid(d, 150, POSE.upCup, { height: 120 });
            const hand = handOf(POSE.upCup, 150, 120);
            ball(d, [hand[0] + 2, hand[1] - 8], 8);
          }),
        },
        {
          question: bi('In Hand the Ball, a catch in which box scores 2 points?', 'गेंद पहुँचाओ में किस डिब्बे में कैच पर 2 अंक मिलते हैं?'),
          options: [bi('A large end box', 'सिरे का बड़ा डिब्बा'), bi('A small corner box', 'कोने का छोटा डिब्बा'), bi('Anywhere in the middle', 'बीच में कहीं भी')],
          answer: 1,
          why: bi(`Large box ${BM.hand.big} point, small corner box ${BM.hand.small} points: the small boxes are harder to reach.`, `बड़ा डिब्बा ${BM.hand.big} अंक, छोटा कोना ${BM.hand.small} अंक: छोटे डिब्बे तक पहुँचना कठिन है।`),
          scene: picture(d => {
            court(d, [20, 30], [300, 200]);
            d.rect([20, 85], [60, 145], { stroke: 2.5 });
            d.rect([260, 85], [300, 145], { stroke: 2.5 });
            ([[20, 30], [276, 30], [20, 176], [276, 176]] as Pt[]).forEach(([x, y]) => d.rect([x, y], [x + 24, y + 24], { role: 'accent', stroke: 2.5 }));
          }),
        },
        {
          question: bi('In Catch and Hit, the teacher holds up this card. What do the partners do?', 'पकड़ो और मारो में शिक्षक यह कार्ड दिखाते हैं। साथी क्या करते हैं?'),
          options: [bi('Throw and catch', 'फेंकते और लपकते हैं'), bi('One runs, one aims low', 'एक दौड़ता है, एक नीचे निशाना'), bi('Sit down and rest', 'बैठकर आराम')],
          answer: 1,
          why: bi('THROW card: the runner dodges and the thrower aims the soft ball below the waist.', '"थ्रो" कार्ड: दौड़ने वाला बचता है, फेंकने वाला नरम गेंद कमर से नीचे फेंकता है।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [80, GROUND], pose: 'wave', height: 130 });
            signCard(d, [190, 70], bi('THROW', 'थ्रो'));
          }),
        },
        {
          question: bi('In Friendly Goal, the middle player is the goal. How must the ball travel?', 'दोस्ताना गोल में बीच वाला खिलाड़ी गोल है। गेंद कैसे जानी चाहिए?'),
          options: [bi('Low, between the legs', 'नीचे, पैरों के बीच से'), bi('Over the head', 'सिर के ऊपर से'), bi('Thrown by hand', 'हाथ से फेंककर')],
          answer: 0,
          why: bi('Kick below knee height, through the legs of the middle player, to the far cone.', 'घुटने से नीचे, बीच वाले के पैरों के बीच से, दूर वाले कोन तक किक करो।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, GROUND], pose: fpose('stand', { legs: [[24, 0], [24, 0]] }), height: 120 });
            ballFlies(d, flight([40, GROUND - 7], [290, GROUND - 7], 0), { at: 0.3, r: 7 });
          }),
        },
        {
          question: bi('Before you try this on a mat, who must be there with you?', 'चटाई पर यह करने से पहले तुम्हारे साथ कौन होना चाहिए?'),
          options: [bi('Your teacher', 'तुम्हारे शिक्षक'), bi('Nobody', 'कोई नहीं'), bi('A goalkeeper', 'गोलकीपर')],
          answer: 0,
          why: bi('The crab wheel and the side roll are done only on mats, with a teacher there to help.', 'केकड़ा पहिया और बगल से लुढ़कना केवल चटाई पर, शिक्षक की मौजूदगी में।'),
          scene: picture(d => {
            mat(d, [160, 196], 260);
            skel(d, CH1_DRAW.overTop(160, 196));
          }),
        },
      ],
    },
    {
      id: 'c5-physical-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: game rules', 'सही या गलत: खेल के नियम'),
      rounds: [
        { statement: bi('In Hush Hush Throw you may hold the ball for as long as you like.', 'चुपचाप थ्रो में गेंद जितनी देर चाहो पकड़ सकते हो।'), isTrue: false, why: bi(`Throw within ${BM.hush.holdSecs} seconds, with no sign to warn anyone.`, `${BM.hush.holdSecs} सेकंड के अंदर, बिना इशारे के फेंको।`) },
        { statement: bi('Count and Rep starts at 9 and counts down to 1.', 'गिनो और दोहराओ 9 से शुरू होकर 1 तक घटता है।'), isTrue: true, why: bi('Nine underarm catches first, and one turn-and-catch at the end.', 'पहले नौ नीचे वाले कैच, अंत में एक मुड़कर कैच।') },
        { statement: bi('In Foot Cricket, fielders stop the ball with their hands.', 'पैर क्रिकेट में क्षेत्ररक्षक हाथों से गेंद रोकते हैं।'), isTrue: true, why: bi('Only the batter uses the feet. Bowling and fielding are by hand.', 'केवल बल्लेबाज़ पैर से खेलता है। गेंदबाज़ी और क्षेत्ररक्षण हाथ से।') },
        { statement: bi('In Clear the Centre, Team B may pick the balls up with their hands.', 'बीच खाली करो में B दल हाथों से गेंदें उठा सकता है।'), isTrue: false, why: bi('Team B fetches the balls with the feet only.', 'B दल गेंदें केवल पैरों से लाता है।') },
        { statement: bi('In Corner Tennis you hit the ball before it bounces.', 'कोना टेनिस में गेंद टप्पा खाने से पहले मारते हैं।'), isTrue: false, why: bi('Let it bounce once in your zone, then hit it into another zone.', 'अपने भाग में एक टप्पा खाने दो, फिर दूसरे भाग में मारो।') },
        { statement: bi('In Catch and Hit, aim the soft ball at the head.', 'पकड़ो और मारो में नरम गेंद से सिर पर निशाना लगाओ।'), isTrue: false, why: bi('Always aim below the waist. Never at the head or face.', 'हमेशा कमर से नीचे निशाना। सिर या चेहरे पर कभी नहीं।') },
        { statement: bi('A gentle jog before Run and Cross the River warms up the muscles.', 'दौड़ो और नदी पार करो से पहले धीमी दौड़ मांसपेशियों को गरम करती है।'), isTrue: true, why: bi(`Jog for ${BM.river.jogMin} to ${BM.river.jogMax} minutes first, so the jumps are safer.`, `पहले ${BM.river.jogMin}-${BM.river.jogMax} मिनट धीरे दौड़ो, ताकि कूद सुरक्षित रहे।`) },
        { statement: bi('The side roll is done only with a teacher there.', 'बगल से लुढ़कना केवल शिक्षक की मौजूदगी में करते हैं।'), isTrue: true, why: bi('Use a sloping mat, tuck the head, and roll only when the teacher is watching.', 'ढलान वाली चटाई, सिमटा सिर, और केवल शिक्षक के देखते हुए लुढ़को।') },
      ],
    },
    {
      id: 'c5-physical-ch1-match',
      kind: 'match',
      title: bi('Match the games', 'खेलों का मिलान'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड चुनो, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('What do you play each game with?', 'हर खेल किस चीज़ से खेलते हो?'),
          pairs: [
            { left: bi('Balloon Strike', 'गुब्बारा प्रहार'), right: bi('A balloon', 'गुब्बारा') },
            { left: bi('Hidden Ball', 'छिपी गेंद'), right: bi('A stick and a tennis ball', 'छड़ी और टेनिस गेंद') },
            { left: bi('Handle with Care', 'सँभालकर ले चलो'), right: bi('A bat and a light ball', 'बल्ला और हल्की गेंद') },
            { left: bi('Foot Cricket', 'पैर क्रिकेट'), right: bi('A football and wickets', 'फ़ुटबॉल और विकेट') },
          ],
          why: bi('Each game trains a skill with a different object: light, heavy, big or small.', 'हर खेल अलग चीज़ से कौशल सिखाता है: हल्की, भारी, बड़ी या छोटी।'),
        },
        {
          prompt: bi('Which skill does each game train most?', 'हर खेल मुख्य रूप से कौन-सा कौशल सिखाता है?'),
          pairs: [
            { left: bi('Hush Hush Throw', 'चुपचाप थ्रो'), right: bi('Throwing and catching', 'फेंकना और लपकना') },
            { left: bi('Wall Goal', 'दीवार गोल'), right: bi('Kicking', 'किक करना') },
            { left: bi('Corner Tennis', 'कोना टेनिस'), right: bi('Striking', 'प्रहार करना') },
            { left: bi('Crab Wheel', 'केकड़ा पहिया'), right: bi('Moving on hands and feet', 'हाथों और पैरों पर घूमना') },
          ],
          why: bi('The unit has one section for each: throw and catch, kick and receive, strike, little steps.', 'इकाई में हर एक का भाग है: फेंकना-लपकना, किक-प्राप्त करना, प्रहार, नन्हे कदम।'),
        },
        {
          prompt: bi('How long is each one?', 'हर एक कितनी देर?'),
          pairs: [
            { left: bi('Naukasana goal', 'नौकासन लक्ष्य'), right: bi(`${BM.goals.boat} seconds`, `${BM.goals.boat} सेकंड`) },
            { left: bi('Jumping jacks goal', 'जंपिंग जैक लक्ष्य'), right: bi(`${BM.goals.jacks} seconds`, `${BM.goals.jacks} सेकंड`) },
            { left: bi('Holding the ball in Hush Hush', 'चुपचाप थ्रो में गेंद पकड़ना'), right: bi(`At most ${BM.hush.holdSecs} seconds`, `अधिकतम ${BM.hush.holdSecs} सेकंड`) },
            { left: bi('Warm-up jog', 'शरीर गरम करने की दौड़'), right: bi(`${BM.river.jogMin} to ${BM.river.jogMax} minutes`, `${BM.river.jogMin}-${BM.river.jogMax} मिनट`) },
          ],
          why: bi('Little steps: note your time, then try to beat it next time.', 'नन्हे कदम: अपना समय लिखो, फिर अगली बार उससे आगे जाओ।'),
        },
        {
          prompt: bi('Push and Pull: match each station to its number.', 'धक्का और खिंचाव: हर पड़ाव को उसकी संख्या से मिलाओ।'),
          pairs: [
            { left: bi('Push-ups', 'पुश-अप'), right: n(BM.circuit.pushUps) },
            { left: bi('Sit-ups', 'सिट-अप'), right: n(BM.circuit.sitUps) },
            { left: bi('Rounds of the circuit', 'चक्र के फेरे'), right: bi(`At least ${BM.circuit.rounds}`, `कम से कम ${BM.circuit.rounds}`) },
            { left: bi('Gap between stations', 'पड़ावों के बीच दूरी'), right: bi(`${BM.circuit.run} metres`, `${BM.circuit.run} मीटर`) },
          ],
          why: bi(`${BM.circuit.pushUps} push-ups, ${BM.circuit.squats} squats, ${BM.circuit.sitUps} sit-ups and a drag, at least twice.`, `${BM.circuit.pushUps} पुश-अप, ${BM.circuit.squats} स्क्वाट, ${BM.circuit.sitUps} सिट-अप और खींचना, कम से कम दो बार।`),
        },
        {
          prompt: bi('Count and Rep: what do you do at each count?', 'गिनो और दोहराओ: हर गिनती पर क्या करते हो?'),
          pairs: [
            { left: n(9), right: bi('Underarm throw', 'नीचे से फेंकना') },
            { left: n(8), right: bi('Overarm throw', 'ऊपर से फेंकना') },
            { left: n(4), right: bi('Clap twice, then catch', 'दो ताली, फिर लपको') },
            { left: n(2), right: bi('Throw high, jump to catch', 'ऊँचा फेंको, कूदकर लपको') },
            { left: n(1), right: bi('Turn, move back, catch', 'मुड़ो, पीछे जाओ, लपको') },
          ],
          why: bi('The count goes down from 9 and each count is a new kind of wall catch.', 'गिनती 9 से घटती है और हर गिनती पर दीवार वाला नया कैच।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch1-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        { prompt: bi('Throwing with a run-up: what comes first?', 'दौड़कर फेंकना: पहले क्या आता है?'), items: [...THROW_STEPS], why: bi('Grip, run up, swing back, bring the arm forward, then let go.', 'पकड़ो, दौड़ो, हाथ पीछे, हाथ आगे, फिर छोड़ो।') },
        { prompt: bi('Catching on the move: what comes first?', 'चलते हुए लपकना: पहले क्या आता है?'), items: [...CATCH_STEPS], why: bi('Watch, get under it, cup the hands, catch softly, then give with the hands.', 'देखो, उसके नीचे पहुँचो, हाथों से प्याला, धीरे लपको, फिर हाथ पीछे।') },
        { prompt: bi('Catching over your head: what comes first?', 'सिर के ऊपर लपकना: पहले क्या आता है?'), items: [...OVERHEAD_STEPS], why: bi('Knees ready, palms up like a cup, catch, then bend the elbows to bring it in.', 'घुटने तैयार, हथेलियाँ कटोरी जैसी, लपको, फिर कोहनियाँ मोड़कर अंदर लाओ।') },
        { prompt: bi('Kicking: what comes first?', 'किक करना: पहले क्या आता है?'), items: [...KICK_STEPS], why: bi('Stand back, run in, plant the other foot and kick, then follow through.', 'पीछे खड़े हो, दौड़ो, दूसरा पैर जमाकर किक, फिर पैर आगे।') },
        { prompt: bi('Receiving with the foot: what comes first?', 'पैर से गेंद रोकना: पहले क्या आता है?'), items: [...RECEIVE_STEPS], why: bi('Read the ball, lift the foot, give back as it arrives, then balance and dribble.', 'गेंद पढ़ो, पैर उठाओ, आते ही पीछे लो, फिर संतुलन और ड्रिबल।') },
        { prompt: bi('Striking: what comes first?', 'प्रहार करना: पहले क्या आता है?'), items: [...STRIKE_STEPS], why: bi('Stand sideways, move to it, swing, hit it while it moves, then follow through.', 'बगल से खड़े हो, उसकी ओर बढ़ो, घुमाओ, चलते में मारो, फिर पूरा घुमाओ।') },
      ],
    },
    {
      id: 'c5-physical-ch1-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Big muscles or small muscles?', 'बड़ी मांसपेशियाँ या छोटी मांसपेशियाँ?'),
          bins: [bi('Big muscles', 'बड़ी मांसपेशियाँ'), bi('Small muscles', 'छोटी मांसपेशियाँ')],
          items: [
            { text: bi('Jumping', 'कूदना'), bin: 0 },
            { text: bi('Throwing', 'फेंकना'), bin: 0 },
            { text: bi('Kicking', 'किक करना'), bin: 0 },
            { text: bi('Hitting', 'मारना'), bin: 0 },
            { text: bi('Writing', 'लिखना'), bin: 1 },
            { text: bi('Drawing', 'चित्र बनाना'), bin: 1 },
            { text: bi('Picking up small things', 'छोटी चीज़ें उठाना'), bin: 1 },
            { text: bi('Gripping a pencil', 'पेंसिल पकड़ना'), bin: 1 },
          ],
          why: bi('Gross motor skills use the arms, legs and body; fine motor skills use the hands and fingers.', 'स्थूल कौशल में बाँहें, पैर और शरीर; सूक्ष्म कौशल में हाथ और उँगलियाँ।'),
        },
        {
          prompt: bi('Safe play or not safe?', 'सुरक्षित खेल या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('Use a soft ball in Catch and Hit', 'पकड़ो और मारो में नरम गेंद'), bin: 0 },
            { text: bi('Aim below the waist', 'कमर से नीचे निशाना'), bin: 0 },
            { text: bi('Roll on a mat with a teacher', 'शिक्षक के साथ चटाई पर लुढ़कना'), bin: 0 },
            { text: bi('Jog to warm up first', 'पहले धीमी दौड़ से शरीर गरम'), bin: 0 },
            { text: bi('Aim at a face', 'चेहरे पर निशाना'), bin: 1 },
            { text: bi('Swing the stick near others', 'दूसरों के पास छड़ी घुमाना'), bin: 1 },
            { text: bi('Roll alone on a hard floor', 'सख्त फ़र्श पर अकेले लुढ़कना'), bin: 1 },
          ],
          why: bi('Soft balls, low aims, mats and a teacher nearby keep everyone safe.', 'नरम गेंद, नीचे निशाना, चटाई और पास में शिक्षक सबको सुरक्षित रखते हैं।'),
        },
        {
          prompt: bi('Which skill does the game use most?', 'खेल में मुख्य कौशल कौन-सा है?'),
          bins: [bi('Throw', 'फेंकना'), bi('Kick', 'किक'), bi('Strike', 'प्रहार')],
          items: [
            { text: bi("Bull's Eye", 'ठीक निशाना'), bin: 0 },
            { text: bi('Pass and Score', 'पास करो और अंक लो'), bin: 0 },
            { text: bi('Hush Hush Throw', 'चुपचाप थ्रो'), bin: 0 },
            { text: bi('Hit the Potato', 'आलू पर निशाना'), bin: 1 },
            { text: bi('Kick in the Square', 'खाने में किक'), bin: 1 },
            { text: bi('Wall Goal', 'दीवार गोल'), bin: 1 },
            { text: bi('Corner Tennis', 'कोना टेनिस'), bin: 2 },
            { text: bi('Hit and Cover', 'मारो और दौड़ो'), bin: 2 },
          ],
          why: bi('Hit the Potato is a kicking game even though it has "hit" in its name: you kick a football.', 'आलू पर निशाना किक का खेल है: इसमें फ़ुटबॉल को किक करते हैं।'),
        },
        {
          prompt: bi('Fair play or not fair?', 'खेल भावना या अनुचित?'),
          bins: [bi('Fair', 'उचित'), bi('Not fair', 'अनुचित')],
          items: [
            { text: bi('Wait for the hand slap to run', 'हाथ पर ताली के बाद दौड़ना'), bin: 0 },
            { text: bi('Swap places when you are hit', 'लगने पर जगह बदलना'), bin: 0 },
            { text: bi('Fetch balls for each other', 'एक-दूसरे के लिए गेंद लाना'), bin: 0 },
            { text: bi('Pass on the racquet when you miss', 'चूकने पर रैकेट अगले को देना'), bin: 0 },
            { text: bi('Start before the flag goes up', 'झंडा उठने से पहले दौड़ना'), bin: 1 },
            { text: bi('Hold the ball to stop the game', 'खेल रोकने के लिए गेंद पकड़े रहना'), bin: 1 },
            { text: bi('Use hands in Clear the Centre', 'बीच खाली करो में हाथ लगाना'), bin: 1 },
          ],
          why: bi('Fair play means keeping the rules and sharing turns, even when you are losing.', 'खेल भावना यानी हारते समय भी नियम मानना और बारी बाँटना।'),
        },
        {
          prompt: bi('Kicking or receiving?', 'किक करना या प्राप्त करना?'),
          bins: [bi('Kicking', 'किक करना'), bi('Receiving', 'प्राप्त करना')],
          items: [
            { text: bi('Plant one foot beside the ball', 'एक पैर गेंद के बगल में'), bin: 0 },
            { text: bi('Arms out to the sides', 'बाँहें बगल में'), bin: 0 },
            { text: bi('Leg follows the ball', 'पैर गेंद के पीछे आगे'), bin: 0 },
            { text: bi('Watch its speed and path', 'गति और दिशा देखना'), bin: 1 },
            { text: bi('Foot gives back as it arrives', 'आते ही पैर पीछे लेना'), bin: 1 },
            { text: bi('Stop it close, then dribble', 'पास रोककर ड्रिबल'), bin: 1 },
          ],
          why: bi('A kick sends the ball away with power; receiving takes the speed out and keeps it close.', 'किक गेंद को ज़ोर से दूर भेजती है; रोकने में गति कम करके गेंद पास रखते हैं।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('In Hush Hush Throw, hold the ball for at most ___ seconds.', 'चुपचाप थ्रो में गेंद अधिकतम ___ सेकंड पकड़ो।'), options: [n(BM.hush.holdSecs), n(10), n(30)], answer: 0, why: bi('Throw it fast, with no sign, so the defender cannot guess.', 'जल्दी, बिना इशारे के फेंको, ताकि रक्षक अंदाज़ा न लगा सके।') },
        { sentence: bi('In Pass and Score, make ___ passes in zone A before throwing to zone B.', 'पास करो और अंक लो में B क्षेत्र में फेंकने से पहले A में ___ पास करो।'), options: [n(1), n(BM.pass.passes), n(10)], answer: 1, why: bi('Three passes first, then the throw to a teammate in zone B.', 'पहले तीन पास, फिर B क्षेत्र में साथी को थ्रो।') },
        { sentence: bi('In Kick in the Square, the first team to ___ points wins.', 'खाने में किक में पहले ___ अंक पाने वाला दल जीतता है।'), options: [n(3), n(BM.square.win), n(100)], answer: 1, why: bi(`Kick for the box on the teacher's card; the first to ${BM.square.win} points wins.`, `शिक्षक के कार्ड वाले खाने में किक करो; पहले ${BM.square.win} अंक वाला जीतता है।`) },
        { sentence: bi('Hold Naukasana, the boat, for ___ seconds.', 'नौकासन ___ सेकंड तक रोको।'), options: [n(2), n(BM.goals.boat), n(200)], answer: 1, why: bi(`The goal is ${BM.goals.boat} seconds. Start shorter and add a little each time.`, `लक्ष्य ${BM.goals.boat} सेकंड है। कम से शुरू करके हर बार थोड़ा बढ़ाओ।`) },
        { sentence: bi('In Catch to Win, each batter hits at least ___ times.', 'लपको और जीतो में हर बल्लेबाज़ कम से कम ___ बार मारता है।'), options: [n(BM.catchWin.hits), n(1), n(20)], answer: 0, why: bi(`At least ${BM.catchWin.hits} hits each, one by one, then the teams swap.`, `हर एक कम से कम ${BM.catchWin.hits} बार, बारी-बारी से, फिर दल बदलते हैं।`) },
        { sentence: bi('To catch softly, pull your ___ back a little as the ball arrives.', 'नरम कैच के लिए गेंद आते ही ___ थोड़ा पीछे खींचो।'), options: [bi('hands', 'हाथ'), bi('head', 'सिर'), bi('feet', 'पैर')], answer: 0, why: bi('Giving with the hands takes the force out, so the ball stays in.', 'हाथ पीछे लेने से ज़ोर कम होता है और गेंद हाथ में रहती है।') },
      ],
    },
  ],
};
