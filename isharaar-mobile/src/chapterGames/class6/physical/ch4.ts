/**
 * Chapter games for Class 6 Physical Education, chapter 4: Basic Skills of Handball (हैंडबॉल के आधारभूत कौशल).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `physical-ch4-`.
 * Test: __tests__/chapterGames/class6/physical/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, person, personMoves, sidePose, thing } from '@/lineart/gen/figures';
import { arrowTo, cone, throwPose } from '@/lineart/gen/physical/ch4-handball';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'physical',
  chapter: 4,
  topicId: 'class6.physical.4',
  games: [
    {
      id: 'physical-ch4-skills-quiz',
      kind: 'quiz',
      title: bi('Handball skills quiz', 'हैंडबॉल कौशल प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The player bounces the ball again and again while moving. What skill is this?', 'खिलाड़ी चलते हुए गेंद को बार-बार उछालता है। यह कौन-सा कौशल है?'),
          options: [bi('Dribbling', 'ड्रिबलिंग'), bi('Catching', 'लपकना'), bi('Shooting', 'शूट करना')],
          answer: 0,
          why: bi('Bouncing the ball while moving is dribbling.', 'चलते हुए गेंद को उछालना ड्रिबलिंग है।'),
          scene: picture(d => {
            ground(d);
            personMoves(d, { at: [120, 196], poses: [{ pose: 'run', phase: 0.1 }, { pose: 'run', phase: 0.6 }], look: 'boy', height: 110, every: 0.6 });
            d.dot([[190, 130], [190, 188], [190, 130], [190, 188]].map(p => p as [number, number]), { role: 'accent', at: 0.4, dur: 2 });
          }),
        },
        {
          question: bi("Where do you aim a pass?", 'पास का लक्ष्य कहाँ होता है?'),
          options: [bi("Partner's torso", 'साथी का धड़'), bi("Partner's feet", 'साथी के पैर'), bi("Above partner's head", 'साथी के सिर के ऊपर')],
          answer: 0,
          why: bi("The pass is aimed at your partner's torso level.", 'पास साथी के धड़ के स्तर पर दिया जाता है।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [70, 196], pose: sidePose('throw', 0.5), look: 'girl', height: 104 });
            person(d, { at: [250, 196], pose: 'catch', facing: 'left', look: 'boy', height: 104 });
            arrowTo(d, [110, 130], [226, 138], { role: 'accent', at: 0.6 });
          }),
        },
        {
          question: bi('Which part of the hand holds the ball in dribbling?', 'ड्रिबलिंग में हाथ का कौन-सा भाग गेंद को पकड़ता है?'),
          options: [bi('Top of the fingers', 'अँगुलियों का ऊपरी भाग'), bi('The palm', 'हथेली'), bi('The wrist', 'कलाई')],
          answer: 0,
          why: bi('Fingertips give more control than the palm.', 'अँगुलियों से गेंद पर हथेली से अधिक नियंत्रण रहता है।'),
        },
        {
          question: bi('When do you let go of the ball in a jump shot?', 'जंप शॉट में गेंद कब छोड़ते हैं?'),
          options: [bi('At the highest point', 'सबसे ऊँचाई पर'), bi('When you land', 'ज़मीन पर आते समय'), bi('Before the jump', 'छलांग से पहले')],
          answer: 0,
          why: bi('The ball is thrown down at the top of the jump.', 'छलांग की ऊँचाई पर गेंद नीचे की ओर फेंकी जाती है।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [110, 196], pose: throwPose('release', 24), look: 'girl', height: 104 });
            thing(d, 'goal', { at: [270, 196], size: 24 });
            arrowTo(d, [150, 80], [250, 170], { role: 'accent', dash: true, at: 0.6 });
          }),
        },
        {
          question: bi('What is the "follow-through"?', '"फॉलो थ्रू" क्या है?'),
          options: [bi('Arm movement after letting go', 'गेंद छोड़ने के बाद भुजा की गति'), bi('How you stand before a throw', 'फेंकने से पहले खड़े होने का ढंग'), bi('How you hold the ball', 'गेंद पकड़ने का ढंग')],
          answer: 0,
          why: bi('After release, the arm keeps moving toward the target.', 'छोड़ने के बाद भुजा लक्ष्य की ओर चलती रहती है।'),
        },
        {
          question: bi('How far apart are your feet in the stance?', 'स्टांस में पैर कितने खुले रहते हैं?'),
          options: [bi('As wide as the shoulders', 'कंधों की चौड़ाई जितने'), bi('Together', 'आपस में सटे'), bi('As wide as possible', 'जितना हो सके उतने'), bi('One foot in front, one far back', 'एक पैर आगे, एक बहुत पीछे')],
          answer: 0,
          why: bi('Shoulder-wide feet keep the body steady.', 'कंधे जितने खुले पैर शरीर को स्थिर रखते हैं।'),
        },
      ],
    },
    {
      id: 'physical-ch4-games-quiz',
      kind: 'quiz',
      title: bi('Handball games quiz', 'हैंडबॉल खेल प्रश्नोत्तरी'),
      rounds: [
        {
          question: bi('The monkey blocks a pass. Who becomes the new monkey?', 'बंदर ने पास रोक लिया। नया बंदर कौन बनता है?'),
          options: [bi('The player who passed', 'पास देने वाला'), bi('The player who caught', 'पास पकड़ने वाला'), bi('The teacher', 'शिक्षक')],
          answer: 0,
          why: bi('The passer becomes the new monkey.', 'पास देने वाला नया बंदर बनता है।'),
        },
        {
          question: bi('In call and catch, what happens if you drop the ball?', 'बोलो और पकड़ो में गेंद गिराने पर क्या होता है?'),
          options: [bi('You are out', 'आप आउट होते हैं'), bi('You score a point', 'आपको अंक मिलता है'), bi('You throw again', 'आप फिर फेंकते हैं')],
          answer: 0,
          why: bi('A player who drops the ball is declared out.', 'गेंद गिराने वाला खिलाड़ी आउट घोषित होता है।'),
        },
        {
          question: bi('How many passes in a row does the 10-pass game need?', '10-पास खेल में लगातार कितने पास चाहिए?'),
          options: [bi('Ten', 'दस'), bi('Five', 'पाँच'), bi('Twenty', 'बीस')],
          answer: 0,
          why: bi('The team tries to finish ten passes in a row.', 'दल लगातार दस पास पूरे करने का प्रयास करता है।'),
        },
        {
          question: bi('In saints and devils, how many children are devils?', 'साधु और शैतान में कितने बच्चे शैतान हैं?'),
          options: [bi('Two', 'दो'), bi('One', 'एक'), bi('Four', 'चार')],
          answer: 0,
          why: bi('Four children are saints and two are devils.', 'चार बच्चे साधु और दो बच्चे शैतान होते हैं।'),
          scene: picture(d => {
            [[110, 80], [210, 80], [110, 150], [210, 150]].forEach(p => d.circle(p as [number, number], 10, { role: 'primary', fill: 'primary', fillOpacity: 0.3 }));
            [[160, 100], [160, 130]].forEach(p => d.circle(p as [number, number], 10, { role: 'accent' }));
            [[90, 60], [230, 60], [90, 170], [230, 170]].forEach(p => cone(d, p as [number, number], 6));
          }),
        },
        {
          question: bi('In the aim-by-voice game, after how many goals do teams swap roles?', 'शब्दभेदी लक्ष्य में कितने गोल के बाद दल भूमिकाएँ बदलते हैं?'),
          options: [bi('Five', 'पाँच'), bi('Three', 'तीन'), bi('Ten', 'दस')],
          answer: 0,
          why: bi('After five goals the teams change roles.', 'पाँच गोल के बाद दल भूमिकाएँ बदल लेते हैं।'),
        },
        {
          question: bi('In dodge ball, who may move and dodge?', 'चकमा गेंद में कौन घूम और चकमा दे सकता है?'),
          options: [bi('Players inside the circle', 'घेरे के अंदर के खिलाड़ी'), bi('Players outside the circle', 'घेरे के बाहर के खिलाड़ी'), bi('Nobody', 'कोई नहीं')],
          answer: 0,
          why: bi('Only the players inside may dodge.', 'केवल अंदर के खिलाड़ी चकमा दे सकते हैं।'),
        },
        {
          question: bi('In the chase game, how far apart do the two lines run?', 'पास और पीछा करना में दो पंक्तियाँ कितनी दूरी पर दौड़ती हैं?'),
          options: [bi('5 metres', '5 मीटर'), bi('2 metres', '2 मीटर'), bi('10 metres', '10 मीटर')],
          answer: 0,
          why: bi('The groups run parallel, 5 metres apart.', 'दोनों समूह 5 मीटर की दूरी पर समानांतर दौड़ते हैं।'),
        },
      ],
    },
    {
      id: 'physical-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: handball', 'सही या गलत: हैंडबॉल'),
      rounds: [
        { statement: bi('Players may touch the ball with their feet.', 'खिलाड़ी गेंद को पैरों से छू सकते हैं।'), isTrue: false, why: bi('Touching the ball with the feet is not allowed.', 'गेंद को पैरों से छूने की अनुमति नहीं है।') },
        { statement: bi('In the grip, the fingers are spread.', 'ग्रिप में अँगुलियाँ फैली रहती हैं।'), isTrue: true, why: bi('Spread fingers give control of the ball.', 'फैली अँगुलियों से गेंद पर नियंत्रण रहता है।') },
        { statement: bi('You should dribble with the ball above your head.', 'ड्रिबल करते समय गेंद सिर के ऊपर रखनी चाहिए।'), isTrue: false, why: bi('Keep the ball low, below the waist.', 'गेंद को नीचे, कमर के स्तर से नीचे रखें।') },
        { statement: bi('The arm moves forward and down after the ball is released.', 'गेंद छोड़ने के बाद भुजा आगे और नीचे जाती है।'), isTrue: true, why: bi('This follow-through makes the pass sure.', 'यह फॉलो थ्रू पास को अचूक बनाता है।') },
        { statement: bi('Handball needs agility, strength and clever skill.', 'हैंडबॉल में चपलता, शक्ति और युक्तिपूर्ण कौशल चाहिए।'), isTrue: true, why: bi('The book says handball asks for all three.', 'पुस्तक के अनुसार हैंडबॉल में तीनों चाहिए।') },
        { statement: bi('When you catch, keep your arms stiff and straight.', 'लपकते समय भुजाओं को अकड़ी और सीधी रखें।'), isTrue: false, why: bi('Bend the elbows and bring the ball toward the body.', 'कोहनियाँ मोड़ें और गेंद को शरीर की ओर लाएँ।') },
        { statement: bi('In the 10-pass game, a blocked ball goes to the other team.', '10-पास खेल में रोकी गई गेंद दूसरे दल को मिलती है।'), isTrue: true, why: bi('Possession changes to the defending team.', 'गेंद का अधिकार रक्षण दल को मिल जाता है।') },
      ],
    },
    {
      id: 'physical-ch4-match',
      kind: 'match',
      title: bi('Match handball ideas', 'हैंडबॉल की बातें मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each skill with what you do.', 'हर कौशल को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Pass', 'पास'), right: bi('Throw to a partner', 'साथी को फेंकना') },
            { left: bi('Catch', 'लपकना'), right: bi('Receive and hold the ball', 'गेंद को पकड़ना') },
            { left: bi('Dribble', 'ड्रिबल'), right: bi('Bounce while moving', 'चलते हुए उछालना') },
            { left: bi('Shoot', 'शूट'), right: bi('Throw at the goal', 'गोल पर फेंकना') },
          ],
          why: bi('These are the main handball skills.', 'ये हैंडबॉल के मुख्य कौशल हैं।'),
        },
        {
          prompt: bi('Match each game with its idea.', 'हर खेल को उसके विचार से मिलाओ।'),
          pairs: [
            { left: bi('Monkey in the middle', 'बीच का बंदर'), right: bi('Touch the pass', 'पास को छूना') },
            { left: bi('Call and catch', 'बोलो और पकड़ो'), right: bi('Call a name first', 'पहले नाम पुकारना') },
            { left: bi('10-pass game', '10-पास खेल'), right: bi('Ten passes in a row', 'लगातार दस पास') },
            { left: bi('Dodge ball', 'चकमा गेंद'), right: bi('Move away from the ball', 'गेंद से बचना') },
          ],
          why: bi('Each game trains a skill in a fun way.', 'हर खेल मज़ेदार ढंग से एक कौशल सिखाता है।'),
        },
        {
          prompt: bi('Match the part of a skill with its meaning.', 'कौशल के भाग को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Stance', 'स्टांस'), right: bi('How you stand', 'खड़े होने का ढंग') },
            { left: bi('Grip', 'ग्रिप'), right: bi('How you hold the ball', 'गेंद पकड़ने का ढंग') },
            { left: bi('Follow-through', 'फॉलो थ्रू'), right: bi('Arm movement after release', 'छोड़ने के बाद भुजा की गति') },
          ],
        },
        {
          prompt: bi('Match each number with its fact.', 'हर संख्या को उसकी बात से मिलाओ।'),
          pairs: [
            { left: bi('90°', '90°'), right: bi('Elbow bend when throwing', 'फेंकते समय कोहनी का कोण') },
            { left: bi('5 m', '5 मीटर'), right: bi('Distance between running lines', 'दौड़ती पंक्तियों की दूरी') },
            { left: bi('4 m', '4 मीटर'), right: bi('Distance between corner cones', 'कोने के शंकुओं की दूरी') },
            { left: bi('5 goals', '5 गोल'), right: bi('Then teams swap roles', 'फिर दल भूमिका बदलते हैं') },
          ],
        },
        {
          prompt: bi('Match the body part with its job.', 'शरीर के भाग को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Fingertips', 'अँगुलियों के सिरे'), right: bi('Control the dribble', 'ड्रिबल पर नियंत्रण') },
            { left: bi('Eyes', 'आँखें'), right: bi('Watch the ball', 'गेंद को देखना') },
            { left: bi('Head up', 'सिर ऊपर'), right: bi('See open space', 'खुली जगह देखना') },
            { left: bi('Wrist flick', 'कलाई का झटका'), right: bi('Point the pass', 'पास को लक्ष्य की ओर करना') },
          ],
        },
      ],
    },
    {
      id: 'physical-ch4-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Passing: put the steps in order.', 'पास करना: चरणों को क्रम में लगाओ।'),
          items: [bi('Stand with feet shoulder-wide', 'पैर कंधे की चौड़ाई में रखकर खड़े हों'), bi('Hold the ball with spread fingers', 'फैली अँगुलियों से गेंद पकड़ें'), bi("Aim at partner's torso", 'साथी के धड़ पर लक्ष्य करें'), bi('Arm back, then up, let go', 'भुजा पीछे, फिर ऊपर, गेंद छोड़ें'), bi('Arm follows forward and down', 'भुजा आगे और नीचे जाए')],
          why: bi('Stance, grip, aim, throw, follow-through.', 'स्टांस, ग्रिप, लक्ष्य, फेंकना, फॉलो थ्रू।'),
        },
        {
          prompt: bi('Catching: put the steps in order.', 'लपकना: चरणों को क्रम में लगाओ।'),
          items: [bi('Knees a little bent, lean forward', 'घुटने थोड़े मुड़े, आगे झुकें'), bi('Hands in front, fingers wide', 'हाथ सामने, अँगुलियाँ चौड़ी'), bi('Eyes on the ball', 'नज़र गेंद पर'), bi('Catch with fingers and palm pad', 'अँगुलियों और हथेली के गद्दे से पकड़ें'), bi('Bring the ball toward the body', 'गेंद को शरीर की ओर लाएँ')],
          why: bi('First get ready, then catch, then soften the ball.', 'पहले तैयार हों, फिर पकड़ें, फिर गेंद का बल कम करें।'),
        },
        {
          prompt: bi('Jump shot: put the steps in order.', 'जंप शॉट: चरणों को क्रम में लगाओ।'),
          items: [bi('Turn sideways to the goal', 'गोल की ओर पाश्र्व में खड़े हों'), bi('Raise the elbow behind the head', 'कोहनी सिर के पीछे उठाएँ'), bi('Jump up', 'ऊपर छलांग लगाएँ'), bi('Throw the ball down at the top', 'ऊँचाई पर गेंद नीचे फेंकें'), bi('Let the hand move freely', 'हाथ को मुक्त चलने दें')],
          why: bi('Get ready, jump, throw, then follow through.', 'तैयारी, छलांग, फेंकना, फिर फॉलो थ्रू।'),
        },
        {
          prompt: bi('10-pass game: put the steps in order.', '10-पास खेल: चरणों को क्रम में लगाओ।'),
          items: [bi('Make two teams', 'दो दल बनाएँ'), bi('The team with the ball starts', 'गेंद वाला दल शुरू करे'), bi('Pass to open spaces', 'खुले स्थान पर पास दें'), bi('The ball is blocked or falls', 'गेंद रुके या गिर जाए'), bi('The other team starts its passes', 'दूसरा दल अपने पास शुरू करे')],
        },
        {
          prompt: bi('Saints and devils relay: put the steps in order.', 'साधु और शैतान रिले: चरणों को क्रम में लगाओ।'),
          items: [bi('The whistle blows', 'सीटी बजती है'), bi('Player 1 dribbles twice', 'खिलाड़ी 1 दो बार ड्रिबल करता है'), bi('Player 1 throws to player 2', 'खिलाड़ी 1 खिलाड़ी 2 की ओर फेंकता है'), bi("Player 1 takes player 2's place", 'खिलाड़ी 1 खिलाड़ी 2 की जगह लेता है')],
        },
        {
          prompt: bi('Call and catch: put the steps in order.', 'बोलो और पकड़ो: चरणों को क्रम में लगाओ।'),
          items: [bi('Make a circle', 'वृत्त बनाएँ'), bi('Throw and call a name', 'गेंद फेंककर नाम पुकारें'), bi('That player catches', 'वह खिलाड़ी पकड़ता है'), bi('A dropped ball means out', 'गिराने वाला आउट'), bi('The last player wins', 'अंत तक बचा खिलाड़ी जीतता है')],
        },
      ],
    },
    {
      id: 'physical-ch4-sort',
      kind: 'sort',
      title: bi('Sort the tips', 'सुझाव छाँटो'),
      rounds: [
        {
          prompt: bi('Is the tip for passing or dribbling?', 'यह सुझाव पास का है या ड्रिबल का?'),
          bins: [bi('Passing', 'पास'), bi('Dribbling', 'ड्रिबल')],
          items: [
            { text: bi('Aim at the torso', 'धड़ पर लक्ष्य करें'), bin: 0 },
            { text: bi('Fingertips on the ball', 'गेंद पर अँगुलियों के सिरे'), bin: 1 },
            { text: bi('Ball below the waist', 'गेंद कमर से नीचे'), bin: 1 },
            { text: bi('Elbow bent 90° behind head', 'कोहनी सिर के पीछे 90°'), bin: 0 },
            { text: bi('Use both hands in turn', 'दोनों हाथों का प्रयोग'), bin: 1 },
            { text: bi('Quick wrist flick', 'कलाई का झटका'), bin: 0 },
          ],
        },
        {
          prompt: bi('Is the tip for catching or shooting?', 'यह सुझाव लपकने का है या शूट का?'),
          bins: [bi('Catching', 'लपकना'), bi('Shooting', 'शूट')],
          items: [
            { text: bi('Hands in front of the body', 'हाथ धड़ के सामने'), bin: 0 },
            { text: bi('Bring the ball toward you', 'गेंद को अपनी ओर लाएँ'), bin: 0 },
            { text: bi('Jump to the highest point', 'सबसे ऊँचाई तक छलांग'), bin: 1 },
            { text: bi('Free shoulder toward the goal', 'खाली कंधा गोल की ओर'), bin: 1 },
            { text: bi('Eyes on the ball path', 'नज़र गेंद के पथ पर'), bin: 0 },
            { text: bi('Throw the ball down at the goal', 'गेंद नीचे गोल की ओर फेंकें'), bin: 1 },
          ],
        },
        {
          prompt: bi('Where is the player in dodge ball?', 'चकमा गेंद में खिलाड़ी कहाँ है?'),
          bins: [bi('Outside the circle', 'घेरे के बाहर'), bi('Inside the circle', 'घेरे के अंदर')],
          items: [
            { text: bi('Throws the soft ball', 'नर्म गेंद फेंकता है'), bin: 0 },
            { text: bi('May dodge', 'चकमा दे सकता है'), bin: 1 },
            { text: bi('Stands one hand apart', 'एक हाथ की दूरी पर खड़ा'), bin: 0 },
            { text: bi('Moves around in the circle', 'घेरे में घूमता है'), bin: 1 },
            { text: bi('Tries not to be hit', 'गेंद से बचने की कोशिश'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which game does the clue belong to?', 'यह संकेत किस खेल का है?'),
          bins: [bi('Monkey in the middle', 'बीच का बंदर'), bi('Call and catch', 'बोलो और पकड़ो')],
          items: [
            { text: bi('A player stands in the middle', 'एक खिलाड़ी बीच में खड़ा'), bin: 0 },
            { text: bi('A name is called', 'नाम पुकारा जाता है'), bin: 1 },
            { text: bi('A dropped ball means out', 'गिराने पर आउट'), bin: 1 },
            { text: bi('The passer becomes the monkey', 'पास देने वाला बंदर बनता है'), bin: 0 },
            { text: bi('There can be 2 or 3 monkeys', '2 या 3 बंदर हो सकते हैं'), bin: 0 },
            { text: bi('The last player wins', 'अंत तक बचा खिलाड़ी जीतता है'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it before the throw or after it?', 'यह फेंकने से पहले है या बाद में?'),
          bins: [bi('Ready position', 'तैयारी'), bi('After the throw', 'फेंकने के बाद')],
          items: [
            { text: bi('Feet shoulder-wide', 'पैर कंधे की चौड़ाई में'), bin: 0 },
            { text: bi('Hand moves forward and down', 'हाथ आगे और नीचे जाता है'), bin: 1 },
            { text: bi('Elbow raised behind head', 'कोहनी सिर के पीछे उठी'), bin: 0 },
            { text: bi('Arm moves freely', 'भुजा मुक्त चलती है'), bin: 1 },
            { text: bi('Eyes on the target', 'नज़र लक्ष्य पर'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'physical-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('In dribbling, hold the ball with your fingertips, not the ___.', 'ड्रिबलिंग में गेंद को अँगुलियों के सिरों से पकड़ें, ___ से नहीं।'), options: [bi('palm', 'हथेली'), bi('wrist', 'कलाई'), bi('elbow', 'कोहनी')], answer: 0, why: bi('Fingertips give better control.', 'अँगुलियों से बेहतर नियंत्रण मिलता है।') },
        { sentence: bi("Pass the ball to your partner's ___.", 'गेंद को साथी के ___ की ओर पास दें।'), options: [bi('torso', 'धड़'), bi('feet', 'पैरों'), bi('head', 'सिर')], answer: 0, why: bi('Torso level is easiest to catch.', 'धड़ के स्तर की गेंद पकड़ना आसान होता है।') },
        { sentence: bi('In a jump shot, let go at the ___ point of the jump.', 'जंप शॉट में छलांग के ___ बिंदु पर गेंद छोड़ें।'), options: [bi('highest', 'सबसे ऊँचे'), bi('lowest', 'सबसे नीचे'), bi('middle', 'बीच के')], answer: 0, why: bi('The ball is thrown down from the top.', 'ऊँचाई से गेंद नीचे की ओर फेंकी जाती है।') },
        { sentence: bi('Keep the dribbling ball below your ___.', 'ड्रिबल की गेंद अपनी ___ से नीचे रखें।'), options: [bi('waist', 'कमर'), bi('head', 'सिर'), bi('shoulder', 'कंधे')], answer: 0, why: bi('A low ball is hard to snatch.', 'नीची गेंद को छीनना कठिन है।') },
        { sentence: bi('The arm moves forward and down in the ___.', 'भुजा ___ में आगे और नीचे जाती है।'), options: [bi('follow-through', 'फॉलो थ्रू'), bi('grip', 'ग्रिप'), bi('stance', 'स्टांस')], answer: 0, why: bi('Follow-through is the movement after release.', 'फॉलो थ्रू छोड़ने के बाद की गति है।') },
        { sentence: bi('Handball players may not touch the ball with their ___.', 'हैंडबॉल में खिलाड़ी गेंद को ___ से नहीं छू सकते।'), options: [bi('feet', 'पैरों'), bi('hands', 'हाथों'), bi('fingers', 'अँगुलियों')], answer: 0, why: bi('Feet may not touch the ball.', 'पैरों से गेंद को छूने की अनुमति नहीं है।') },
      ],
    },
  ],
};
