/**
 * Chapter games for Class 4 Physical Education, chapter 3: Yoga (योग). Book: Khel Yoga, deky103.pdf / dhky103.pdf
 * (Unit 3: Yoga for Daily Life and Yoga Sadhana). Game ids start with `c4-physical-ch3-`.
 * Test: __tests__/chapterGames/class4/physical/ch3.test.ts.
 *
 * The games test the asanas by picture and by name, the order of the steps, breathing in and out with a movement,
 * safe practice, the parts of yoga in daily life, Yama and Niyama, and the two Krida Yoga games. Om and Bhramari
 * stay hums you feel, as in the lessons.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { mat, skel } from '@/lineart/gen/class4/physical/khel-kit';
import { ANULOMA_STEPS, CH3_DRAW, PADAHASTA_STEPS, PRACTICE, SETU_STEPS, SHAVASANA_STEPS } from '@/lineart/lessons/class4/physical/ch3';

const { bow, bridge, chinHand, crab, kneel, locust, rabbit, upsideV, FLOOR } = CH3_DRAW;
const n = (k: number) => bi(String(k), String(k));
const onMat = (d: Draw): void => mat(d, [160, FLOOR], 260);

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 4,
  subject: 'physical',
  chapter: 3,
  topicId: 'class4.physical.3',
  games: [
    {
      id: 'c4-physical-ch3-quiz',
      kind: 'quiz',
      title: bi('Yoga picture quiz', 'योग चित्र प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Forehead and palms on the mat, sitting on the heels. Which asana is this?', 'माथा और हथेलियाँ चटाई पर, एड़ियों पर बैठे। यह कौन-सा आसन है?'),
          options: [bi('Shashankasana', 'शशांकासन'), bi('Ushtrasana', 'उष्ट्रासन'), bi('Shavasana', 'शवासन')],
          answer: 0,
          why: bi('Shashankasana, the rabbit: the back is round and the forehead rests on the mat.', 'शशांकासन, यानी खरगोश: पीठ गोल और माथा चटाई पर।'),
          scene: picture(d => {
            onMat(d);
            skel(d, rabbit(110, FLOOR));
          }),
        },
        {
          question: bi('Lying on the back, hips lifted, hands at the ankles. Which asana is this?', 'पीठ के बल, कूल्हे ऊपर, हाथ टखनों पर। यह कौन-सा आसन है?'),
          options: [bi('Uttanapadasana', 'उत्तानपादासन'), bi('Setubandhasana', 'सेतुबंधासन'), bi('Shalabhasana', 'शलभासन')],
          answer: 1,
          why: bi('Setubandhasana, the bridge: the body arches up from the shoulders to the knees.', 'सेतुबंधासन, यानी पुल: शरीर कंधों से घुटनों तक पुल जैसा उठता है।'),
          scene: picture(d => {
            onMat(d);
            skel(d, bridge(70, FLOOR, true));
          }),
        },
        {
          question: bi('On the tummy, hands holding the ankles, chest and legs lifted. Which asana is this?', 'पेट के बल, हाथों से टखने पकड़े, छाती और पैर उठे। यह कौन-सा आसन है?'),
          options: [bi('Makarasana', 'मकरासन'), bi('Vakrasana', 'वक्रासन'), bi('Saral Dhanurasana', 'सरल धनुरासन')],
          answer: 2,
          why: bi('Saral Dhanurasana, the bow: the arched body looks like a bow.', 'सरल धनुरासन, यानी धनुष: मुड़ा शरीर धनुष जैसा दिखता है।'),
          scene: picture(d => {
            onMat(d);
            skel(d, bow(170, FLOOR, true));
          }),
        },
        {
          question: bi('On the tummy with both straight legs raised. Which asana is this?', 'पेट के बल, दोनों सीधे पैर उठे हुए। यह कौन-सा आसन है?'),
          options: [bi('Shalabhasana', 'शलभासन'), bi('Trikonasana', 'त्रिकोणासन'), bi('Setubandhasana', 'सेतुबंधासन')],
          answer: 0,
          why: bi('Shalabhasana, the locust: the hands stay under the thighs and the legs lift.', 'शलभासन, यानी टिड्डा: हाथ जाँघों के नीचे और पैर ऊपर।'),
          scene: picture(d => {
            onMat(d);
            skel(d, locust(170, FLOOR, true));
          }),
        },
        {
          question: bi('Kneeling, back arched, hands on the heels. Which asana is this?', 'घुटनों के बल, पीठ पीछे मुड़ी, हाथ एड़ियों पर। यह कौन-सा आसन है?'),
          options: [bi('Ardha Chakrasana', 'अर्ध चक्रासन'), bi('Ushtrasana', 'उष्ट्रासन'), bi('Shashankasana', 'शशांकासन')],
          answer: 1,
          why: bi('Ushtrasana, the camel. Do the full pose only if your body is ready.', 'उष्ट्रासन, यानी ऊँट। पूरा आसन तभी करो जब शरीर तैयार हो।'),
          scene: picture(d => {
            onMat(d);
            skel(d, kneel(180, FLOOR, 'full'));
          }),
        },
        {
          question: bi('The index fingertip touches the thumb tip. Which mudra is this?', 'तर्जनी की नोक अँगूठे की नोक से मिली है। यह कौन-सी मुद्रा है?'),
          options: [bi('Nasika Mudra', 'नासिका मुद्रा'), bi('Namaskara Mudra', 'नमस्कार मुद्रा'), bi('Chin Mudra', 'चिन मुद्रा')],
          answer: 2,
          why: bi('Chin Mudra joins the index finger and the thumb; the other three fingers stay straight.', 'चिन मुद्रा में तर्जनी और अँगूठा मिलते हैं; बाकी तीन उँगलियाँ सीधी रहती हैं।'),
          scene: picture(d => chinHand(d, [170, 120], 80)),
        },
        {
          question: bi('Hands and feet on the floor, hips high, knees straight. Which walk is this?', 'हाथ-पैर ज़मीन पर, कूल्हे ऊपर, घुटने सीधे। यह कौन-सी चाल है?'),
          options: [bi('Camel walk', 'ऊँट चाल'), bi('Crab walk', 'कर्क चाल'), bi('Toe walk', 'पंजों पर चलना')],
          answer: 0,
          why: bi('The camel walk makes an upside-down V. In the crab walk your tummy faces up.', 'ऊँट चाल में उल्टा V बनता है। कर्क चाल में पेट ऊपर की ओर होता है।'),
          scene: picture(d => {
            d.line([20, 196], [300, 196], { role: 'grid', stroke: 2 });
            skel(d, upsideV(170, 196));
          }),
        },
        {
          question: bi('Sitting, palms behind, hips lifted, tummy facing up. Which walk is this?', 'बैठकर, हथेलियाँ पीछे, कूल्हे ऊपर, पेट ऊपर की ओर। यह कौन-सी चाल है?'),
          options: [bi('Toe walk', 'पंजों पर चलना'), bi('Crab walk', 'कर्क चाल'), bi('Camel walk', 'ऊँट चाल')],
          answer: 1,
          why: bi('In the crab walk you move with hands and feet while the hips stay lifted.', 'कर्क चाल में कूल्हे उठाकर हाथ-पैरों से चलते हैं।'),
          scene: picture(d => {
            d.line([20, 196], [300, 196], { role: 'grid', stroke: 2 });
            skel(d, crab(170, 196));
          }),
        },
      ],
    },
    {
      id: 'c4-physical-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: safe yoga', 'सही या गलत: सुरक्षित योग'),
      rounds: [
        { statement: bi('It is fine to practise asanas just after a big meal.', 'भारी भोजन के तुरंत बाद आसन करना ठीक है।'), isTrue: false, why: bi('Practise asanas on an empty stomach.', 'आसन खाली पेट करो।') },
        { statement: bi('If you feel unwell during yoga, stop and tell your teacher.', 'योग करते समय तबीयत ठीक न लगे तो रुककर शिक्षक को बताओ।'), isTrue: true, why: bi('Safety comes first. Your teacher will help you.', 'सुरक्षा पहले। शिक्षक तुम्हारी मदद करेंगे।') },
        { statement: bi('To get up from Shavasana, first turn onto your right side.', 'शवासन से उठने के लिए पहले दाईं करवट लो।'), isTrue: true, why: bi('Turn to the right side, then sit up slowly.', 'दाईं करवट लो, फिर धीरे से उठकर बैठो।') },
        { statement: bi('Satya means never taking what is not yours.', 'सत्य का अर्थ है दूसरे की चीज़ कभी न लेना।'), isTrue: false, why: bi('That is Asteya. Satya means being truthful.', 'वह अस्तेय है। सत्य का अर्थ है सच बोलना।') },
        { statement: bi('In Anuloma Viloma you breathe in and out through the same side.', 'अनुलोम-विलोम में एक ही ओर से साँस लेते और छोड़ते हैं।'), isTrue: false, why: bi('Breathe in one side and out the other side.', 'एक ओर से साँस लो, दूसरी ओर से छोड़ो।') },
        { statement: bi('You can feel the Bhramari hum as a buzz in your head.', 'भ्रामरी की गूँज सिर में कंपन जैसी महसूस होती है।'), isTrue: true, why: bi('The long "mmm" makes a buzz you can feel, even without hearing it.', 'लंबी "म्म्म" से कंपन होता है, जो बिना सुने भी महसूस होता है।') },
        { statement: bi('Yama is the first of the eight limbs of Ashtanga Yoga.', 'यम अष्टांग योग के आठ अंगों में पहला है।'), isTrue: true, why: bi('Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana, Samadhi.', 'यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधि।') },
        { statement: bi('In Kanduka Tadanam, the ball may bounce outside the circle.', 'कंदुका तदनम् में गेंद घेरे के बाहर उछल सकती है।'), isTrue: false, why: bi('If the ball bounces outside the circle, that player is out.', 'गेंद घेरे के बाहर उछले तो वह खिलाड़ी बाहर।') },
      ],
    },
    {
      id: 'c4-physical-ch3-match',
      kind: 'match',
      title: bi('Match the yoga words', 'योग के शब्दों का मिलान'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड चुनो, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('What does each asana name mean?', 'हर आसन के नाम का क्या अर्थ है?'),
          pairs: [
            { left: bi('Trikonasana', 'त्रिकोणासन'), right: bi('Triangle', 'त्रिकोण') },
            { left: bi('Ushtrasana', 'उष्ट्रासन'), right: bi('Camel', 'ऊँट') },
            { left: bi('Shalabhasana', 'शलभासन'), right: bi('Locust', 'टिड्डा') },
            { left: bi('Setubandhasana', 'सेतुबंधासन'), right: bi('Bridge', 'पुल') },
            { left: bi('Shashankasana', 'शशांकासन'), right: bi('Rabbit', 'खरगोश') },
          ],
          why: bi('Many asanas are named after a shape, an animal or a thing they look like.', 'कई आसनों के नाम किसी आकार, जानवर या चीज़ पर हैं, जिनके जैसे वे दिखते हैं।'),
        },
        {
          prompt: bi('Yoga in daily life: what is each part about?', 'दैनिक जीवन में योग: हर भाग किस बारे में है?'),
          pairs: [
            { left: bi('Ahara', 'आहार'), right: bi('Food', 'भोजन') },
            { left: bi('Vihara', 'विहार'), right: bi('Daily routine', 'दिनचर्या') },
            { left: bi('Achara', 'आचार'), right: bi('Behaviour', 'व्यवहार') },
            { left: bi('Vichara', 'विचार'), right: bi('Thoughts', 'विचार') },
            { left: bi('Nidra', 'निद्रा'), right: bi('Sleep', 'नींद') },
          ],
          why: bi('Yoga is part of how we eat, live, behave, think and sleep.', 'योग हमारे खाने, रहने, व्यवहार, सोचने और सोने का भाग है।'),
        },
        {
          prompt: bi('Yama and Niyama: what does each one ask?', 'यम और नियम: हर एक क्या कहता है?'),
          pairs: [
            { left: bi('Ahimsa', 'अहिंसा'), right: bi('Love all living beings', 'सब जीवों से प्रेम') },
            { left: bi('Satya', 'सत्य'), right: bi('Be truthful', 'सच बोलो') },
            { left: bi('Asteya', 'अस्तेय'), right: bi('Do not take what is not yours', 'दूसरे की चीज़ मत लो') },
            { left: bi('Santosha', 'संतोष'), right: bi('Be happy with what you have', 'जो है उसमें खुश रहो') },
            { left: bi('Swadhyaya', 'स्वाध्याय'), right: bi('Read and learn every day', 'रोज़ पढ़ो और सीखो') },
          ],
          why: bi('Yama is about living well with others; Niyama is about looking after yourself.', 'यम दूसरों के साथ अच्छे से रहना है; नियम अपना ध्यान रखना है।'),
        },
        {
          prompt: bi('How is each asana done?', 'हर आसन कैसे किया जाता है?'),
          pairs: [
            { left: bi('Padahastasana', 'पादहस्तासन'), right: bi('Standing', 'खड़े होकर') },
            { left: bi('Vakrasana', 'वक्रासन'), right: bi('Sitting, with a twist', 'बैठकर, मुड़कर') },
            { left: bi('Uttanapadasana', 'उत्तानपादासन'), right: bi('Lying on the back', 'पीठ के बल लेटकर') },
            { left: bi('Saral Dhanurasana', 'सरल धनुरासन'), right: bi('Lying on the tummy', 'पेट के बल लेटकर') },
          ],
          why: bi('Asanas are done standing, sitting, lying on the back or lying on the tummy.', 'आसन खड़े होकर, बैठकर, पीठ के बल या पेट के बल किए जाते हैं।'),
        },
        {
          prompt: bi('Which part does each practice loosen?', 'हर अभ्यास किस अंग को ढीला करता है?'),
          pairs: [
            { left: bi('Anguli Shakti Vikaasaka', 'अँगुली शक्ति विकासक'), right: bi('Fingers', 'उँगलियाँ') },
            { left: bi('Manibandh Shakti Vikaasaka', 'मणिबंध शक्ति विकासक'), right: bi('Wrists', 'कलाई') },
            { left: bi('Kaponi Shakti Vikaasaka', 'कपोनी शक्ति विकासक'), right: bi('Elbows', 'कोहनियाँ') },
            { left: bi('Bhuja Bandha Shakti Vikaasaka', 'भुजबंध शक्ति विकासक'), right: bi('Shoulders', 'कंधे') },
          ],
          why: bi('These getting-ready practices loosen the joints before the asanas.', 'ये प्रारंभिक अभ्यास आसनों से पहले संधियों को ढीला करते हैं।'),
        },
      ],
    },
    {
      id: 'c4-physical-ch3-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        { prompt: bi('Padahastasana: what comes first?', 'पादहस्तासन: पहले क्या आता है?'), items: [...PADAHASTA_STEPS], why: bi('Stand, arms up as you breathe in, bend as you breathe out, then palms down by the feet.', 'खड़े हो, साँस लेते हुए हाथ ऊपर, छोड़ते हुए झुको, फिर हथेलियाँ पैरों के पास।') },
        { prompt: bi('Setubandhasana: what comes first?', 'सेतुबंधासन: पहले क्या आता है?'), items: [...SETU_STEPS], why: bi('Lie down, bend the knees and hold the ankles, lift the hips, then lower them and rest.', 'लेटो, घुटने मोड़कर टखने पकड़ो, कूल्हे उठाओ, फिर नीचे लाकर आराम।') },
        { prompt: bi('Anuloma Viloma: what comes first?', 'अनुलोम-विलोम: पहले क्या आता है?'), items: [...ANULOMA_STEPS], why: bi('Sit tall, in through the left, out through the right, then in right and out left.', 'सीधे बैठो, बाएँ से अंदर, दाएँ से बाहर, फिर दाएँ से अंदर और बाएँ से बाहर।') },
        { prompt: bi('Shavasana: what comes first?', 'शवासन: पहले क्या आता है?'), items: [...SHAVASANA_STEPS], why: bi('Lie down, close your eyes, breathe slowly and stay still, then turn right to sit up.', 'लेटो, आँखें बंद, धीरे साँस लो और स्थिर रहो, फिर दाईं करवट लेकर उठो।') },
        {
          prompt: bi("The woodcutter's axe: what happened first?", 'लकड़हारे की कुल्हाड़ी: पहले क्या हुआ?'),
          items: [bi('The axe falls in the river', 'कुल्हाड़ी नदी में गिरती है'), bi('He says no to the gold axe', 'वह सोने की कुल्हाड़ी को मना करता है'), bi('He says no to the silver axe', 'वह चाँदी की कुल्हाड़ी को मना करता है'), bi('He says yes to the iron axe', 'वह लोहे की कुल्हाड़ी को हाँ कहता है')],
          why: bi('He told the truth each time, so he was given all three axes.', 'उसने हर बार सच बोला, इसलिए उसे तीनों कुल्हाड़ियाँ मिलीं।'),
        },
        {
          prompt: bi('In search of happiness: what did he become first?', 'प्रसन्नता की खोज: वह पहले क्या बना?'),
          items: [bi('A rich man', 'धनी व्यक्ति'), bi('A king', 'राजा'), bi('The sun', 'सूरज'), bi('A cloud', 'बादल'), bi('A tree', 'पेड़')],
          why: bi('Each time something seemed stronger, so he wished again. At last he chose to be himself.', 'हर बार कोई और शक्तिशाली लगा, तो उसने फिर चाहा। अंत में उसने खुद बनना चुना।'),
        },
      ],
    },
    {
      id: 'c4-physical-ch3-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Safe yoga or not safe?', 'सुरक्षित योग या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('Practise on a mat', 'चटाई पर अभ्यास'), bin: 0 },
            { text: bi('Practise on an empty stomach', 'खाली पेट अभ्यास'), bin: 0 },
            { text: bi('Move slowly', 'धीरे-धीरे करना'), bin: 0 },
            { text: bi('Tell the teacher if unwell', 'तबीयत ठीक न हो तो शिक्षक को बताना'), bin: 0 },
            { text: bi('Right after a big meal', 'भारी भोजन के तुरंत बाद'), bin: 1 },
            { text: bi('Push on even when it hurts', 'दर्द होने पर भी ज़ोर लगाना'), bin: 1 },
            { text: bi('On a slippery floor', 'फिसलन वाली ज़मीन पर'), bin: 1 },
          ],
          why: bi('Go only as far as your body allows, and stop if something hurts.', 'उतना ही करो जितना शरीर अनुमति दे, और दर्द हो तो रुक जाओ।'),
        },
        {
          prompt: bi('Standing, sitting or lying?', 'खड़े होकर, बैठकर या लेटकर?'),
          bins: [bi('Standing', 'खड़े होकर'), bi('Sitting', 'बैठकर'), bi('Lying', 'लेटकर')],
          items: [
            { text: bi('Trikonasana', 'त्रिकोणासन'), bin: 0 },
            { text: bi('Ardha Chakrasana', 'अर्ध चक्रासन'), bin: 0 },
            { text: bi('Vakrasana', 'वक्रासन'), bin: 1 },
            { text: bi('Shashankasana', 'शशांकासन'), bin: 1 },
            { text: bi('Setubandhasana', 'सेतुबंधासन'), bin: 2 },
            { text: bi('Shalabhasana', 'शलभासन'), bin: 2 },
            { text: bi('Shavasana', 'शवासन'), bin: 2 },
          ],
          why: bi('Vakrasana and Shashankasana start sitting; the others are done lying down or standing.', 'वक्रासन और शशांकासन बैठकर शुरू होते हैं; बाकी लेटकर या खड़े होकर।'),
        },
        {
          prompt: bi('Yama or Niyama?', 'यम या नियम?'),
          bins: [bi('Yama', 'यम'), bi('Niyama', 'नियम')],
          items: [
            { text: bi('Ahimsa', 'अहिंसा'), bin: 0 },
            { text: bi('Satya', 'सत्य'), bin: 0 },
            { text: bi('Asteya', 'अस्तेय'), bin: 0 },
            { text: bi('Saucha', 'शौच'), bin: 1 },
            { text: bi('Santosha', 'संतोष'), bin: 1 },
            { text: bi('Tapas', 'तप'), bin: 1 },
          ],
          why: bi('Yama: living well with others. Niyama: looking after yourself.', 'यम: दूसरों के साथ अच्छे से रहना। नियम: अपना ध्यान रखना।'),
        },
        {
          prompt: bi('Good habit or not?', 'अच्छी आदत या नहीं?'),
          bins: [bi('Good habit', 'अच्छी आदत'), bi('Not good', 'अच्छी नहीं')],
          items: [
            { text: bi('Wake up early', 'जल्दी उठना'), bin: 0 },
            { text: bi('Eat fresh home-cooked food', 'ताज़ा घर का खाना'), bin: 0 },
            { text: bi('Read a book before bed', 'सोने से पहले किताब पढ़ना'), bin: 0 },
            { text: bi('Help at home', 'घर में मदद करना'), bin: 0 },
            { text: bi('Use a phone while eating', 'खाते समय फ़ोन चलाना'), bin: 1 },
            { text: bi('Waste food', 'खाना बर्बाद करना'), bin: 1 },
            { text: bi('Screens just before sleep', 'सोने से ठीक पहले स्क्रीन'), bin: 1 },
          ],
          why: bi('Ahara, Vihara and Nidra: good food, a good routine and good sleep.', 'आहार, विहार और निद्रा: अच्छा भोजन, अच्छी दिनचर्या और अच्छी नींद।'),
        },
        {
          prompt: bi('Breathe in or breathe out?', 'साँस लेना या छोड़ना?'),
          bins: [bi('Breathe in', 'साँस लो'), bi('Breathe out', 'साँस छोड़ो')],
          items: [
            { text: bi('Open the arms wide', 'बाँहें फैलाना'), bin: 0 },
            { text: bi('Lift the legs (Uttanapadasana)', 'पैर उठाना (उत्तानपादासन)'), bin: 0 },
            { text: bi('Lift the hips (Setubandhasana)', 'कूल्हे उठाना (सेतुबंधासन)'), bin: 0 },
            { text: bi('Bend forward (Padahastasana)', 'आगे झुकना (पादहस्तासन)'), bin: 1 },
            { text: bi('Hum "mmm" (Bhramari)', '"म्म्म" की गूँज (भ्रामरी)'), bin: 1 },
            { text: bi('Lower the legs (Uttanapadasana)', 'पैर नीचे लाना (उत्तानपादासन)'), bin: 1 },
          ],
          why: bi('Opening up and lifting usually go with breathing in; bending and lowering with breathing out.', 'खुलना और उठना अक्सर साँस लेने के साथ; झुकना और नीचे आना साँस छोड़ने के साथ।'),
        },
      ],
    },
    {
      id: 'c4-physical-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Ashtanga Yoga has ___ limbs.', 'अष्टांग योग के ___ अंग हैं।'), options: [n(5), n(8), n(3)], answer: 1, why: bi('Ashta means eight: Yama to Samadhi.', 'अष्ट यानी आठ: यम से समाधि तक।') },
        { sentence: bi('Circle each joint about ___ times one way, then the other.', 'हर संधि को लगभग ___ बार एक ओर, फिर दूसरी ओर घुमाओ।'), options: [n(1), n(50), n(PRACTICE.rounds)], answer: 2, why: bi(`The book asks for ${PRACTICE.rounds} rounds each way.`, `किताब हर ओर ${PRACTICE.rounds} चक्र बताती है।`) },
        { sentence: bi('Rest in Shavasana for about ___ minutes.', 'शवासन में लगभग ___ मिनट आराम करो।'), options: [n(PRACTICE.shavasanaMinutes), n(30), n(1)], answer: 0, why: bi(`Stay still and breathe slowly for about ${PRACTICE.shavasanaMinutes} minutes.`, `लगभग ${PRACTICE.shavasanaMinutes} मिनट स्थिर रहकर धीरे साँस लो।`) },
        { sentence: bi('In Kanduka Tadanam, each team has ___ players.', 'कंदुका तदनम् में हर दल में ___ खिलाड़ी होते हैं।'), options: [n(2), n(PRACTICE.kandukaTeam), n(11)], answer: 1, why: bi(`Teams of ${PRACTICE.kandukaTeam} take turns to bounce the ball inside the circle.`, `${PRACTICE.kandukaTeam}-${PRACTICE.kandukaTeam} के दल बारी-बारी से घेरे में गेंद उछालते हैं।`) },
        { sentence: bi('Chin Mudra joins the index finger and the ___.', 'चिन मुद्रा में तर्जनी और ___ मिलते हैं।'), options: [bi('thumb', 'अँगूठा'), bi('little finger', 'छोटी उँगली'), bi('wrist', 'कलाई')], answer: 0, why: bi('The tips of the index finger and the thumb touch.', 'तर्जनी और अँगूठे की नोक मिलती हैं।') },
        { sentence: bi('In Lakshyam you keep your eyes on the ___.', 'लक्ष्यम् में आँखें ___ पर रखते हो।'), options: [bi('funny face', 'मज़ेदार चेहरे'), bi('dot', 'बिंदु'), bi('sky', 'आकाश')], answer: 1, why: bi('Look at the dot and do not laugh: that trains focus.', 'बिंदु को देखो और हँसो मत: इससे ध्यान टिकता है।') },
      ],
    },
  ],
};

