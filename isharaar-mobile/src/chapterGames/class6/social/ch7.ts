/**
 * Chapter games for Class 6 Social Science, chapter 7: India's Cultural Roots (भारत की सांस्कृतिक जड़ें).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch7-`.
 * Test: __tests__/chapterGames/class6/social/ch7.test.ts.
 *
 * Every answer is from the Hindi book (Class_6_Books/SST/fhes107.pdf); numbers come from the lesson file's FACTS.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { banyan, cave, fire, monkey, scroll } from '@/lineart/gen/social/ch7-9-kit';
import { FACTS, mahaviraKnowledgeAge } from '@/lineart/lessons/social/ch7';

const n = (x: number): string => String(x);

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 7,
  topicId: 'class6.social.7',
  games: [
    {
      id: 'social-ch7-roots-quiz',
      kind: 'quiz',
      title: bi('Cultural roots quiz', 'सांस्कृतिक जड़ें: प्रश्नोत्तरी'),
      intro: bi('Look at the picture. Choose one answer.', 'चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How many Vedas are there?', 'वेद कितने हैं?'),
          options: [n(FACTS.vedas.length - 1), n(FACTS.vedas.length), n(FACTS.vedas.length + 2)].map(s => bi(s, s)),
          answer: 1,
          why: bi('Rigveda, Yajurveda, Samaveda and Atharvaveda.', 'ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद: चार वेद।'),
          scene: picture(d => {
            [70, 130, 190, 250].forEach((x, i) => glyph(d, scroll, { at: [x, 110], size: 24, start: 0.2 + i * 0.4 }));
          }),
        },
        {
          question: bi('How were the Vedic hymns kept for so long?', 'वैदिक ऋचाएँ इतने समय तक कैसे बचीं?'),
          options: [bi('Said aloud and learned by heart', 'बोलकर और कंठस्थ करके'), bi('Printed in books', 'किताबों में छापकर'), bi('Painted on walls', 'दीवारों पर चित्र बनाकर')],
          answer: 0,
          why: bi('A teacher recited them; students learned them by heart.', 'गुरु ऋचाएँ बोलते थे और शिष्य उन्हें याद करते थे।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [90, 196], pose: 'say', look: 'adult', height: 96, start: 0.2 });
            front(d, { at: [200, 196], pose: 'sitCrossed', height: 64, start: 0.8 });
            front(d, { at: [260, 196], pose: 'sitCrossed', height: 64, look: 'girl', start: 1 });
          }),
        },
        {
          question: bi('What is this Vedic ritual around a sacred fire called?', 'पवित्र अग्नि के चारों ओर होने वाले इस वैदिक अनुष्ठान को क्या कहते हैं?'),
          options: [bi('Yajna', 'यज्ञ'), bi('Sangha', 'संघ'), bi('Gurukul', 'गुरुकुल')],
          answer: 0,
          why: bi('Vedic people made rituals such as yajna, with offerings to Agni.', 'वैदिक लोग यज्ञ जैसे अनुष्ठान करते थे और अग्नि देव को आहुति देते थे।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [80, 196], pose: 'sitCrossed', height: 64, start: 0.6 });
            glyph(d, fire, { at: [160, 160], size: 36, start: 0.2 });
            front(d, { at: [240, 196], pose: 'sitCrossed', height: 64, look: 'girl', start: 0.8 });
          }),
        },
        {
          question: bi('Where was Siddhartha Gautama born?', 'सिद्धार्थ गौतम का जन्म कहाँ हुआ?'),
          options: [bi('Lumbini (Nepal)', 'लुंबिनी (नेपाल)'), bi('Bodh Gaya (Bihar)', 'बोधगया (बिहार)'), bi('Vaishali (Bihar)', 'वैशाली (बिहार)')],
          answer: 0,
          why: bi('He was born in Lumbini; he gained knowledge at Bodh Gaya.', 'जन्म लुंबिनी में हुआ; ज्ञान बोधगया में मिला।'),
        },
        {
          question: bi('Under which tree did the Buddha gain knowledge?', 'बुद्ध को किस वृक्ष के नीचे ज्ञान मिला?'),
          options: [bi('Peepal', 'पीपल'), bi('Mango', 'आम'), bi('Neem', 'नीम')],
          answer: 0,
          why: bi('He meditated under a peepal tree at Bodh Gaya.', 'उन्होंने बोधगया में पीपल के वृक्ष के नीचे ध्यान किया।'),
          scene: picture(d => {
            ground(d);
            glyph(d, banyan, { at: [130, 196], size: 72, standing: true, start: 0.2 });
            front(d, { at: [250, 196], pose: 'sitCrossed', height: 70, start: 1 });
          }),
        },
        {
          question: bi('At what age did Mahavira gain knowledge?', 'महावीर को किस आयु में ज्ञान मिला?'),
          options: [FACTS.mahaviraLeaves, mahaviraKnowledgeAge, FACTS.mahaviraSearch].map(x => bi(`${x} years`, `${x} वर्ष`)),
          answer: 1,
          why: bi(`He left home at ${FACTS.mahaviraLeaves} and searched for ${FACTS.mahaviraSearch} years.`, `${FACTS.mahaviraLeaves} वर्ष में घर छोड़ा, फिर ${FACTS.mahaviraSearch} वर्ष ज्ञान खोजा।`),
        },
        {
          question: bi('In the Jataka tale, how did the monkey king save his monkeys?', 'जातक कथा में वानर-राज ने वानरों को कैसे बचाया?'),
          options: [bi('He made his body a bridge', 'शरीर को पुल बनाकर'), bi('He fought the soldiers', 'सैनिकों से लड़कर'), bi('He hid them in a cave', 'गुफा में छिपाकर')],
          answer: 0,
          why: bi('He held a tree across the river so they could cross on him.', 'उसने नदी के पार पेड़ पकड़ा और वानर उसके शरीर पर से पार हुए।'),
          scene: picture(d => {
            d.line([40, 150], [96, 150], { role: 'ink', stroke: 3, at: 0 });
            d.line([224, 150], [290, 150], { role: 'ink', stroke: 3, at: 0 });
            thing(d, 'water', { at: [160, 176], size: 46, start: 0.1 });
            d.path([[70, 140], [160, 128], [250, 110]], { role: 'accent', stroke: 6, at: 0.6, dur: 0.8 });
            glyph(d, monkey, { at: [90, 124], size: 12, start: 1.4, move: { at: 1.6, dur: 1.4, translate: [140, -24] } });
          }),
        },
        {
          question: bi('Where are caves of three faiths side by side?', 'तीन मतों की गुफाएँ एक साथ कहाँ हैं?'),
          options: [bi('Ellora (Maharashtra)', 'एलोरा (महाराष्ट्र)'), bi('Puri (Odisha)', 'पुरी (ओडिशा)'), bi('Nilgiri hills', 'नीलगिरि पर्वत')],
          answer: 0,
          why: bi('At Ellora some caves are Hindu, some Buddhist and some Jain.', 'एलोरा में कुछ गुफाएँ हिंदू, कुछ बौद्ध और कुछ जैन हैं।'),
          scene: picture(d => {
            [80, 160, 240].forEach((x, i) => glyph(d, cave, { at: [x, 160], size: 34, start: 0.2 + i * 0.4 }));
          }),
        },
      ],
    },
    {
      id: 'social-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: cultural roots', 'सही या गलत: सांस्कृतिक जड़ें'),
      rounds: [
        { statement: bi("The word 'Veda' comes from 'vid', which means knowledge.", "'वेद' शब्द 'विद्' से आया है, जिसका अर्थ है ज्ञान।"), isTrue: true, why: bi("'Vid' means knowledge, as in 'vidya'.", "'विद्' का अर्थ ज्ञान है, जैसे 'विद्या' में।") },
        { statement: bi('The Vedic hymns were first written down in books.', 'वैदिक ऋचाएँ पहले किताबों में लिखी गईं।'), isTrue: false, why: bi('They were not written; they were passed on by mouth.', 'वे लिखी नहीं गईं; मुँह से बोलकर आगे बढ़ाई गईं।') },
        { statement: bi(`UNESCO honoured the Vedic way of reciting in ${FACTS.unescoYear}.`, `यूनेस्को ने ${FACTS.unescoYear} में वैदिक पाठ-शैली को सम्मान दिया।`), isTrue: true, why: bi('It was called a heritage of all humanity.', 'इसे मानवता की धरोहर माना गया।') },
        { statement: bi('Brahman in the Upanishads is the deva Brahma.', 'उपनिषदों का ब्रह्म देवता ब्रह्मा ही है।'), isTrue: false, why: bi('Brahman is the one divine essence, not the deva Brahma.', 'ब्रह्म एक दिव्य तत्व है, ब्रह्मा देवता नहीं।') },
        { statement: bi('Gargi was a rishika who asked Yajnavalkya many questions.', 'गार्गी एक ऋषिका थीं, जिन्होंने याज्ञवल्क्य से अनेक प्रश्न पूछे।'), isTrue: true, why: bi('Gargi questioned him at the court of King Janaka.', 'गार्गी ने राजा जनक की सभा में प्रश्न पूछे।') },
        { statement: bi('The Buddha said bathing in a holy river makes a person pure.', 'बुद्ध ने कहा कि पवित्र नदी में नहाने से व्यक्ति शुद्ध होता है।'), isTrue: false, why: bi('He said a person is pure when truth and dharma live in them.', 'उन्होंने कहा: शुद्ध वह है जिसमें सत्य और धर्म हो।') },
        { statement: bi(`In 2011 India had ${FACTS.tribes2011} tribes.`, `2011 में भारत में ${FACTS.tribes2011} जनजातियाँ थीं।`), isTrue: true, why: bi(`About ${FACTS.tribalMillions} million people lived in them.`, `इनकी संख्या लगभग ${FACTS.tribalMillions} मिलियन थी।`) },
        { statement: bi('The Toda people point at their sacred peaks when they pray.', 'टोडा लोग प्रार्थना करते समय पवित्र शिखरों की ओर अंगुली से संकेत करते हैं।'), isTrue: false, why: bi('The peaks are so sacred that they do not even point at them.', 'शिखर इतने पवित्र हैं कि वे उनकी ओर संकेत भी नहीं करते।') },
      ],
    },
    {
      id: 'social-ch7-match-words',
      kind: 'match',
      title: bi('Match the word to its meaning', 'शब्द को उसके अर्थ से मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the Jain ideas.', 'जैन विचार मिलाओ।'),
          pairs: [
            { left: bi('Ahimsa', 'अहिंसा'), right: bi('Do not harm any being', 'किसी जीव को चोट नहीं') },
            { left: bi('Anekantavada', 'अनेकांतवाद'), right: bi('Truth has many sides', 'सत्य के अनेक पक्ष') },
            { left: bi('Aparigraha', 'अपरिग्रह'), right: bi('Do not hoard things', 'संग्रह न करना') },
          ],
          why: bi('These three ideas are at the heart of Jain teaching.', 'ये तीनों जैन उपदेशों के मुख्य विचार हैं।'),
        },
        {
          prompt: bi('Match the word to its meaning.', 'शब्द को अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Karma', 'कर्म'), right: bi('Our actions and their results', 'कार्य और उनके फल') },
            { left: bi('Punarjanma', 'पुनर्जन्म'), right: bi('Being born again and again', 'बार-बार जन्म लेना') },
            { left: bi('Atman', 'आत्मा'), right: bi('The self in every being', 'हर जीव का स्व') },
            { left: bi('Sangha', 'संघ'), right: bi('Community of monks and nuns', 'भिक्षु-भिक्षुणियों का समुदाय') },
          ],
          why: bi('The Upanishads and the Buddha used these words.', 'ये शब्द उपनिषदों और बुद्ध के उपदेशों में आते हैं।'),
        },
        {
          prompt: bi('Match the person to the story.', 'व्यक्ति को कथा से मिलाओ।'),
          pairs: [
            { left: bi('Shvetaketu', 'श्वेतकेतु'), right: bi('The banyan seed that looks empty', 'खाली दिखता बरगद का बीज') },
            { left: bi('Nachiketa', 'नचिकेता'), right: bi('Asked Yama about death', 'यम से मृत्यु पर प्रश्न') },
            { left: bi('Gargi', 'गार्गी'), right: bi("Questions at Janaka's court", 'जनक की सभा में प्रश्न') },
            { left: bi('Rohineya', 'रोहिनेय'), right: bi('A thief who became a monk', 'चोर जो भिक्षु बना') },
          ],
          why: bi('Each story teaches one idea of the chapter.', 'हर कथा अध्याय का एक विचार सिखाती है।'),
        },
        {
          prompt: bi('Match the saying to its meaning.', 'कथन को अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Aham brahmasmi', 'अहम् ब्रह्मास्मि'), right: bi('I am Brahman', 'मैं ब्रह्म हूँ') },
            { left: bi('Tat tvam asi', 'तत् त्वम् असि'), right: bi('You are That', 'तुम वही हो') },
            { left: bi('Sarve bhavantu sukhinah', 'सर्वे भवन्तु सुखिनः'), right: bi('May all beings be happy', 'सभी जीव सुखी रहें') },
          ],
          why: bi('These sayings come from the Upanishads and Vedic prayers.', 'ये कथन उपनिषदों और वैदिक प्रार्थनाओं से हैं।'),
        },
        {
          prompt: bi('Match the tribe to what it worships.', 'जनजाति को उसके पूज्य से मिलाओ।'),
          pairs: [
            { left: bi('Tribes of Arunachal Pradesh', 'अरुणाचल प्रदेश की जनजातियाँ'), right: bi('Donyi-Polo (sun and moon)', 'डोनीपोलो (सूर्य-चंद्रमा)') },
            { left: bi('Munda and Santhal', 'मुंडा और संथाल'), right: bi('Singbonga', 'सिंगबोंगा') },
            { left: bi('Toda (Nilgiri hills)', 'टोडा (नीलगिरि)'), right: bi('Sacred mountain peaks', 'पवित्र पर्वत शिखर') },
          ],
          why: bi('Many tribes see nature as sacred and also believe in a supreme god.', 'अनेक जनजातियाँ प्रकृति को पवित्र मानती हैं और परमात्मा को भी।'),
        },
      ],
    },
    {
      id: 'social-ch7-order',
      kind: 'order',
      title: bi('Put the story in order', 'कथा को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi("Siddhartha's life, from first to last.", 'सिद्धार्थ का जीवन, पहले से अंत तक।'),
          items: [bi('Born in Lumbini', 'लुंबिनी में जन्म'), bi('Sees four sights at 29', '29 वर्ष में चार दृश्य'), bi('Leaves the palace', 'राजमहल त्यागा'), bi('Gains knowledge at Bodh Gaya', 'बोधगया में ज्ञान'), bi('Sets up the sangha', 'संघ की स्थापना')],
          why: bi('He was born a prince, left home, became the Buddha, then taught.', 'राजकुमार का जन्म, गृहत्याग, ज्ञान, फिर उपदेश।'),
        },
        {
          prompt: bi("Mahavira's life, in order.", 'महावीर का जीवन, क्रम से।'),
          items: [bi('Born near Vaishali', 'वैशाली के पास जन्म'), bi(`Leaves home at ${FACTS.mahaviraLeaves}`, `${FACTS.mahaviraLeaves} वर्ष में गृहत्याग`), bi(`Searches for ${FACTS.mahaviraSearch} years`, `${FACTS.mahaviraSearch} वर्ष तप`), bi('Gains knowledge; called Mahavira', 'ज्ञान मिला; महावीर कहलाए')],
          why: bi(`${FACTS.mahaviraLeaves} + ${FACTS.mahaviraSearch} = ${mahaviraKnowledgeAge}: his age when he gained knowledge.`, `${FACTS.mahaviraLeaves} + ${FACTS.mahaviraSearch} = ${mahaviraKnowledgeAge}: ज्ञान के समय उनकी आयु।`),
        },
        {
          prompt: bi('The monkey king tale (Jataka), in order.', 'वानर-राज की जातक कथा, क्रम से।'),
          items: [bi('A ripe fruit falls in the river', 'पका फल नदी में गिरा'), bi('A king tastes it and sends soldiers', 'राजा ने चखा, सैनिक भेजे'), bi('Soldiers attack the monkeys', 'सैनिकों ने वानरों पर हमला किया'), bi('The monkey king becomes a bridge', 'वानर-राज पुल बना'), bi('The king thinks of his own duty', 'राजा ने अपने कर्तव्य पर सोचा')],
          why: bi("The king was moved by the monkey king's sacrifice.", 'वानर-राज के त्याग से राजा प्रभावित हुआ।'),
        },
        {
          prompt: bi("Nachiketa's story, in order.", 'नचिकेता की कथा, क्रम से।'),
          items: [bi('Father gives away wealth at a yajna', 'पिता यज्ञ में दान देते हैं'), bi("Nachiketa asks, 'And me?'", "नचिकेता पूछता है, 'और मुझे?'"), bi('Father says, "To Yama!"', "पिता कहते हैं, 'यम को!'"), bi('Yama teaches about the atman', 'यम आत्मा के बारे में बताते हैं')],
          why: bi('Yama taught that the atman is never born and never dies.', 'यम ने सिखाया: आत्मा न जन्म लेती है, न मरती है।'),
        },
        {
          prompt: bi('Rohineya the thief, in order.', 'चोर रोहिनेय, क्रम से।'),
          items: [bi("Hears a few of Mahavira's words", 'महावीर के कुछ वचन सुनता है'), bi('Is caught; says he is a farmer', 'पकड़ा जाता है; किसान बताता है'), bi('Sees through the trap and escapes', 'जाल पहचानकर बच निकलता है'), bi('Returns the wealth; becomes a monk', 'धन लौटाकर भिक्षु बनता है')],
          why: bi("Mahavira's words helped him escape, then changed his life.", 'महावीर के वचनों ने उसे बचाया और उसका जीवन बदल दिया।'),
        },
      ],
    },
    {
      id: 'social-ch7-sort',
      kind: 'sort',
      title: bi('Which school teaches this?', 'यह किस मत का विचार है?'),
      rounds: [
        {
          prompt: bi('Sort by teacher.', 'उपदेशक के अनुसार बाँटो।'),
          bins: [bi('The Buddha', 'बुद्ध'), bi('Mahavira (Jain)', 'महावीर (जैन)')],
          items: [
            { text: bi('Sangha of bhikkhus', 'भिक्षुओं का संघ'), bin: 0 },
            { text: bi('Avidya and moha cause suffering', 'अविद्या और मोह दुख के कारण'), bin: 0 },
            { text: bi('Win over yourself', 'स्वयं पर विजय'), bin: 0 },
            { text: bi('Anekantavada', 'अनेकांतवाद'), bin: 1 },
            { text: bi('Aparigraha', 'अपरिग्रह'), bin: 1 },
            { text: bi("'Jina' means conqueror", "'जिन' अर्थात विजेता"), bin: 1 },
          ],
          why: bi('Both taught ahimsa; these other ideas belong to one each.', 'दोनों ने अहिंसा सिखाई; बाकी विचार अलग-अलग हैं।'),
        },
        {
          prompt: bi('Vedic idea or tribal and folk belief?', 'वैदिक विचार या जनजातीय-लोक विश्वास?'),
          bins: [bi('Vedas and Upanishads', 'वेद और उपनिषद'), bi('Tribal and folk', 'जनजातीय और लोक')],
          items: [
            { text: bi('Brahman, one essence', 'ब्रह्म, एक तत्व'), bin: 0 },
            { text: bi('Ekam sat: truth is one', 'एकं सत्: सत्य एक है'), bin: 0 },
            { text: bi('Yajna for the devas', 'देवों के लिए यज्ञ'), bin: 0 },
            { text: bi('Donyi-Polo', 'डोनीपोलो'), bin: 1 },
            { text: bi('Singbonga', 'सिंगबोंगा'), bin: 1 },
            { text: bi('Sacred Toda peaks', 'टोडा के पवित्र शिखर'), bin: 1 },
          ],
          why: bi('Both streams shared gods, stories and customs both ways.', 'दोनों धाराओं में देवताओं, कथाओं और रीतियों का आदान-प्रदान हुआ।'),
        },
        {
          prompt: bi('Oral or written?', 'मौखिक या लिखित?'),
          bins: [bi('Passed on by mouth', 'मौखिक परंपरा'), bi('Written later', 'बाद में लिखित')],
          items: [
            { text: bi('Vedic hymns for 100s of years', 'सैकड़ों वर्ष वैदिक ऋचाएँ'), bin: 0 },
            { text: bi('Folk ways of ordinary people', 'आम लोगों की लोक प्रथाएँ'), bin: 0 },
            { text: bi('Tribal customs', 'जनजातीय रीतियाँ'), bin: 0 },
            { text: bi('Jataka tales in books', 'पुस्तकों में जातक कथाएँ'), bin: 1 },
          ],
          why: bi('India keeps many traditions alive by practice, not books.', 'भारत में अनेक परंपराएँ पुस्तकों से नहीं, अभ्यास से जीवित हैं।'),
        },
        {
          prompt: bi('Shared by all three schools, or not?', 'तीनों मतों में समान, या नहीं?'),
          bins: [bi('Shared', 'समान'), bi('Charvaka only', 'केवल चार्वाक')],
          items: [
            { text: bi('Dharma', 'धर्म'), bin: 0 },
            { text: bi('Karma', 'कर्म'), bin: 0 },
            { text: bi('Rebirth', 'पुनर्जन्म'), bin: 0 },
            { text: bi('Only the material world is real', 'केवल भौतिक जगत सत्य'), bin: 1 },
          ],
          why: bi('Vedic, Buddhist and Jain schools shared dharma, karma and rebirth.', 'वैदिक, बौद्ध और जैन मतों में धर्म, कर्म और पुनर्जन्म समान थे।'),
        },
        {
          prompt: bi('Branch of the culture tree, or root?', 'संस्कृति वृक्ष की शाखा, या जड़?'),
          bins: [bi('Branch', 'शाखा'), bi('Root', 'जड़')],
          items: [
            { text: bi('Art', 'कला'), bin: 0 },
            { text: bi('Science', 'विज्ञान'), bin: 0 },
            { text: bi('Governance', 'शासन'), bin: 0 },
            { text: bi('Harappan civilisation', 'हड़प्पा सभ्यता'), bin: 1 },
            { text: bi('Vedas', 'वेद'), bin: 1 },
          ],
          why: bi('Old traditions are roots; art, science and more grow as branches.', 'पुरानी परंपराएँ जड़ें हैं; कला, विज्ञान आदि शाखाएँ हैं।'),
        },
      ],
    },
    {
      id: 'social-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली स्थान भरो'),
      rounds: [
        { sentence: bi('The Rigveda names more than 30 ___, like Bharata and Puru.', 'ऋग्वेद में भरत, पुरु जैसे 30 से अधिक ___ के नाम हैं।'), options: [bi('janas', 'जन'), bi('kings', 'राजा'), bi('rivers', 'नदियों')], answer: 0, why: bi('A jana was a large group of people.', 'जन लोगों का एक बड़ा समूह था।') },
        { sentence: bi('Shvetaketu studied at a gurukul for ___ years.', 'श्वेतकेतु ने गुरुकुल में ___ वर्ष पढ़ाई की।'), options: [FACTS.gurukulYears, 7, 20].map(x => bi(n(x), n(x))), answer: 0, why: bi(`He came back after ${FACTS.gurukulYears} years, proud of his learning.`, `वह ${FACTS.gurukulYears} वर्ष बाद लौटा, अपने ज्ञान पर गर्व के साथ।`) },
        { sentence: bi("'Buddha' means 'the ___ one'.", "'बुद्ध' का अर्थ है '___' व्यक्ति।"), options: [bi('awakened', 'जागृत'), bi('richest', 'सबसे धनी'), bi('strongest', 'सबसे बलवान')], answer: 0, why: bi('He became the Buddha when he gained knowledge.', 'ज्ञान प्राप्त होने पर वे बुद्ध कहलाए।') },
        { sentence: bi("'Jain' comes from 'jina', which means ___.", "'जैन' शब्द 'जिन' से आया है, अर्थात ___।"), options: [bi('conqueror', 'विजेता'), bi('teacher', 'शिक्षक'), bi('king', 'राजा')], answer: 0, why: bi('A jina wins over ignorance and attachment.', 'जिन अविद्या और मोह पर विजय पाते हैं।') },
        { sentence: bi('Lord Jagannath of ___ was first a tribal deity.', '___ के भगवान जगन्नाथ मूल रूप से जनजाति देवता थे।'), options: [bi('Puri', 'पुरी'), bi('Ellora', 'एलोरा'), bi('Vaishali', 'वैशाली')], answer: 0, why: bi('Jagannath of Puri, Odisha, shows how traditions mixed.', 'पुरी (ओडिशा) के जगन्नाथ दिखाते हैं कि परंपराएँ कैसे मिलीं।') },
        { sentence: bi('The Buddha found that avidya and ___ cause suffering.', 'बुद्ध ने पाया कि अविद्या और ___ दुख के कारण हैं।'), options: [bi('moha', 'मोह'), bi('karma', 'कर्म'), bi('yoga', 'योग')], answer: 0, why: bi('Avidya is ignorance; moha is attachment.', 'अविद्या अज्ञान है; मोह आसक्ति है।') },
      ],
    },
  ],
};
