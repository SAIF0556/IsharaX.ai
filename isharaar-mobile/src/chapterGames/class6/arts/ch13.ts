/**
 * Chapter games for Class 6 Arts, chapter 13: Breaking Barriers through Dance (नृत्य के माध्यम से अवरोधकों को तोड़ना).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch13-`.
 * Test: __tests__/chapterGames/class6/arts/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front } from '@/lineart/gen/figures';

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 13,
  topicId: 'class6.arts.13',
  games: [
    {
      id: 'arts-ch13-quiz',
      kind: 'quiz',
      title: bi('Breaking barriers quiz', 'अवरोध तोड़ने की प्रश्नोत्तरी'),
      intro: bi('Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('When did the Bhakti movement begin?', 'भक्ति आंदोलन कब आरंभ हुआ?'),
          options: [bi('Around the 6th or 7th century', 'छठवीं या सातवीं शताब्दी के आस-पास'), bi('In 1947', '1947 में'), bi('Last year', 'पिछले वर्ष')],
          answer: 0,
          why: bi('The book says the 6th or 7th century.', 'पुस्तक में छठवीं या सातवीं शताब्दी बताई है।'),
        },
        {
          question: bi('Gotipua dance came from which state?', 'गोटीपुआ नृत्य किस राज्य का है?'),
          options: [bi('Odisha', 'ओडिशा'), bi('Maharashtra', 'महाराष्ट्र'), bi('Gujarat', 'गुजरात')],
          answer: 0,
          why: bi('Gotipua began in Odisha.', 'गोटीपुआ की उत्पत्ति ओडिशा में हुई।'),
        },
        {
          question: bi('Who dances in the Gotipua?', 'गोटीपुआ में कौन नाचता है?'),
          options: [bi('Young boys, dressed as girls', 'युवा लड़के, लड़कियों के रूप में'), bi('Only old women', 'केवल बूढ़ी महिलाएँ'), bi('Only animals', 'केवल पशु')],
          answer: 0,
          why: bi('Young boys dress as girls and do acrobatics.', 'युवा लड़के लड़कियों के रूप में कलाबाजी के साथ नाचते हैं।'),
        },
        {
          question: bi('Which dance is mostly done by women in Maharashtra?', 'महाराष्ट्र में कौन-सा नृत्य मुख्यतः स्त्रियाँ करती हैं?'),
          options: [bi('Lavani', 'लावणी'), bi('Purulia Chhau', 'पुरुलिया छऊ'), bi('Yakshagana', 'यक्षगान')],
          answer: 0,
          why: bi('Lavani is a dance of Maharashtra.', 'लावणी महाराष्ट्र का नृत्य है।'),
        },
        {
          question: bi('What shape is the dancer making with the body?', 'नर्तक शरीर से कौन-सी आकृति बना रहा है?'),
          options: [bi('Triangle', 'त्रिभुज'), bi('Circle', 'वृत्त'), bi('Square', 'वर्ग')],
          answer: 0,
          why: bi('Arms and legs make three corners: a triangle.', 'हाथ और पैर तीन कोने बनाते हैं: त्रिभुज।'),
          scene: picture(d => {
            front(d, { at: [160, 205], pose: 'triangle', height: 130 });
          }),
        },
        {
          question: bi('What is taal?', 'ताल क्या है?'),
          options: [bi('Changing and joining rhythm units', 'लयबद्ध इकाइयों का क्रम परिवर्तन और संयोजन'), bi('A kind of dress', 'एक प्रकार की वेशभूषा'), bi('A stage light', 'मंच की बत्ती')],
          answer: 0,
          why: bi('Joined rhythm units in many orders are taal.', 'लयबद्ध इकाइयों के अलग-अलग क्रम और संयोजन को ताल कहते हैं।'),
        },
        {
          question: bi('Who is Jogati Manjamma?', 'जोगती मंजम्मा कौन हैं?'),
          options: [bi('A dance artist of Karnataka', 'कर्नाटक की नृत्य कलाकार'), bi('A king of Odisha', 'ओडिशा के राजा'), bi('A cricket player', 'क्रिकेट खिलाड़ी')],
          answer: 0,
          why: bi('She broke gender barriers in Jogati dance.', 'उन्होंने जोगती नृत्य में जेंडर की बाधाएँ तोड़ीं।'),
        },
      ],
    },
    {
      id: 'arts-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: dance and barriers', 'सही या गलत: नृत्य और बाधाएँ'),
      rounds: [
        { statement: bi('In old dances, men sometimes play women.', 'पारंपरिक नृत्यों में पुरुष कभी-कभी महिला पात्र बनते हैं।'), isTrue: true, why: bi('Men often play women characters.', 'पुरुष प्रायः महिला पात्र का अभिनय करते हैं।') },
        { statement: bi('Mohiniyattam was first done only by men.', 'मोहिनीअट्टम पहले केवल पुरुष करते थे।'), isTrue: false, why: bi('It was first done only by women.', 'पहले इसे केवल महिलाएँ करती थीं।') },
        { statement: bi('Purulia Chhau is from West Bengal.', 'पुरुलिया छऊ पश्चिम बंगाल का है।'), isTrue: true, why: bi('The book gives West Bengal.', 'पुस्तक में पश्चिम बंगाल बताया है।') },
        { statement: bi('Yakshagana is from Gujarat.', 'यक्षगान गुजरात का है।'), isTrue: false, why: bi('Yakshagana is from Karnataka.', 'यक्षगान कर्नाटक का है।') },
        { statement: bi('Boys and girls can both practise Lavani and Bhangra.', 'लावणी और भांगड़ा लड़के और लड़कियाँ दोनों कर सकते हैं।'), isTrue: true, why: bi('Dance is for all.', 'नृत्य सबके लिए है।') },
        { statement: bi('In the Assam sattras, dance was done in 64 actions.', 'असम के सत्र में नृत्य से 64 क्रियाएँ होती थीं।'), isTrue: true, why: bi('The book says 64 actions.', 'पुस्तक में 64 क्रियाएँ बताई हैं।') },
        { statement: bi('3 beats + 4 beats = 6 beats.', '3 मात्रा + 4 मात्रा = 6 मात्रा।'), isTrue: false, why: bi('3 + 4 = 7 beats.', '3 + 4 = 7 मात्रा।') },
      ],
    },
    {
      id: 'arts-ch13-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each dance with its place.', 'हर नृत्य को उसके स्थान से मिलाओ।'),
          pairs: [
            { left: bi('Gotipua', 'गोटीपुआ'), right: bi('Odisha', 'ओडिशा') },
            { left: bi('Lavani', 'लावणी'), right: bi('Maharashtra', 'महाराष्ट्र') },
            { left: bi('Purulia Chhau', 'पुरुलिया छऊ'), right: bi('West Bengal', 'पश्चिम बंगाल') },
            { left: bi('Yakshagana', 'यक्षगान'), right: bi('Karnataka', 'कर्नाटक') },
          ],
        },
        {
          prompt: bi('Match each temple dancer with the place.', 'मंदिर के हर सेवक को स्थान से मिलाओ।'),
          pairs: [
            { left: bi('Devadasi', 'देवदासी'), right: bi('South India', 'दक्षिण भारत') },
            { left: bi('Mahari', 'महारी'), right: bi('Odisha', 'ओडिशा') },
            { left: bi('Sattra', 'सत्र'), right: bi('Assam', 'असम') },
          ],
        },
        {
          prompt: bi('Match the shape with its corners.', 'आकृति को उसके कोनों से मिलाओ।'),
          pairs: [
            { left: bi('Triangle', 'त्रिभुज'), right: bi('3 corners', '3 कोने') },
            { left: bi('Square', 'वर्ग'), right: bi('4 corners', '4 कोने') },
            { left: bi('Circle', 'वृत्त'), right: bi('No corners', 'कोई कोना नहीं') },
          ],
        },
        {
          prompt: bi('Match each sum with its total.', 'हर योग को उसके कुल से मिलाओ।'),
          pairs: [
            { left: bi('2 + 2', '2 + 2'), right: bi('4 beats', '4 मात्रा') },
            { left: bi('2 + 3', '2 + 3'), right: bi('5 beats', '5 मात्रा') },
            { left: bi('3 + 3', '3 + 3'), right: bi('6 beats', '6 मात्रा') },
            { left: bi('3 + 4', '3 + 4'), right: bi('7 beats', '7 मात्रा') },
          ],
        },
        {
          prompt: bi('Match the dance with who did it first.', 'नृत्य को उसके पहले के कलाकारों से मिलाओ।'),
          pairs: [
            { left: bi('Mohiniyattam', 'मोहिनीअट्टम'), right: bi('Only women at first', 'पहले केवल महिलाएँ') },
            { left: bi('Yakshagana', 'यक्षगान'), right: bi('Only men at first', 'पहले केवल पुरुष') },
            { left: bi('Lavani', 'लावणी'), right: bi('Mostly women', 'मुख्यतया स्त्रियाँ') },
            { left: bi('Purulia Chhau', 'पुरुलिया छऊ'), right: bi('Men, in its origin', 'मूल रूप से पुरुष') },
          ],
          why: bi('These are the groups the book names.', 'पुस्तक में यही समूह बताए हैं।'),
        },
      ],
    },
    {
      id: 'arts-ch13-sort',
      kind: 'sort',
      title: bi('Sort the dances', 'नृत्यों को बाँटो'),
      rounds: [
        {
          prompt: bi('Who did it at first?', 'पहले इसे कौन करता था?'),
          bins: [bi('Women', 'महिलाएँ'), bi('Men', 'पुरुष')],
          items: [
            { text: bi('Mohiniyattam', 'मोहिनीअट्टम'), bin: 0 },
            { text: bi('Yakshagana', 'यक्षगान'), bin: 1 },
            { text: bi('Purulia Chhau', 'पुरुलिया छऊ'), bin: 1 },
            { text: bi('Lavani', 'लावणी'), bin: 0 },
          ],
        },
        {
          prompt: bi('Which state is it from?', 'यह किस राज्य का है?'),
          bins: [bi('Odisha', 'ओडिशा'), bi('Maharashtra', 'महाराष्ट्र'), bi('West Bengal', 'पश्चिम बंगाल')],
          items: [
            { text: bi('Gotipua', 'गोटीपुआ'), bin: 0 },
            { text: bi('Lavani', 'लावणी'), bin: 1 },
            { text: bi('Purulia Chhau', 'पुरुलिया छऊ'), bin: 2 },
            { text: bi('Mahari', 'महारी'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort the sums by total.', 'योगों को कुल के अनुसार बाँटो।'),
          bins: [bi('5 beats', '5 मात्रा'), bi('6 beats', '6 मात्रा'), bi('7 beats', '7 मात्रा')],
          items: [
            { text: bi('2 + 3', '2 + 3'), bin: 0 },
            { text: bi('2 + 4', '2 + 4'), bin: 1 },
            { text: bi('3 + 3', '3 + 3'), bin: 1 },
            { text: bi('3 + 4', '3 + 4'), bin: 2 },
          ],
        },
        {
          prompt: bi('Where did they serve?', 'वे कहाँ सेवा करते थे?'),
          bins: [bi('South India', 'दक्षिण भारत'), bi('Odisha', 'ओडिशा'), bi('Assam', 'असम')],
          items: [
            { text: bi('Devadasi', 'देवदासी'), bin: 0 },
            { text: bi('Tevadichi', 'तेवादिचि'), bin: 0 },
            { text: bi('Mahari', 'महारी'), bin: 1 },
            { text: bi('Sattra', 'सत्र'), bin: 2 },
          ],
        },
        {
          prompt: bi('Which shape is it?', 'यह कौन-सी आकृति है?'),
          bins: [bi('Triangle', 'त्रिभुज'), bi('Circle', 'वृत्त'), bi('Square', 'वर्ग')],
          items: [
            { text: bi('3 corners', '3 कोने'), bin: 0 },
            { text: bi('Dancers in a ring', 'घेरे में नर्तक'), bin: 1 },
            { text: bi('Dancers at 4 corners', '4 कोनों पर नर्तक'), bin: 2 },
            { text: bi('Round, no corner', 'गोल, कोई कोना नहीं'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'arts-ch13-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the project on Jogati Manjamma.', 'जोगती मंजम्मा की परियोजना का क्रम लगाओ।'),
          items: [bi('Inspiring childhood story', 'बचपन की प्रेरक कहानी'), bi('Learning experiences', 'सीखने के अनुभव'), bi('Achievements', 'उपलब्धियाँ'), bi('Pictures and links', 'चित्र और जुड़ाव')],
          why: bi('This is the project outline in the book.', 'पुस्तक में परियोजना का ढाँचा यही है।'),
        },
        {
          prompt: bi('Order the sums from smallest total to largest.', 'योगों को छोटे कुल से बड़े कुल तक लगाओ।'),
          items: [bi('2 + 2 = 4', '2 + 2 = 4'), bi('2 + 3 = 5', '2 + 3 = 5'), bi('2 + 4 = 6', '2 + 4 = 6'), bi('3 + 4 = 7', '3 + 4 = 7')],
        },
        {
          prompt: bi('Order the activities of the chapter.', 'अध्याय की गतिविधियों का क्रम लगाओ।'),
          items: [bi('Watch folk dance videos', 'लोक नृत्य के वीडियो देखो'), bi('Practise folk dance steps', 'लोक नृत्य के चरण करो'), bi('Project on Manjamma', 'मंजम्मा पर परियोजना'), bi('Make shapes with the body', 'शरीर से आकृतियाँ बनाओ'), bi('Add rhythm to the shapes', 'आकृतियों में लय जोड़ो')],
        },
        {
          prompt: bi('Order what the book says about bhakti.', 'भक्ति के बारे में पुस्तक का क्रम लगाओ।'),
          items: [bi('Bhakti movement begins', 'भक्ति आंदोलन आरंभ'), bi('Dancers join temple worship', 'नर्तक मंदिर पूजन में जुड़े'), bi('Kathakars sing of Shiva', 'कथाकार शिव के गीत गाते हैं')],
          why: bi('This is the order the book tells it.', 'पुस्तक में यही क्रम है।'),
        },
        {
          prompt: bi('Order what the book says about Gotipua.', 'गोटीपुआ के बारे में पुस्तक का क्रम लगाओ।'),
          items: [bi('Mahari dance in the temple', 'महारी मंदिर में नाचते थे'), bi('Young boys dance for the public', 'युवा लड़के जनता के लिए नाचते थे'), bi('Boys dress as girls and do acrobatics', 'लड़के लड़कियों के रूप में कलाबाजी करते हैं')],
        },
      ],
    },
    {
      id: 'arts-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The Bhakti movement began around the 6th or ___ century.', 'भक्ति आंदोलन छठवीं या ___ शताब्दी में आरंभ हुआ।'),
          options: [bi('7th', 'सातवीं'), bi('12th', 'बारहवीं'), bi('20th', 'बीसवीं')],
          answer: 0,
          why: bi('The book says 6th or 7th.', 'पुस्तक में छठवीं या सातवीं है।'),
        },
        {
          sentence: bi('Gotipua is done in praise of Lord ___.', 'गोटीपुआ भगवान ___ की स्तुति में होता है।'),
          options: [bi('Jagannath', 'जगन्नाथ'), bi('Hanuman', 'हनुमान')],
          answer: 0,
          why: bi('Gotipua praises Lord Jagannath.', 'गोटीपुआ भगवान जगन्नाथ की स्तुति में है।'),
        },
        {
          sentence: bi('In Ardhanarishvara, one face shows Shiva and ___.', 'अर्धनारीश्वर में एक चेहरे पर शिव और ___ हैं।'),
          options: [bi('Parvati', 'पार्वती'), bi('Jagannath', 'जगन्नाथ'), bi('Manjamma', 'मंजम्मा')],
          answer: 0,
          why: bi('The face shows Shiva and Goddess Parvati.', 'चेहरे पर शिव और देवी पार्वती हैं।'),
        },
        {
          sentence: bi('Lavani is a dance of ___.', 'लावणी ___ का नृत्य है।'),
          options: [bi('Maharashtra', 'महाराष्ट्र'), bi('Assam', 'असम'), bi('Kerala', 'केरल')],
          answer: 0,
          why: bi('Lavani comes from Maharashtra.', 'लावणी महाराष्ट्र की है।'),
        },
        {
          sentence: bi('Dancers can make a triangle, a circle or a ___.', 'नर्तक त्रिभुज, वृत्त या ___ बना सकते हैं।'),
          options: [bi('square', 'वर्ग'), bi('river', 'नदी')],
          answer: 0,
          why: bi('The book names triangle, circle and square.', 'पुस्तक में त्रिभुज, वृत्त और वर्ग हैं।'),
          },
        {
          sentence: bi('2 beats + 4 beats = ___ beats.', '2 मात्रा + 4 मात्रा = ___ मात्रा।'),
          options: [bi('6', '6'), bi('5', '5'), bi('8', '8')],
          answer: 0,
          why: bi('2 + 4 = 6.', '2 + 4 = 6।'),
        },
      ],
    },
  ],
};
