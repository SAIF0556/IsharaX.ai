/**
 * Chapter games for Class 6 Hindi, chapter 6: My Mother (मेरी माँ).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch6-`.
 * Test: __tests__/chapterGames/class6/hindi/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { BARS, SHEET } from '@/lineart/gen/hindi/ch567-glyphs';

const adj = bi('Visheshan (adjective)', 'विशेषण');
const noun = bi('Sangya (noun)', 'संज्ञा');

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 6,
  topicId: 'class6.hindi.6',
  games: [
    {
      id: 'hindi-ch6-story-quiz',
      kind: 'quiz',
      title: bi('Story quiz', 'कथा प्रश्नोत्तरी'),
      intro: bi('Read each question and choose one answer.', 'हर प्रश्न पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi("What was his mother's biggest order?", 'माताजी का सबसे बड़ा आदेश क्या था?'),
          options: [bi('Never take anyone\'s life', 'कभी किसी के प्राण न लेना'), bi('Serve the country', 'देश की सेवा करना'), bi('Never cheat anyone', 'कभी किसी से छल न करना'), bi('Always speak the truth', 'सदा सच बोलना')],
          answer: 0,
          why: bi('She said even an enemy must not be harmed.', 'उन्होंने कहा शत्रु को भी प्राणदंड न देना।'),
        },
        {
          question: bi('Which wish did Bismil fear would not come true?', 'बिस्मिल को किस इच्छा के पूर्ण न होने की आशंका थी?'),
          options: [bi("To serve his mother all his life", 'माँ की जीवनपर्यंत सेवा करने की'), bi('To stay firm on his promise', 'अपनी प्रतिज्ञा पर दृढ़ रहने की'), bi('To enjoy luxury', 'ऐश्वर्य भोगने की')],
          answer: 0,
          why: bi('He wished to serve his mother, but he was to be hanged.', 'वे माँ की सेवा करना चाहते थे, पर उन्हें फाँसी होनी थी।'),
        },
        {
          question: bi('What was the name of his autobiography?', 'उनकी आत्मकथा का नाम क्या था?'),
          options: [bi('Nij Jeevan Ki Ek Chhata', 'निज जीवन की एक छटा'), bi('Meri Maa', 'मेरी माँ'), bi('Sarfaroshi Ki Tamanna', 'सरफरोशी की तमन्ना')],
          answer: 0,
          why: bi('The book was written in jail and printed by his friends.', 'पुस्तक जेल में लिखी गई और साथियों ने छपवाई।'),
          scene: picture(d => {
            glyph(d, BARS, { at: [100, 110], size: 50 });
            glyph(d, SHEET, { at: [225, 110], size: 34, start: 0.6, role: 'accent' });
          }),
        },
        {
          question: bi('Who said Bismil could have become an army chief?', 'बिस्मिल के बारे में "सेनाध्यक्ष बनते" किसने कहा?'),
          options: [bi('Bhagat Singh', 'भगत सिंह'), bi('Mazzini', 'मेजिनी'), bi('His father', 'उनके पिताजी')],
          answer: 0,
          why: bi('The lesson begins with these words of Bhagat Singh.', 'पाठ की शुरुआत भगत सिंह के इन शब्दों से होती है।'),
        },
        {
          question: bi('What did his mother say about marriage?', 'विवाह के बारे में माताजी ने क्या कहा?'),
          options: [bi('First finish education', 'पहले शिक्षा पूरी हो'), bi('Marry at once', 'तुरंत विवाह करो'), bi('Never marry', 'कभी विवाह मत करो')],
          answer: 0,
          why: bi('She said marriage is right only after studies.', 'उन्होंने कहा शिक्षा के बाद ही विवाह उचित है।'),
        },
        {
          question: bi('Why did Bismil not sign the lawyer\'s paper?', 'बिस्मिल ने वकील के कागज़ पर हस्ताक्षर क्यों नहीं किए?'),
          options: [bi('It was against the truth', 'वह सत्य के विरुद्ध था'), bi('He was tired', 'वे थक गए थे'), bi('He was afraid', 'वे डर गए थे')],
          answer: 0,
          why: bi('He always followed the truth.', 'वे सदा सत्य का आचरण करते थे।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [90, 196], pose: 'hold', look: 'adult', height: 110 });
            glyph(d, SHEET, { at: [165, 120], size: 28, start: 0.6 });
            person(d, { at: [250, 196], pose: 'stand', look: 'boy', height: 100, start: 0.4, facing: 'left' });
          }),
        },
      ],
    },
    {
      id: 'hindi-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: My Mother', 'सही या गलत: मेरी माँ'),
      rounds: [
        { statement: bi('Bismil wrote his life story in jail.', 'बिस्मिल ने अपनी आत्मकथा जेल में लिखी।'), isTrue: true, why: bi('He wrote it in secret in jail.', 'उन्होंने उसे जेल में चोरी-छिपे लिखा।') },
        { statement: bi('His mother was educated when she married.', 'विवाह के समय माताजी पढ़ी-लिखी थीं।'), isTrue: false, why: bi('She was a village girl with no schooling.', 'वे अशिक्षित ग्रामीण कन्या थीं।') },
        { statement: bi('His mother learnt to read Hindi later.', 'माताजी ने बाद में हिंदी पढ़ना सीखा।'), isTrue: true, why: bi('She started after her son was born.', 'उन्होंने पुत्र के जन्म के बाद पढ़ना शुरू किया।') },
        { statement: bi('His father and grandmother liked his work.', 'पिताजी और दादीजी को उनका कार्य पसंद था।'), isTrue: false, why: bi('They did not like it; his mother did.', 'उन्हें पसंद नहीं था, माताजी ने साथ दिया।') },
        { statement: bi('Bismil signed the lawyer\'s paper.', 'बिस्मिल ने वकील के कागज़ पर हस्ताक्षर किए।'), isTrue: false, why: bi('He refused because it was wrong.', 'उन्होंने मना किया क्योंकि वह गलत था।') },
        { statement: bi('His mother taught his sisters when they were small.', 'माताजी ने छोटी आयु में बहनों को पढ़ाया।'), isTrue: true, why: bi('The text says she taught his sisters.', 'पाठ में लिखा है कि वे बहनों को पढ़ाती थीं।') },
        { statement: bi('Atmakatha means the story of another person.', 'आत्मकथा यानी दूसरे की कथा।'), isTrue: false, why: bi('Atmakatha means our own story.', 'आत्मकथा यानी अपनी कथा।') },
      ],
    },
    {
      id: 'hindi-ch6-order',
      kind: 'order',
      title: bi('Put the events in order', 'घटनाओं का क्रम'),
      rounds: [
        {
          prompt: bi('How the autobiography reached people.', 'आत्मकथा लोगों तक कैसे पहुँची?'),
          items: [bi('Written in jail in secret', 'जेल में चोरी-छिपे लिखी गई'), bi('Pages sent out of jail', 'पन्ने जेल से बाहर भेजे गए'), bi('Friends printed the book', 'साथियों ने पुस्तक छपवाई'), bi('People read it', 'लोगों ने उसे पढ़ा')],
        },
        {
          prompt: bi("The mother's learning.", 'माताजी की पढ़ाई।'),
          items: [bi('Came as a bride at 11', '11 वर्ष में ब्याहकर आईं'), bi('Learnt housework', 'घर का काम सीखा'), bi('Learnt letters from friends', 'सखियों से अक्षर सीखे'), bi('Read Devanagari books', 'देवनागरी पुस्तकें पढ़ीं'), bi('Taught her daughters', 'बेटियों को पढ़ाया')],
        },
        {
          prompt: bi('The Lucknow Congress.', 'लखनऊ कांग्रेस की बात।'),
          items: [bi('Bismil wished to go', 'बिस्मिल की जाने की इच्छा'), bi('Family said no', 'घरवालों ने मना किया'), bi('Mother gave the money', 'माँ ने खर्च दिया'), bi('Father scolded the mother', 'पिताजी ने माँ को डाँटा')],
        },
        {
          prompt: bi("The lawyer's request.", 'वकील की बात।'),
          items: [bi('Father left a case', 'पिताजी मुकदमा छोड़ गए'), bi('Lawyer called Bismil', 'वकील ने बिस्मिल को बुलाया'), bi('Asked him to sign', 'हस्ताक्षर करने को कहा'), bi('Bismil refused', 'बिस्मिल ने मना किया')],
        },
        {
          prompt: bi("Bismil's life.", 'बिस्मिल का जीवन।'),
          items: [bi('Born in 1897', '1897 में जन्म'), bi('Fought for freedom', 'आज़ादी के लिए संघर्ष'), bi('Sent to jail', 'जेल भेजे गए'), bi('Wrote his life story', 'आत्मकथा लिखी'), bi('Hanged in 1927', '1927 में फाँसी')],
        },
      ],
    },
    {
      id: 'hindi-ch6-word-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Devanagari', 'देवनागरी'), right: bi('A script for Hindi and Sanskrit', 'हिंदी-संस्कृत की लिपि') },
            { left: bi('Arya Samaj', 'आर्यसमाज'), right: bi('Started by Dayanand', 'दयानंद द्वारा स्थापित संस्था') },
            { left: bi('Mazzini', 'मेजिनी'), right: bi('Leader of Italy', 'इटली का नेता') },
            { left: bi('Gobind Singh', 'गोबिंद सिंह'), right: bi('Tenth Sikh Guru', 'सिखों के दसवें गुरु') },
          ],
          why: bi('These are the names the lesson explains.', 'पाठ में इन्हीं नामों का अर्थ समझाया गया है।'),
        },
        {
          prompt: bi('Who is who in the story?', 'कथा में कौन क्या है?'),
          pairs: [
            { left: bi('Bismil', 'बिस्मिल'), right: bi('Freedom fighter and poet', 'स्वतंत्रता सेनानी और कवि') },
            { left: bi('Bhagat Singh', 'भगत सिंह'), right: bi('Praised Bismil', 'बिस्मिल की प्रशंसा की') },
            { left: bi('Mother', 'माताजी'), right: bi('Gave him courage', 'साहस दिया') },
          ],
        },
        {
          prompt: bi('Match the word and its meaning.', 'शब्द और अर्थ मिलाओ।'),
          pairs: [
            { left: bi('Rin', 'ऋण'), right: bi('Debt', 'कर्ज़') },
            { left: bi('Pratigya', 'प्रतिज्ञा'), right: bi('Promise', 'वचन') },
            { left: bi('Atmakatha', 'आत्मकथा'), right: bi('Own life story', 'अपनी जीवन-कथा') },
          ],
        },
        {
          prompt: bi('Short words and their long form.', 'छोटे रूप और पूरे रूप मिलाओ।'),
          pairs: [
            { left: bi('Padhna-likhna', 'पढ़ना-लिखना'), right: bi('Reading and writing', 'पढ़ना और लिखना') },
            { left: bi('Akshar-bodh', 'अक्षर-बोध'), right: bi('Knowing letters', 'अक्षर का बोध') },
            { left: bi('Sukh-shanti', 'सुख-शांति'), right: bi('Joy and peace', 'सुख और शांति') },
          ],
        },
        {
          prompt: bi('Join the adjective to its noun.', 'विशेषण को संज्ञा से जोड़ो।'),
          pairs: [
            { left: bi('Sadharan', 'साधारण'), right: bi('manushya', 'मनुष्य') },
            { left: bi('Mahan', 'महान'), right: bi('sankat', 'संकट') },
            { left: bi('Swadheen', 'स्वाधीन'), right: bi('Bharat', 'भारत') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('Atmakatha means our own ___.', 'आत्मकथा यानी अपनी ___।'), options: [bi('story', 'कथा'), bi('house', 'घर'), bi('book', 'किताब')], answer: 0, why: bi('Atma = own, katha = story.', 'आत्म = अपनी, कथा = कहानी।') },
        { sentence: bi('Bismil always followed the ___.', 'बिस्मिल सदा ___ का आचरण करते थे।'), options: [bi('truth', 'सत्य'), bi('crowd', 'भीड़'), bi('fashion', 'फ़ैशन')], answer: 0, why: bi('He refused to sign a false paper.', 'उन्होंने झूठे कागज़ पर हस्ताक्षर नहीं किए।') },
        { sentence: bi('His mother came to ___ as a bride.', 'माताजी ब्याहकर ___ आई थीं।'), options: [bi('Shahjahanpur', 'शाहजहाँपुर'), bi('Lucknow', 'लखनऊ'), bi('Delhi', 'दिल्ली')], answer: 0, why: bi('The family lived in Shahjahanpur.', 'परिवार शाहजहाँपुर में रहता था।') },
        { sentence: bi('She taught his ___ when they were small.', 'उन्होंने छोटी आयु में ___ को पढ़ाया।'), options: [bi('sisters', 'बहनों'), bi('uncles', 'चाचाओं'), bi('lawyers', 'वकीलों')], answer: 0, why: bi('She taught his sisters.', 'वे बहनों को पढ़ाती थीं।') },
        { sentence: bi('"Mahan sankat": the visheshan is ___.', '"महान संकट" में विशेषण ___ है।'), options: [bi('mahan', 'महान'), bi('sankat', 'संकट')], answer: 0, why: bi('"Mahan" tells what kind of trouble.', '"महान" बताता है कैसा संकट।') },
        { sentence: bi('His mother never let him lose ___.', 'माताजी ने उन्हें कभी ___ नहीं होने दिया।'), options: [bi('patience', 'अधीर'), bi('sleep', 'नींद'), bi('money', 'धन')], answer: 0, why: bi('She comforted him in great trouble.', 'उन्होंने संकट में भी उन्हें सांत्वना दी।') },
      ],
    },
    {
      id: 'hindi-ch6-sort',
      kind: 'sort',
      title: bi('Noun or adjective?', 'संज्ञा या विशेषण?'),
      rounds: [
        {
          prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
          bins: [adj, noun],
          items: [
            { text: bi('sadharan', 'साधारण'), bin: 0 },
            { text: bi('manushya', 'मनुष्य'), bin: 1 },
            { text: bi('mahan', 'महान'), bin: 0 },
            { text: bi('sankat', 'संकट'), bin: 1 },
          ],
          why: bi('A visheshan tells about a noun.', 'विशेषण संज्ञा के बारे में बताता है।'),
        },
        {
          prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
          bins: [adj, noun],
          items: [
            { text: bi('swadheen', 'स्वाधीन'), bin: 0 },
            { text: bi('Bharat', 'भारत'), bin: 1 },
            { text: bi('mangalmayi', 'मंगलमयी'), bin: 0 },
            { text: bi('murti', 'मूर्ति'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
          bins: [adj, noun],
          items: [
            { text: bi('ashikshit', 'अशिक्षित'), bin: 0 },
            { text: bi('gramin', 'ग्रामीण'), bin: 0 },
            { text: bi('kanya', 'कन्या'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
          bins: [adj, noun],
          items: [
            { text: bi('badi', 'बड़ी'), bin: 0 },
            { text: bi('ichchha', 'इच्छा'), bin: 1 },
            { text: bi('udar', 'उदार'), bin: 0 },
            { text: bi('vichar', 'विचार'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the words.', 'शब्दों को बाँटो।'),
          bins: [adj, noun],
          items: [
            { text: bi('dukh bhari', 'दुख भरी'), bin: 0 },
            { text: bi('khabar', 'खबर'), bin: 1 },
            { text: bi('shikshit', 'शिक्षित'), bin: 0 },
            { text: bi('saheli', 'सहेली'), bin: 1 },
          ],
        },
      ],
    },
  ],
};
