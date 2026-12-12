/**
 * Chapter games for Class 6 Arts, chapter 11: Music and Society (संगीत और समाज).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch11-`.
 * Test: __tests__/chapterGames/class6/arts/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 11,
  topicId: 'class6.arts.11',
  games: [
    {
      id: 'arts-ch11-quiz',
      kind: 'quiz',
      title: bi('Music and society quiz', 'संगीत और समाज प्रश्नोत्तरी'),
      intro: bi('Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote our national anthem?', 'हमारा राष्ट्रगान किसने लिखा?'),
          options: [bi('Rabindranath Tagore', 'रवींद्रनाथ टेगौर'), bi('Swami Vivekananda', 'स्वामी विवेकानंद'), bi('Bharatamuni', 'भरतमुनि')],
          answer: 0,
          why: bi('Tagore wrote the national anthem.', 'राष्ट्रगान रवींद्रनाथ टेगौर ने लिखा।'),
        },
        {
          question: bi('In which year did Tagore win the Nobel Prize?', 'टेगौर को नोबेल पुरस्कार किस वर्ष मिला?'),
          options: [bi('1913', '1913'), bi('1947', '1947'), bi('1857', '1857')],
          answer: 0,
          why: bi('He won it in 1913 for literature.', 'उन्हें 1913 में साहित्य के लिए मिला।'),
        },
        {
          question: bi('What does the anthem show about India?', 'राष्ट्रगान भारत के बारे में क्या दिखाता है?'),
          options: [bi('Its varied land', 'इसकी विविध भूमि'), bi('Its markets', 'इसके बाज़ार'), bi('Its cricket teams', 'इसकी क्रिकेट टीमें')],
          answer: 0,
          why: bi('It shows the big and varied land of India.', 'इसमें भारत की विराट और विविध भूमि दिखती है।'),
          scene: picture(d => {
            thing(d, 'mountain', { at: [80, 170], size: 40 });
            thing(d, 'river', { at: [165, 140], size: 34, start: 0.6 });
            thing(d, 'water', { at: [250, 140], size: 34, start: 1.2 });
          }),
        },
        {
          question: bi('Which texts give us humility, truthfulness and kindness?', 'कौन-से ग्रंथ हमें नम्रता, सत्यवादिता और दयालुता देते हैं?'),
          options: [bi('Vedas and Upanishads', 'वेद और उपनिषद'), bi('Newspapers', 'समाचार पत्र'), bi('Maps', 'मानचित्र')],
          answer: 0,
          why: bi('The Vedas and Upanishads teach these qualities.', 'वेद और उपनिषद ये गुण सिखाते हैं।'),
        },
        {
          question: bi('Which Upanishad lines did Swami Vivekananda love?', 'स्वामी विवेकानंद को किस उपनिषद की पंक्तियाँ प्रिय थीं?'),
          options: [bi('Kathopanishad', 'कठोपनिषद'), bi('Natyashastra', 'नाट्यशास्त्र'), bi('Abhinaya Darpan', 'अभिनय दर्पण')],
          answer: 0,
          why: bi('The inspiring lines are from the Kathopanishad.', 'प्रेरक पंक्तियाँ कठोपनिषद की हैं।'),
        },
        {
          question: bi('Who used music to unite people against the British?', 'अंग्रेजों के विरुद्ध लोगों को एक करने के लिए संगीत किसने उपयोग किया?'),
          options: [bi('Our leaders', 'हमारे नेताओं ने'), bi('Traders', 'व्यापारियों ने'), bi('Tourists', 'पर्यटकों ने')],
          answer: 0,
          why: bi('Leaders used music in the freedom struggle.', 'नेताओं ने स्वतंत्रता संग्राम में संगीत का प्रयोग किया।'),
        },
      ],
    },
    {
      id: 'arts-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: music and society', 'सही या गलत: संगीत और समाज'),
      rounds: [
        { statement: bi('Music can carry a message to society.', 'संगीत से समाज तक संदेश पहुँचाया जा सकता है।'), isTrue: true, why: bi('Songs reach many people together.', 'गीत बहुत लोगों तक साथ पहुँचते हैं।') },
        { statement: bi('Tagore was the first Indian to win a Nobel Prize.', 'टेगौर नोबेल पुरस्कार पाने वाले पहले भारतीय थे।'), isTrue: true, why: bi('He won it in 1913.', 'उन्हें यह 1913 में मिला।') },
        { statement: bi('The national anthem is only about one city.', 'राष्ट्रगान केवल एक शहर के बारे में है।'), isTrue: false, why: bi('It shows the varied land of all India.', 'यह पूरे भारत की विविध भूमि दिखाता है।') },
        { statement: bi('A stereotype treats everyone in a group as the same.', 'रूढ़िवादिता समूह में सबको एक जैसा मानती है।'), isTrue: true, why: bi('It is a ready idea about a group.', 'यह किसी समूह के बारे में पहले से बनी सोच है।') },
        { statement: bi('Songs can never show a stereotype.', 'गीतों में रूढ़िवादिता कभी नहीं दिखती।'), isTrue: false, why: bi('Some songs do show stereotypes; we can think about them.', 'कुछ गीतों में दिखती है; हम उस पर सोच सकते हैं।') },
        { statement: bi('The Vedas teach us to be kind.', 'वेद हमें दयालु होना सिखाते हैं।'), isTrue: true, why: bi('Kindness is one of the three qualities.', 'दयालुता तीन गुणों में से एक है।') },
      ],
    },
    {
      id: 'arts-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Our national anthem was written by ___.', 'हमारा राष्ट्रगान ___ ने लिखा।'), options: [bi('Tagore', 'टेगौर'), bi('Vivekananda', 'विवेकानंद')], answer: 0, why: bi('Tagore wrote it.', 'इसे टेगौर ने लिखा।') },
        { sentence: bi('Tagore won the Nobel Prize in ___.', 'टेगौर को नोबेल पुरस्कार ___ में मिला।'), options: [bi('1913', '1913'), bi('1950', '1950'), bi('1900', '1900')], answer: 0, why: bi('The year was 1913.', 'वर्ष 1913 था।') },
        { sentence: bi('The anthem is based on Sanskrit and ___.', 'राष्ट्रगान संस्कृत और ___ भाषा पर आधारित है।'), options: [bi('Bangla', 'बांग्ला'), bi('English', 'अंग्रेजी')], answer: 0, why: bi('It is based on Sanskrit-Bangla.', 'यह संस्कृत-बांग्ला पर आधारित है।') },
        { sentence: bi('Rise, awake and do not ___ until the goal.', 'उठो, जागो और लक्ष्य तक ___ मत।'), options: [bi('stop', 'रुको'), bi('sleep', 'सोओ')], answer: 0, why: bi('Do not stop until the goal is reached.', 'लक्ष्य मिलने तक मत रुको।') },
        { sentence: bi('Thinking the same about a whole group is a ___.', 'पूरे समूह के बारे में एक-सी सोच ___ है।'), options: [bi('stereotype', 'रूढ़िवादिता'), bi('melody', 'धुन'), bi('anthem', 'राष्ट्रगान')], answer: 0, why: bi('That ready idea is a stereotype.', 'पहले से बनी ऐसी सोच रूढ़िवादिता है।') },
      ],
    },
    {
      id: 'arts-ch11-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      rounds: [
        { prompt: bi('Match each person with what they did.', 'हर व्यक्ति को उसके काम से मिलाओ।'), pairs: [{ left: bi('Tagore', 'टेगौर'), right: bi('Wrote the anthem', 'राष्ट्रगान लिखा') }, { left: bi('Vivekananda', 'विवेकानंद'), right: bi('Loved the Katha lines', 'कठ पंक्तियाँ प्रिय थीं') }, { left: bi('Leaders', 'नेता'), right: bi('United people with music', 'संगीत से एकजुट किया') }] },
        { prompt: bi('Match the word and its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'), pairs: [{ left: bi('Stereotype', 'रूढ़िवादिता'), right: bi('A ready idea about a group', 'समूह की बनी-बनाई सोच') }, { left: bi('Anthem', 'राष्ट्रगान'), right: bi('Song of the nation', 'देश का गीत') }, { left: bi('Heritage', 'विरासत'), right: bi('What we get from the past', 'अतीत से मिली धरोहर') }] },
        { prompt: bi('Match the quality and its picture word.', 'गुण को उसके शब्द से मिलाओ।'), pairs: [{ left: bi('Humility', 'नम्रता'), right: bi('Hands in namaste', 'हाथ जोड़ना') }, { left: bi('Truthfulness', 'सत्यवादिता'), right: bi('Saying what is true', 'सच कहना') }, { left: bi('Kindness', 'दयालुता'), right: bi('Helping others', 'दूसरों की सहायता') }] },
        { prompt: bi('Match the year and the event.', 'वर्ष को घटना से मिलाओ।'), pairs: [{ left: bi('1913', '1913'), right: bi('Tagore wins Nobel Prize', 'टेगौर को नोबेल पुरस्कार') }, { left: bi('Freedom struggle', 'स्वतंत्रता संग्राम'), right: bi('Songs unite people', 'गीतों ने एक किया') }, { left: bi('Kathopanishad', 'कठोपनिषद'), right: bi('Rise! Awake!', 'उठो! जागो!') }] },
        { prompt: bi('Match the picture of the anthem.', 'राष्ट्रगान में दिखने वाली भूमि मिलाओ।'), pairs: [{ left: bi('Mountain', 'पहाड़'), right: bi('High and tall', 'ऊँचा') }, { left: bi('River', 'नदी'), right: bi('Flows', 'बहती है') }, { left: bi('Sea', 'सागर'), right: bi('Wide water', 'विशाल जल') }] },
      ],
    },
    {
      id: 'arts-ch11-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Order the words of Vivekananda.', 'विवेकानंद के शब्दों को क्रम में लगाओ।'), items: [bi('Arise', 'उठो'), bi('Awake', 'जागो'), bi('Do not stop', 'रुको मत'), bi('Reach the goal', 'लक्ष्य तक पहुँचो')], why: bi('This is the order of the saying.', 'कथन का यही क्रम है।') },
        { prompt: bi('Order what to do with a song.', 'गीत के साथ क्या करना है, क्रम लगाओ।'), items: [bi('Listen to the song', 'गीत सुनो'), bi('Think about the words', 'बोल पर सोचो'), bi('Share your idea', 'अपनी राय बताओ')], why: bi('First listen, then think, then share.', 'पहले सुनो, फिर सोचो, फिर बताओ।') },
        { prompt: bi('Order the Tagore story.', 'टेगौर की बात को क्रम में लगाओ।'), items: [bi('Tagore writes the anthem', 'टेगौर ने राष्ट्रगान लिखा'), bi('He wins the Nobel Prize in 1913', '1913 में नोबेल मिला'), bi('We sing the anthem today', 'आज हम राष्ट्रगान गाते हैं')], why: bi('This follows the story in time.', 'यह समय के क्रम में है।') },
        { prompt: bi('Order how to look at a stereotype in a song.', 'गीत की रूढ़िवादिता को कैसे देखें, क्रम लगाओ।'), items: [bi('Listen to the song', 'गीत सुनो'), bi('Find the idea it carries', 'उसकी सोच खोजो'), bi('Ask if it is fair', 'पूछो कि क्या यह ठीक है')], why: bi('Listen first, then question the idea.', 'पहले सुनो, फिर सोच पर प्रश्न करो।') },
        { prompt: bi('Order the activities of the chapter.', 'अध्याय की गतिविधियाँ क्रम में लगाओ।'), items: [bi('Music that binds', 'संगीत जो एक सूत्र में बाँधे'), bi('Roots of our heritage', 'हमारी विरासत की जड़ें'), bi('Source of change', 'परिवर्तन का स्रोत'), bi('Stereotypes', 'रूढ़िवादिता')], why: bi('This is the book order, activities 1 to 4.', 'पुस्तक में गतिविधि 1 से 4 का यही क्रम है।') },
      ],
    },
    {
      id: 'arts-ch11-sort',
      kind: 'sort',
      title: bi('Sort the ideas', 'विचारों को बाँटो'),
      rounds: Array.from({ length: 5 }, (_, k) => ({
        prompt: bi('Which belongs where?', 'कौन-सा कहाँ आता है?'),
        bins: [bi('Quality from the Upanishads', 'उपनिषद का गुण'), bi('Not in this chapter', 'इस अध्याय में नहीं')],
        items: [
          { text: bi('Humility', 'नम्रता'), bin: 0 },
          { text: bi('Truthfulness', 'सत्यवादिता'), bin: 0 },
          { text: bi('Kindness', 'दयालुता'), bin: 0 },
          { text: bi(['Anger', 'Greed', 'Laziness', 'Pride', 'Fear'][k] ?? 'Anger', ['क्रोध', 'लालच', 'आलस्य', 'घमंड', 'डर'][k] ?? 'क्रोध'), bin: 1 },
          { text: bi('Cricket score', 'क्रिकेट स्कोर'), bin: 1 },
        ],
        why: bi('The book names humility, truthfulness and kindness.', 'पुस्तक में नम्रता, सत्यवादिता और दयालुता हैं।'),
      })),
    },
  ],
};
