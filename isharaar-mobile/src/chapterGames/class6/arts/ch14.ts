/**
 * Chapter games for Class 6 Arts, chapter 14: Harmony in Movement (संचलन में सामंजस्य).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch14-`.
 * Test: __tests__/chapterGames/class6/arts/ch14.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { face } from '@/lineart/gen/arts/ch11-14-kit';
import { thing } from '@/lineart/gen/figures';

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 14,
  topicId: 'class6.arts.14',
  games: [
    {
      id: 'arts-ch14-quiz',
      kind: 'quiz',
      title: bi('Harmony in movement quiz', 'संचलन में सामंजस्य प्रश्नोत्तरी'),
      intro: bi('Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which instrument is made from buffalo horn in Bihu?', 'बिहू में भैंस के सींग से कौन-सा वाद्य बनता है?'),
          options: [bi('Pepa', 'पेपा'), bi('Dhol', 'ढोल'), bi('Tabla', 'तबला')],
          answer: 0,
          why: bi('The pepa is a wind instrument of buffalo horn.', 'पेपा भैंस के सींग से बना सुषिर वाद्य है।'),
        },
        {
          question: bi('Siddi Dhamal comes from which state?', 'सिदी धमाल किस राज्य का नृत्य है?'),
          options: [bi('Gujarat', 'गुजरात'), bi('Assam', 'असम'), bi('Kerala', 'केरल')],
          answer: 0,
          why: bi('Siddi Dhamal is a dance of Gujarat.', 'सिदी धमाल गुजरात का नृत्य है।'),
        },
        {
          question: bi('Which of these is a dance ornament?', 'इनमें नृत्य का आभूषण कौन-सा है?'),
          options: [bi('Ghungroo', 'घुँघरू'), bi('Ruler', 'पैमाना'), bi('Spoon', 'चम्मच')],
          answer: 0,
          why: bi('Ghungroo bells are worn for dance.', 'घुँघरू नृत्य में पहने जाते हैं।'),
        },
        {
          question: bi('What is a dance-drama?', 'नृत्य-नाट्य क्या है?'),
          options: [bi('Dance used to tell a story or message', 'नृत्य से कहानी या संदेश कहना'), bi('Only a song', 'केवल एक गीत'), bi('Only a drawing', 'केवल एक चित्र')],
          answer: 0,
          why: bi('Dance-drama uses dance to tell a story or give a message.', 'नृत्य-नाट्य में नृत्य से कहानी या संदेश दिया जाता है।'),
        },
        {
          question: bi('What is a written story for a dance-drama called?', 'नृत्य-नाट्य की लिखित कथा को क्या कहते हैं?'),
          options: [bi('Script (patkatha)', 'पटकथा'), bi('Taal', 'ताल'), bi('Mukut', 'मुकुट')],
          answer: 0,
          why: bi('A script has dialogue, song lines, actions and directions.', 'पटकथा में संवाद, गीत, क्रियाएँ और निर्देश होते हैं।'),
        },
        {
          question: bi('Which face is shown? It is part of dance-drama.', 'यह कौन-सा भाव है? यह नाट्य का अंग है।'),
          options: [bi('Wonder', 'आश्चर्य'), bi('Sorrow', 'दुख'), bi('Anger', 'क्रोध')],
          answer: 0,
          why: bi('Round eyes and an open mouth show wonder.', 'गोल आँखें और खुला मुँह आश्चर्य दिखाते हैं।'),
          scene: picture(d => {
            face(d, [160, 110], 55, 'wonder');
          }),
        },
        {
          question: bi('What is the key to success, says the book?', 'पुस्तक के अनुसार सफलता की कुंजी क्या है?'),
          options: [bi('Practice', 'अभ्यास'), bi('Guessing', 'अनुमान'), bi('Waiting', 'प्रतीक्षा')],
          answer: 0,
          why: bi('Practice is the key to success.', 'अभ्यास सफलता की कुंजी है।'),
          scene: picture(d => {
            thing(d, 'star', { at: [160, 110], size: 40 });
          }),
        },
      ],
    },
    {
      id: 'arts-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: dance and stage', 'सही या गलत: नृत्य और मंच'),
      rounds: [
        { statement: bi('A traditional dance can be classical or folk.', 'पारंपरिक नृत्य शास्त्रीय या लोक हो सकता है।'), isTrue: true, why: bi('The book names both kinds.', 'पुस्तक में दोनों प्रकार बताए हैं।') },
        { statement: bi('Bihu uses the dhol.', 'बिहू में ढोल का उपयोग होता है।'), isTrue: true, why: bi('Bihu uses the dhol and the pepa.', 'बिहू में ढोल और पेपा होते हैं।') },
        { statement: bi('Dance needs only steps. Dress does not matter.', 'नृत्य में केवल चरण चाहिए। वेशभूषा मायने नहीं रखती।'), isTrue: false, why: bi('Dress, props, make-up and stage decoration are also part of dance.', 'वेशभूषा, सामग्री, शृंगार और मंच सज्जा भी नृत्य का भाग हैं।') },
        { statement: bi('Dancers should enter and exit from both sides of the stage.', 'नर्तक मंच के दोनों ओर से प्रवेश और निकास करें।'), isTrue: true, why: bi('The stage has entry and exit on both sides.', 'मंच के दोनों ओर प्रवेश और निकास होता है।') },
        { statement: bi('A dance dress should make it hard to jump.', 'नृत्य परिधान में कूदना कठिन होना चाहिए।'), isTrue: false, why: bi('The dress must be easy to dance in, to lift and jump.', 'परिधान नृत्य में सुविधाजनक हो, हाथ-पैर उठाना और कूदना आसान हो।') },
        { statement: bi('In dance, talk is mostly through hand signs and face.', 'नृत्य में संवाद अधिकतर हस्त मुद्राओं और मुख के भावों से होता है।'), isTrue: true, why: bi('Words may also be used.', 'शब्दों का प्रयोग भी हो सकता है।') },
        { statement: bi('Practice is not needed if the script is good.', 'पटकथा अच्छी हो तो अभ्यास की आवश्यकता नहीं।'), isTrue: false, why: bi('Practice is the key to success.', 'अभ्यास सफलता की कुंजी है।') },
      ],
    },
    {
      id: 'arts-ch14-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the dance with its place.', 'नृत्य को उसके स्थान से मिलाओ।'),
          pairs: [
            { left: bi('Bihu', 'बिहू'), right: bi('Assam', 'असम') },
            { left: bi('Siddi Dhamal', 'सिदी धमाल'), right: bi('Gujarat', 'गुजरात') },
            { left: bi('Gotipua', 'गोटीपुआ'), right: bi('Odisha', 'ओडिशा') },
          ],
        },
        {
          prompt: bi('Match the ornament with where it is worn.', 'आभूषण को पहनने के स्थान से मिलाओ।'),
          pairs: [
            { left: bi('Necklace', 'हार'), right: bi('Neck', 'गला') },
            { left: bi('Crown', 'मुकुट'), right: bi('Head', 'सिर') },
            { left: bi('Ear ring', 'कान की बाली'), right: bi('Ear', 'कान') },
          ],
        },
        {
          prompt: bi('Match the part of a script with its meaning.', 'पटकथा के भाग को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Dialogue', 'संवाद'), right: bi('What the characters say or sign', 'पात्र जो कहते या दिखाते हैं') },
            { left: bi('Actions', 'क्रियाएँ'), right: bi('What the characters do', 'पात्र जो करते हैं') },
            { left: bi('Directions', 'निर्देश'), right: bi('Instructions for the show', 'प्रदर्शन के निर्देश') },
          ],
        },
        {
          prompt: bi('Match the need of dance-drama.', 'नृत्य-नाट्य की आवश्यकता मिलाओ।'),
          pairs: [
            { left: bi('Coordination', 'समन्वय'), right: bi('Acting together', 'साथ मिलकर चलना') },
            { left: bi('Expression', 'अभिव्यक्ति'), right: bi('Showing feelings', 'भाव दिखाना') },
            { left: bi('Cooperation', 'सहयोग'), right: bi('Helping each other', 'एक-दूसरे की मदद') },
          ],
        },
        {
          prompt: bi('Match the story idea with its picture word.', 'कहानी के विचार को शब्द से मिलाओ।'),
          pairs: [
            { left: bi('Avoid plastic', 'प्लास्टिक से बचना'), right: bi('Bottle', 'बोतल') },
            { left: bi('Protect water', 'जल की रक्षा'), right: bi('Drop', 'बूँद') },
            { left: bi('Grow grain', 'अनाज उगाना'), right: bi('Plant', 'पौधा') },
            { left: bi('Equal education', 'शिक्षा में समानता'), right: bi('Book', 'पुस्तक') },
          ],
        },
      ],
    },
    {
      id: 'arts-ch14-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the way to make a dance-drama.', 'नृत्य-नाट्य बनाने का क्रम लगाओ।'),
          items: [bi('Find a story with a message', 'संदेश देने वाली कहानी ढूँढ़ो'), bi('Write the script', 'पटकथा लिखो'), bi('Practise', 'अभ्यास करो'), bi('Perform for the audience', 'दर्शकों के सामने प्रस्तुत करो')],
        },
        {
          prompt: bi('Order the stage steps.', 'मंच के चरणों का क्रम लगाओ।'),
          items: [bi('Practise on the stage', 'मंच पर अभ्यास'), bi('Enter from one side', 'एक ओर से प्रवेश'), bi('Dance', 'नृत्य'), bi('Exit from the other side', 'दूसरी ओर से निकास')],
          why: bi('Dancers come in, dance and then go out.', 'नर्तक आते हैं, नाचते हैं, फिर जाते हैं।'),
        },
        {
          prompt: bi('Order the ornament project.', 'आभूषण बनाने का क्रम लगाओ।'),
          items: [bi('Talk in the group about the dress', 'समूह में वेशभूषा पर चर्चा'), bi('Gather card, paper, ribbon', 'गत्ता, कागज, रिबन जुटाओ'), bi('Make the ornament', 'आभूषण बनाओ'), bi('Wear it in the dance', 'नृत्य में पहनो')],
        },
        {
          prompt: bi('Order the script work.', 'पटकथा के काम का क्रम लगाओ।'),
          items: [bi('Choose a story or poem', 'कहानी या कविता चुनो'), bi('Write the script', 'पटकथा लिखो'), bi('Practise hand signs and faces', 'मुद्राओं और भावों का अभ्यास'), bi('Add beats and sargam', 'बोल और सरगम जोड़ो')],
        },
        {
          prompt: bi('Order the practice steps in the book.', 'पुस्तक के अभ्यास के चरणों का क्रम लगाओ।'),
          items: [bi('Plan the structure in a group', 'समूह में संरचना बनाओ'), bi('Practise with the props', 'सामग्री के साथ अभ्यास'), bi('Rehearse on the stage', 'मंच पर पूर्व अभ्यास'), bi('Show it to an audience', 'दर्शकों को दिखाओ')],
        },
      ],
    },
    {
      id: 'arts-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Bihu uses the dhol and the ___.', 'बिहू में ढोल और ___ का उपयोग होता है।'),
          options: [bi('pepa', 'पेपा'), bi('sitar', 'सितार'), bi('veena', 'वीणा')],
          answer: 0,
          why: bi('The pepa is made from buffalo horn.', 'पेपा भैंस के सींग से बनता है।'),
        },
        {
          sentence: bi('A written story for a dance-drama is a ___.', 'नृत्य-नाट्य की लिखित कथा ___ है।'),
          options: [bi('script', 'पटकथा'), bi('crown', 'मुकुट'), bi('stage', 'मंच')],
          answer: 0,
          why: bi('A script holds dialogue and directions.', 'पटकथा में संवाद और निर्देश होते हैं।'),
        },
        {
          sentence: bi('Ta-ka-dhi-mi are spoken ___.', 'त-क-धी-मी बोले जाने वाले ___ हैं।'),
          options: [bi('beats', 'बोल'), bi('colours', 'रंग')],
          answer: 0,
          why: bi('Spoken beats set the rhythm.', 'बोल लय बनाते हैं।'),
        },
        {
          sentence: bi('Dance-drama needs working together, expression and ___.', 'नृत्य-नाट्य में समन्वय, अभिव्यक्ति और ___ चाहिए।'),
          options: [bi('cooperation', 'सहयोग'), bi('silence', 'मौन'), bi('sleep', 'नींद')],
          answer: 0,
          why: bi('Artists must help each other.', 'कलाकारों के बीच सहयोग चाहिए।'),
        },
        {
          sentence: bi('Practice is the key to ___.', 'अभ्यास ___ की कुंजी है।'),
          options: [bi('success', 'सफलता'), bi('worry', 'चिंता')],
          answer: 0,
          why: bi('The book says practice is the key to success.', 'पुस्तक में अभ्यास को सफलता की कुंजी कहा है।'),
        },
        {
          sentence: bi('We must keep and protect our rich ___ of dance.', 'हमें नृत्य की समृद्ध ___ को सुरक्षित रखना है।'),
          options: [bi('culture', 'संस्कृति'), bi('traffic', 'यातायात')],
          answer: 0,
          why: bi('It is our duty to preserve it.', 'इसे संरक्षित करना हमारा दायित्व है।'),
        },
      ],
    },
  ],
};
