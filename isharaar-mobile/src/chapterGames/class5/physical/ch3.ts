/**
 * Chapter games for Class 5 Physical Education, chapter 3: Yoga (योग). Book: Khel Yoga, eeky103.pdf
 * (Unit 3: Yoga for Daily Life and Yoga Sadhana). Game ids start with `c5-physical-ch3-`.
 * Test: __tests__/chapterGames/class5/physical/ch3.test.ts.
 *
 * The games test the new asanas by picture and by name, the order of the steps, the three paths of yoga, Asteya,
 * Swadhyaya and the five student qualities, safe practice, the breathing practices and mudras, and the three Krida
 * Yoga games. Om stays a hum you feel, as in the lessons.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { animal, front } from '@/lineart/gen/figures';
import { mat, skel } from '@/lineart/gen/class5/physical/play-kit';
import { CH3_DRAW } from '@/lineart/lessons/class4/physical/ch3';
import { CH3_KIT, MUDRAS, PRACTICE, TRATAKA_STEPS } from '@/lineart/lessons/class5/physical/ch3';

const { upsideV, twistSit } = CH3_DRAW;
const { utkata, warrior, seated, snake, fish, lion, mudraHand, COW_FACE, F } = CH3_KIT;
const n = (k: number) => bi(String(k), String(k));
const onMat = (d: Draw): void => mat(d, [160, F], 260);

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 5,
  subject: 'physical',
  chapter: 3,
  topicId: 'class5.physical.3',
  games: [
    {
      id: 'c5-physical-ch3-quiz',
      kind: 'quiz',
      title: bi('Yoga picture quiz', 'योग चित्र प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Hips high, hands and feet on the mat, head between the arms. Which asana?', 'कूल्हे ऊपर, हाथ-पैर चटाई पर, सिर बाँहों के बीच। कौन-सा आसन?'),
          options: [bi('Parvatasana', 'पर्वतासन'), bi('Matsyasana', 'मत्स्यासन'), bi('Utkatasana', 'उत्कटासन')],
          answer: 0,
          why: bi('Parvatasana, the mountain: the body makes an upside-down V.', 'पर्वतासन, यानी पर्वत: शरीर उल्टा V बनाता है।'),
          scene: picture(d => {
            onMat(d);
            skel(d, upsideV(170, F));
          }),
        },
        {
          question: bi('Front knee bent, back leg straight, palms joined above. Which asana?', 'आगे का घुटना मुड़ा, पीछे का पैर सीधा, हथेलियाँ ऊपर जुड़ी। कौन-सा आसन?'),
          options: [bi('Sarpasana', 'सर्पासन'), bi('Virabhadrasana', 'वीरभद्रासन'), bi('Gomukhasana', 'गोमुखासन')],
          answer: 1,
          why: bi('Virabhadrasana, the warrior: a strong lunge with the arms reaching up.', 'वीरभद्रासन, यानी योद्धा: मज़बूत कदम और ऊपर उठी बाँहें।'),
          scene: picture(d => {
            onMat(d);
            skel(d, warrior(160));
          }),
        },
        {
          question: bi('Sitting on lifted heels, hands on the knees. Which asana?', 'उठी एड़ियों पर बैठे, हाथ घुटनों पर। कौन-सा आसन?'),
          options: [bi('Hasta Uttanasana', 'हस्त उत्तानासन'), bi('Janu Shirshasana', 'जानुशीर्षासन'), bi('Utkatasana', 'उत्कटासन')],
          answer: 2,
          why: bi('Utkatasana, the powerful pose: you balance on your toes.', 'उत्कटासन, शक्तिशाली मुद्रा: पंजों पर संतुलन।'),
          scene: picture(d => {
            onMat(d);
            skel(d, utkata(150));
          }),
        },
        {
          question: bi('On the back, chest arched, top of the head on the mat. Which asana?', 'पीठ के बल, छाती उठी, सिर का ऊपरी भाग चटाई पर। कौन-सा आसन?'),
          options: [bi('Matsyasana', 'मत्स्यासन'), bi('Parvatasana', 'पर्वतासन'), bi('Utkatasana', 'उत्कटासन')],
          answer: 0,
          why: bi('Matsyasana, the fish: the arched chest helps deep breathing.', 'मत्स्यासन, यानी मछली: उठी छाती गहरी साँस में मदद करती है।'),
          scene: picture(d => {
            onMat(d);
            skel(d, fish(80));
            animal(d, 'fish', { at: [260, 80], scale: 0.6 });
          }),
        },
        {
          question: bi('On the tummy, hands locked behind, chest lifted. Which asana?', 'पेट के बल, हाथ पीछे फँसे, छाती उठी। कौन-सा आसन?'),
          options: [bi('Gomukhasana', 'गोमुखासन'), bi('Sarpasana', 'सर्पासन'), bi('Virabhadrasana', 'वीरभद्रासन')],
          answer: 1,
          why: bi('Sarpasana, the snake: it lifts without pushing on the hands.', 'सर्पासन, यानी साँप: हाथों से दबाए बिना उठना।'),
          scene: picture(d => {
            onMat(d);
            skel(d, snake(180, 28));
          }),
        },
        {
          question: bi('One hand over the shoulder, one behind the back. Which asana?', 'एक हाथ कंधे के ऊपर से, एक पीठ के पीछे। कौन-सा आसन?'),
          options: [bi('Gomukhasana', 'गोमुखासन'), bi('Matsyasana', 'मत्स्यासन'), bi('Parvatasana', 'पर्वतासन')],
          answer: 0,
          why: bi("Gomukhasana, the cow's face: the stacked knees look like a cow's face.", 'गोमुखासन, गाय का मुख: एक के ऊपर एक घुटने गाय के मुख जैसे।'),
          scene: picture(d => {
            onMat(d);
            front(d, { at: [160, F], pose: COW_FACE, height: 140 });
          }),
        },
        {
          question: bi('Kneeling, leaning on straight arms, mouth wide. What comes next?', 'घुटनों पर, सीधी बाँहों पर झुके, मुँह खुला। आगे क्या?'),
          options: [bi('A long breath out, tongue out', 'जीभ बाहर, लंबी साँस छोड़ना'), bi('Stand up and run', 'उठकर दौड़ना'), bi('Lie down and sleep', 'लेटकर सोना')],
          answer: 0,
          why: bi(`Simha Garjana: a lion's roar as a long breath out, ${PRACTICE.roars} times.`, `सिंहगर्जनासन: शेर की गर्जना जैसी लंबी साँस, ${PRACTICE.roars} बार।`),
          scene: picture(d => {
            onMat(d);
            skel(d, lion(130));
          }),
        },
        {
          question: bi('Which mudra is this: only the ring finger touches the thumb?', 'यह कौन-सी मुद्रा है: केवल अनामिका अँगूठे को छूती है?'),
          options: [bi('Prana Mudra', 'प्राण मुद्रा'), bi('Apana Mudra', 'अपान मुद्रा'), bi('Prithvi Mudra', 'पृथ्वी मुद्रा')],
          answer: 2,
          why: bi('Prithvi: ring finger only. Prana adds the little finger; Apana uses middle and ring.', 'पृथ्वी: केवल अनामिका। प्राण में छोटी भी; अपान में मध्यमा और अनामिका।'),
          scene: picture(d => mudraHand(d, [160, 120], 80, MUDRAS[2].touch, 0.1)),
        },
        {
          question: bi('Sitting, one leg bent, bending forward over the straight leg. Which asana?', 'बैठे, एक पैर मुड़ा, सीधे पैर पर आगे झुके। कौन-सा आसन?'),
          options: [bi('Janu Shirshasana', 'जानुशीर्षासन'), bi('Sarpasana', 'सर्पासन'), bi('Virabhadrasana', 'वीरभद्रासन')],
          answer: 0,
          why: bi('Janu Shirshasana: the head comes towards the knee.', 'जानुशीर्षासन: सिर घुटने की ओर आता है।'),
          scene: picture(d => {
            onMat(d);
            skel(d, seated(110, true));
          }),
        },
        {
          question: bi('Sitting, one hand holding the far ankle, looking back. Which asana?', 'बैठे, एक हाथ दूसरा टखना पकड़े, पीछे देखते हुए। कौन-सा आसन?'),
          options: [bi('Matsyasana', 'मत्स्यासन'), bi('Ardha Matsyendrasana', 'अर्धमत्स्येन्द्रासन'), bi('Utkatasana', 'उत्कटासन')],
          answer: 1,
          why: bi('Ardha Matsyendrasana is the half twist; it keeps the spine flexible.', 'अर्धमत्स्येन्द्रासन आधा मोड़ है; यह रीढ़ को लचीला रखता है।'),
          scene: picture(d => {
            onMat(d);
            skel(d, twistSit(120, F, true));
          }),
        },
      ],
    },
    {
      id: 'c5-physical-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: yoga', 'सही या गलत: योग'),
      rounds: [
        { statement: bi('Any action done with joy, calm and awareness can be yoga.', 'खुशी, शांति और सजगता से किया गया कोई भी काम योग हो सकता है।'), isTrue: true, why: bi('Yoga is more than asanas: helping, eating mindfully and caring count too.', 'योग आसनों से बढ़कर है: मदद, ध्यान से खाना और देखभाल भी।') },
        { statement: bi('Karma Yoga means working only when there is a reward.', 'कर्म योग यानी केवल इनाम मिलने पर काम करना।'), isTrue: false, why: bi('Karma Yoga is doing your duty with love, without asking for a reward.', 'कर्म योग यानी बिना इनाम की चाह के प्रेम से अपना कर्तव्य करना।') },
        { statement: bi("Taking credit for a friend's idea goes against Asteya.", 'मित्र के विचार का श्रेय लेना अस्तेय के विरुद्ध है।'), isTrue: true, why: bi('Asteya is not taking what is not yours, and that includes credit.', 'अस्तेय यानी जो अपना नहीं, वह न लेना, श्रेय भी नहीं।') },
        { statement: bi('Practise asanas right after a big meal.', 'भरपेट खाने के तुरंत बाद आसन करो।'), isTrue: false, why: bi('Practise on an empty stomach, on a clean, non-slip mat.', 'खाली पेट, साफ़ और न फिसलने वाली चटाई पर अभ्यास करो।') },
        { statement: bi('If you feel unwell, tell the teacher before practising.', 'तबीयत ठीक न हो तो अभ्यास से पहले शिक्षक को बताओ।'), isTrue: true, why: bi('Safety first: the teacher can change or skip a practice for you.', 'सुरक्षा पहले: शिक्षक तुम्हारे लिए अभ्यास बदल या छोड़ सकते हैं।') },
        { statement: bi('In Bindu Trataka, keep staring hard even when the eyes hurt.', 'बिंदु त्राटक में आँखें दुखें तब भी ज़ोर से देखते रहो।'), isTrue: false, why: bi('When the eyes water, close them, then rest them with warm palms.', 'आँखों में पानी आए तो बंद करो, फिर गरम हथेलियों से आराम दो।') },
        { statement: bi('In Sitkari, you breathe in through the gaps between the teeth.', 'सीत्कारी में दाँतों के बीच से साँस लेते हैं।'), isTrue: true, why: bi('Then close the lips and breathe out through the nose.', 'फिर होंठ बंद करके नाक से साँस छोड़ते हैं।') },
        { statement: bi('In Swa-sahayata, the runner stays safe after letting go of the pose.', 'स्व-सहायता में मुद्रा छोड़ने के बाद भी धावक सुरक्षित रहता है।'), isTrue: false, why: bi('You are safe only while you hold the knee-and-nose pose.', 'घुटना-नाक मुद्रा पकड़े रहने तक ही सुरक्षित हो।') },
      ],
    },
    {
      id: 'c5-physical-ch3-match',
      kind: 'match',
      title: bi('Match them up', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड चुनो, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('Match each path of yoga to its meaning.', 'योग के हर मार्ग को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Karma Yoga', 'कर्म योग'), right: bi('The path of action', 'कर्म का मार्ग') },
            { left: bi('Gyana Yoga', 'ज्ञान योग'), right: bi('The path of knowledge', 'ज्ञान का मार्ग') },
            { left: bi('Bhakti Yoga', 'भक्ति योग'), right: bi('The path of devotion', 'भक्ति का मार्ग') },
          ],
          why: bi('Action, knowledge and devotion: three paths, one goal of a calm, kind life.', 'कर्म, ज्ञान और भक्ति: तीन मार्ग, एक लक्ष्य, शांत और दयालु जीवन।'),
        },
        {
          prompt: bi('Match each student quality to its animal.', 'हर गुण को उसके जीव से मिलाओ।'),
          pairs: [
            { left: bi('Effort', 'प्रयास'), right: bi('Crow', 'कौआ') },
            { left: bi('Focus', 'ध्यान'), right: bi('Heron', 'बगुला') },
            { left: bi('Alert rest', 'सजग नींद'), right: bi('Dog', 'कुत्ता') },
          ],
          why: bi('The crow keeps trying, the heron waits calmly, the dog stays alert.', 'कौआ कोशिश करता रहता है, बगुला शांति से रुकता है, कुत्ता सजग रहता है।'),
        },
        {
          prompt: bi('Match each asana to what its name means.', 'हर आसन को उसके नाम के अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Parvatasana', 'पर्वतासन'), right: bi('Mountain', 'पर्वत') },
            { left: bi('Matsyasana', 'मत्स्यासन'), right: bi('Fish', 'मछली') },
            { left: bi('Sarpasana', 'सर्पासन'), right: bi('Snake', 'साँप') },
            { left: bi('Gomukhasana', 'गोमुखासन'), right: bi("Cow's face", 'गाय का मुख') },
          ],
          why: bi('Many asanas are named after what the body looks like in the pose.', 'कई आसनों के नाम मुद्रा में शरीर के आकार पर रखे गए हैं।'),
        },
        {
          prompt: bi('Match each mudra to the fingers that touch the thumb.', 'हर मुद्रा को अँगूठे से मिलने वाली उँगलियों से मिलाओ।'),
          pairs: [
            { left: bi('Prana Mudra', 'प्राण मुद्रा'), right: bi('Ring and little', 'अनामिका और छोटी') },
            { left: bi('Apana Mudra', 'अपान मुद्रा'), right: bi('Middle and ring', 'मध्यमा और अनामिका') },
            { left: bi('Prithvi Mudra', 'पृथ्वी मुद्रा'), right: bi('Ring only', 'केवल अनामिका') },
          ],
          why: bi('Watch the fingers closely: one finger more or less makes a different mudra.', 'उँगलियाँ ध्यान से देखो: एक उँगली कम-ज़्यादा से मुद्रा बदल जाती है।'),
        },
        {
          prompt: bi('Match each breathing practice to how you breathe in.', 'हर प्राणायाम को साँस लेने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Sheetali', 'शीतली'), right: bi('Through a rolled tongue', 'मुड़ी हुई जीभ से') },
            { left: bi('Sitkari', 'सीत्कारी'), right: bi('Through the teeth', 'दाँतों के बीच से') },
            { left: bi('Ujjayi', 'उज्जायी'), right: bi('Throat a little narrow', 'गला थोड़ा सिकुड़ा') },
            { left: bi('Straw breathing', 'स्ट्रॉ से साँस'), right: bi('In by the nose, out slowly', 'नाक से लो, धीरे छोड़ो') },
          ],
          why: bi('Each practice changes how the air comes in, and all of them are slow.', 'हर अभ्यास हवा के आने का तरीका बदलता है, और सब धीमे हैं।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch3-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        {
          prompt: bi('Every asana: what comes first?', 'हर आसन: पहले क्या आता है?'),
          items: [bi('Starting position', 'प्रारंभिक स्थिति'), bi('The asana', 'आसन'), bi('Rest: Vishranti', 'विश्रांति')],
          why: bi('Start, asana, rest: then an opposite asana.', 'शुरुआत, आसन, आराम: फिर एक पूरक आसन।'),
        },
        {
          prompt: bi('Bindu Trataka: what comes first?', 'बिंदु त्राटक: पहले क्या आता है?'),
          items: [...TRATAKA_STEPS],
          why: bi('Set the dot, gaze, close the eyes and see it, then warm palms over the eyes.', 'बिंदु लगाओ, देखो, आँखें बंद करके देखो, फिर गरम हथेलियाँ आँखों पर।'),
        },
        {
          prompt: bi('Parvatasana: what comes first?', 'पर्वतासन: पहले क्या आता है?'),
          items: [bi('Sit in Vajrasana', 'वज्रासन में बैठो'), bi('Hands down, on the knees', 'हाथ नीचे, घुटनों पर'), bi('Lift the hips: upside-down V', 'कूल्हे ऊपर: उल्टा V'), bi('Come down and rest', 'नीचे आकर आराम')],
          why: bi('From Vajrasana to a table top, then up into the mountain, then rest.', 'वज्रासन से मेज़ जैसे, फिर पर्वत, फिर आराम।'),
        },
        {
          prompt: bi('Straw breathing: what comes first?', 'स्ट्रॉ से साँस: पहले क्या आता है?'),
          items: [bi('Sit or stand, relax', 'बैठो या खड़े हो, ढीले रहो'), bi(`Breathe in for ${PRACTICE.strawInSecs} seconds`, `${PRACTICE.strawInSecs} सेकंड साँस लो`), bi('Put the straw to the lips', 'स्ट्रॉ होंठों पर रखो'), bi('Breathe out very slowly', 'बहुत धीरे साँस छोड़ो')],
          why: bi('Relax, breathe in by the nose, then a long slow breath out through the straw.', 'ढीले रहो, नाक से साँस लो, फिर स्ट्रॉ से लंबी धीमी साँस छोड़ो।'),
        },
        {
          prompt: bi("Kavya's story: what happened first?", 'काव्या की कहानी: पहले क्या हुआ?'),
          items: [bi('The clip falls', 'क्लिप गिरती है'), bi('Kavya keeps it', 'काव्या उसे रख लेती है'), bi('She feels uneasy', 'वह बेचैन रहती है'), bi('She tells the truth', 'वह सच बताती है'), bi('She feels light', 'वह हल्का महसूस करती है')],
          why: bi('Keeping what is not yours felt heavy; giving it back felt light.', 'पराई चीज़ रखना भारी लगा; लौटाना हल्का लगा।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch3-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Standing or lying down?', 'खड़े होकर या लेटकर?'),
          bins: [bi('Standing', 'खड़े होकर'), bi('Lying down', 'लेटकर')],
          items: [
            { text: bi('Hasta Uttanasana', 'हस्त उत्तानासन'), bin: 0 },
            { text: bi('Virabhadrasana', 'वीरभद्रासन'), bin: 0 },
            { text: bi('Trikonasana', 'त्रिकोणासन'), bin: 0 },
            { text: bi('Sarpasana', 'सर्पासन'), bin: 1 },
            { text: bi('Matsyasana', 'मत्स्यासन'), bin: 1 },
            { text: bi('Tiryaka Bhujangasana', 'तिर्यक भुजंगासन'), bin: 1 },
          ],
          why: bi('The first three are done on your feet; the others on the mat, on the back or tummy.', 'पहले तीन पैरों पर; बाकी चटाई पर, पीठ या पेट के बल।'),
        },
        {
          prompt: bi('On the tummy or on the back?', 'पेट के बल या पीठ के बल?'),
          bins: [bi('On the tummy', 'पेट के बल'), bi('On the back', 'पीठ के बल')],
          items: [
            { text: bi('Sarpasana', 'सर्पासन'), bin: 0 },
            { text: bi('Tiryaka Bhujangasana', 'तिर्यक भुजंगासन'), bin: 0 },
            { text: bi('Matsya Kridasana', 'मत्स्य क्रीड़ासन'), bin: 0 },
            { text: bi('Matsyasana', 'मत्स्यासन'), bin: 1 },
            { text: bi('Shavasana', 'शवासन'), bin: 1 },
            { text: bi('Pada Sanchalana', 'पाद संचालन'), bin: 1 },
          ],
          why: bi('Prone poses face the mat; supine poses face the sky.', 'पेट के बल वाले चटाई की ओर; पीठ के बल वाले आकाश की ओर।'),
        },
        {
          prompt: bi('Which path of yoga is it?', 'यह योग का कौन-सा मार्ग है?'),
          bins: [bi('Karma', 'कर्म'), bi('Gyana', 'ज्ञान'), bi('Bhakti', 'भक्ति')],
          items: [
            { text: bi('Planting trees for years', 'वर्षों तक पेड़ लगाना'), bin: 0 },
            { text: bi('Helping at home unasked', 'बिना कहे घर में मदद'), bin: 0 },
            { text: bi('Asking good questions', 'अच्छे प्रश्न पूछना'), bin: 1 },
            { text: bi('Reading and testing ideas', 'पढ़ना और विचार आज़माना'), bin: 1 },
            { text: bi('Taking blessings from elders', 'बड़ों का आशीर्वाद लेना'), bin: 2 },
            { text: bi('Sitting quietly by a lamp', 'दीपक के पास शांत बैठना'), bin: 2 },
          ],
          why: bi('Doing is Karma, learning is Gyana, loving and respecting is Bhakti.', 'करना कर्म, सीखना ज्ञान, प्रेम और आदर भक्ति।'),
        },
        {
          prompt: bi('Good for a yoga class or not?', 'योग कक्षा के लिए ठीक है या नहीं?'),
          bins: [bi('Do', 'करो'), bi("Don't", 'मत करो')],
          items: [
            { text: bi('A clean, non-slip mat', 'साफ़, न फिसलने वाली चटाई'), bin: 0 },
            { text: bi('Move slowly', 'धीरे-धीरे करो'), bin: 0 },
            { text: bi('Tell the teacher if unwell', 'तबीयत ठीक न हो तो बताओ'), bin: 0 },
            { text: bi('Eat a big meal first', 'पहले भरपेट खाओ'), bin: 1 },
            { text: bi('Rush to finish first', 'सबसे पहले खत्म करने की जल्दी'), bin: 1 },
            { text: bi('Keep glasses on for Trataka', 'त्राटक में चश्मा पहने रहो'), bin: 1 },
          ],
          why: bi('Slow, safe and on an empty stomach. Take off glasses and watches for Trataka.', 'धीरे, सुरक्षित और खाली पेट। त्राटक में चश्मा और घड़ी उतारो।'),
        },
        {
          prompt: bi('Akkad, Bakkad or both?', 'अक्कड़, बक्कड़ या दोनों?'),
          bins: [bi('Akkad (3s)', 'अक्कड़ (3)'), bi('Bakkad (5s)', 'बक्कड़ (5)'), bi('Akkad Bakkad', 'अक्कड़ बक्कड़')],
          items: [
            { text: n(6), bin: 0 },
            { text: n(9), bin: 0 },
            { text: n(10), bin: 1 },
            { text: n(20), bin: 1 },
            { text: n(15), bin: 2 },
            { text: n(30), bin: 2 },
          ],
          why: bi('Multiples of 3 are Akkad, of 5 Bakkad, of both (15, 30) Akkad Bakkad.', '3 के गुणज अक्कड़, 5 के बक्कड़, दोनों के (15, 30) अक्कड़ बक्कड़।'),
        },
      ],
    },
    {
      id: 'c5-physical-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Jadav Payeng grew a forest over ___ years.', 'जादव पायेंग ने ___ वर्षों में जंगल उगाया।'), options: [n(4), n(PRACTICE.forestYears), n(400)], answer: 1, why: bi('More than 40 years of steady work: that is Karma Yoga.', '40 से अधिक वर्षों की लगातार मेहनत: यही कर्म योग है।') },
        { sentence: bi('Swadhyaya means getting to know your ___.', 'स्वाध्याय यानी अपने ___ को जानना।'), options: [bi('self', 'आप'), bi('neighbour', 'पड़ोसी'), bi('phone', 'फ़ोन')], answer: 0, why: bi('A habit diary for a week is one way to practise it.', 'एक सप्ताह की आदत-डायरी इसका एक तरीका है।') },
        { sentence: bi('In Bindu Trataka, the dot is at ___ level.', 'बिंदु त्राटक में बिंदु ___ की सीध में होता है।'), options: [bi('eye', 'आँख'), bi('floor', 'ज़मीन'), bi('ceiling', 'छत')], answer: 0, why: bi(`Eye level, ${PRACTICE.dotFeetMin} to ${PRACTICE.dotFeetMax} feet away, so you look straight ahead.`, `आँख की सीध में, ${PRACTICE.dotFeetMin}-${PRACTICE.dotFeetMax} फ़ुट दूर, ताकि सीधे देखो।`) },
        { sentence: bi('In straw breathing you breathe in for ___ seconds.', 'स्ट्रॉ से साँस में ___ सेकंड साँस लेते हैं।'), options: [n(1), n(PRACTICE.strawInSecs), n(40)], answer: 1, why: bi('Four slow seconds in through the nose, then a long breath out.', 'नाक से चार धीमे सेकंड साँस, फिर लंबी साँस छोड़ना।') },
        { sentence: bi('Each new mudra is held for about ___ minutes.', 'हर नई मुद्रा लगभग ___ मिनट रखते हैं।'), options: [n(PRACTICE.mudraMinutes), n(50), n(1)], answer: 0, why: bi('Five minutes, eyes closed, watching the breath.', 'पाँच मिनट, आँखें बंद, साँस पर ध्यान।') },
        { sentence: bi('In Simha Garjana you do the lion breath ___ times.', 'सिंहगर्जनासन में शेर-साँस ___ बार करते हो।'), options: [n(2), n(PRACTICE.roars), n(20)], answer: 1, why: bi('Five long breaths out, mouth wide, tongue out.', 'पाँच लंबी साँसें, मुँह खुला, जीभ बाहर।') },
      ],
    },
  ],
};
