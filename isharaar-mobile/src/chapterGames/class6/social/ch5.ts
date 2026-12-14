/**
 * Chapter games for Class 6 Social Science, chapter 5: India, That Is Bharat (भारत, अर्थात इंडिया).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch5-`.
 * Test: __tests__/chapterGames/class6/social/ch5.test.ts.
 *
 * Every answer follows the Hindi book (Class_6_Books/SST/fhes105.pdf). The book's own true-or-false
 * exercise is turned into the true_false game, with the same answers.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { label, subcontinent } from '@/lineart/gen/social/ch4-history-kit';
import { FACTS } from '@/lineart/lessons/social/ch5';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 5,
  topicId: 'class6.social.5',
  games: [
    {
      id: 'social-ch5-names-quiz',
      kind: 'quiz',
      title: bi('Names of India quiz', 'भारत के नाम प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The Rigveda calls the north-west land "Sapta Saindhava". What does it mean?', 'ॠग्वेद उत्तर-पश्चिमी भूमि को ‘सप्त सैंधव’ कहता है। इसका अर्थ क्या है?'),
          options: [bi('Land of seven rivers', 'सात नदियों की भूमि'), bi('Land of seven hills', 'सात पहाड़ियों की भूमि'), bi('Land of seven seas', 'सात समुद्रों की भूमि')],
          answer: 0,
          why: bi('"Saindhava" comes from Sindhu, a river.', '‘सैंधव’ शब्द सिंधु नदी से आया है।'),
          scene: picture(d => {
            for (let i = 0; i < FACTS.saptaRivers; i++) {
              d.path([[60 + i * 30, 60], [66 + i * 30, 90], [58 + i * 30, 120], [64 + i * 30, 150]], { role: 'primary', stroke: 3, at: i * 0.15 });
            }
            label(d, [160, 190], bi(`${FACTS.saptaRivers} rivers`, `${FACTS.saptaRivers} नदियाँ`), { size: 14, at: 1.2 });
          }),
        },
        {
          question: bi('"Jambudvipa" means the island of which tree\'s fruit?', '‘जम्बूद्वीप’ का अर्थ किस वृक्ष के फल का द्वीप है?'),
          options: [bi('Jamun', 'जामुन'), bi('Mango', 'आम'), bi('Banyan', 'बरगद')],
          answer: 0,
          why: bi('The jamun is a common tree in India.', 'जामुन भारत में पाया जाने वाला सामान्य पेड़ है।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [160, 110], size: 40 });
          }),
        },
        {
          question: bi('"Bharatavarsha" means the country of whom?', '‘भारतवर्ष’ का अर्थ किसका देश है?'),
          options: [bi('Bharata', 'भरत'), bi('Ashoka', 'अशोक'), bi('Rama', 'राम')],
          answer: 0,
          why: bi('"Bharata" is first named in the Rigveda, as a Vedic people.', '‘भरत’ ॠग्वेद में पहली बार एक वैदिक समूह के रूप में आया।'),
        },
        {
          question: bi('Which emperor used "Jambudvipa" in an inscription, about 250 BCE?', 'कौन-से सम्राट ने लगभग 250 सा.सं.पू. के शिलालेख में ‘जम्बूद्वीप’ लिखा?'),
          options: [bi('Ashoka', 'अशोक'), bi('Xuanzang', 'जुआनज़ैंग'), bi('Mahabharata', 'महाभारत')],
          answer: 0,
          why: bi('Ashoka left many inscriptions, one using Jambudvipa.', 'अशोक ने कई शिलालेख छोड़े, एक में जम्बूद्वीप है।'),
        },
        {
          question: bi('What did the old Greeks call this land?', 'प्राचीन यूनानी इस भूमि को क्या कहते थे?'),
          options: [bi('Indoi or Indike', 'इंडोई या इंडिके'), bi('Yintu', 'यिन्तू'), bi('Hind', 'हिंद')],
          answer: 0,
          why: bi('Greeks took the name from the Persians and dropped the first letter.', 'यूनानियों ने फारसी नाम से पहला अक्षर हटाकर यह नाम लिया।'),
        },
        {
          question: bi('In which year did the Indian Constitution come into force?', 'भारतीय संविधान किस वर्ष लागू हुआ?'),
          options: [bi(`${FACTS.constitution}`, `${FACTS.constitution}`), bi('1947', '1947'), bi('1930', '1930')],
          answer: 0,
          why: bi('The Constitution says "India, that is Bharat".', 'संविधान में ‘इंडिया, अर्थात भारत’ लिखा है।'),
        },
        {
          question: bi('How many years did Xuanzang stay in India before going home?', 'जुआनज़ैंग घर लौटने से पहले भारत में कितने वर्ष रहे?'),
          options: [bi(`${FACTS.xuanzangYears} years`, `${FACTS.xuanzangYears} वर्ष`), bi('7 years', '7 वर्ष'), bi('70 years', '70 वर्ष')],
          answer: 0,
          why: bi('He returned to China after 17 years.', 'वे 17 वर्ष बाद चीन लौट गए।'),
          scene: picture(d => {
            subcontinent(d);
            label(d, [160, 120], bi('India', 'भारत'), { size: 16, role: 'primary', at: 1 });
          }),
        },
      ],
    },
    {
      id: 'social-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: Bharat', 'सही या गलत: भारत'),
      rounds: [
        { statement: bi('The Rigveda describes the whole geography of India.', 'ॠग्वेद में भारत की पूरी भौगोलिक दशा का वर्णन है।'), isTrue: false, why: bi('It names only the north-west, the land of seven rivers.', 'उसमें केवल उत्तर-पश्चिम, सात नदियों की भूमि, का नाम है।') },
        { statement: bi('The Vishnu Purana describes the whole subcontinent.', 'विष्णु पुराण में पूरे उपमहाद्वीप का वर्णन है।'), isTrue: true, why: bi('It says Bharata lies north of the ocean and south of the snowy mountains.', 'वह कहता है भारत समुद्र के उत्तर और हिमालय के दक्षिण में है।') },
        { statement: bi('In Ashoka\'s time Jambudvipa included parts of Afghanistan.', 'अशोक के समय जम्बूद्वीप में अफगानिस्तान के कुछ भाग भी थे।'), isTrue: true, why: bi('It also had today\'s India, Bangladesh and Pakistan.', 'इसमें आज का भारत, बांग्लादेश और पाकिस्तान भी थे।') },
        { statement: bi('The Mahabharata lists Kashmir, Kachchha and Kerala.', 'महाभारत में काश्मीर, कच्छ और केरल की सूची है।'), isTrue: true, why: bi('It lists many regions across the subcontinent.', 'उसमें पूरे उपमहाद्वीप के कई क्षेत्र हैं।') },
        { statement: bi('"Hindustan" first appeared in a Greek inscription over 2000 years ago.', '‘हिंदुस्तान’ 2000 वर्ष से पहले एक यूनानी शिलालेख में आया।'), isTrue: false, why: bi('It first appeared in a Persian inscription about 1800 years ago.', 'वह लगभग 1800 वर्ष पहले एक फारसी शिलालेख में आया।') },
        { statement: bi('In old Persian "Hindu" meant the Hindu religion.', 'प्राचीन फारसी में ‘हिंदू’ का अर्थ हिंदू धर्म था।'), isTrue: false, why: bi('It was only a place word, from Sindhu.', 'वह केवल भौगोलिक शब्द था, सिंधु से बना।') },
        { statement: bi('Foreign travellers gave India the name "Bharat".', 'विदेशी यात्रियों ने भारत को ‘भारत’ नाम दिया।'), isTrue: false, why: bi('Indians named it Bharat; foreigners used names from Sindhu.', 'भारतीयों ने ‘भारत’ नाम दिया; विदेशियों ने सिंधु पर आधारित नाम लिए।') },
      ],
    },
    {
      id: 'social-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each language with its name for India.', 'हर भाषा को भारत के उसके नाम से मिलाओ।'),
          pairs: FACTS.names.filter(r => ['Persian', 'Greek', 'Chinese', 'French'].includes(r.lang.en)).map(r => ({ left: r.lang, right: r.name })),
          why: bi('The names come from the book\'s table.', 'ये नाम पुस्तक की तालिका से हैं।'),
        },
        {
          prompt: bi('Match each old region with where it is today.', 'हर पुराने क्षेत्र को आज के स्थान से मिलाओ।'),
          pairs: ['Kurukshetra', 'Pragjyotisha', 'Vanga', 'Kachchha'].map(k => {
            const r = FACTS.regions.find(x => x.old.en === k)!;
            return { left: r.old, right: r.now };
          }),
          why: bi('The Mahabharata names these regions.', 'महाभारत इन क्षेत्रों के नाम बताता है।'),
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Resident', 'निवासी'), right: bi('One who lives in a place', 'किसी स्थान पर रहने वाला') },
            { left: bi('Constitution', 'संविधान'), right: bi('Basic rules and laws of a country', 'देश के मूल नियम और कानून') },
            { left: bi('Inscription', 'शिलालेख'), right: bi('Writing on stone', 'पत्थर पर लिखा लेख') },
            { left: bi('Pilgrim', 'तीर्थयात्री'), right: bi('One who travels to a holy place', 'पवित्र स्थान की यात्रा करने वाला') },
          ],
        },
        {
          prompt: bi('Match each name with its meaning.', 'हर नाम को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Sapta Saindhava', 'सप्त सैंधव'), right: bi('Land of seven rivers', 'सात नदियों की भूमि') },
            { left: bi('Bharatavarsha', 'भारतवर्ष'), right: bi('Country of Bharata', 'भरत का देश') },
            { left: bi('Jambudvipa', 'जम्बूद्वीप'), right: bi('Island of the jamun fruit', 'जामुन के फल का द्वीप') },
          ],
        },
        {
          prompt: bi('Match each source with what it says.', 'हर स्रोत को उसके कथन से मिलाओ।'),
          pairs: [
            { left: bi('Ashoka\'s inscription', 'अशोक का शिलालेख'), right: bi('Uses Jambudvipa', 'जम्बूद्वीप का उपयोग') },
            { left: bi('Vishnu Purana', 'विष्णु पुराण'), right: bi('Land south of the snowy mountains', 'हिमालय के दक्षिण की भूमि') },
            { left: bi('Old Tamil poem', 'प्राचीन तमिल कविता'), right: bi('Kanyakumari to the great mountain', 'कन्याकुमारी से महान पर्वत तक') },
            { left: bi('Xuanzang', 'जुआनज़ैंग'), right: bi('Came from China in the 7th century', '7वीं शताब्दी में चीन से आए') },
          ],
        },
      ],
    },
    {
      id: 'social-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the name of India in order of how it changed.', 'भारत के नाम के बदलने का क्रम लगाओ।'),
          items: [bi('Sindhu', 'सिंधु'), bi('Hindu (Persian)', 'हिंदू (फारसी)'), bi('Indoi (Greek)', 'इंडोई (यूनानी)'), bi('India', 'इंडिया')],
          why: bi('Each name grew from the one before, starting from the Sindhu river.', 'हर नाम पिछले से बना, शुरुआत सिंधु नदी से हुई।'),
        },
        {
          prompt: bi('Put these in order of time, earliest first.', 'इन्हें समय के क्रम में लगाओ, सबसे पुराना पहले।'),
          items: [bi('Ashoka (250 BCE)', 'अशोक (250 सा.सं.पू.)'), bi('Tamil poem (2000 years ago)', 'तमिल कविता (2000 वर्ष पहले)'), bi('Hindustan inscription (1800 years ago)', 'हिंदुस्तान शिलालेख (1800 वर्ष पहले)'), bi('Constitution (1950 CE)', 'संविधान (1950 सा.सं.)')],
          why: bi('Older events are more years ago.', 'पुरानी घटनाएँ अधिक वर्ष पहले की हैं।'),
        },
        {
          prompt: bi('Put these regions from north to south.', 'इन क्षेत्रों को उत्तर से दक्षिण के क्रम में लगाओ।'),
          items: [bi('Kashmira', 'काश्मीर'), bi('Kurukshetra (Haryana)', 'कुरुक्षेत्र (हरियाणा)'), bi('Pragjyotisha (Assam)', 'प्राग्ज्योतिष (असम)'), bi('Kachchha (Kutch)', 'कच्छ'), bi('Kerala', 'केरल')],
          why: bi('Kashmir is in the far north and Kerala in the far south.', 'कश्मीर सुदूर उत्तर और केरल सुदूर दक्षिण में है।'),
        },
        {
          prompt: bi('How did the Greeks get "Indoi"? Put the steps in order.', 'यूनानियों को ‘इंडोई’ कैसे मिला? क्रम लगाओ।'),
          items: [bi('Persians controlled the Sindhu region', 'फारसियों ने सिंधु क्षेत्र पर नियंत्रण किया'), bi('Persians wrote "Hindu" for Sindhu', 'फारसियों ने सिंधु को ‘हिंदू’ लिखा'), bi('Greeks dropped the first letter', 'यूनानियों ने पहला अक्षर हटाया'), bi('Greeks said "Indoi"', 'यूनानियों ने ‘इंडोई’ कहा')],
          why: bi('The Greeks took the name from Persian sources.', 'यूनानियों ने नाम फारसी स्रोतों से लिया।'),
        },
        {
          prompt: bi('Put the names of the land in order of time.', 'भूमि के नामों को समय के क्रम में लगाओ।'),
          items: [bi('Sapta Saindhava (Rigveda)', 'सप्त सैंधव (ॠग्वेद)'), bi('Bharatavarsha (Mahabharata)', 'भारतवर्ष (महाभारत)'), bi('Bharata (Vishnu Purana)', 'भारत (विष्णु पुराण)'), bi('India, that is Bharat (Constitution)', 'इंडिया, अर्थात भारत (संविधान)')],
          why: bi('Each name comes from a later book.', 'हर नाम बाद के ग्रंथ में आया।'),
        },
      ],
    },
    {
      id: 'social-ch5-sort',
      kind: 'sort',
      title: bi('Sort the things', 'चीजों को बाँटो'),
      rounds: [
        {
          prompt: bi('Who gave the name: Indians or foreigners?', 'नाम किसने दिया: भारतीयों ने या विदेशियों ने?'),
          bins: [bi('Given by Indians', 'भारतीयों के दिए'), bi('Given by foreigners', 'विदेशियों के दिए')],
          items: [
            { text: bi('Jambudvipa', 'जम्बूद्वीप'), bin: 0 },
            { text: bi('Bharata', 'भारत'), bin: 0 },
            { text: bi('Sapta Saindhava', 'सप्त सैंधव'), bin: 0 },
            { text: bi('Indike', 'इंडिके'), bin: 1 },
            { text: bi('Yintu', 'यिन्तू'), bin: 1 },
            { text: bi('Hind', 'हिंद'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which language used each name?', 'हर नाम किस भाषा का है?'),
          bins: [bi('Persian', 'फारसी'), bi('Greek', 'यूनानी'), bi('Chinese', 'चीनी')],
          items: [
            { text: bi('Hind', 'हिंद'), bin: 0 },
            { text: bi('Hindu', 'हिंदू'), bin: 0 },
            { text: bi('Indoi', 'इंडोई'), bin: 1 },
            { text: bi('Indike', 'इंडिके'), bin: 1 },
            { text: bi('Yintu', 'यिन्तू'), bin: 2 },
            { text: bi('Tianzhu', 'तियन्जू'), bin: 2 },
          ],
        },
        {
          prompt: bi('Is it true of Ashoka or of Xuanzang?', 'यह अशोक के बारे में है या जुआनज़ैंग के?'),
          bins: [bi('Ashoka', 'अशोक'), bi('Xuanzang', 'जुआनज़ैंग')],
          items: [
            { text: bi('Lived about 250 BCE', 'लगभग 250 सा.सं.पू. में हुए'), bin: 0 },
            { text: bi('Left inscriptions', 'शिलालेख छोड़े'), bin: 0 },
            { text: bi('Came from China', 'चीन से आए'), bin: 1 },
            { text: bi('Stayed 17 years', '17 वर्ष रहे'), bin: 1 },
            { text: bi('Took manuscripts to China', 'पांडुलिपियाँ चीन ले गए'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a name for the whole land or for one region?', 'यह पूरी भूमि का नाम है या एक क्षेत्र का?'),
          bins: [bi('Whole land', 'पूरी भूमि'), bi('One region', 'एक क्षेत्र')],
          items: [
            { text: bi('Bharatavarsha', 'भारतवर्ष'), bin: 0 },
            { text: bi('Jambudvipa', 'जम्बूद्वीप'), bin: 0 },
            { text: bi('Kashmira', 'काश्मीर'), bin: 1 },
            { text: bi('Kerala', 'केरल'), bin: 1 },
            { text: bi('Vanga', 'वंग'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a region the Mahabharata lists, or a language?', 'यह महाभारत का क्षेत्र है या भाषा?'),
          bins: [bi('Region', 'क्षेत्र'), bi('Language', 'भाषा')],
          items: [
            { text: bi('Kurukshetra', 'कुरुक्षेत्र'), bin: 0 },
            { text: bi('Pragjyotisha', 'प्राग्ज्योतिष'), bin: 0 },
            { text: bi('Kachchha', 'कच्छ'), bin: 0 },
            { text: bi('Persian', 'फारसी'), bin: 1 },
            { text: bi('Greek', 'यूनानी'), bin: 1 },
            { text: bi('Latin', 'लैटिन'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'social-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Today India is a modern ___ with set borders.', 'आज भारत सीमाओं वाला आधुनिक ___ है।'), options: [bi('nation', 'राष्ट्र'), bi('forest', 'वन')], answer: 0, why: bi('A nation has defined borders, states and people.', 'राष्ट्र की सीमाएँ, राज्य और जनसंख्या तय होती हैं।') },
        { sentence: bi('The Rigveda is the oldest ___ of India.', 'ॠग्वेद भारत का सबसे प्राचीन ___ है।'), options: [bi('book', 'ग्रंथ'), bi('city', 'नगर')], answer: 0, why: bi('It is thousands of years old.', 'यह हजारों वर्ष पुराना है।') },
        { sentence: bi('The Persians turned "Sindhu" into "___".', 'फारसियों ने ‘सिंधु’ को ‘___’ बना दिया।'), options: [bi('Hindu', 'हिंदू'), bi('Indoi', 'इंडोई'), bi('Yintu', 'यिन्तू')], answer: 0, why: bi('Hindu was a Persian form of Sindhu.', 'हिंदू सिंधु का फारसी रूप था।') },
        { sentence: bi('The Constitution began to work in ___.', 'संविधान ___ में लागू हुआ।'), options: [bi(`${FACTS.constitution}`, `${FACTS.constitution}`), bi('1857', '1857')], answer: 0, why: bi('It starts with "India, that is Bharat".', 'उसकी शुरुआत ‘इंडिया, अर्थात भारत’ से है।') },
        { sentence: bi('The Chinese word "Yintu" also comes from ___.', 'चीनी शब्द ‘यिन्तू’ भी ___ से आया है।'), options: [bi('Sindhu', 'सिंधु'), bi('Bharata', 'भरत')], answer: 0, why: bi('Many foreign names come from the Sindhu river.', 'कई विदेशी नाम सिंधु नदी से बने हैं।') },
        { sentence: bi('Most Indian languages use the name ___.', 'अधिकांश भारतीय भाषाओं में ___ नाम मिलता है।'), options: [bi('Bharat', 'भारत'), bi('Indike', 'इंडिके')], answer: 0, why: bi('Later the word Bharat became more common.', 'बाद में ‘भारत’ शब्द अधिक प्रचलित हुआ।') },
      ],
    },
  ],
};
