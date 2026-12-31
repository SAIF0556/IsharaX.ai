/**
 * Chapter games for Class 5 Hindi, chapter 2: The Seat of Justice (न्याय की कुर्सी). Book: Veena, ehve102.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c5-hindi-ch2-`. Test: __tests__/chapterGames/class5/hindi/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { charpai, melonSlice, mooda, peacock, stone, sugarcane, throne, wingedStatue } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { hi, nth } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { COURT_STEPS, DESCRIBED, MARKS, RIDDLES, SEATS, STATUES, STORY_EVENTS, TOTAL_FAST_DAYS } from '@/lineart/lessons/class5/hindi/ch2';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 2,
  topicId: 'class5.hindi.2',
  games: [
    {
      id: 'c5-hindi-ch2-story-quiz',
      kind: 'quiz',
      title: bi('The seat of justice', 'न्याय की कुर्सी'),
      intro: bi('Questions on the story. Look at the picture and choose.', 'कहानी पर सवाल। चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Near which city did the boys play?', 'लड़के किस नगरी के पास खेलते थे?'),
          options: [hi('उज्जैन'), hi('दिल्ली'), hi('पटना')],
          answer: 0,
          why: bi('The field lay outside the old city of Ujjain.', 'मैदान उज्जैन नगरी के बाहर था।'),
        },
        {
          question: bi('What did the boy sit on to play king?', 'राजा बनने के लिए लड़का किस पर बैठा?'),
          options: [bi('a smooth stone', 'चिकने पत्थर पर'), bi('a chair', 'कुर्सी पर'), bi('a cot', 'चारपाई पर')],
          answer: 0,
          why: bi('He found a big smooth stone on the mound.', 'उसे टीले पर एक बड़ा चिकना पत्थर मिला।'),
          scene: picture(d => {
            ground(d);
            glyph(d, stone, { at: [160, 180], size: 40 });
            person(d, { at: [160, 170], pose: 'sit', look: 'boy', height: 90, start: 0.4 });
          }),
        },
        {
          question: bi('How did the king learn about the boy?', 'राजा को लड़के के बारे में कैसे पता चला?'),
          options: [bi('people praised the boy', 'लोग लड़के की तारीफ़ करते थे'), bi('the boy wrote to him', 'लड़के ने चिट्ठी लिखी'), bi('he saw it in a dream', 'उसने सपना देखा')],
          answer: 0,
          why: bi('Everyone talked about the boy’s sense of justice.', 'सब लड़के की न्याय-बुद्धि की चर्चा करते थे।'),
        },
        {
          question: bi('What was under the mound?', 'टीले के नीचे क्या निकला?'),
          options: [bi('a throne', 'सिंहासन'), bi('a box of gold', 'सोने का संदूक'), bi('an old well', 'पुराना कुआँ')],
          answer: 0,
          why: bi('It was King Vikramaditya’s throne.', 'वह राजा विक्रमादित्य का सिंहासन था।'),
          scene: picture(d => {
            ground(d);
            glyph(d, throne, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('Why did the king fast and pray?', 'राजा ने उपवास और प्रार्थना क्यों की?'),
          options: [bi('to become fit for the throne', 'ताकि वह सिंहासन के योग्य बने'), bi('because he was ill', 'क्योंकि वह बीमार था'), bi('because people asked him', 'क्योंकि जनता ने कहा')],
          answer: 0,
          why: bi('A statue told him to make up for his wrongs first.', 'मूर्ति ने कहा कि पहले अपनी गलती का प्रायश्चित करो।'),
        },
        {
          question: bi('How many statues flew away from the throne?', 'सिंहासन से कितनी मूर्तियाँ उड़ गईं?'),
          options: [STATUES.length, STATUES.length - 1, 32].map(n => bi(String(n), String(n))),
          answer: 0,
          why: bi('All four flew away, the last one with the throne.', 'चारों उड़ गईं, आखिरी वाली सिंहासन के साथ।'),
          scene: picture(d => {
            [70, 130, 190, 250].forEach((x, i) => glyph(d, wingedStatue, { at: [x, 110], size: 24, start: i * 0.3 }));
          }),
        },
      ],
    },
    {
      id: 'c5-hindi-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about what happened in the story.', 'सोचो, कहानी में क्या हुआ था।'),
      rounds: [
        { statement: bi('The boys played the court game every day.', 'लड़के रोज़ दरबार का खेल खेलते थे।'), isTrue: true, why: bi('They enjoyed it so much that they played daily.', 'उन्हें इतना मज़ा आता था कि वे रोज़ खेलते थे।') },
        { statement: bi('The two farmers went to the king’s court.', 'दोनों किसान राजा के दरबार में गए।'), isTrue: false, why: bi('They went to the boy on the mound.', 'वे टीले वाले लड़के के पास गए।') },
        { statement: bi('The boy on the stone that day was a new boy.', 'उस दिन पत्थर पर बैठा लड़का नया था।'), isTrue: true, why: bi('The usual boy was ill.', 'रोज़ वाला लड़का बीमार था।') },
        { statement: bi('The king had never told a lie.', 'राजा ने कभी झूठ नहीं बोला था।'), isTrue: false, why: bi('He had lied many times to escape trouble.', 'मुसीबत से बचने के लिए वह कई बार झूठ बोला था।') },
        { statement: bi(`The king fasted for ${TOTAL_FAST_DAYS} days in all.`, `राजा ने कुल ${TOTAL_FAST_DAYS} दिन उपवास किया।`), isTrue: true, why: bi('Three days, three times.', 'तीन बार, हर बार तीन दिन।') },
        { statement: bi('In the end the king sat on the throne.', 'अंत में राजा सिंहासन पर बैठ गया।'), isTrue: false, why: bi('The last statue flew away with the throne.', 'आखिरी मूर्ति सिंहासन लेकर उड़ गई।') },
      ],
    },
    {
      id: 'c5-hindi-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match each statue with what it asked about.', 'हर मूर्ति को उसके सवाल से मिलाओ।'),
          pairs: STATUES.map((s, i) => ({ left: bi(nth(['1st statue', '2nd statue', '3rd statue', '4th statue'], i), nth(['पहली मूर्ति', 'दूसरी मूर्ति', 'तीसरी मूर्ति', 'चौथी मूर्ति'], i)), right: s.test })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('फरियाद'), right: bi('a complaint', 'शिकायत') },
            { left: hi('गवाह'), right: bi('one who saw it', 'जिसने घटना देखी') },
            { left: hi('फैसला'), right: bi('a decision', 'निर्णय') },
            { left: hi('उपवास'), right: bi('going without food', 'कुछ न खाना') },
            { left: hi('चमत्कार'), right: bi('a miracle', 'अद्भुत बात') },
          ],
        },
        {
          prompt: bi('Match the describing word with its naming word.', 'विशेषण को उसकी संज्ञा से मिलाओ।'),
          pairs: DESCRIBED.slice(0, 4).map(p => ({ left: hi(p.adj), right: hi(p.noun) })),
        },
        {
          prompt: bi('Match the mark with what it does.', 'चिह्न को उसके काम से मिलाओ।'),
          pairs: MARKS.slice(0, 4).map(m => ({ left: hi(m.mark), right: m.does })),
        },
        {
          prompt: bi('Match the riddle’s language with its answer.', 'पहेली की भाषा को उसके उत्तर से मिलाओ।'),
          pairs: RIDDLES.map(r => ({ left: hi(r.lang), right: hi(r.answer) })),
        },
      ],
    },
    {
      id: 'c5-hindi-ch2-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Naming word (संज्ञा) or describing word (विशेषण)?', 'संज्ञा या विशेषण?'),
          bins: [hi('संज्ञा'), hi('विशेषण')],
          items: [
            { text: hi('सिंहासन'), bin: 0 },
            { text: hi('मैदान'), bin: 0 },
            { text: hi('नगरी'), bin: 0 },
            { text: hi('सुंदर'), bin: 1 },
            { text: hi('प्राचीन'), bin: 1 },
            { text: hi('छोटी'), bin: 1 },
          ],
          why: bi('A संज्ञा names a thing; a विशेषण tells what it is like.', 'संज्ञा नाम बताती है; विशेषण बताता है कि वह कैसा है।'),
        },
        {
          prompt: bi('On the floor, or raised off it?', 'ज़मीन पर बिछाते हैं या ऊँचा आसन है?'),
          bins: [bi('on the floor', 'ज़मीन पर'), bi('raised', 'ऊँचा')],
          items: [...SEATS.map(s => ({ text: hi(s.name), bin: s.floor ? 0 : 1 })), { text: hi('कुर्सी'), bin: 1 }],
          why: bi('A mat, a rug and a jute strip lie flat on the ground.', 'चटाई, दरी और टाट पट्टी ज़मीन पर बिछती हैं।'),
        },
        {
          prompt: bi('What fits the throne: a good deed or a wrong one?', 'सिंहासन के योग्य कौन-सा काम है: अच्छा या बुरा?'),
          bins: [bi('good', 'अच्छा'), bi('wrong', 'गलत')],
          items: [
            { text: bi('speak the truth', 'सच बोलना'), bin: 0 },
            { text: bi('a clean, simple mind', 'साफ़, भोला मन'), bin: 0 },
            { text: bi('judge fairly', 'सही न्याय करना'), bin: 0 },
            { text: bi('take someone’s land', 'किसी की ज़मीन लेना'), bin: 1 },
            { text: bi('tell lies', 'झूठ बोलना'), bin: 1 },
            { text: bi('be proud', 'घमंड करना'), bin: 1 },
          ],
          why: bi('The statues stopped the king for the wrong deeds.', 'गलत कामों के कारण मूर्तियों ने राजा को रोका।'),
        },
        {
          prompt: bi('Does the sentence end with । or with ?', 'वाक्य के अंत में । आएगा या ?'),
          bins: [bi('। (a statement)', '। (पूर्ण विराम)'), bi('? (a question)', '? (प्रश्नवाचक)')],
          items: [
            { text: hi('राजा दरबार में आया'), bin: 0 },
            { text: hi('मूर्ति उड़ गई'), bin: 0 },
            { text: hi('लड़का कहाँ बैठा'), bin: 1 },
            { text: hi('क्या तुमने चोरी की'), bin: 1 },
            { text: hi('किसान क्यों आए'), bin: 1 },
          ],
          why: bi('Sentences that ask (कहाँ, क्या, क्यों) end with a ?', 'जो वाक्य कुछ पूछें (कहाँ, क्या, क्यों), उनके अंत में ? लगता है।'),
        },
        {
          prompt: bi('Who was it: the boys or the king?', 'यह किसके बारे में है: लड़के या राजा?'),
          bins: [bi('the boys', 'लड़के'), bi('the king', 'राजा')],
          items: [
            { text: bi('simple and honest', 'भोले-भाले'), bin: 0 },
            { text: bi('played on the mound', 'टीले पर खेले'), bin: 0 },
            { text: bi('grew angry', 'गुस्सा हुआ'), bin: 1 },
            { text: bi('fasted for days', 'उपवास किया'), bin: 1 },
            { text: bi('thought he was the best', 'खुद को सबसे बड़ा समझा'), bin: 1 },
          ],
          why: bi('The boys were simple; the king was angry and proud.', 'लड़के भोले थे; राजा गुस्सैल और घमंडी था।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch2-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first, and then?', 'पहले क्या हुआ, फिर क्या?'),
          items: STORY_EVENTS,
          why: bi('A stone, a game, the farmers, the throne, the statues.', 'पत्थर, खेल, किसान, सिंहासन, मूर्तियाँ।'),
        },
        {
          prompt: bi('Put the court game in order.', 'दरबार के खेल को क्रम से लगाओ।'),
          items: COURT_STEPS,
          why: bi('A complaint comes first; the judgment comes last.', 'पहले फरियाद, आखिर में फैसला।'),
        },
        {
          prompt: bi('Order what the statues asked.', 'मूर्तियों के सवाल क्रम से लगाओ।'),
          items: STATUES.map(s => s.test),
          why: bi('Stealing, lying, hurting, and last a clean mind.', 'चोरी, झूठ, चोट, और आखिर में साफ़ मन।'),
        },
        {
          prompt: bi('Order what the king did.', 'राजा ने जो किया, उसे क्रम से लगाओ।'),
          items: [
            bi('heard about the boy', 'लड़के के बारे में सुना'),
            bi('watched the game', 'खेल देखा'),
            bi('had the place dug up', 'वह जगह खुदवाई'),
            bi('went to sit on the throne', 'सिंहासन पर बैठने चला'),
          ],
          why: bi('He heard, came to see, dug, then tried to sit.', 'सुना, देखने आया, खुदवाया, फिर बैठने चला।'),
        },
        {
          prompt: bi('Make a sentence: put the words in order.', 'शब्दों को क्रम से लगाकर वाक्य बनाओ।'),
          items: [hi('तीसरी'), hi('मूर्ति'), hi('भी'), hi('उड़ गई।')],
          why: bi('The describing word comes just before its naming word.', 'विशेषण अपनी संज्ञा से ठीक पहले आता है।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the mark or word that fits.', 'सही चिह्न या शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('मूर्ति ने पूछा, “क्या तुमने कभी चोरी की___”', 'मूर्ति ने पूछा, “क्या तुमने कभी चोरी की___”'),
          options: [hi('?'), hi('।'), hi(',')],
          answer: 0,
          why: bi('The statue is asking, so a ? ends it.', 'मूर्ति सवाल पूछ रही है, इसलिए ? लगेगा।'),
        },
        {
          sentence: bi('राजा ने तीन दिन उपवास किया___', 'राजा ने तीन दिन उपवास किया___'),
          options: [hi('।'), hi('?'), hi('“')],
          answer: 0,
          why: bi('It tells us something, so it ends with ।', 'यह कुछ बताता है, इसलिए अंत में । लगेगा।'),
        },
        {
          sentence: bi('आवाज़ आई, “ठहरो___”', 'आवाज़ आई, “ठहरो___”'),
          options: [hi('!'), hi('?'), hi(',')],
          answer: 0,
          why: bi('A sudden call is marked with !', 'अचानक पुकार के बाद ! लगता है।'),
        },
        {
          sentence: bi('वह पत्थर नहीं, बहुत ही ___ सिंहासन था।', 'वह पत्थर नहीं, बहुत ही ___ सिंहासन था।'),
          options: [hi('सुंदर'), hi('दौड़ा'), hi('कल')],
          answer: 0,
          why: bi('सुंदर is a describing word for the throne.', 'सुंदर सिंहासन की विशेषता बताता है।'),
        },
        {
          sentence: bi('लड़कों के मन ___ थे, उनमें कोई बुराई नहीं थी।', 'लड़कों के मन ___ थे, उनमें कोई बुराई नहीं थी।'),
          options: [hi('भोले-भाले'), hi('घमंडी'), hi('गुस्सैल')],
          answer: 0,
          why: bi('The fourth statue called the boys simple.', 'चौथी मूर्ति ने लड़कों को भोला-भाला कहा।'),
        },
        {
          sentence: bi('जिसने घटना देखी हो, उसे ___ कहते हैं।', 'जिसने घटना देखी हो, उसे ___ कहते हैं।'),
          options: [hi('गवाह'), hi('राजा'), hi('किसान')],
          answer: 0,
          why: bi('A गवाह tells what he saw.', 'गवाह बताता है कि उसने क्या देखा।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch2-picture-quiz',
      kind: 'quiz',
      title: bi('Riddles and pictures', 'पहेलियाँ और चित्र'),
      intro: bi('Read the clue or look at the picture. Choose the answer.', 'संकेत पढ़ो या चित्र देखो। उत्तर चुनो।'),
      rounds: [
        {
          question: bi('A green pot with a belly full of juice. What is it?', 'हरा मटका, लाल पेट, भरा हुआ रस। क्या है?'),
          options: [hi('तरबूज'), hi('मोर'), hi('छाया')],
          answer: 0,
          why: bi('A watermelon is green outside and juicy inside.', 'तरबूज बाहर से हरा और अंदर से रसीला होता है।'),
          scene: picture(d => {
            glyph(d, melonSlice, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('An animal with coins on its tail. What is it?', 'ऐसा जानवर जिसकी पूँछ पर पैसे हों। क्या है?'),
          options: [hi('मोर'), hi('गन्ना'), hi('तरबूज')],
          answer: 0,
          why: bi('The round spots on its tail look like coins.', 'मोर की पूँछ के गोल निशान सिक्कों जैसे दिखते हैं।'),
          scene: picture(d => {
            glyph(d, peacock, { at: [160, 190], size: 80, standing: true });
          }),
        },
        {
          question: bi('A stick that hides sweet water. What is it?', 'ऐसी लकड़ी जिसमें मीठा पानी छिपा हो। क्या है?'),
          options: [hi('गन्ना'), hi('सूर्य'), hi('मोर')],
          answer: 0,
          why: bi('Sugarcane is full of sweet juice.', 'गन्ने में मीठा रस भरा होता है।'),
          scene: picture(d => {
            glyph(d, sugarcane, { at: [160, 200], size: 80, standing: true });
          }),
        },
        {
          question: bi('Which seat is this?', 'यह कौन-सा आसन है?'),
          options: [hi('चारपाई'), hi('पीढ़ा'), hi('मूढ़ा')],
          answer: 0,
          why: bi('A चारपाई is woven with rope and has four legs.', 'चारपाई रस्सी से बुनी होती है और उसके चार पाये होते हैं।'),
          scene: picture(d => {
            ground(d, 180);
            glyph(d, charpai, { at: [160, 180], size: 90, standing: true });
          }),
        },
        {
          question: bi('Which seat is this?', 'यह कौन-सा आसन है?'),
          options: [hi('मूढ़ा'), hi('चारपाई'), hi('दरी')],
          answer: 0,
          why: bi('A मूढ़ा is a round reed stool.', 'मूढ़ा सरकंडे का बना गोल आसन है।'),
          scene: picture(d => {
            ground(d, 190);
            glyph(d, mooda, { at: [160, 190], size: 56, standing: true });
          }),
        },
      ],
    },
  ],
};
