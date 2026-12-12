/**
 * Chapter games for Class 6 Arts, chapter 12: My Body Movement (मेरा शारीरिक संचलन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch12-`.
 * Test: __tests__/chapterGames/class6/arts/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { face } from '@/lineart/gen/arts/ch11-14-kit';

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 12,
  topicId: 'class6.arts.12',
  games: [
    {
      id: 'arts-ch12-quiz',
      kind: 'quiz',
      title: bi('Body movement quiz', 'शारीरिक संचलन प्रश्नोत्तरी'),
      intro: bi('Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does movement mean?', 'संचलन का अर्थ क्या है?'),
          options: [bi('A change of position, place or state', 'स्थिति, स्थान या दशा में परिवर्तन'), bi('Staying in one place', 'एक ही जगह रहना'), bi('Only a dance step', 'केवल नृत्य का चरण')],
          answer: 0,
          why: bi('Movement is a change of position, place or state.', 'संचलन का अर्थ है स्थिति, स्थान या दशा में परिवर्तन।'),
        },
        {
          question: bi('How many classical dances does India have, as the book says?', 'पुस्तक के अनुसार भारत में शास्त्रीय नृत्य कितने हैं?'),
          options: [bi('8', '8'), bi('5', '5'), bi('12', '12')],
          answer: 0,
          why: bi('The book names 8 classical dances.', 'पुस्तक में शास्त्रीय नृत्य के 8 प्रकार बताए हैं।'),
        },
        {
          question: bi('What are the body lines of Indian dance called?', 'भारतीय नृत्य में शरीर की भंगों को क्या कहते हैं?'),
          options: [bi('Bhangima', 'भंगिमा'), bi('Sargam', 'सरगम'), bi('Taal', 'ताल')],
          answer: 0,
          why: bi('The body lines used in classical dance are called bhangima.', 'शास्त्रीय नृत्य में शरीर की भंगों को भंगिमा कहते हैं।'),
        },
        {
          question: bi('Which mood is shown on this face?', 'यह चेहरा कौन-सा भाव दिखाता है?'),
          options: [bi('Hasya (laughter)', 'हास्य (हास)'), bi('Karun (sorrow)', 'करुण (शोक)'), bi('Raudra (anger)', 'रौद्र (क्रोध)')],
          answer: 0,
          why: bi('A wide smile shows hasya, laughter.', 'खुला हुआ मुँह और मुस्कान हास्य यानी हास दिखाती है।'),
          scene: picture(d => {
            face(d, [160, 110], 55, 'laugh');
          }),
        },
        {
          question: bi('Which text speaks about hand signs (hasta mudra)?', 'हस्त मुद्राओं की बात किस ग्रंथ में है?'),
          options: [bi('Natyashastra', 'नाट्यशास्त्र'), bi('A school diary', 'विद्यालय की डायरी'), bi('A map book', 'मानचित्र पुस्तक')],
          answer: 0,
          why: bi('Bharatmuni wrote the Natyashastra with hand signs.', 'भरतमुनि के नाट्यशास्त्र में हस्त मुद्राएँ हैं।'),
        },
        {
          question: bi('Which mudra can show a snake?', 'कौन-सी मुद्रा साँप दिखा सकती है?'),
          options: [bi('Sarpashirsha', 'सर्पशीर्ष'), bi('Pataka', 'पताका'), bi('Trishula', 'त्रिशूल')],
          answer: 0,
          why: bi('Sarpashirsha means snake head.', 'सर्पशीर्ष का अर्थ है साँप का सिर।'),
          scene: picture(d => {
            const wave = Array.from({ length: 17 }, (_, i): [number, number] => [60 + i * 12, 120 + Math.sin(i * 0.8) * 22]);
            d.path(wave, { stroke: 5, dur: 1.2 });
            d.circle([262, 120 + Math.sin(16 * 0.8) * 22], 8, { at: 1.2, dur: 0.2 });
          }),
        },
      ],
    },
    {
      id: 'arts-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: movement and dance', 'सही या गलत: संचलन और नृत्य'),
      rounds: [
        { statement: bi('Only people move. Animals do not.', 'केवल मनुष्य संचलन करते हैं। पशु नहीं करते।'), isTrue: false, why: bi('All living beings move in their own way.', 'सभी प्राणी अपने ढंग से संचलन करते हैं।') },
        { statement: bi('There are 9 moods in navarasa.', 'नवरस में 9 भाव हैं।'), isTrue: true, why: bi('Nava means nine. The book lists nine rasas.', 'नव यानी नौ। पुस्तक में नौ रस हैं।') },
        { statement: bi('Kathak began in Kerala.', 'कथक की उत्पत्ति केरल में हुई।'), isTrue: false, why: bi('The book gives Uttar Pradesh for Kathak.', 'पुस्तक में कथक का उद्गम उत्तर प्रदेश है।') },
        { statement: bi('Odissi began in Odisha.', 'ओडिसी की उत्पत्ति ओडिशा में हुई।'), isTrue: true, why: bi('Odissi comes from Odisha.', 'ओडिसी ओडिशा का नृत्य है।') },
        { statement: bi('Breathe in when you stretch the body.', 'शरीर को फैलाते समय साँस अंदर लो।'), isTrue: true, why: bi('Breathe in to stretch, breathe out to bend.', 'फैलाते समय साँस अंदर लो, झुकते समय छोड़ो।') },
        { statement: bi('Joining dance phrases makes choreography.', 'नृत्य वाक्यांशों को जोड़ने से कोरिओग्राफी बनती है।'), isTrue: true, why: bi('Joined phrases make the whole dance structure.', 'जुड़े वाक्यांश पूरे नृत्य की संरचना बनाते हैं।') },
        { statement: bi('Hand signs can never tell a story.', 'हस्त मुद्राएँ कभी कहानी नहीं कह सकतीं।'), isTrue: false, why: bi('Hand signs and acting tell stories in dance.', 'नृत्य में हस्त मुद्राओं और अभिनय से कहानी कही जाती है।') },
      ],
    },
    {
      id: 'arts-ch12-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each dance with its place.', 'हर नृत्य को उसके स्थान से मिलाओ।'),
          pairs: [
            { left: bi('Kathakali', 'कथकली'), right: bi('Kerala', 'केरल') },
            { left: bi('Odissi', 'ओडिसी'), right: bi('Odisha', 'ओडिशा') },
            { left: bi('Bharatanatyam', 'भरतनाट्यम'), right: bi('Tamil Nadu', 'तमिलनाडु') },
            { left: bi('Kathak', 'कथक'), right: bi('Uttar Pradesh', 'उत्तर प्रदेश') },
          ],
        },
        {
          prompt: bi('Match each dance with its place.', 'हर नृत्य को उसके स्थान से मिलाओ।'),
          pairs: [
            { left: bi('Sattriya', 'सत्रिया'), right: bi('Assam', 'असम') },
            { left: bi('Manipuri', 'मणिपुरी'), right: bi('Manipur', 'मणिपुर') },
            { left: bi('Mohiniyattam', 'मोहिनीयाट्टम'), right: bi('Kerala', 'केरल') },
          ],
        },
        {
          prompt: bi('Match each mood with its feeling.', 'हर रस को उसके भाव से मिलाओ।'),
          pairs: [
            { left: bi('Shringar', 'शृंगार'), right: bi('Love', 'रति') },
            { left: bi('Hasya', 'हास्य'), right: bi('Laughter', 'हास') },
            { left: bi('Karun', 'करुण'), right: bi('Sorrow', 'शोक') },
            { left: bi('Raudra', 'रौद्र'), right: bi('Anger', 'क्रोध') },
          ],
        },
        {
          prompt: bi('Match each mood with its feeling.', 'हर रस को उसके भाव से मिलाओ।'),
          pairs: [
            { left: bi('Veer', 'वीर'), right: bi('Courage', 'उत्साह') },
            { left: bi('Bhayanak', 'भयानक'), right: bi('Fear', 'भय') },
            { left: bi('Vibhatsa', 'वीभत्स'), right: bi('Disgust', 'घृणा') },
            { left: bi('Adbhut', 'अद्भुत'), right: bi('Wonder', 'आश्चर्य') },
            { left: bi('Shant', 'शांत'), right: bi('Peace', 'निर्वेद') },
          ],
        },
        {
          prompt: bi('Match each mudra with what it can show.', 'हर मुद्रा को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Sarpashirsha', 'सर्पशीर्ष'), right: bi('A snake', 'साँप') },
            { left: bi('Trishula', 'त्रिशूल'), right: bi('The number three', 'तीन अंक') },
            { left: bi('Hamsapaksha', 'हंस पक्ष'), right: bi('Inviting', 'निमंत्रण देना') },
            { left: bi('Shukatunda', 'शुकतुंड'), right: bi('Shooting an arrow', 'तीर चलाना') },
          ],
        },
      ],
    },
    {
      id: 'arts-ch12-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the arm, from shoulder to hand.', 'भुजा को कंधे से हाथ तक क्रम में लगाओ।'),
          items: [bi('Shoulder', 'कंधा'), bi('Upper arm', 'ऊपरी भुजा'), bi('Elbow', 'कोहनी'), bi('Lower arm', 'निचली भुजा'), bi('Wrist', 'कलाई')],
        },
        {
          prompt: bi('Order the leg, from hip to foot.', 'पैर को कूल्हे से पंजे तक क्रम में लगाओ।'),
          items: [bi('Hip', 'कूल्हा'), bi('Thigh', 'जाँघ'), bi('Knee', 'घुटना'), bi('Ankle', 'टखना'), bi('Foot', 'पैर')],
        },
        {
          prompt: bi('Order the first five moods of navarasa.', 'नवरस के पहले पाँच रस क्रम में लगाओ।'),
          items: [bi('Shringar', 'शृंगार'), bi('Hasya', 'हास्य'), bi('Karun', 'करुण'), bi('Raudra', 'रौद्र'), bi('Veer', 'वीर')],
        },
        {
          prompt: bi('Make a dance to a song. Order the steps.', 'गीत पर नृत्य बनाओ। चरण क्रम में लगाओ।'),
          items: [bi('Choose two lines of a song', 'गीत की दो पंक्तियाँ चुनो'), bi('Make short dance phrases', 'छोटे नृत्य वाक्यांश बनाओ'), bi('Join the phrases', 'वाक्यांशों को जोड़ो'), bi('The whole dance is choreography', 'पूरा नृत्य कोरिओग्राफी है')],
          why: bi('Phrases joined together make the choreography.', 'वाक्यांश जुड़कर कोरिओग्राफी बनाते हैं।'),
        },
        {
          prompt: bi('Make a movement chain. Order the steps.', 'संचलन की शृंखला बनाओ। चरण क्रम में लगाओ।'),
          items: [bi('Remember your daily tasks', 'दिनचर्या के कार्य याद करो'), bi('Notice the spine bends and steps', 'रीढ़ के झुकाव और पदगतियाँ देखो'), bi('Add counts like 1-2, 1-2', 'गिनती जोड़ो, जैसे 1-2, 1-2'), bi('Put the steps in a chain', 'चरणों को शृंखला में रखो')],
        },
      ],
    },
    {
      id: 'arts-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Movement is a change of position, place or ___.', 'संचलन का अर्थ है स्थिति, स्थान या ___ में परिवर्तन।'),
          options: [bi('state', 'दशा'), bi('colour', 'रंग'), bi('price', 'कीमत')],
          answer: 0,
          why: bi('Movement changes position, place or state.', 'संचलन में स्थिति, स्थान या दशा बदलती है।'),
        },
        {
          sentence: bi('Kuchipudi comes from Andhra Pradesh and ___.', 'कूचिपुड़ी आंध्र प्रदेश और ___ की है।'),
          options: [bi('Telangana', 'तेलंगाना'), bi('Assam', 'असम'), bi('Kerala', 'केरल')],
          answer: 0,
          why: bi('The book gives Andhra Pradesh and Telangana.', 'पुस्तक में आंध्र प्रदेश और तेलंगाना दिए हैं।'),
        },
        {
          sentence: bi('We start a pose in ___ and then bend the spine.', 'हम आसन ___ से आरंभ करके रीढ़ झुकाते हैं।'),
          options: [bi('samabhanga', 'समभंग'), bi('hasya', 'हास्य'), bi('pataka', 'पताका')],
          answer: 0,
          why: bi('Samabhanga is the straight, balanced pose.', 'समभंग सीधा संतुलित आसन है।'),
        },
        {
          sentence: bi('Veer is the mood of ___.', 'वीर रस का भाव ___ है।'),
          options: [bi('courage', 'उत्साह'), bi('fear', 'भय'), bi('sorrow', 'शोक')],
          answer: 0,
          why: bi('Veer stands for courage.', 'वीर रस उत्साह का भाव है।'),
        },
        {
          sentence: bi('The trishula mudra can show the number ___.', 'त्रिशूल मुद्रा अंक ___ दिखा सकती है।'),
          options: [bi('three', 'तीन'), bi('one', 'एक'), bi('ten', 'दस')],
          answer: 0,
          why: bi('Tri means three.', 'त्रि का अर्थ तीन है।'),
        },
        {
          sentence: bi('Joined dance phrases make the ___.', 'जुड़े नृत्य वाक्यांशों से ___ बनती है।'),
          options: [bi('choreography', 'कोरिओग्राफी'), bi('rhyme', 'तुकबंदी')],
          answer: 0,
          why: bi('Choreography is the structure of the whole dance.', 'कोरिओग्राफी पूरे नृत्य की संरचना है।'),
        },
      ],
    },
  ],
};
