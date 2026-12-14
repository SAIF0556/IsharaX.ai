/**
 * Chapter games for Class 6 Physical Education, chapter 5: Yoga for Wellbeing (समग्र स्वास्थ्य के लिए योग).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `physical-ch5-`.
 * Test: __tests__/chapterGames/class6/physical/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front } from '@/lineart/gen/figures';
import { lying, mat, prone } from '@/lineart/gen/physical/ch5-yoga';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'physical',
  chapter: 5,
  topicId: 'class6.physical.5',
  games: [
    {
      id: 'physical-ch5-yoga-quiz',
      kind: 'quiz',
      title: bi('Yoga quiz', 'योग प्रश्नोत्तरी'),
      intro: bi('Choose the best answer.', 'सबसे अच्छा उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Yoga comes from the Sanskrit word yuj. What does it mean?', 'योग शब्द संस्कृत के युज से बना है। इसका अर्थ क्या है?'),
          options: [bi('To join', 'जुड़ना'), bi('To jump', 'कूदना'), bi('To count', 'गिनना')],
          answer: 0,
          why: bi('Yoga joins body, mind and inner self.', 'योग शरीर, मन और आंतरिक स्व को जोड़ता है।'),
        },
        {
          question: bi('Who wrote 196 yoga sutras and described eight steps?', '196 योगसूत्र लिखकर आठ चरण किसने बताए?'),
          options: [bi('Maharshi Patanjali', 'महर्षि पतंजलि'), bi('Lal Bahadur Shastri', 'लाल बहादुर शास्त्री'), bi('Malli Mastan Babu', 'मल्ली मस्तान बाबू')],
          answer: 0,
          why: bi('Maharshi Patanjali gave the eight steps, Ashtanga yoga.', 'महर्षि पतंजलि ने अष्टांग योग के आठ चरण बताए।'),
        },
        {
          question: bi('Which date is International Yoga Day?', 'अंतर्राष्ट्रीय योग दिवस किस तारीख को है?'),
          options: [bi('21 June', '21 जून'), bi('15 August', '15 अगस्त'), bi('2 October', '2 अक्टूबर')],
          answer: 0,
          why: bi('21 June is celebrated in more than 190 countries.', '21 जून को 190 से अधिक देशों में मनाया जाता है।'),
        },
        {
          question: bi('Which pose is this: lying on the back with the legs raised to 90 degrees?', 'यह कौन-सा आसन है: पीठ के बल लेटकर पैर 90° तक उठे हैं?'),
          options: [bi('Uttanapadasana', 'उत्तानपादासन'), bi('Bhujangasana', 'भुजंगासन'), bi('Padmasana', 'पद्मासन')],
          answer: 0,
          why: bi('Uttanapadasana is the raised-legs pose on the back.', 'उत्तानपादासन पीठ के बल पैर उठाने का आसन है।'),
          scene: picture(d => {
            lying(d, [50, 188], { legs: [90, 90] });
          }),
        },
        {
          question: bi('Which pose is this: lying on the belly with the chest lifted?', 'यह कौन-सा आसन है: पेट के बल लेटकर छाती उठी है?'),
          options: [bi('Bhujangasana', 'भुजंगासन'), bi('Shalabhasana', 'शलभासन'), bi('Shavasana', 'शवासन')],
          answer: 0,
          why: bi('In the cobra pose the chest is lifted and the legs stay down.', 'सर्पासन में छाती उठती है और पैर नीचे रहते हैं।'),
          scene: picture(d => {
            mat(d, [160, 196], 260);
            prone(d, [200, 186], { chest: 38, arms: 'press' });
          }),
        },
        {
          question: bi('Which pose is this: sitting with feet on the thighs?', 'यह कौन-सा आसन है: पैर जाँघों पर रखकर बैठना?'),
          options: [bi('Padmasana', 'पद्मासन'), bi('Tadasana', 'ताड़ासन'), bi('Makarasana', 'मकरासन')],
          answer: 0,
          why: bi('Padmasana is the lotus pose.', 'पद्मासन कमल मुद्रा है।'),
          scene: picture(d => {
            mat(d, [160, 196], 140);
            front(d, { at: [160, 196], pose: 'sitCrossed', look: 'girl', height: 130 });
          }),
        },
      ],
    },
    {
      id: 'physical-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: yoga rules', 'सही या गलत: योग के नियम'),
      rounds: [
        { statement: bi('Do asanas on an empty stomach.', 'आसन खाली पेट करने चाहिए।'), isTrue: true, why: bi('Wait at least four hours after a meal.', 'भोजन के बाद कम से कम चार घंटे रुकें।') },
        { statement: bi('Wear shoes and socks for asanas.', 'आसन करते समय जूते-मोज़े पहनने चाहिए।'), isTrue: false, why: bi('Do not wear shoes or socks.', 'जूते या मोज़े नहीं पहनने चाहिए।') },
        { statement: bi('Always breathe through the nose in asanas.', 'आसन में श्वास सदा नाक से लें।'), isTrue: true, why: bi('Breathe normally through the nose.', 'सामान्य रूप से नाक से श्वास लें।') },
        { statement: bi('Hold your breath hard in every asana.', 'हर आसन में श्वास ज़ोर से रोकनी चाहिए।'), isTrue: false, why: bi('Do not force deep breaths or holding.', 'गहरी श्वास या रोकने के लिए स्वयं को बाध्य न करें।') },
        { statement: bi('If you feel unwell, ask your teacher first.', 'अस्वस्थ हों तो पहले शिक्षक से पूछें।'), isTrue: true, why: bi('Take the teacher\'s advice when sick.', 'बीमार होने पर शिक्षक की सलाह लें।') },
        { statement: bi('Practise a pose even if it hurts.', 'दर्द हो तब भी आसन करते रहना चाहिए।'), isTrue: false, why: bi('Never do anything that causes pain.', 'जिससे दर्द हो वह कभी न करें।') },
        { statement: bi('Samadhi is the last of the eight steps.', 'समाधि आठ चरणों में अंतिम है।'), isTrue: true, why: bi('Samadhi is the goal of yoga.', 'समाधि योग का लक्ष्य है।') },
      ],
    },
    {
      id: 'physical-ch5-match',
      kind: 'match',
      title: bi('Match yoga words', 'योग शब्द मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the yama with its meaning.', 'यम को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Ahimsa', 'अहिंसा'), right: bi('Be kind, hurt none', 'दयालु रहें, कष्ट न दें') },
            { left: bi('Satya', 'सत्य'), right: bi('Speak the truth', 'सच बोलना') },
            { left: bi('Asteya', 'अस्तेय'), right: bi('Do not take what is not yours', 'दूसरे की वस्तु न लेना') },
            { left: bi('Aparigraha', 'अपरिग्रह'), right: bi('Do not be greedy', 'लालच न करना') },
          ],
          why: bi('These are four of the five yamas.', 'ये पाँच यमों में से चार हैं।'),
        },
        {
          prompt: bi('Match the niyama with its meaning.', 'नियम को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Shaucha', 'शौच'), right: bi('Cleanliness', 'स्वच्छता') },
            { left: bi('Santosha', 'संतोष'), right: bi('What I have is enough', 'जो है पर्याप्त है') },
            { left: bi('Tapa', 'तप'), right: bi('Self-discipline for goals', 'लक्ष्य के लिए आत्म-अनुशासन') },
            { left: bi('Svadhyaya', 'स्वाध्याय'), right: bi('Self-study', 'आत्म-अध्ययन') },
          ],
          why: bi('Niyama is care of yourself.', 'नियम स्वयं की देखरेख है।'),
        },
        {
          prompt: bi('Match the breath word with its action.', 'श्वास के शब्द को उसकी क्रिया से मिलाओ।'),
          pairs: [
            { left: bi('Puraka', 'पूरक'), right: bi('Breathing in', 'श्वास लेना') },
            { left: bi('Rechaka', 'रेचक'), right: bi('Breathing out', 'श्वास छोड़ना') },
            { left: bi('Kumbhaka', 'कुंभक'), right: bi('Holding the breath', 'श्वास रोकना') },
          ],
          why: bi('These three make pranayama.', 'ये तीनों प्राणायाम के भाग हैं।'),
        },
        {
          prompt: bi('Match the pose with its meaning.', 'आसन को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Padmasana', 'पद्मासन'), right: bi('Lotus pose', 'कमल मुद्रा') },
            { left: bi('Bhujangasana', 'भुजंगासन'), right: bi('Cobra pose', 'सर्प मुद्रा') },
            { left: bi('Shalabhasana', 'शलभासन'), right: bi('Locust pose', 'टिड्डी आसन') },
            { left: bi('Shavasana', 'शवासन'), right: bi('Rest on the back', 'पीठ के बल विश्राम') },
          ],
          why: bi('The names tell the shape of the pose.', 'नाम से आसन की आकृति पता चलती है।'),
        },
        {
          prompt: bi('Match the Panchabhoot element with its action.', 'पंचभूत तत्व को क्रिया से मिलाओ।'),
          pairs: [
            { left: bi('Earth', 'पृथ्वी'), right: bi('Squat on the floor', 'उकड़ू बैठना') },
            { left: bi('Water', 'आप'), right: bi('Gurgling sound', 'पानी की ध्वनि') },
            { left: bi('Fire', 'अग्नि'), right: bi('Spread the fingers', 'अँगुलियाँ फैलाना') },
            { left: bi('Sky', 'आकाश'), right: bi('Arms up, look up', 'हाथ ऊपर, ऊपर देखना') },
          ],
          why: bi('Each element has its own action in the game.', 'खेल में हर तत्व की अपनी क्रिया है।'),
        },
      ],
    },
    {
      id: 'physical-ch5-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('The eight limbs: put the first five in order.', 'अष्टांग के पहले पाँच अंग क्रम में लगाओ।'),
          items: [bi('Yama', 'यम'), bi('Niyama', 'नियम'), bi('Asana', 'आसन'), bi('Pranayama', 'प्राणायाम'), bi('Pratyahara', 'प्रत्याहार')],
          why: bi('The order is Yama, Niyama, Asana, Pranayama, Pratyahara.', 'क्रम है यम, नियम, आसन, प्राणायाम, प्रत्याहार।'),
        },
        {
          prompt: bi('The last four limbs in order.', 'अंतिम चार अंग क्रम में लगाओ।'),
          items: [bi('Pratyahara', 'प्रत्याहार'), bi('Dharana', 'धारणा'), bi('Dhyana', 'ध्यान'), bi('Samadhi', 'समाधि')],
          why: bi('Samadhi is the last step.', 'समाधि अंतिम चरण है।'),
        },
        {
          prompt: bi('Bhujangasana: put the steps in order.', 'भुजंगासन: चरण क्रम में लगाओ।'),
          items: [bi('Lie on the belly, palms by the chest', 'पेट के बल लेटें, हथेलियाँ छाती के पास'), bi('Breathe in and lift the body', 'श्वास लेकर शरीर उठाएँ'), bi('Stay with eyes closed', 'आँखें बंद कर रुकें'), bi('Breathe out and come down', 'श्वास छोड़कर नीचे आएँ'), bi('Rest in Makarasana', 'मकरासन में विश्राम')],
          why: bi('Lift, hold, come down, then rest.', 'उठें, रुकें, नीचे आएँ, फिर विश्राम करें।'),
        },
        {
          prompt: bi('Uttanapadasana: put the steps in order.', 'उत्तानपादासन: चरण क्रम में लगाओ।'),
          items: [bi('Lie on the back', 'पीठ के बल लेटें'), bi('Raise both legs to 45 degrees', 'दोनों पैर 45° तक उठाएँ'), bi('Raise them to 90 degrees', '90° तक उठाएँ'), bi('Lower them to 45 degrees', 'वापस 45° पर लाएँ'), bi('Lower to the mat and rest', 'चटाई पर रखकर विश्राम करें')],
          why: bi('Go up in two steps and come down in two steps.', 'दो चरणों में ऊपर जाएँ और दो में नीचे आएँ।'),
        },
        {
          prompt: bi('Nadishuddhi: put the breaths in order.', 'नाड़ीशुद्धि: श्वास का क्रम लगाओ।'),
          items: [bi('Close right, breathe in left', 'दाईं बंद, बाईं से श्वास लें'), bi('Close left, breathe out right', 'बाईं बंद, दाईं से छोड़ें'), bi('Breathe in right', 'दाईं से श्वास लें'), bi('Close right, breathe out left', 'दाईं बंद, बाईं से छोड़ें')],
          why: bi('The nostrils take turns.', 'नासिकाएँ बारी-बारी काम करती हैं।'),
        },
      ],
    },
    {
      id: 'physical-ch5-sort',
      kind: 'sort',
      title: bi('Sort the practices', 'अभ्यास छाँटो'),
      rounds: [
        {
          prompt: bi('Is it a yama or a niyama?', 'यह यम है या नियम?'),
          bins: [bi('Yama', 'यम'), bi('Niyama', 'नियम')],
          items: [
            { text: bi('Ahimsa', 'अहिंसा'), bin: 0 },
            { text: bi('Satya', 'सत्य'), bin: 0 },
            { text: bi('Asteya', 'अस्तेय'), bin: 0 },
            { text: bi('Shaucha', 'शौच'), bin: 1 },
            { text: bi('Santosha', 'संतोष'), bin: 1 },
            { text: bi('Svadhyaya', 'स्वाध्याय'), bin: 1 },
          ],
          why: bi('Yama is for others. Niyama is for yourself.', 'यम दूसरों के लिए, नियम अपने लिए है।'),
        },
        {
          prompt: bi('Where is the asana done?', 'आसन किस स्थिति में किया जाता है?'),
          bins: [bi('Lying on back', 'पीठ के बल'), bi('Lying on belly', 'पेट के बल'), bi('Sitting', 'बैठकर')],
          items: [
            { text: bi('Uttanapadasana', 'उत्तानपादासन'), bin: 0 },
            { text: bi('Pawanmuktasana', 'पवनमुक्तासन'), bin: 0 },
            { text: bi('Bhujangasana', 'भुजंगासन'), bin: 1 },
            { text: bi('Shalabhasana', 'शलभासन'), bin: 1 },
            { text: bi('Padmasana', 'पद्मासन'), bin: 2 },
            { text: bi('Vajrasana', 'वज्रासन'), bin: 2 },
          ],
          why: bi('The book groups asanas by body position.', 'पुस्तक आसनों को शरीर की स्थिति से बाँटती है।'),
        },
        {
          prompt: bi('Is the habit healthy for yoga practice?', 'क्या यह आदत योग अभ्यास के लिए ठीक है?'),
          bins: [bi('Do', 'करें'), bi('Do not', 'न करें')],
          items: [
            { text: bi('Wear loose clothes', 'ढीले कपड़े पहनें'), bin: 0 },
            { text: bi('Use a mat', 'चटाई का उपयोग'), bin: 0 },
            { text: bi('Practise on an empty stomach', 'खाली पेट अभ्यास'), bin: 0 },
            { text: bi('Wear shoes', 'जूते पहनना'), bin: 1 },
            { text: bi('Wear a watch', 'घड़ी पहनना'), bin: 1 },
            { text: bi('Practise right after a meal', 'भोजन के तुरंत बाद अभ्यास'), bin: 1 },
          ],
          why: bi('Follow the guidelines for safe practice.', 'सुरक्षित अभ्यास के लिए दिशानिर्देश मानें।'),
        },
        {
          prompt: bi('Is it a breathing practice or a sense practice?', 'यह श्वसन अभ्यास है या इंद्रिय अभ्यास?'),
          bins: [bi('Breath', 'श्वास'), bi('Senses', 'इंद्रियाँ')],
          items: [
            { text: bi('Shashank breathing', 'शशांक श्वसन'), bin: 0 },
            { text: bi('Nadishuddhi', 'नाड़ीशुद्धि'), bin: 0 },
            { text: bi('Bhramari', 'भ्रामरी'), bin: 0 },
            { text: bi('Eating slowly and noticing taste', 'धीरे खाकर स्वाद पर ध्यान'), bin: 1 },
            { text: bi('Listening to soft music', 'शांत संगीत सुनना'), bin: 1 },
            { text: bi('Sitting quietly before sleep', 'सोने से पहले शांत बैठना'), bin: 1 },
          ],
          why: bi('Pranayama is about breath; pratyahara is about the senses.', 'प्राणायाम श्वास का और प्रत्याहार इंद्रियों का अभ्यास है।'),
        },
        {
          prompt: bi('Is it a daily-life effort of tapa or of aparigraha?', 'यह तप का प्रयास है या अपरिग्रह का?'),
          bins: [bi('Tapa', 'तप'), bi('Aparigraha', 'अपरिग्रह')],
          items: [
            { text: bi('Study a little every day', 'रोज़ थोड़ा पढ़ना'), bin: 0 },
            { text: bi('Practise a sport daily', 'रोज़ खेल का अभ्यास'), bin: 0 },
            { text: bi('Help at home even when tired', 'थके होने पर भी घर में मदद'), bin: 0 },
            { text: bi('Do not buy what you do not need', 'जिसकी ज़रूरत नहीं उसे न खरीदना'), bin: 1 },
            { text: bi('Give a toy to a friend', 'मित्र को खिलौना देना'), bin: 1 },
            { text: bi('Refuse a gift only because of your post', 'पद के कारण उपहार न लेना'), bin: 1 },
          ],
          why: bi('Tapa is steady effort; aparigraha is no greed.', 'तप निरंतर प्रयास है; अपरिग्रह लालच न करना है।'),
        },
      ],
    },
    {
      id: 'physical-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Yoga is the joining of body, mind and inner ___.', 'योग शरीर, मन और आंतरिक ___ का जुड़ाव है।'), options: [bi('self', 'स्व'), bi('house', 'घर'), bi('game', 'खेल')], answer: 0, why: bi('Yuj means to join.', 'युज का अर्थ जुड़ना है।') },
        { sentence: bi('Bhramari copies the humming of a ___.', 'भ्रामरी ___ की गुनगुनाहट की नकल है।'), options: [bi('bee', 'मधुमक्खी'), bi('cow', 'गाय'), bi('crow', 'कौवे')], answer: 0, why: bi('Bhramari means female bee.', 'भ्रामरी का अर्थ मादा मधुमक्खी है।') },
        { sentence: bi('Holding the breath is called ___.', 'श्वास रोकना ___ कहलाता है।'), options: [bi('Kumbhaka', 'कुंभक'), bi('Puraka', 'पूरक'), bi('Rechaka', 'रेचक')], answer: 0, why: bi('Kumbhaka is holding the breath.', 'कुंभक श्वास रोकना है।') },
        { sentence: bi('After a meal, wait at least ___ hours for asanas.', 'भोजन के बाद आसन के लिए कम से कम ___ घंटे रुकें।'), options: [bi('four', 'चार'), bi('one', 'एक'), bi('ten', 'दस')], answer: 0, why: bi('Asanas are done on an empty stomach.', 'आसन खाली पेट किए जाते हैं।') },
        { sentence: bi('Surya Namaskar is a chain of ___ asanas.', 'सूर्य नमस्कार ___ आसनों की श्रृंखला है।'), options: [bi('12', '12'), bi('5', '5'), bi('8', '8')], answer: 0, why: bi('It has 12 asanas done in order.', 'इसमें 12 आसन क्रम से होते हैं।') },
        { sentence: bi('In Padmasana, people with knee or ankle pain should ___ it.', 'घुटने या एड़ी में दर्द हो तो पद्मासन से ___ चाहिए।'), options: [bi('avoid', 'बचना'), bi('do longer', 'अधिक देर करना'), bi('teach', 'सिखाना')], answer: 0, why: bi('The book lists this as a limit.', 'पुस्तक में यह सीमा बताई गई है।') },
      ],
    },
  ],
};
