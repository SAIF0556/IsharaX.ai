/**
 * Chapter games for Class 4 Physical Education, chapter 1: Basic Motor Movements (आधारभूत गत्यात्मक क्रियाएँ).
 * Book: Khel Yoga, deky101.pdf / dhky101.pdf (Unit 1). Game ids start with `c4-physical-ch1-`.
 * Test: __tests__/chapterGames/class4/physical/ch1.test.ts.
 *
 * The games test big and small muscle skills, the steps of throwing, catching, kicking, receiving and striking,
 * the rules of the book games BM 1 to BM 25, safe play and fair play. The book's whistle is the teacher's flag:
 * up = start, down = stop.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { ball, bucket, jointOf, kid, racquetAt, side, teacher } from '@/lineart/gen/class4/physical/khel-kit';
import { BM, CATCH_STEPS, CH1_POSES, GOALS, KICK_STEPS, LEG_CIRCUIT, OVERHEAD_STEPS, PUSH_CIRCUIT, RECEIVE_STEPS, STRIKE_STEPS, THROW_STEPS } from '@/lineart/lessons/class4/physical/ch1';

const hand = (pose: keyof typeof CH1_POSES, x: number, h: number) => jointOf(side(CH1_POSES[pose]), [x, 196], h, 'hand');

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 4,
  subject: 'physical',
  chapter: 1,
  topicId: 'class4.physical.1',
  games: [
    {
      id: 'c4-physical-ch1-quiz',
      kind: 'quiz',
      title: bi('Moving and playing quiz', 'खेल और क्रियाएँ: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which action uses the small muscles of the fingers?', 'किस काम में उँगलियों की छोटी मांसपेशियाँ लगती हैं?'),
          options: [bi('Writing with a pencil', 'पेंसिल से लिखना'), bi('Jumping high', 'ऊँचा कूदना'), bi('Kicking a ball', 'गेंद को किक करना')],
          answer: 0,
          why: bi('Writing is a fine motor skill. Jumping and kicking use big muscles.', 'लिखना सूक्ष्म कौशल है। कूदने और किक करने में बड़ी मांसपेशियाँ लगती हैं।'),
          scene: picture(d => {
            thing(d, 'pencil', { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('To catch a ball over your head, how do your palms look?', 'सिर के ऊपर गेंद लपकने के लिए हथेलियाँ कैसी होती हैं?'),
          options: [bi('Like an upside-down cup', 'उल्टी कटोरी जैसी'), bi('Pressed flat together', 'आपस में चपटी दबी'), bi('Closed into fists', 'मुट्ठी बंद')],
          answer: 0,
          why: bi('The palms join above the head and open upward, like a cup turned over.', 'हथेलियाँ सिर के ऊपर जुड़कर ऊपर की ओर खुलती हैं, उल्टी कटोरी जैसी।'),
          scene: picture(d => {
            ground(d);
            kid(d, 150, CH1_POSES.upCup, { height: 130 });
            const h = hand('upCup', 150, 130);
            ball(d, [h[0] + 2, h[1] - 10], 9, { at: 0.6 });
          }),
        },
        {
          question: bi('This player passes the ball straight out from the chest. What pass is it?', 'यह खिलाड़ी गेंद सीने से सीधे आगे देता है। यह कौन-सा पास है?'),
          options: [bi('Chest pass', 'चेस्ट-पास'), bi('Bounce pass', 'बाउंस-पास'), bi('Kick pass', 'किक पास')],
          answer: 0,
          why: bi('In a chest pass the ball starts at the chest and goes straight to the friend.', 'चेस्ट-पास में गेंद सीने से सीधे साथी तक जाती है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 110, CH1_POSES.chestPass, { height: 130 });
            const h = hand('chestPass', 110, 130);
            ball(d, [h[0] + 16, h[1]], 9, { at: 0.6 });
          }),
        },
        {
          question: bi('In Meethe Angoor, when do you catch the ball?', 'मीठे अंगूर में गेंद कब लपकते हो?'),
          options: [bi('At the top of your jump', 'कूद के सबसे ऊँचे बिंदु पर'), bi('After it bounces twice', 'दो टप्पों के बाद'), bi('While lying down', 'लेटे-लेटे')],
          answer: 0,
          why: bi('The leader throws high, and you jump to catch it at the highest point.', 'नायक ऊँची गेंद फेंकता है और तुम कूदकर सबसे ऊपर उसे लपकते हो।'),
          scene: picture(d => {
            ground(d);
            kid(d, 150, CH1_POSES.jumpCatch, { height: 120, y: 170 });
            const h = jointOf(side(CH1_POSES.jumpCatch), [150, 170], 120, 'hand');
            ball(d, [h[0] + 2, h[1] - 10], 9, { at: 0.6 });
          }),
        },
        {
          question: bi('When you kick, where is your other foot?', 'किक करते समय दूसरा पैर कहाँ होता है?'),
          options: [bi('Beside the ball', 'गेंद के बगल में'), bi('On top of the ball', 'गेंद के ऊपर'), bi('In the air too', 'वह भी हवा में')],
          answer: 0,
          why: bi('The foot that does not kick stands next to the ball, and the other leg swings.', 'जो पैर किक नहीं करता, वह गेंद के पास टिकता है और दूसरा पैर घूमता है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 140, CH1_POSES.kickSwing, { height: 130 });
            const far = jointOf(side(CH1_POSES.kickSwing), [140, 196], 130, 'farFoot');
            ball(d, [far[0] + 20, 188], 8, { at: 0.6 });
          }),
        },
        {
          question: bi('In which hand do you hold the racquet?', 'रैकेट किस हाथ में पकड़ते हो?'),
          options: [bi('Your stronger hand', 'मज़बूत (प्रमुख) हाथ'), bi('Your weaker hand', 'कमज़ोर हाथ'), bi('No hand: on the foot', 'हाथ में नहीं, पैर पर')],
          answer: 0,
          why: bi('The racquet goes in the stronger hand, between the thumb and the first finger.', 'रैकेट प्रमुख हाथ में, अंगूठे और पहली उँगली के बीच पकड़ते हैं।'),
          scene: picture(d => {
            ground(d);
            kid(d, 130, CH1_POSES.strikeHit, { height: 130 });
            racquetAt(d, hand('strikeHit', 130, 130), 40, 50, { at: 0.5 });
          }),
        },
        {
          question: bi('The teacher holds the flag down. What does it mean?', 'शिक्षक झंडा नीचे करते हैं। इसका क्या मतलब है?'),
          options: [bi('Stop', 'रुको'), bi('Start', 'शुरू करो'), bi('Run faster', 'और तेज़ दौड़ो')],
          answer: 0,
          why: bi('Flag down means stop. Flag up means start.', 'झंडा नीचे मतलब रुको। झंडा ऊपर मतलब शुरू।'),
          scene: picture(d => {
            ground(d);
            teacher(d, 150, 'down', { height: 130 });
          }),
        },
        {
          question: bi('In Bucket it Up, where do the balls go?', 'बाल्टी भरो में गेंदें कहाँ जाती हैं?'),
          options: [bi('Into the bucket', 'बाल्टी में'), bi('Over a wall', 'दीवार के पार'), bi('Through two cones', 'दो शंकुओं के बीच से')],
          answer: 0,
          why: bi('Players stand in a circle and throw their soft balls into the bucket.', 'खिलाड़ी घेरे में खड़े होकर नरम गेंदें बाल्टी में फेंकते हैं।'),
          scene: picture(d => {
            ground(d);
            bucket(d, [160, 196], 70, 64);
            ball(d, [150, 120], 8, { at: 0.5 });
          }),
        },
      ],
    },
    {
      id: 'c4-physical-ch1-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        { prompt: bi('Throwing: what comes first?', 'फेंकना: पहले क्या आता है?'), items: [...THROW_STEPS], why: bi('Hold, swing back, step forward, then throw.', 'पकड़ो, पीछे ले जाओ, कदम आगे, फिर फेंको।') },
        { prompt: bi('Catching: what comes first?', 'लपकना: पहले क्या आता है?'), items: [...CATCH_STEPS], why: bi('Get ready, cup the palms, catch, then pull the ball in.', 'तैयार हो, हथेलियाँ प्याला बनाओ, लपको, फिर गेंद अंदर खींचो।') },
        { prompt: bi('Catching over your head: what comes first?', 'सिर के ऊपर लपकना: पहले क्या आता है?'), items: [...OVERHEAD_STEPS], why: bi('Ready knees, hands up like a cup, catch, then bend the elbows in.', 'घुटने तैयार, हाथ ऊपर कटोरी जैसे, लपको, फिर कोहनियाँ मोड़ो।') },
        { prompt: bi('Kicking: what comes first?', 'किक करना: पहले क्या आता है?'), items: [...KICK_STEPS], why: bi('Stand behind, move up, plant a foot and kick, then follow the ball.', 'पीछे खड़े हो, आगे बढ़ो, एक पैर टिकाकर किक करो, फिर पैर आगे जाने दो।') },
        { prompt: bi('Receiving with the foot: what comes first?', 'पैर से प्राप्त करना: पहले क्या आता है?'), items: [...RECEIVE_STEPS], why: bi('Face the ball, lift a foot, give a little as it touches, then balance.', 'गेंद की ओर मुँह, पैर उठाओ, छूते ही पैर पीछे, फिर संतुलन।') },
        { prompt: bi('Hitting with a racquet: what comes first?', 'रैकेट से प्रहार: पहले क्या आता है?'), items: [...STRIKE_STEPS], why: bi('Stand sideways, step and swing, hit, then let the racquet follow through.', 'तिरछे खड़े हो, कदम और रैकेट घुमाओ, मारो, फिर रैकेट पूरा घुमाओ।') },
      ],
    },
    {
      id: 'c4-physical-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: rules and safety', 'सही या गलत: नियम और सुरक्षा'),
      rounds: [
        { statement: bi('We warm up before we play.', 'खेलने से पहले हम शरीर गरम करते हैं।'), isTrue: true, why: bi('A warm-up gets the body ready, so it is safer to play.', 'वार्म-अप से शरीर तैयार होता है और खेल सुरक्षित रहता है।') },
        { statement: bi('In Overhead Reverse Toss, you throw the ball to the player in front of you.', 'सिर के ऊपर से पीछे फेंकने में गेंद सामने वाले को देते हैं।'), isTrue: false, why: bi('You toss it back over your head, to the player behind you.', 'गेंद सिर के ऊपर से पीछे वाले खिलाड़ी को फेंकते हैं।') },
        { statement: bi('In Balloon Race, you may hold the balloon to rest.', 'गुब्बारा दौड़ में आराम के लिए गुब्बारा पकड़ सकते हो।'), isTrue: false, why: bi('The balloon is only hit. It must never be held or touch the ground.', 'गुब्बारे को केवल मारना है। उसे पकड़ना या गिराना नहीं है।') },
        { statement: bi('In Foot Baseball, a kicked ball caught in the air puts the kicker out.', 'फुट बेसबॉल में हवा में लपकी गई गेंद पर किक करने वाला आउट होता है।'), isTrue: true, why: bi('A catch before the ball lands means the kicker is out.', 'गेंद गिरने से पहले लपकी जाए तो किक करने वाला आउट।') },
        { statement: bi('In Run into Hula Hoops, there are always fewer hoops than players.', 'हुला हूप्स में दौड़ें में हूप हमेशा खिलाड़ियों से कम होते हैं।'), isTrue: true, why: bi('With fewer hoops, one player is left out each round.', 'हूप कम होने से हर बार एक खिलाड़ी बाहर होता है।') },
        { statement: bi('When you roll on a mat, you keep your chin up high.', 'चटाई पर लुढ़कते समय ठुड्डी ऊपर रखते हैं।'), isTrue: false, why: bi('Tuck your chin onto your chest so your head stays safe.', 'ठुड्डी सीने से लगाओ, ताकि सिर सुरक्षित रहे।') },
        { statement: bi('In Self-check, you compare your number with your own last number.', 'खुद की जाँच में अपना अंक अपने पिछले अंक से मिलाते हैं।'), isTrue: true, why: bi('Self-check is about your own growth, not about beating others.', 'खुद की जाँच अपनी प्रगति के लिए है, दूसरों को हराने के लिए नहीं।') },
        { statement: bi('In Three-legged play, you run fast while picking up the ball.', 'समन्वय से सफलता में गेंद उठाते समय तेज़ दौड़ते हैं।'), isTrue: false, why: bi('Stand still while you pick up the ball, so nobody falls.', 'गेंद उठाते समय रुक जाओ, ताकि कोई न गिरे।') },
      ],
    },
    {
      id: 'c4-physical-ch1-match',
      kind: 'match',
      title: bi('Match the game to what you do', 'खेल को उसके काम से मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड चुनो, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('Throwing and catching games', 'फेंकने और लपकने के खेल'),
          pairs: [
            { left: bi('Overhead Reverse Toss', 'सिर के ऊपर से पीछे फेंकना'), right: bi('Toss it back over your head', 'सिर के ऊपर से पीछे फेंको') },
            { left: bi('Throw it Back', 'पुनः फेंको'), right: bi(`Chest pass, then ${BM.throwBack.jacks} jumping jacks`, `चेस्ट-पास, फिर ${BM.throwBack.jacks} जंपिंग जैक`) },
            { left: bi('Bucket it Up', 'बाल्टी भरो'), right: bi('Throw balls into a bucket', 'गेंदें बाल्टी में डालो') },
            { left: bi('Meethe Angoor', 'मीठे अंगूर'), right: bi('Catch at the top of a jump', 'कूदकर सबसे ऊपर लपको') },
          ],
          why: bi('Each game practises throwing and catching in a different way.', 'हर खेल फेंकने और लपकने का अलग अभ्यास है।'),
        },
        {
          prompt: bi('Kicking games', 'किक के खेल'),
          pairs: [
            { left: bi('Dribble and Pass', 'ड्रिबल और पास'), right: bi('Tap the ball between your feet', 'गेंद पैरों के बीच थपथपाओ') },
            { left: bi('Drop it to Kick it', 'हवाई किक'), right: bi('Kick before it bounces', 'टप्पे से पहले किक करो') },
            { left: bi('Between the Door', 'द्वार के मध्य'), right: bi('Kick between two cones', 'दो शंकुओं के बीच किक') },
            { left: bi('Zig-zag Kicking', 'तिर्यक पदाघात'), right: bi('Pass 1 to 2 to 3, across', '1 से 2 से 3, टेढ़े-मेढ़े पास') },
          ],
          why: bi('These games train kicking and receiving with the feet.', 'ये खेल पैरों से किक करना और प्राप्त करना सिखाते हैं।'),
        },
        {
          prompt: bi('Striking games', 'प्रहार के खेल'),
          pairs: [
            { left: bi('Balloon Race', 'गुब्बारा दौड़'), right: bi('Hit the balloon, never hold it', 'गुब्बारा मारो, पकड़ो नहीं') },
            { left: bi('Bowling', 'गेंदबाज़ी'), right: bi('Roll a ball at the cones', 'गेंद लुढ़काकर शंकु गिराओ') },
            { left: bi('Tap the Ball', 'गेंद को थपथपाना'), right: bi('Keep a ball up with a bat', 'बल्ले से गेंद ऊपर रखो') },
            { left: bi('Play it Together', 'साथ मिलकर खेलें'), right: bi(`${BM.together.hits} hits with a partner`, `साथी के साथ ${BM.together.hits} प्रहार`) },
          ],
          why: bi('Striking means hitting something with a racquet, a bat or the hand.', 'प्रहार का मतलब रैकेट, बल्ले या हाथ से किसी चीज़ को मारना है।'),
        },
        {
          prompt: bi('Which body part does the job?', 'यह काम शरीर का कौन-सा भाग करता है?'),
          pairs: [
            { left: bi('Palms like a cup', 'प्याले जैसी हथेलियाँ'), right: bi('Catching', 'लपकना') },
            { left: bi('Foot moves back a little', 'पैर थोड़ा पीछे'), right: bi('Receiving the ball', 'गेंद प्राप्त करना') },
            { left: bi('Thumb and finger in a V', 'अंगूठा और उँगली V में'), right: bi('Holding the racquet', 'रैकेट पकड़ना') },
            { left: bi('Chin tucked in', 'ठुड्डी अंदर'), right: bi('Rolling on a mat', 'चटाई पर लुढ़कना') },
          ],
          why: bi('Every skill uses the right body part in the right way.', 'हर कौशल में सही भाग का सही उपयोग होता है।'),
        },
        {
          prompt: bi('What do you need for the game?', 'खेल के लिए क्या चाहिए?'),
          pairs: [
            { left: bi('Bucket it Up', 'बाल्टी भरो'), right: bi('A bucket', 'बाल्टी') },
            { left: bi('Cross Together', 'एक साथ पार करना'), right: bi('Hula hoops and a cloth', 'हुला हूप और कपड़ा') },
            { left: bi('Roll Around', 'आस-पास लुढ़कना'), right: bi('Mats', 'चटाइयाँ') },
            { left: bi('Balloon Race', 'गुब्बारा दौड़'), right: bi('A balloon', 'गुब्बारा') },
            { left: bi('Bowling', 'गेंदबाज़ी'), right: bi('Cones and a ball', 'शंकु और गेंद') },
          ],
          why: bi('Each game in the book lists the things you need to play it.', 'किताब में हर खेल के लिए ज़रूरी सामान लिखा है।'),
        },
      ],
    },
    {
      id: 'c4-physical-ch1-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Big muscles or small muscles?', 'बड़ी मांसपेशियाँ या छोटी?'),
          bins: [bi('Big muscles', 'बड़ी मांसपेशियाँ'), bi('Small muscles', 'छोटी मांसपेशियाँ')],
          items: [
            { text: bi('Jumping', 'कूदना'), bin: 0 },
            { text: bi('Writing', 'लिखना'), bin: 1 },
            { text: bi('Kicking', 'किक करना'), bin: 0 },
            { text: bi('Drawing', 'चित्र बनाना'), bin: 1 },
            { text: bi('Throwing', 'फेंकना'), bin: 0 },
            { text: bi('Picking up a bead', 'मोती उठाना'), bin: 1 },
          ],
          why: bi('Gross motor skills use big muscles; fine motor skills use small hand muscles.', 'स्थूल कौशल में बड़ी, सूक्ष्म कौशल में हाथ की छोटी मांसपेशियाँ लगती हैं।'),
        },
        {
          prompt: bi('Hands or feet?', 'हाथ या पैर?'),
          bins: [bi('Hands', 'हाथ'), bi('Feet', 'पैर')],
          items: [
            { text: bi('Bucket it Up', 'बाल्टी भरो'), bin: 0 },
            { text: bi('Dribble and Pass', 'ड्रिबल और पास'), bin: 1 },
            { text: bi('Meethe Angoor', 'मीठे अंगूर'), bin: 0 },
            { text: bi('Between the Door', 'द्वार के मध्य'), bin: 1 },
            { text: bi('Throw it Back', 'पुनः फेंको'), bin: 0 },
            { text: bi('Foot Baseball', 'फुट बेसबॉल'), bin: 1 },
          ],
          why: bi('Throwing and catching games use the hands; kicking games use the feet.', 'फेंकने-लपकने में हाथ, किक के खेलों में पैर लगते हैं।'),
        },
        {
          prompt: bi('Safe or not safe?', 'सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('Play with a soft ball', 'नरम गेंद से खेलना'), bin: 0 },
            { text: bi('Push someone out of a hoop', 'किसी को हूप से धकेलना'), bin: 1 },
            { text: bi('Keep space around you', 'आसपास जगह रखना'), bin: 0 },
            { text: bi('Keep playing when hurt', 'चोट लगने पर भी खेलना'), bin: 1 },
            { text: bi('Roll only on a mat', 'केवल चटाई पर लुढ़कना'), bin: 0 },
            { text: bi('Throw a stone', 'पत्थर फेंकना'), bin: 1 },
          ],
          why: bi('Soft balls, space and mats keep you safe. Pushing and playing hurt do not.', 'नरम गेंद, खाली जगह और चटाई सुरक्षित रखती हैं। धक्का देना और चोट में खेलना नहीं।'),
        },
        {
          prompt: bi('Push Circuit or Leg Circuit?', 'चक्रीय धक्का या पद चक्र?'),
          bins: [bi('Push Circuit', 'चक्रीय धक्का'), bi('Leg Circuit', 'पद चक्र')],
          items: [
            { text: bi('Push against a wall', 'दीवार पर धक्का'), bin: 0 },
            { text: bi(`${LEG_CIRCUIT.squats} squats`, `${LEG_CIRCUIT.squats} उठक-बैठक`), bin: 1 },
            { text: bi(`${PUSH_CIRCUIT.kneePushUps} knee push-ups`, `${PUSH_CIRCUIT.kneePushUps} घुटनों वाले पुश-अप`), bin: 0 },
            { text: bi('Lunges', 'लंज'), bin: 1 },
            { text: bi('Push and pull a box', 'डिब्बा धकेलना-खींचना'), bin: 0 },
            { text: bi('Calf raises', 'एड़ियाँ ऊपर-नीचे'), bin: 1 },
          ],
          why: bi('The Push Circuit makes the arms strong; the Leg Circuit makes the legs strong.', 'चक्रीय धक्का बाँहें और पद चक्र पैर मज़बूत बनाता है।'),
        },
        {
          prompt: bi('Flag up or flag down?', 'झंडा ऊपर या झंडा नीचे?'),
          bins: [bi('Flag up', 'झंडा ऊपर'), bi('Flag down', 'झंडा नीचे')],
          items: [
            { text: bi('Start the game', 'खेल शुरू करो'), bin: 0 },
            { text: bi('Stop and stand still', 'रुककर खड़े हो जाओ'), bin: 1 },
            { text: bi('Run around the hoops', 'हूपों के चारों ओर दौड़ो'), bin: 0 },
            { text: bi('Step into a hoop', 'हूप में खड़े हो जाओ'), bin: 1 },
          ],
          why: bi('The flag replaces the whistle: up to start, down to stop.', 'झंडा सीटी की जगह है: ऊपर शुरू, नीचे रुको।'),
        },
      ],
    },
    {
      id: 'c4-physical-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('This unit has ___ main movements.', 'इस इकाई में ___ मुख्य क्रियाएँ हैं।'), options: [bi('five', 'पाँच'), bi('three', 'तीन'), bi('ten', 'दस')], answer: 0, why: bi('Throw, catch, kick, receive and strike: five.', 'फेंकना, लपकना, किक, प्राप्त करना और प्रहार: पाँच।') },
        { sentence: bi(`In Overhead Reverse Toss, each team has ___ players.`, 'सिर के ऊपर से पीछे फेंकने में हर दल में ___ खिलाड़ी होते हैं।'), options: [bi(String(BM.reverseToss.team), String(BM.reverseToss.team)), bi(String(BM.throwBack.team), String(BM.throwBack.team)), bi('2', '2')], answer: 0, why: bi(`Teams of ${BM.reverseToss.team} stand one behind the other.`, `${BM.reverseToss.team}-${BM.reverseToss.team} के दल एक के पीछे एक खड़े होते हैं।`) },
        { sentence: bi('When the ball touches your foot, move the foot a little ___.', 'गेंद पैर को छुए तो पैर थोड़ा ___ ले जाओ।'), options: [bi('back', 'पीछे'), bi('up high', 'ऊपर'), bi('forward fast', 'तेज़ी से आगे')], answer: 0, why: bi('Taking the foot back slows the ball so it stays near you.', 'पैर पीछे करने से गेंद धीमी होकर पास रुकती है।') },
        { sentence: bi(`Foot Baseball uses ___ cones as bases.`, 'फुट बेसबॉल में ___ शंकु बेस होते हैं।'), options: [bi(String(BM.baseball.bases), String(BM.baseball.bases)), bi('2', '2'), bi('6', '6')], answer: 0, why: bi('Four cones in a square are the bases; one more is the pitcher\'s spot.', 'वर्ग में रखे चार शंकु बेस हैं; एक और गेंद रोल करने वाले की जगह है।') },
        { sentence: bi(`A goal: stand on one leg in a T for ___ seconds.`, 'एक लक्ष्य: एक पैर पर T बनाकर ___ सेकंड खड़े रहो।'), options: [bi(String(GOALS.tBalance), String(GOALS.tBalance)), bi(String(GOALS.jacks), String(GOALS.jacks)), bi('2', '2')], answer: 0, why: bi(`The book's example goal is ${GOALS.tBalance} seconds of T-balance.`, `किताब का उदाहरण लक्ष्य ${GOALS.tBalance} सेकंड का T-संतुलन है।`) },
        { sentence: bi('In Bowling, you ___ the ball along the ground.', 'गेंदबाज़ी में गेंद को ज़मीन पर ___ हो।'), options: [bi('roll', 'लुढ़काते'), bi('kick', 'किक करते'), bi('bounce', 'उछालते')], answer: 0, why: bi('The ball rolls on the ground to knock the cones down.', 'गेंद ज़मीन पर लुढ़ककर शंकु गिराती है।') },
      ],
    },
  ],
};
