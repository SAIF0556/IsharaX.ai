/**
 * Chapter games for Class 3 Physical Education, chapter 5: Local and Traditional Games (स्थानीय और परंपरागत खेल).
 * Book: Khel Yoga, ceky105.pdf / chky105.pdf. Game ids start with `c3-physical-ch5-`.
 * Test: __tests__/chapterGames/class3/physical/ch5.test.ts.
 *
 * The games test the rules of the traditional games in the picture lessons (OG 1 to OG 16), the visual cues
 * that replace the book's songs, calls and whistles, safe play with a soft ball, and fair play.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph, ground } from '@/lineart/gen/figures';
import { ball, flag, kid, longStick, spoonLemon, spot, stoneTower } from '@/lineart/gen/class3/physical/kit';
import { CH5_POSES, HOPSCOTCH_SQUARES, STONES } from '@/lineart/lessons/class3/physical/ch5';

const P = CH5_POSES;

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'physical',
  chapter: 5,
  topicId: 'class3.physical.5',
  games: [
    {
      id: 'c3-physical-ch5-quiz',
      kind: 'quiz',
      title: bi('Traditional games quiz', 'परंपरागत खेल: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi(`How many flat stones make the tower in Seven Stones?`, `सतोलिया में मीनार कितने चपटे पत्थरों से बनती है?`),
          options: [bi(String(STONES), String(STONES)), bi('3', '3'), bi('12', '12')],
          answer: 0,
          why: bi('The game is named after its seven stones.', 'इस खेल का नाम उसके सात पत्थरों से है।'),
          scene: picture(d => {
            ground(d);
            stoneTower(d, [160, 196], STONES, { w: 50, h: 10 });
          }),
        },
        {
          question: bi('In Kumir Denga, where can the crocodile catch you?', 'कुमीर डेंगा में मगरमच्छ तुम्हें कहाँ पकड़ सकता है?'),
          options: [bi('In the water', 'जल में'), bi('On land', 'थल पर'), bi('Anywhere at all', 'कहीं भी')],
          answer: 0,
          why: bi('Runners are safe on land and can be caught only in the water.', 'धावक थल पर सुरक्षित हैं; केवल जल में पकड़े जा सकते हैं।'),
          scene: picture(d => {
            d.rect([24, 40], [296, 216], { role: 'primary', fill: 'primary', fillOpacity: 0.12, stroke: 2 });
            d.rect([40, 60], [120, 120], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 2.5 });
            d.rect([200, 140], [280, 200], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 2.5 });
            spot(d, [160, 130], 'B', { r: 11 });
            spot(d, [80, 90], 'A');
          }),
        },
        {
          question: bi('The teacher shows the land card in Jal-Thal. Where do you jump?', 'जल-थल में शिक्षक थल का कार्ड दिखाते हैं। कहाँ कूदोगे?'),
          options: [bi('Outside the ring', 'घेरे के बाहर'), bi('Inside the ring', 'घेरे के अंदर'), bi('Stay still', 'वहीं रुको')],
          answer: 0,
          why: bi('Land card: outside. Water card: inside.', 'थल का कार्ड: बाहर। जल का कार्ड: अंदर।'),
          scene: picture(d => {
            d.rect([30, 50], [114, 110], { stroke: 2.5, fill: 'accent', fillOpacity: 0.2 });
            d.path([[42, 94], [62, 70], [76, 86], [90, 66], [102, 94]], { role: 'accent', stroke: 2.5 });
            d.circle([210, 140], 60, { stroke: 3 });
            spot(d, [210, 140], 'A');
          }),
        },
        {
          question: bi('In Bitta Kud, everyone jumped over the stick. What happens next?', 'बित्ता कूद में सब छड़ी के ऊपर से कूद गए। अब क्या होगा?'),
          options: [bi('The stick goes a little higher', 'छड़ी थोड़ी ऊँची होगी'), bi('The game stops', 'खेल रुक जाएगा'), bi('The stick goes away', 'छड़ी हटा दी जाएगी')],
          answer: 0,
          why: bi('The den pair raises the stick each round to make it harder.', 'दाम वाली जोड़ी हर दौर में छड़ी ऊँची करती है ताकि कठिन हो।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [90, 196], pose: 'sitCrossed', height: 100 });
            front(d, { at: [230, 196], pose: 'sitCrossed', height: 100, look: 'girl' });
            glyph(d, longStick, { at: [160, 174], size: 60 });
          }),
        },
        {
          question: bi('In Dodge Ball, where should the soft ball hit a dodger?', 'चकमा गेंद में नरम गेंद खिलाड़ी को कहाँ लगनी चाहिए?'),
          options: [bi('Below the knees', 'घुटनों के नीचे'), bi('On the head', 'सिर पर'), bi('On the face', 'चेहरे पर')],
          answer: 0,
          why: bi('Aim low with a soft ball so nobody gets hurt.', 'नरम गेंद से नीचे निशाना लो ताकि किसी को चोट न लगे।'),
          scene: picture(d => {
            ground(d);
            kid(d, 80, P.throwIt, { height: 108 });
            kid(d, 240, P.jump, { height: 108, look: 'girl', facing: 'left', y: 176 });
            ball(d, [262, 190], 6);
          }),
        },
        {
          question: bi('The flag goes up at the start line. What do you do in the Spoon Race?', 'आरंभ रेखा पर झंडा ऊपर जाता है। चम्मच दौड़ में क्या करोगे?'),
          options: [bi('Walk carefully to the finish', 'ध्यान से समापन तक चलो'), bi('Hold the lemon with a hand', 'नींबू हाथ से पकड़ो'), bi('Sit down', 'बैठ जाओ')],
          answer: 0,
          why: bi('Flag up means start. Keep your hands off the spoon and lemon.', 'झंडा ऊपर मतलब शुरू। चम्मच और नींबू को हाथ मत लगाओ।'),
          scene: picture(d => {
            ground(d);
            flag(d, [30, 50], 'up');
            kid(d, 160, P.walk, { height: 120 });
            glyph(d, spoonLemon, { at: [182, 90], size: 14 });
          }),
        },
      ],
    },
    {
      id: 'c3-physical-ch5-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        {
          prompt: bi('Seven Stones: put one turn in order.', 'सतोलिया: एक बारी को क्रम में लगाओ।'),
          items: [bi('Pile up the seven stones', 'सात पत्थरों की मीनार बनाओ'), bi('Knock the tower down', 'मीनार गिराओ'), bi('Rebuild it while defenders aim', 'बचाने वालों के निशाने में फिर बनाओ'), bi('Win a point', 'एक अंक जीतो')],
          why: bi('Build, knock down, rebuild without being hit, then score.', 'बनाओ, गिराओ, बिना गेंद लगे फिर बनाओ, फिर अंक।'),
        },
        {
          prompt: bi('Hopscotch: put one turn in order.', 'हॉपस्कॉच: एक बारी को क्रम में लगाओ।'),
          items: [bi('Throw the stone into a square', 'पत्थर खाने में फेंको'), bi('Hop up, skipping that square', 'वह खाना छोड़कर कूदते जाओ'), bi('Turn round at square 8', 'खाने 8 पर मुड़ो'), bi('Pick up the stone on the way back', 'लौटते समय पत्थर उठाओ')],
          why: bi('Throw, hop up, turn, and collect the stone as you come back.', 'फेंको, ऊपर कूदो, मुड़ो, और लौटते समय पत्थर उठाओ।'),
        },
        {
          prompt: bi('Aankh Micholi, our way: put it in order.', 'हमारी आँख मिचौली: क्रम में लगाओ।'),
          items: [bi('Cover the den’s eyes with a cloth', 'दाम की आँखों पर कपड़ा बाँधो'), bi('Tap the den gently on the shoulder', 'दाम के कंधे पर धीरे से थपकी'), bi('The den touches a player', 'दाम किसी खिलाड़ी को छूता है'), bi('The den guesses who it is', 'दाम बताता है कि वह कौन है')],
          why: bi('A tap shows the way; then the den touches and guesses.', 'थपकी रास्ता बताती है; फिर दाम छूकर पहचानता है।'),
        },
        {
          prompt: bi('Three-legged Race: put it in order.', 'तीन पैरों की दौड़: क्रम में लगाओ।'),
          items: [bi('Stand side by side', 'अगल-बगल खड़े हो'), bi('Tie the two inside legs', 'अंदर वाले दो पैर बाँधो'), bi('Step the tied legs first', 'पहले बँधे पैर बढ़ाओ'), bi('Then step the free legs', 'फिर खुले पैर बढ़ाओ')],
          why: bi('Tie up, then move the tied legs together before the free ones.', 'बाँधो, फिर खुले पैरों से पहले बँधे पैर साथ बढ़ाओ।'),
        },
        {
          prompt: bi('Tug of War: put it in order.', 'रस्साकशी: क्रम में लगाओ।'),
          items: [bi('Draw a centre line', 'बीच में रेखा खींचो'), bi('Hold the rope firmly', 'रस्सी मज़बूती से पकड़ो'), bi('Flag up: pull', 'झंडा ऊपर: खींचो'), bi('A team crosses the line', 'एक दल रेखा पार करता है'), bi('Let go gently', 'धीरे से छोड़ो')],
          why: bi('Set up, grip, pull at the flag, and let go gently at the end.', 'तैयारी, पकड़, झंडे पर खींचना, और अंत में धीरे से छोड़ना।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: traditional games', 'सही या गलत: परंपरागत खेल'),
      rounds: [
        { statement: bi('The same game can have different names in different parts of India.', 'एक ही खेल के भारत के अलग-अलग भागों में अलग नाम हो सकते हैं।'), isTrue: true, why: bi('Seven Stones is also called Pitthu, Lagori and Satolia.', 'सतोलिया को पिट्ठू और लगोरी भी कहते हैं।') },
        { statement: bi('In Pakdam-Pakdai, a touched runner becomes the den.', 'पकड़म-पकड़ाई में छुआ गया धावक दाम देता है।'), isTrue: true, why: bi('Whoever is touched chases next.', 'जिसे छुआ गया, अब वही पकड़ेगा।') },
        { statement: bi('In Hopscotch, you hop into the square with your stone.', 'हॉपस्कॉच में पत्थर वाले खाने में भी कूदते हैं।'), isTrue: false, why: bi('Always skip the square where your stone lies.', 'पत्थर वाले खाने को हमेशा छोड़ो।') },
        { statement: bi('In Hopscotch, stepping on a line ends your turn.', 'हॉपस्कॉच में रेखा पर पैर पड़ने से बारी खत्म हो जाती है।'), isTrue: true, why: bi('Keep your feet inside the squares.', 'पैर खानों के अंदर रखो।') },
        { statement: bi('Aim at the head in Dodge Ball to win fast.', 'चकमा गेंद में जल्दी जीतने के लिए सिर पर निशाना लो।'), isTrue: false, why: bi('Never aim at the head or face. Aim low.', 'सिर या चेहरे पर कभी निशाना मत लो। नीचे निशाना लो।') },
        { statement: bi('In the Spoon Race, you may hold the lemon with your hand.', 'चम्मच दौड़ में नींबू को हाथ से पकड़ सकते हो।'), isTrue: false, why: bi('Hands off! Dropped it? Stop, put it back and carry on.', 'हाथ मत लगाओ! गिर गया? रुको, वापस रखो और आगे चलो।') },
        { statement: bi('In Tug of War, let go of the rope gently, not suddenly.', 'रस्साकशी में रस्सी अचानक नहीं, धीरे से छोड़ो।'), isTrue: true, why: bi('A sudden let-go can make the other team fall.', 'अचानक छोड़ने से दूसरा दल गिर सकता है।') },
      ],
    },
    {
      id: 'c3-physical-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each game with what you need.', 'हर खेल को उसके सामान से मिलाओ।'),
          pairs: [
            { left: bi('Seven Stones', 'सतोलिया'), right: bi('Flat stones and a soft ball', 'चपटे पत्थर और नरम गेंद') },
            { left: bi('Spoon Race', 'चम्मच दौड़'), right: bi('A spoon and a lemon', 'चम्मच और नींबू') },
            { left: bi('Tug of War', 'रस्साकशी'), right: bi('A big rope', 'बड़ी रस्सी') },
            { left: bi('Three-legged Race', 'तीन पैरों की दौड़'), right: bi('A soft cloth', 'नरम कपड़ा') },
          ],
          why: bi('Each game needs a few simple things.', 'हर खेल के लिए कुछ सरल चीज़ें चाहिए।'),
        },
        {
          prompt: bi('Match each book cue with the sign we use.', 'किताब के संकेत को हमारे संकेत से मिलाओ।'),
          pairs: [
            { left: bi('Whistle to start', 'शुरू की सीटी'), right: bi('Flag up', 'झंडा ऊपर') },
            { left: bi('Singing in Aankh Micholi', 'आँख मिचौली का गाना'), right: bi('A tap on the shoulder', 'कंधे पर थपकी') },
            { left: bi('Kullam (pond) call', 'कुल्लम (तालाब) की पुकार'), right: bi('Water card', 'जल का कार्ड') },
            { left: bi('Kara (bank) call', 'कारा (किनारा) की पुकार'), right: bi('Land card', 'थल का कार्ड') },
          ],
          why: bi('Signs you can see let everyone play together.', 'दिखने वाले संकेतों से सब साथ खेल सकते हैं।'),
        },
        {
          prompt: bi('Match each game with who chases.', 'हर खेल को पकड़ने वाले से मिलाओ।'),
          pairs: [
            { left: bi('Kumir Denga', 'कुमीर डेंगा'), right: bi('The crocodile', 'मगरमच्छ') },
            { left: bi('Pakdam-Pakdai', 'पकड़म-पकड़ाई'), right: bi('The den', 'दाम देने वाला') },
            { left: bi('Dodge Ball', 'चकमा गेंद'), right: bi('The den with a soft ball', 'नरम गेंद वाला दाम') },
          ],
          why: bi('In each game a caught player takes over the chase.', 'हर खेल में पकड़ा गया खिलाड़ी अगला पकड़ने वाला बनता है।'),
        },
        {
          prompt: bi('Match each game with how you win.', 'हर खेल को जीतने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Tug of War', 'रस्साकशी'), right: bi('Pull them over the line', 'उन्हें रेखा पार खींचो') },
            { left: bi('Spoon Race', 'चम्मच दौड़'), right: bi('First with the lemon on', 'नींबू के साथ सबसे पहले') },
            { left: bi('Hopscotch', 'हॉपस्कॉच'), right: bi(`Finish all ${HOPSCOTCH_SQUARES} squares first`, `सबसे पहले सारे ${HOPSCOTCH_SQUARES} खाने`) },
            { left: bi('Seven Stones', 'सतोलिया'), right: bi('Rebuild the tower safely', 'मीनार सुरक्षित फिर बनाओ') },
          ],
          why: bi('Every game has its own way to win.', 'हर खेल में जीतने का अपना तरीका है।'),
        },
        {
          prompt: bi('Match each Hindi name with the game.', 'हर हिंदी नाम को खेल से मिलाओ।'),
          pairs: [
            { left: bi('Kumir', 'कुमीर'), right: bi('Crocodile', 'मगरमच्छ') },
            { left: bi('Kullam', 'कुल्लम'), right: bi('Pond', 'तालाब') },
            { left: bi('Kara', 'कारा'), right: bi('Bank', 'किनारा') },
            { left: bi('Rassa-Kashi', 'रस्साकशी'), right: bi('Tug of War', 'रस्सी खींचना') },
          ],
          why: bi('The game names tell you what the game is about.', 'खेल का नाम बताता है कि खेल किस बारे में है।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch5-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      rounds: [
        {
          prompt: bi('Is it a chasing game or a jumping game?', 'यह पकड़ने का खेल है या कूदने का?'),
          bins: [bi('Chasing', 'पकड़ना'), bi('Jumping', 'कूदना')],
          items: [
            { text: bi('Pakdam-Pakdai', 'पकड़म-पकड़ाई'), bin: 0 },
            { text: bi('Kumir Denga', 'कुमीर डेंगा'), bin: 0 },
            { text: bi('Aankh Micholi', 'आँख मिचौली'), bin: 0 },
            { text: bi('Bitta Kud', 'बित्ता कूद'), bin: 1 },
            { text: bi('Hopscotch', 'हॉपस्कॉच'), bin: 1 },
            { text: bi('Jal-Thal', 'जल-थल'), bin: 1 },
          ],
          why: bi('Some games are about catching; others are about jumping.', 'कुछ खेल पकड़ने के हैं; कुछ कूदने के।'),
        },
        {
          prompt: bi('Team game or play in pairs?', 'दल का खेल या जोड़ी में?'),
          bins: [bi('Teams', 'दल'), bi('Pairs', 'जोड़ी')],
          items: [
            { text: bi('Tug of War', 'रस्साकशी'), bin: 0 },
            { text: bi('Seven Stones', 'सतोलिया'), bin: 0 },
            { text: bi('Three-legged Race', 'तीन पैरों की दौड़'), bin: 1 },
            { text: bi('Bitta Kud', 'बित्ता कूद'), bin: 1 },
          ],
          why: bi('Teams pull or throw together; pairs jump or run together.', 'दल मिलकर खींचते या फेंकते हैं; जोड़ियाँ साथ कूदती या दौड़ती हैं।'),
        },
        {
          prompt: bi('Safe play or not safe?', 'सुरक्षित खेल या नहीं?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'सुरक्षित नहीं')],
          items: [
            { text: bi('Use a soft ball', 'नरम गेंद लो'), bin: 0 },
            { text: bi('Play on soft open ground', 'नरम खुली जगह पर खेलो'), bin: 0 },
            { text: bi('Stop if someone is hurt', 'चोट लगे तो रुको'), bin: 0 },
            { text: bi('Aim at the face', 'चेहरे पर निशाना'), bin: 1 },
            { text: bi('Let go of the rope suddenly', 'रस्सी अचानक छोड़ो'), bin: 1 },
            { text: bi('Carry a marble in your mouth', 'मुँह में कंचा रखो'), bin: 1 },
          ],
          why: bi('Soft balls, soft ground and care for others keep games safe.', 'नरम गेंद, नरम ज़मीन और दूसरों की परवाह से खेल सुरक्षित रहते हैं।'),
        },
        {
          prompt: bi('Water card or land card in Jal-Thal?', 'जल-थल में जल का कार्ड या थल का?'),
          bins: [bi('Water card', 'जल का कार्ड'), bi('Land card', 'थल का कार्ड')],
          items: [
            { text: bi('Jump inside the ring', 'घेरे के अंदर कूदो'), bin: 0 },
            { text: bi('Pond', 'तालाब'), bin: 0 },
            { text: bi('Kullam', 'कुल्लम'), bin: 0 },
            { text: bi('Jump outside the ring', 'घेरे के बाहर कूदो'), bin: 1 },
            { text: bi('River bank', 'नदी का किनारा'), bin: 1 },
            { text: bi('Kara', 'कारा'), bin: 1 },
          ],
          why: bi('Water means inside the ring; land means outside.', 'जल मतलब घेरे के अंदर; थल मतलब बाहर।'),
        },
        {
          prompt: bi('Is it fair play or not fair?', 'यह ईमानदार खेल है या नहीं?'),
          bins: [bi('Fair', 'ईमानदारी'), bi('Not fair', 'बेईमानी')],
          items: [
            { text: bi('Become the den when touched', 'छूने पर दाम दो'), bin: 0 },
            { text: bi('Help a friend who falls', 'गिरे मित्र की मदद करो'), bin: 0 },
            { text: bi('Let everyone join in', 'सबको शामिल करो'), bin: 0 },
            { text: bi('Peek under the blindfold', 'पट्टी के नीचे से झाँको'), bin: 1 },
            { text: bi('Hold the lemon with a hand', 'नींबू हाथ से पकड़ो'), bin: 1 },
            { text: bi('Pull before the flag', 'झंडे से पहले खींचो'), bin: 1 },
          ],
          why: bi('Fair players follow the rules and are kind to others.', 'ईमानदार खिलाड़ी नियम मानते हैं और दूसरों से अच्छा व्यवहार करते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Kumir means ___.', 'कुमीर का अर्थ है ___।'), options: [bi('crocodile', 'मगरमच्छ'), bi('river', 'नदी'), bi('ball', 'गेंद')], answer: 0, why: bi('In Kumir Denga, the crocodile guards the water.', 'कुमीर डेंगा में मगरमच्छ जल की रखवाली करता है।') },
        { sentence: bi(`A hopscotch grid has ___ squares.`, `हॉपस्कॉच में ___ खाने होते हैं।`), options: [bi(String(HOPSCOTCH_SQUARES), String(HOPSCOTCH_SQUARES)), bi('3', '3'), bi('20', '20')], answer: 0, why: bi('You hop up to 8 and back.', 'तुम 8 तक कूदकर वापस आते हो।') },
        { sentence: bi('In the Spoon Race, we put a ___ on the spoon.', 'चम्मच दौड़ में चम्मच पर ___ रखते हैं।'), options: [bi('lemon', 'नींबू'), bi('marble', 'कंचा'), bi('stone', 'पत्थर')], answer: 0, why: bi('A lemon is too big to swallow, so it is safer.', 'नींबू निगला नहीं जा सकता, इसलिए सुरक्षित है।') },
        { sentence: bi('In the Three-legged Race, a soft ___ ties two legs.', 'तीन पैरों की दौड़ में नरम ___ दो पैरों को बाँधता है।'), options: [bi('cloth', 'कपड़ा'), bi('rope', 'रस्सा'), bi('stick', 'डंडा')], answer: 0, why: bi('A soft cloth will not hurt your legs.', 'नरम कपड़े से पैरों को चोट नहीं लगती।') },
        { sentence: bi('In Aankh Micholi, the den’s ___ are covered with a cloth.', 'आँख मिचौली में दाम की ___ कपड़े से ढकी होती हैं।'), options: [bi('eyes', 'आँखें'), bi('hands', 'हथेलियाँ'), bi('feet', 'एड़ियाँ')], answer: 0, why: bi('Aankh means eye, so the den plays without looking.', 'आँख ढकी है, इसलिए दाम बिना देखे खेलता है।') },
        { sentence: bi('In Bitta Kud, players jump over a ___ held low.', 'बित्ता कूद में खिलाड़ी नीचे पकड़ी ___ के ऊपर से कूदते हैं।'), options: [bi('stick', 'छड़ी'), bi('wall', 'दीवार'), bi('ball', 'गेंद')], answer: 0, why: bi('The den pair holds a stick or cloth and raises it each round.', 'दाम वाली जोड़ी छड़ी या कपड़ा पकड़ती है और हर दौर में ऊँचा करती है।') },
      ],
    },
  ],
};
