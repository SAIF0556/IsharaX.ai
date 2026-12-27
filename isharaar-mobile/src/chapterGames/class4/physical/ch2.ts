/**
 * Chapter games for Class 4 Physical Education, chapter 2: Local and Traditional Games (स्थानीय एवं पारंपरिक खेल).
 * Book: Khel Yoga, deky102.pdf / dhky102.pdf (Unit 2, OG 1 to OG 13). Game ids start with `c4-physical-ch2-`.
 * Test: __tests__/chapterGames/class4/physical/ch2.test.ts.
 *
 * The games test the rules of the 12 games drawn in the lessons, the order of play, where each game comes from,
 * fair play and safe play. Sound cues are visual here too: the whistle is the teacher's flag and the called-out
 * colour is a picture card.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { GROUND, jointOf, kid, side, spot } from '@/lineart/gen/class4/physical/khel-kit';
import { BEAR_STEPS, BINDI_STEPS, CH2_DRAW, CH2_POSES, HANKY_STEPS, MARBLE_STEPS, OG, PULL_STEPS, RAID_STEPS } from '@/lineart/lessons/class4/physical/ch2';

const { bear, bentStick, clothBall, face, hanky, pil, marble, ring, squatter, treeTop } = CH2_DRAW;
const n = (k: number) => bi(String(k), String(k));

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 4,
  subject: 'physical',
  chapter: 2,
  topicId: 'class4.physical.2',
  games: [
    {
      id: 'c4-physical-ch2-quiz',
      kind: 'quiz',
      title: bi('Our games quiz', 'हमारे खेल: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Children hold hands in a circle. One is inside, one is outside. Which game is it?', 'बच्चे हाथ पकड़कर गोला बनाते हैं। एक अंदर है, एक बाहर। यह कौन-सा खेल है?'),
          options: [bi('Indur Beral', 'इंदुर बेराल'), bi('Puchi Khela', 'पूछी खेला'), bi('Gaind Tora', 'गेंद तोरा')],
          answer: 0,
          why: bi('In Indur Beral the rat is inside the circle and the cat is outside.', 'इंदुर बेराल में चूहा गोले के अंदर और बिल्ली बाहर होती है।'),
          scene: picture(d => {
            const pts = ring([160, 120], 60, 9);
            d.poly(pts, { role: 'grid', stroke: 2.5 });
            pts.forEach(p => spot(d, p, 'A'));
            spot(d, [160, 120], 'B', { r: 6 });
            spot(d, [270, 44], 'B', { r: 9 });
          }),
        },
        {
          question: bi('In Majhya Mamcha Patra, what does the den drop behind a child?', 'माझ्या मामाचं पत्र में दाँव वाला बच्चे के पीछे क्या गिराता है?'),
          options: [bi('A ball', 'एक गेंद'), bi('A handkerchief', 'एक रूमाल'), bi('A stick', 'एक छड़ी')],
          answer: 1,
          why: bi('The den walks round with a handkerchief and drops it behind someone.', 'दाँव वाला रूमाल लेकर घूमता है और किसी के पीछे गिरा देता है।'),
          scene: picture(d => {
            ring([160, 120], 58, 8).forEach(p => spot(d, p, 'A'));
            hanky(d, [104, 64], { at: 0.4 });
            spot(d, [80, 150], 'B', { r: 9 });
          }),
        },
        {
          question: bi('How do you sit in Puchi Khela?', 'पूछी खेला में कैसे बैठते हैं?'),
          options: [bi('In a deep squat', 'उकड़ू बैठकर'), bi('Lying on the back', 'पीठ के बल लेटकर'), bi('On a chair', 'कुर्सी पर')],
          answer: 0,
          why: bi('You squat in a circle and push one leg out, then the other, on each beat.', 'गोले में उकड़ू बैठकर हर ताल पर एक पैर आगे करते हो, फिर दूसरा।'),
          scene: picture(d => {
            ground(d);
            squatter(d, 110, GROUND);
            squatter(d, 200, GROUND, { legOut: true }, { at: 0.6 });
          }),
        },
        {
          question: bi('A stick bent at the end and a cloth ball. Which game is it?', 'सिरे से मुड़ी छड़ी और कपड़े की गेंद। यह कौन-सा खेल है?'),
          options: [bi('Silent Kabaddi', 'मूक कबड्डी'), bi('Anti Pil', 'अंटी पिल'), bi('Gaind Tora', 'गेंद तोरा')],
          answer: 2,
          why: bi('Gaind Tora is an Indian way of playing hockey, with a soft cloth ball.', 'गेंद तोरा हॉकी का भारतीय रूप है, जिसमें कपड़े की नरम गेंद होती है।'),
          scene: picture(d => {
            ground(d);
            const pose = side(CH2_POSES.stickLow);
            kid(d, 120, CH2_POSES.stickLow, { height: 116 });
            const b = bentStick(d, jointOf(pose, [120, GROUND], 116, 'hand'), 1, { at: 0.5 });
            clothBall(d, [b[0] + 8, GROUND - 8], 8, { at: 0.8 });
          }),
        },
        {
          question: bi('In Silent Kabaddi, what must the raider not do?', 'मूक कबड्डी में रेडर को क्या नहीं करना है?'),
          options: [bi('Laugh or smile', 'हँसना या मुस्कुराना'), bi('Cross the line', 'रेखा पार करना'), bi('Stand still', 'स्थिर खड़े रहना')],
          answer: 0,
          why: bi('The raider keeps a straight face. A laugh or a smile gives the other team a point.', 'रेडर गंभीर चेहरा रखता है। हँसी या मुस्कान पर दूसरे दल को अंक मिलता है।'),
          scene: picture(d => {
            face(d, [100, 110], 40, 'straight');
            face(d, [230, 110], 40, 'funny', { at: 0.6 });
          }),
        },
        {
          question: bi('In Turai Kar, what do the protectors guard?', 'तुरई कर में रक्षक किसकी रक्षा करते हैं?'),
          options: [bi('A ball', 'एक गेंद'), bi('A flag', 'एक झंडा'), bi('A tree', 'एक पेड़')],
          answer: 2,
          why: bi('The protectors lock elbows round a tree so the attackers cannot touch its trunk.', 'रक्षक पेड़ के चारों ओर कोहनियाँ फँसाते हैं ताकि आक्रमणकर्ता तना न छू सकें।'),
          scene: picture(d => {
            treeTop(d, [160, 120]);
            const guard = ring([160, 120], 36, OG.turaiTeam, 45);
            d.poly(guard, { role: 'grid', stroke: 2 });
            guard.forEach(p => spot(d, p, 'A'));
            ring([160, 120], 92, OG.turaiTeam, 0).forEach(p => spot(d, p, 'B', { at: 0.5 }));
          }),
        },
        {
          question: bi('Which marble plays first in Anti Pil?', 'अंटी पिल में कौन-सा कंचा पहले खेलता है?'),
          options: [bi('The one farthest away', 'सबसे दूर वाला'), bi('The one closest to the pil', 'पिल के सबसे पास वाला'), bi('The biggest one', 'सबसे बड़ा')],
          answer: 1,
          why: bi('After the throw, turns go by how close each marble is to the hole.', 'फेंकने के बाद बारी इस पर तय होती है कि कंचा गड्ढे के कितना पास है।'),
          scene: picture(d => {
            pil(d, [180, 120], 16);
            marble(d, [154, 112]);
            marble(d, [240, 160]);
            marble(d, [90, 70]);
          }),
        },
        {
          question: bi('In Chho Chho, how does the bear move?', 'छो छो में भालू कैसे चलता है?'),
          options: [bi('On hands and feet', 'हाथों और पैरों से'), bi('Hopping on one foot', 'एक पैर पर कूदकर'), bi('Rolling on the ground', 'ज़मीन पर लुढ़ककर')],
          answer: 0,
          why: bi('The bear walks on hands and feet and touches with one hand.', 'भालू हाथों और पैरों से चलता है और एक हाथ से छूता है।'),
          scene: picture(d => {
            ground(d);
            bear(d, 150, GROUND);
          }),
        },
      ],
    },
    {
      id: 'c4-physical-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: game rules', 'सही या गलत: खेल के नियम'),
      rounds: [
        { statement: bi('In Indur Beral, the circle helps the cat catch the rat.', 'इंदुर बेराल में गोला बिल्ली को चूहा पकड़ने में मदद करता है।'), isTrue: false, why: bi('The circle guards the rat and blocks the cat.', 'गोला चूहे की रक्षा करता है और बिल्ली को रोकता है।') },
        { statement: bi('In Chho Chho, the last child to stand up becomes the bear.', 'छो छो में सबसे अंत में खड़ा होने वाला भालू बनता है।'), isTrue: true, why: bi('Everyone stands when the leader points up; the slowest one is the bear.', 'मार्गदर्शक के ऊपर इशारा करने पर सब खड़े होते हैं; सबसे धीमा भालू बनता है।') },
        { statement: bi(`In Sundarikku Abhushanam Kuthal, a bindi close to the spot scores ${OG.bindi.close} point.`, `सुंद्रिकू आभूषणम कुथल में सही जगह के पास बिंदी पर ${OG.bindi.close} अंक मिलता है।`), isTrue: true, why: bi(`The exact spot scores ${OG.bindi.exact} points and close scores ${OG.bindi.close}.`, `ठीक जगह पर ${OG.bindi.exact} अंक और पास में ${OG.bindi.close} अंक।`) },
        { statement: bi('In Dhop Khela, a ball that hits you above the head sends you across.', 'धोप खेल में सिर के ऊपर गेंद लगे तो तुम दूसरी ओर जाते हो।'), isTrue: false, why: bi('Only a missed catch or a hit below the waist sends you across. Never aim at the head.', 'केवल न लपकने या कमर से नीचे लगने पर तुम उधर जाते हो। सिर पर कभी निशाना मत लगाओ।') },
        { statement: bi('In Anding Oka, you may start pulling before the flag.', 'एंडिंग ओका में झंडे से पहले खींच सकते हो।'), isTrue: false, why: bi('A fair start means everyone waits for the flag.', 'सही शुरुआत का अर्थ है कि सब झंडे का इंतज़ार करें।') },
        { statement: bi('In Puchi Khela, a tired player stops and leaves the circle.', 'पूछी खेला में थका खिलाड़ी रुककर गोले से बाहर आ जाता है।'), isTrue: true, why: bi('Stop when you are tired. The one who keeps going longest wins.', 'थकने पर रुको। सबसे देर तक टिकने वाला जीतता है।') },
        { statement: bi('In Turai Kar, an attacker who touches a protector is out.', 'तुरई कर में रक्षक को छूने वाला आक्रमणकर्ता बाहर हो जाता है।'), isTrue: true, why: bi('Attackers must reach the trunk without touching the protectors.', 'आक्रमणकर्ता को रक्षकों को छुए बिना तने तक पहुँचना है।') },
        { statement: bi('In Rinky Pinky Ponk, the den shows a picture card of what to touch.', 'रिंकी पिंकी पोंक में दाँव वाला छूने की चीज़ का चित्र-कार्ड दिखाता है।'), isTrue: true, why: bi('Everyone runs to touch that thing before the den catches them.', 'दाँव वाले के पकड़ने से पहले सब उस चीज़ को छूने दौड़ते हैं।') },
      ],
    },
    {
      id: 'c4-physical-ch2-match',
      kind: 'match',
      title: bi('Match the games', 'खेलों का मिलान'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड चुनो, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('What do you need for each game?', 'हर खेल के लिए क्या चाहिए?'),
          pairs: [
            { left: bi('Anti Pil', 'अंटी पिल'), right: bi('Marbles', 'कंचे') },
            { left: bi('Majhya Mamcha Patra', 'माझ्या मामाचं पत्र'), right: bi('A handkerchief', 'एक रूमाल') },
            { left: bi('Gaind Tora', 'गेंद तोरा'), right: bi('Bent sticks and a cloth ball', 'मुड़ी छड़ियाँ और कपड़े की गेंद') },
            { left: bi('Anding Oka', 'एंडिंग ओका'), right: bi('One stick for two players', 'दो खिलाड़ियों के लिए एक छड़ी') },
          ],
          why: bi('Each game needs only simple things, easy to find at school or home.', 'हर खेल के लिए साधारण चीज़ें चाहिए, जो स्कूल या घर में मिल जाती हैं।'),
        },
        {
          prompt: bi('Where is each game played? (from the book)', 'हर खेल कहाँ खेला जाता है? (किताब से)'),
          pairs: [
            { left: bi('Chho Chho', 'छो छो'), right: bi('Northeast India, Hornbill festival', 'पूर्वोत्तर भारत, हॉर्नबिल त्योहार') },
            { left: bi('Puchi Khela', 'पूछी खेला'), right: bi('Odisha, Kumar Purnima', 'ओडिशा, कुमार पूर्णिमा') },
            { left: bi('Turai Kar', 'तुरई कर'), right: bi('The Himalayan region', 'हिमालयी क्षेत्र') },
            { left: bi('Sundarikku Abhushanam Kuthal', 'सुंद्रिकू आभूषणम कुथल'), right: bi('South India', 'दक्षिण भारत') },
          ],
          why: bi('Every region of India has its own games, often played at festivals.', 'भारत के हर क्षेत्र के अपने खेल हैं, जो अक्सर त्योहारों पर खेले जाते हैं।'),
        },
        {
          prompt: bi('Who is who?', 'कौन क्या है?'),
          pairs: [
            { left: bi('Indur', 'इंदुर'), right: bi('The rat, inside the circle', 'चूहा, गोले के अंदर') },
            { left: bi('Beral', 'बेराल'), right: bi('The cat, outside the circle', 'बिल्ली, गोले के बाहर') },
            { left: bi('The raider', 'रेडर'), right: bi('Keeps a straight face', 'गंभीर चेहरा रखता है') },
            { left: bi('The protectors', 'रक्षक'), right: bi('Lock elbows round the tree', 'पेड़ के चारों ओर कोहनियाँ फँसाते हैं') },
          ],
          why: bi('Knowing your role tells you what to do in the game.', 'अपनी भूमिका जानने से पता चलता है कि खेल में क्या करना है।'),
        },
        {
          prompt: bi('What does each game help you build?', 'हर खेल किस बात में मदद करता है?'),
          pairs: [
            { left: bi('Anti Pil', 'अंटी पिल'), right: bi('Finger control and aim', 'उँगलियों पर नियंत्रण और निशाना') },
            { left: bi('Indur Beral', 'इंदुर बेराल'), right: bi('Teamwork', 'मिलकर काम करना') },
            { left: bi('Anding Oka', 'एंडिंग ओका'), right: bi('Strength and grip', 'शक्ति और पकड़') },
            { left: bi('Silent Kabaddi', 'मूक कबड्डी'), right: bi('Staying calm', 'शांत रहना') },
          ],
          why: bi('The book gives each game a purpose: a skill of the body or of the mind.', 'किताब हर खेल का उद्देश्य बताती है: शरीर या मन का कोई कौशल।'),
        },
        {
          prompt: bi('Signs you can see', 'देखकर समझने वाले संकेत'),
          pairs: [
            { left: bi('Flag up', 'झंडा ऊपर'), right: bi('Start', 'शुरू करो') },
            { left: bi('Flag down', 'झंडा नीचे'), right: bi('Stop', 'रुको') },
            { left: bi('Leader points up', 'मार्गदर्शक ऊपर इशारा करे'), right: bi('Stand and sign SKY', 'खड़े होकर आकाश का संकेत') },
            { left: bi('Tap on the shoulder', 'कंधे पर थपकी'), right: bi('Stop walking', 'चलना रोको') },
          ],
          why: bi('Signs you can see let everyone play, with no need to hear a whistle or a shout.', 'देखने वाले संकेतों से सब खेल सकते हैं, सीटी या आवाज़ सुनने की ज़रूरत नहीं।'),
        },
      ],
    },
    {
      id: 'c4-physical-ch2-order',
      kind: 'order',
      title: bi('Put the game in order', 'खेल को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        { prompt: bi('Anti Pil: what comes first?', 'अंटी पिल: पहले क्या आता है?'), items: [...MARBLE_STEPS], why: bi('Make the pil, throw the marbles, take turns by closeness, then shoot.', 'पिल बनाओ, कंचे फेंको, पास के क्रम से बारी लो, फिर निशाना लगाओ।') },
        { prompt: bi('Majhya Mamcha Patra: what comes first?', 'माझ्या मामाचं पत्र: पहले क्या आता है?'), items: [...HANKY_STEPS], why: bi('Sit, the den drops the handkerchief, chase, then the den tries to sit.', 'बैठो, दाँव वाला रूमाल गिराता है, पीछा करो, फिर दाँव वाला बैठने की कोशिश करता है।') },
        { prompt: bi('Chho Chho: what comes first?', 'छो छो: पहले क्या आता है?'), items: [...BEAR_STEPS], why: bi('The leader points, all stand and sign, the last one up is the bear, then the chase.', 'मार्गदर्शक इशारा करता है, सब खड़े होकर संकेत करते हैं, अंत वाला भालू, फिर पकड़ना।') },
        { prompt: bi('Anding Oka: what comes first?', 'एंडिंग ओका: पहले क्या आता है?'), items: [...PULL_STEPS], why: bi('Pair up, sit, hold the stick, and pull only when the flag goes up.', 'जोड़ी बनाओ, बैठो, छड़ी पकड़ो, और झंडा ऊपर होने पर ही खींचो।') },
        { prompt: bi('The bindi game: what comes first?', 'बिंदी का खेल: पहले क्या आता है?'), items: [...BINDI_STEPS], why: bi('Draw, look for a minute, walk with eyes closed, then place the bindi.', 'चित्र बनाओ, एक मिनट देखो, आँखें बंद करके चलो, फिर बिंदी लगाओ।') },
        { prompt: bi('Silent Kabaddi: what comes first?', 'मूक कबड्डी: पहले क्या आता है?'), items: [...RAID_STEPS], why: bi(`The raider crosses, the others try to make them laugh, and a straight face for ${OG.raidSeconds} seconds scores.`, `रेडर पार जाता है, दूसरे हँसाने की कोशिश करते हैं, ${OG.raidSeconds} सेकंड गंभीर चेहरे पर अंक।`) },
      ],
    },
    {
      id: 'c4-physical-ch2-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Fair play or not fair?', 'सही खेल या गलत?'),
          bins: [bi('Fair', 'सही'), bi('Not fair', 'गलत')],
          items: [
            { text: bi('Wait for the flag', 'झंडे का इंतज़ार करो'), bin: 0 },
            { text: bi('Pull before the flag', 'झंडे से पहले खींचो'), bin: 1 },
            { text: bi('Pairs of the same size', 'एक जैसे कद की जोड़ी'), bin: 0 },
            { text: bi('Peek in the bindi game', 'बिंदी के खेल में झाँकना'), bin: 1 },
            { text: bi('Funny faces, no touching', 'मज़ेदार चेहरे, छूना नहीं'), bin: 0 },
            { text: bi('Make fun of how someone looks', 'किसी के रूप का मज़ाक'), bin: 1 },
          ],
          why: bi('Fair play means the same rules for everyone and respect for every player.', 'सही खेल का अर्थ है सबके लिए एक नियम और हर खिलाड़ी का सम्मान।'),
        },
        {
          prompt: bi('Safe or not safe?', 'सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('A soft cloth ball', 'कपड़े की नरम गेंद'), bin: 0 },
            { text: bi('Stick kept below the waist', 'छड़ी कमर से नीचे'), bin: 0 },
            { text: bi('Stick swung over the head', 'छड़ी सिर के ऊपर घुमाना'), bin: 1 },
            { text: bi('A marble in the mouth', 'कंचा मुँह में'), bin: 1 },
            { text: bi('Stop when you are tired', 'थकने पर रुकना'), bin: 0 },
            { text: bi('Push the cat hard', 'बिल्ली को ज़ोर से धक्का'), bin: 1 },
          ],
          why: bi('Safe play keeps sticks low, marbles out of the mouth, and hands gentle.', 'सुरक्षित खेल में छड़ी नीचे, कंचे मुँह से दूर और हाथ कोमल रहते हैं।'),
        },
        {
          prompt: bi('Chasing game or aiming game?', 'पकड़ने का खेल या निशाने का खेल?'),
          bins: [bi('Chasing', 'पकड़ना'), bi('Aiming', 'निशाना')],
          items: [
            { text: bi('Majhya Mamcha Patra', 'माझ्या मामाचं पत्र'), bin: 0 },
            { text: bi('Anti Pil', 'अंटी पिल'), bin: 1 },
            { text: bi('Indur Beral', 'इंदुर बेराल'), bin: 0 },
            { text: bi('Gaind Tora', 'गेंद तोरा'), bin: 1 },
            { text: bi('Chho Chho', 'छो छो'), bin: 0 },
            { text: bi('Sundarikku Abhushanam Kuthal', 'सुंद्रिकू आभूषणम कुथल'), bin: 1 },
          ],
          why: bi('In chasing games someone runs after you; in aiming games you try to hit a spot.', 'पकड़ने के खेल में कोई तुम्हारे पीछे दौड़ता है; निशाने के खेल में किसी जगह पर निशाना लगाते हो।'),
        },
        {
          prompt: bi('Played in pairs or in teams?', 'जोड़ी में या दल में?'),
          bins: [bi('Pairs', 'जोड़ी'), bi('Teams', 'दल')],
          items: [
            { text: bi('Anding Oka', 'एंडिंग ओका'), bin: 0 },
            { text: bi('Dhop Khela', 'धोप खेल'), bin: 1 },
            { text: bi('Sundarikku Abhushanam Kuthal', 'सुंद्रिकू आभूषणम कुथल'), bin: 0 },
            { text: bi('Silent Kabaddi', 'मूक कबड्डी'), bin: 1 },
            { text: bi('Turai Kar', 'तुरई कर'), bin: 1 },
          ],
          why: bi('Anding Oka and the bindi game are for pairs; the others have two teams.', 'एंडिंग ओका और बिंदी का खेल जोड़ी में होते हैं; बाकी में दो दल होते हैं।'),
        },
        {
          prompt: bi('Before the game or after it?', 'खेल से पहले या बाद में?'),
          bins: [bi('Before', 'पहले'), bi('After', 'बाद में')],
          items: [
            { text: bi('Mark the play area', 'खेल का क्षेत्र बनाओ'), bin: 0 },
            { text: bi('Share a star and a wish', 'एक तारा और एक इच्छा बताओ'), bin: 1 },
            { text: bi('Make the teams', 'दल बनाओ'), bin: 0 },
            { text: bi('Talk about caring for trees', 'पेड़ों की देखभाल पर बात'), bin: 1 },
            { text: bi('Wait for the flag', 'झंडे का इंतज़ार'), bin: 0 },
            { text: bi('Say what you felt', 'बताओ कैसा लगा'), bin: 1 },
          ],
          why: bi('Get ready before you play, and sit in a circle to talk after.', 'खेलने से पहले तैयारी करो, और बाद में गोले में बैठकर बात करो।'),
        },
      ],
    },
    {
      id: 'c4-physical-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi(`In Indur Beral, ___ to ${OG.indur.max} children hold hands in a circle.`, `इंदुर बेराल में ___ से ${OG.indur.max} बच्चे हाथ पकड़कर गोला बनाते हैं।`), options: [n(OG.indur.min), n(3), n(20)], answer: 0, why: bi(`The circle has ${OG.indur.min} to ${OG.indur.max} children.`, `गोले में ${OG.indur.min} से ${OG.indur.max} बच्चे होते हैं।`) },
        { sentence: bi('In Silent Kabaddi, each raid lasts ___ seconds.', 'मूक कबड्डी में हर रेड ___ सेकंड की होती है।'), options: [n(5), n(OG.raidSeconds), n(90)], answer: 1, why: bi(`The raider keeps a straight face for ${OG.raidSeconds} seconds.`, `रेडर ${OG.raidSeconds} सेकंड तक गंभीर चेहरा रखता है।`) },
        { sentence: bi('In Turai Kar, each team has ___ players.', 'तुरई कर में हर दल में ___ खिलाड़ी होते हैं।'), options: [n(2), n(11), n(OG.turaiTeam)], answer: 2, why: bi(`Protectors and attackers have ${OG.turaiTeam} players each.`, `रक्षक और आक्रमणकर्ता, दोनों दलों में ${OG.turaiTeam}-${OG.turaiTeam} खिलाड़ी।`) },
        { sentence: bi('A bindi right on the spot scores ___ points.', 'ठीक जगह पर बिंदी लगे तो ___ अंक मिलते हैं।'), options: [n(OG.bindi.exact), n(OG.bindi.close), n(5)], answer: 0, why: bi(`Exact: ${OG.bindi.exact} points. Close: ${OG.bindi.close} point.`, `ठीक जगह: ${OG.bindi.exact} अंक। पास में: ${OG.bindi.close} अंक।`) },
        { sentence: bi('In Anti Pil, the small hole in the ground is called the ___.', 'अंटी पिल में ज़मीन के छोटे गड्ढे को ___ कहते हैं।'), options: [bi('goal', 'गोल'), bi('pil', 'पिल'), bi('den', 'दाँव')], answer: 1, why: bi('The pil is the hole the marbles must drop into.', 'पिल वह गड्ढा है जिसमें कंचे डालने होते हैं।') },
        { sentence: bi('In Chho Chho, the leader points up and everyone signs ___.', 'छो छो में मार्गदर्शक ऊपर इशारा करता है और सब ___ का संकेत करते हैं।'), options: [bi('SKY', 'आकाश'), bi('TREE', 'पेड़'), bi('STOP', 'रुको')], answer: 0, why: bi('The leader points to the sky; everyone stands and signs SKY.', 'मार्गदर्शक आकाश की ओर इशारा करता है; सब खड़े होकर आकाश का संकेत करते हैं।') },
      ],
    },
  ],
};
