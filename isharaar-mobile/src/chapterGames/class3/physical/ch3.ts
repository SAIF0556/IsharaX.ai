/**
 * Chapter games for Class 3 Physical Education, chapter 3: Strike the Ball (हिटिंग, गेंद पर प्रहार).
 * Book: Khel Yoga, ceky103.pdf / chky103.pdf. Game ids start with `c3-physical-ch3-`.
 * Test: __tests__/chapterGames/class3/physical/ch3.test.ts.
 *
 * The games test the steps of striking and receiving with a stick, the grip, safe swinging, and the rules of
 * BM 13 to BM 18.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { ball, balloon, coneTop, GROUND, jointOf, kid, polar, side, spot } from '@/lineart/gen/class3/physical/kit';
import { CH3_POSES, STICK_STEPS, STRIKE_STEPS } from '@/lineart/lessons/class3/physical/ch3';

const P = CH3_POSES;

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 3,
  subject: 'physical',
  chapter: 3,
  topicId: 'class3.physical.3',
  games: [
    {
      id: 'c3-physical-ch3-quiz',
      kind: 'quiz',
      title: bi('Strike the ball quiz', 'गेंद पर प्रहार: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does this child hold to strike the ball?', 'गेंद पर प्रहार के लिए यह बच्चा क्या पकड़े है?'),
          options: [bi('A cricket bat', 'क्रिकेट का बल्ला'), bi('A hockey stick', 'हॉकी स्टिक'), bi('A balloon', 'गुब्बारा')],
          answer: 0,
          why: bi('The flat, wide blade is a cricket bat.', 'चपटा, चौड़ा भाग क्रिकेट का बल्ला है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 120, P.hit, { height: 130 });
            const hand = jointOf(side(P.hit), [120, GROUND], 130, 'hand');
            d.line(polar(hand, -6, -40), polar(hand, 12, -40), { stroke: 3 });
            d.line(polar(hand, 12, -40), polar(hand, 46, -40), { role: 'accent', stroke: 7 });
          }),
        },
        {
          question: bi('This child is ready to receive. What is held low near the ground?', 'यह बच्चा रिसीव करने को तैयार है। ज़मीन के पास नीचे क्या है?'),
          options: [bi('A hockey stick', 'हॉकी स्टिक'), bi('A cricket bat', 'क्रिकेट का बल्ला'), bi('A flag', 'झंडा')],
          answer: 0,
          why: bi('In hockey, the stick stays low to stop the ball.', 'हॉकी में गेंद रोकने के लिए स्टिक नीचे रहती है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 120, P.low, { height: 130 });
            const hand = jointOf(side(P.low), [120, GROUND], 130, 'hand');
            const toe: [number, number] = [hand[0] + 20, GROUND - 2];
            d.path([hand, toe, [toe[0] + 9, toe[1] + 1], [toe[0] + 13, toe[1] - 4]], { role: 'accent', stroke: 4 });
            ball(d, [toe[0] + 24, GROUND - 6], 6);
          }),
        },
        {
          question: bi('In Strike the Balloon, what must not happen?', 'गुब्बारे पर वार करें में क्या नहीं होना चाहिए?'),
          options: [bi('The balloon touches the ground', 'गुब्बारा ज़मीन छू ले'), bi('The balloon goes up', 'गुब्बारा ऊपर जाए'), bi('You use your fingertips', 'अँगुलियों के सिरे लगें')],
          answer: 0,
          why: bi('Keep tapping so the balloon never lands.', 'थपथपाते रहो ताकि गुब्बारा कभी न गिरे।'),
          scene: picture(d => {
            ground(d);
            glyph(d, balloon, { at: [160, 90], size: 22 });
          }),
        },
        {
          question: bi('In Soft Ball Control, where do you push the ball?', 'गेंद पर नियंत्रण में गेंद को कहाँ से धकेलते हो?'),
          options: [bi('Through the gaps between cones', 'शंकुओं के बीच की खाली जगह से'), bi('Over the cones', 'शंकुओं के ऊपर से'), bi('Into a friend', 'मित्र की ओर ज़ोर से')],
          answer: 0,
          why: bi('Weave the ball between the cones with the stick.', 'स्टिक से गेंद को शंकुओं के बीच से निकालो।'),
          scene: picture(d => {
            d.rect([24, 50], [296, 210], { role: 'grid', stroke: 1.5 });
            ([[60, 150], [110, 100], [160, 160], [210, 96], [262, 150]] as const).forEach(p => coneTop(d, [p[0], p[1]]));
            ball(d, [36, 120], 6);
          }),
        },
        {
          question: bi('In Scoop in the Square, when does your team stop?', 'वर्ग में स्कूप में दल कब रुकता है?'),
          options: [bi('When a ball misses its square', 'जब गेंद अपना वर्ग चूक जाए'), bi('After the first scoop', 'पहले स्कूप के बाद'), bi('Never', 'कभी नहीं')],
          answer: 0,
          why: bi('Keep scooping to the next square until one misses.', 'अगले वर्ग की ओर स्कूप करते रहो, जब तक कोई चूक न जाए।'),
          scene: picture(d => {
            [96, 150, 210, 276].forEach((x, i) => {
              d.rect([x - 16, 104], [x + 16, 136], { role: 'grid', stroke: 2 });
              if (i < 2) {
                ball(d, [x, 120], 6);
              }
            });
            ball(d, [236, 140], 6, { role: 'accent' });
          }),
        },
        {
          question: bi('In Receiving with Stick, why must the receiver run?', 'स्टिक से गेंद रिसीव में रिसीव करने वाला क्यों दौड़ता है?'),
          options: [bi('The ball is sent away from them', 'गेंद उससे दूर भेजी जाती है'), bi('To leave the game', 'खेल छोड़ने के लिए'), bi('To catch with hands', 'हाथ से पकड़ने के लिए')],
          answer: 0,
          why: bi('The partner aims a little away, so the receiver moves to the ball.', 'साथी थोड़ा दूर गेंद भेजता है, तो रिसीव करने वाला गेंद तक जाता है।'),
          scene: picture(d => {
            d.rect([24, 40], [296, 210], { role: 'grid', stroke: 1.5 });
            spot(d, [60, 120], 'A', { r: 9 });
            spot(d, [250, 90], 'B', { r: 9 });
            ball(d, [236, 172], 6);
          }),
        },
      ],
    },
    {
      id: 'c3-physical-ch3-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        { prompt: bi('Striking with a bat: what comes first?', 'बल्ले से प्रहार: पहले क्या आता है?'), items: [...STRIKE_STEPS], why: bi('Stand ready, swing, hit, then let the bat go round.', 'तैयार खड़े हो, घुमाओ, मारो, फिर बल्ले को घूमने दो।') },
        {
          prompt: bi('Receiving with a stick: put it in order.', 'स्टिक से रिसीव: क्रम में लगाओ।'),
          items: [...STICK_STEPS, bi('The ball stops close to you', 'गेंद तुम्हारे पास रुकती है')],
          why: bi('Get ready, go low with soft hands, and the ball stops near you.', 'तैयार हो, नरम हाथों से नीचे झुको, और गेंद पास रुक जाती है।'),
        },
        {
          prompt: bi('Soft Ball Control: put the game in order.', 'गेंद पर नियंत्रण: खेल को क्रम में लगाओ।'),
          items: [bi('Place the cones', 'शंकु रखो'), bi('Flag up: start pushing', 'झंडा ऊपर: धकेलना शुरू'), bi('Stop at the last cone', 'अंतिम शंकु पर रुको'), bi('Turn and push back', 'मुड़ो और वापस धकेलो'), bi('Put the things away', 'सामान वापस रखो')],
          why: bi('Set up, play there and back, then tidy up.', 'तैयारी, आना-जाना, फिर सामान समेटो।'),
        },
        {
          prompt: bi('Playing Pass: put it in order.', 'पास का अभ्यास: क्रम में लगाओ।'),
          items: [bi('Stand facing your partner', 'साथी के सामने खड़े हो'), bi('Push the ball gently', 'गेंद धीरे से धकेलो'), bi('Partner stops the ball', 'साथी गेंद रोकता है'), bi('Partner passes it back', 'साथी वापस पास करता है')],
          why: bi('The receiver always stops the ball before passing.', 'रिसीव करने वाला पास करने से पहले गेंद रोकता है।'),
        },
        {
          prompt: bi('Scoop in the Square: put it in order.', 'वर्ग में स्कूप: क्रम में लगाओ।'),
          items: [bi('Player 1 aims at square 1', 'खिलाड़ी 1 वर्ग 1 पर'), bi('Player 2 aims at square 2', 'खिलाड़ी 2 वर्ग 2 पर'), bi('Player 3 aims at square 3', 'खिलाड़ी 3 वर्ग 3 पर'), bi('A miss: the turn ends', 'चूके: बारी खत्म')],
          why: bi('Each player aims one square farther until a ball misses.', 'हर खिलाड़ी एक वर्ग आगे निशाना लगाता है, जब तक गेंद चूक न जाए।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: strike the ball', 'सही या गलत: गेंद पर प्रहार'),
      rounds: [
        { statement: bi('In cricket, we strike the ball with a bat.', 'क्रिकेट में हम बल्ले से गेंद पर प्रहार करते हैं।'), isTrue: true, why: bi('The batter hits the ball with the bat.', 'बल्लेबाज़ बल्ले से गेंद मारता है।') },
        { statement: bi('Your weaker hand holds the top of the bat.', 'बल्ले के ऊपर कमज़ोर हाथ रहता है।'), isTrue: false, why: bi('The stronger hand goes on top.', 'ऊपर मज़बूत हाथ रहता है।') },
        { statement: bi('Keep your eyes on the ball when you hit.', 'प्रहार करते समय आँखें गेंद पर रखो।'), isTrue: true, why: bi('Watching the ball helps the bat meet it.', 'गेंद देखने से बल्ला उस तक पहुँचता है।') },
        { statement: bi('To receive with a stick, hold it high in the air.', 'स्टिक से रिसीव करते समय उसे हवा में ऊँचा रखो।'), isTrue: false, why: bi('Keep the stick low, close to the ground.', 'स्टिक नीचे, ज़मीन से सटाकर रखो।') },
        { statement: bi('It is safe to swing a bat when a friend is close by.', 'पास में मित्र हो तब बल्ला घुमाना सुरक्षित है।'), isTrue: false, why: bi('Swing only in your turn, with space all around you.', 'अपनी बारी में और चारों ओर खुली जगह हो तभी घुमाओ।') },
        { statement: bi('In Body and Balloon, the card shows which body part to use.', 'शरीर और गुब्बारा में कार्ड बताता है कि कौन-सा अंग लगाना है।'), isTrue: true, why: bi('The ringed part on the card is the one to use.', 'कार्ड पर घेरा हुआ अंग इस्तेमाल करना है।') },
        { statement: bi('After the game, leave the sticks on the ground.', 'खेल के बाद स्टिक ज़मीन पर छोड़ दो।'), isTrue: false, why: bi('Put the sticks, balls and cones back in their place.', 'स्टिक, गेंदें और शंकु उनकी जगह पर वापस रखो।') },
      ],
    },
    {
      id: 'c3-physical-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each game with what you need.', 'हर खेल को उसके सामान से मिलाओ।'),
          pairs: [
            { left: bi('Strike the Balloon', 'गुब्बारे पर वार करें'), right: bi('Balloons', 'गुब्बारे') },
            { left: bi('Soft Ball Control', 'गेंद पर नियंत्रण'), right: bi('Stick, soft ball, cones', 'स्टिक, नरम गेंद, शंकु') },
            { left: bi('Scoop in the Square', 'वर्ग में स्कूप'), right: bi('Stick, ball, marked squares', 'स्टिक, गेंद, बने वर्ग') },
          ],
          why: bi('Each game lists its things in the book.', 'किताब में हर खेल का सामान लिखा है।'),
        },
        {
          prompt: bi('Match the card to the body part you use.', 'कार्ड को उस अंग से मिलाओ जो लगाना है।'),
          pairs: [
            { left: bi('Card: ringed head', 'कार्ड: घेरा सिर पर'), right: bi('Hit with your head', 'सिर से मारो') },
            { left: bi('Card: ringed thigh', 'कार्ड: घेरा जाँघ पर'), right: bi('Lift your knee', 'घुटना उठाओ') },
            { left: bi('Card: ringed shoulder', 'कार्ड: घेरा कंधे पर'), right: bi('Bump with your shoulder', 'कंधे से उछालो') },
            { left: bi('Card: ringed hand', 'कार्ड: घेरा हाथ पर'), right: bi('Tap with your hand', 'हाथ से थपथपाओ') },
          ],
          why: bi('The ring on the card shows the part to use.', 'कार्ड पर घेरा बताता है कि कौन-सा अंग लगाना है।'),
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Strike', 'प्रहार'), right: bi('Hit the ball', 'गेंद पर मारना') },
            { left: bi('Receive', 'रिसीव'), right: bi('Stop the ball', 'गेंद रोकना') },
            { left: bi('Scoop', 'स्कूप'), right: bi('Lift the ball up', 'गेंद ऊपर उठाना') },
            { left: bi('Pass', 'पास'), right: bi('Send it to a friend', 'मित्र को देना') },
          ],
          why: bi('These are the words of this chapter.', 'ये इस अध्याय के शब्द हैं।'),
        },
        {
          prompt: bi('Match each sport with its tool.', 'हर खेल को उसके साधन से मिलाओ।'),
          pairs: [
            { left: bi('Cricket', 'क्रिकेट'), right: bi('Bat', 'बल्ला') },
            { left: bi('Hockey', 'हॉकी'), right: bi('Stick', 'स्टिक') },
            { left: bi('Football', 'फुटबॉल'), right: bi('Feet', 'पैर') },
          ],
          why: bi('Each sport strikes the ball in its own way.', 'हर खेल में गेंद पर अपने तरीके से प्रहार होता है।'),
        },
        {
          prompt: bi('Match each step with its number.', 'हर चरण को उसकी संख्या से मिलाओ।'),
          pairs: [
            { left: bi('Striking step 1', 'प्रहार चरण 1'), right: STRIKE_STEPS[0] },
            { left: bi('Striking step 2', 'प्रहार चरण 2'), right: STRIKE_STEPS[1] },
            { left: bi('Striking step 3', 'प्रहार चरण 3'), right: STRIKE_STEPS[2] },
            { left: bi('Striking step 4', 'प्रहार चरण 4'), right: STRIKE_STEPS[3] },
          ],
          why: bi('These match the numbered steps in the book.', 'ये किताब के क्रमवार चरणों से मिलते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch3-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      rounds: [
        {
          prompt: bi('Is it about the bat or the stick?', 'यह बल्ले की बात है या स्टिक की?'),
          bins: [bi('Bat', 'बल्ला'), bi('Stick', 'स्टिक')],
          items: [
            { text: bi('Stand sideways', 'बगल से खड़े हो'), bin: 0 },
            { text: bi('Swing it back', 'पीछे घुमाओ'), bin: 0 },
            { text: bi('Goes over the shoulder', 'कंधे के ऊपर जाता है'), bin: 0 },
            { text: bi('Held close to the ground', 'ज़मीन से सटाकर'), bin: 1 },
            { text: bi('Soft hands to stop', 'रोकने को नरम हाथ'), bin: 1 },
            { text: bi('Push between cones', 'शंकुओं के बीच धकेलो'), bin: 1 },
          ],
          why: bi('A bat swings to hit; a stick stays low to push and stop.', 'बल्ला मारने को घूमता है; स्टिक धकेलने और रोकने को नीचे रहती है।'),
        },
        {
          prompt: bi('Is it safe or not safe?', 'यह सुरक्षित है या नहीं?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'सुरक्षित नहीं')],
          items: [
            { text: bi('Swing in your turn', 'अपनी बारी में घुमाओ'), bin: 0 },
            { text: bi('Look around first', 'पहले चारों ओर देखो'), bin: 0 },
            { text: bi('Use a soft ball', 'नरम गेंद लो'), bin: 0 },
            { text: bi('Swing near a friend', 'मित्र के पास घुमाओ'), bin: 1 },
            { text: bi('Leave sticks on the path', 'रास्ते में स्टिक छोड़ो'), bin: 1 },
            { text: bi('Lift the stick high', 'स्टिक ऊँची उठाओ'), bin: 1 },
          ],
          why: bi('Space, turns and a soft ball keep everyone safe.', 'खुली जगह, बारी और नरम गेंद से सब सुरक्षित रहते हैं।'),
        },
        {
          prompt: bi('Do you play alone, in pairs or in teams?', 'अकेले, जोड़ी में या दल में?'),
          bins: [bi('Alone', 'अकेले'), bi('In pairs', 'जोड़ी में'), bi('In teams', 'दल में')],
          items: [
            { text: bi('Soft Ball Control', 'गेंद पर नियंत्रण'), bin: 0 },
            { text: bi('Playing Pass', 'पास का अभ्यास'), bin: 1 },
            { text: bi('Receiving with Stick', 'स्टिक से गेंद रिसीव'), bin: 1 },
            { text: bi('Scoop in the Square', 'वर्ग में स्कूप'), bin: 2 },
          ],
          why: bi('Some games build your own control; others need a partner or a team.', 'कुछ खेल अपना नियंत्रण बढ़ाते हैं; कुछ में साथी या दल चाहिए।'),
        },
        {
          prompt: bi('Is it gentle or strong?', 'यह धीरे है या ज़ोर से?'),
          bins: [bi('Gentle', 'धीरे'), bi('Strong', 'ज़ोर से')],
          items: [
            { text: bi('Tap a balloon', 'गुब्बारा थपथपाना'), bin: 0 },
            { text: bi('Soft hands on the stick', 'स्टिक पर नरम हाथ'), bin: 0 },
            { text: bi('First passes in pairs', 'जोड़ी में पहले पास'), bin: 0 },
            { text: bi('Hit with the bat', 'बल्ले से प्रहार'), bin: 1 },
            { text: bi('Faster passes later', 'बाद में तेज़ पास'), bin: 1 },
          ],
          why: bi('Muscles can use a little force or a lot.', 'मांसपेशियाँ थोड़ा या ज़्यादा बल लगा सकती हैं।'),
        },
        {
          prompt: bi('Is it fair play or not fair?', 'यह ईमानदार खेल है या नहीं?'),
          bins: [bi('Fair', 'ईमानदारी'), bi('Not fair', 'बेईमानी')],
          items: [
            { text: bi('Stop when your ball misses', 'गेंद चूके तो रुको'), bin: 0 },
            { text: bi('Wait for the flag', 'झंडे का इंतज़ार'), bin: 0 },
            { text: bi('Swap roles with your partner', 'साथी से भूमिका बदलो'), bin: 0 },
            { text: bi('Catch a balloon and hold it', 'गुब्बारा पकड़कर रखो'), bin: 1 },
            { text: bi('Say a missed scoop was in', 'चूका स्कूप सही बताओ'), bin: 1 },
            { text: bi('Keep the stick to yourself', 'स्टिक अपने पास रखो'), bin: 1 },
          ],
          why: bi('Fair players follow the rules and share turns.', 'ईमानदार खिलाड़ी नियम मानते हैं और बारी बाँटते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('In hockey, we use a ___ to push the ball.', 'हॉकी में गेंद धकेलने के लिए ___ का उपयोग करते हैं।'), options: [bi('stick', 'स्टिक'), bi('bat', 'बल्ले'), bi('net', 'जाल')], answer: 0, why: bi('Hockey is played with a stick.', 'हॉकी स्टिक से खेली जाती है।') },
        { sentence: bi('Before you hit, stand ___ with knees bent.', 'प्रहार से पहले घुटने मोड़कर ___ खड़े हो।'), options: [bi('sideways', 'बगल से'), bi('on one leg', 'एक पैर पर'), bi('far back', 'बहुत पीछे')], answer: 0, why: bi('Step 1: stand sideways, knees a little bent.', 'चरण 1: बगल से खड़े हो, घुटने थोड़े मुड़े।') },
        { sentence: bi('Hit the ball with your arms fully ___.', 'हाथ पूरे ___ करके गेंद पर प्रहार करो।'), options: [bi('stretched', 'सीधे'), bi('folded', 'मोड़कर'), bi('hidden', 'छिपाकर')], answer: 0, why: bi('Step 3: straight arms meet the ball.', 'चरण 3: सीधे हाथ गेंद तक पहुँचते हैं।') },
        { sentence: bi('To receive with a stick, use ___ hands.', 'स्टिक से रिसीव करने में ___ हाथ रखो।'), options: [bi('soft', 'नरम'), bi('stiff', 'अकड़े'), bi('wet', 'गीले')], answer: 0, why: bi('Soft hands let the stick give a little, so the ball stops.', 'नरम हाथों से स्टिक थोड़ा पीछे जाती है और गेंद रुकती है।') },
        { sentence: bi('In Strike the Balloon, each team has ___ balloons.', 'गुब्बारे पर वार करें में हर दल के पास ___ गुब्बारे होते हैं।'), options: [bi('5', '5'), bi('1', '1'), bi('20', '20')], answer: 0, why: bi('The book gives five balloons to each team.', 'किताब में हर दल को पाँच गुब्बारे मिलते हैं।') },
        { sentence: bi('After play, put the equipment back in its ___.', 'खेल के बाद सामान उसकी ___ पर वापस रखो।'), options: [bi('place', 'जगह'), bi('bag of toys', 'खिलौनों की थैली'), bi('pocket', 'जेब')], answer: 0, why: bi('Tidy equipment is safe and ready for next time.', 'समेटा हुआ सामान सुरक्षित और अगली बार के लिए तैयार रहता है।') },
      ],
    },
  ],
};
