/**
 * Chapter games for Class 4 Hindi, chapter 13: Our Aditya (हमारा आदित्य). Book: Veena, dhve113.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch13-`. Test: __tests__/chapterGames/class4/hindi/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { arc, glyph, ground, thing } from '@/lineart/gen/figures';
import { chariot, earthBall, rocket, spacecraft } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { solarPanel } from '@/lineart/gen/science/ch11-treasures';
import { FAMILIES, GENDER, LAUNCH, OPPOSITES, PREFIX_WORDS, RAINBOW, SMALL_FILL, SUN_COLOURS } from '@/lineart/lessons/class4/hindi/ch13';

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 13,
  topicId: 'class4.hindi.13',
  games: [
    {
      id: 'c4-hindi-ch13-talk-quiz',
      kind: 'quiz',
      title: bi('Our Aditya', 'हमारा आदित्य'),
      intro: bi('Questions on the talk in class. Choose one answer.', 'कक्षा की बातचीत पर सवाल। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who says the sun is a star?', 'कौन कहता है कि सूर्य एक तारा है?'),
          options: [hi('रवि'), hi('सुमन'), hi('राहुल')],
          answer: 0,
          why: bi('Ravi says it, and the teacher agrees.', 'रवि कहता है, और अध्यापक मान जाते हैं।'),
        },
        {
          question: bi('What does आदित्य mean?', 'आदित्य का अर्थ क्या है?'),
          options: [hi('सूर्य'), hi('चाँद'), hi('तारा')],
          answer: 0,
          why: bi('आदित्य, भास्कर, दिनेश and रवि all mean the sun.', 'आदित्य, भास्कर, दिनेश और रवि, सबका अर्थ सूर्य है।'),
        },
        {
          question: bi('Why did our scientists build Aditya-L1?', 'हमारे वैज्ञानिकों ने आदित्य-एल 1 क्यों बनाया?'),
          options: [bi('to learn the sun’s secrets', 'सूर्य के रहस्य जानने के लिए'), bi('to land on the moon', 'चाँद पर उतरने के लिए'), bi('to bring rain', 'बारिश लाने के लिए')],
          answer: 0,
          why: bi('It studies the sun, its heat and its effect on the earth.', 'यह सूर्य, उसके ताप और पृथ्वी पर उसके असर को जानता है।'),
        },
        {
          question: bi('Which space agency launched Aditya-L1?', 'आदित्य-एल 1 को किसने भेजा?'),
          options: [hi(LAUNCH.by), hi('नासा'), hi('डाकघर')],
          answer: 0,
          why: bi(`इसरो launched it on ${LAUNCH.day} September ${LAUNCH.year}.`, `इसरो ने ${LAUNCH.day} ${LAUNCH.month} ${LAUNCH.year} को भेजा।`),
        },
        {
          question: bi('For about how long will Aditya-L1 take pictures of the sun?', 'आदित्य-एल 1 लगभग कितने समय तक सूर्य के चित्र खींचेगा?'),
          options: [bi(`${LAUNCH.years} years`, `${LAUNCH.years} साल`), bi('5 days', '5 दिन'), bi('5 months', '5 महीने')],
          answer: 0,
          why: bi(`About ${LAUNCH.years} years, going round the sun with the earth.`, `लगभग ${LAUNCH.years} साल, पृथ्वी के साथ सूर्य का चक्कर लगाते हुए।`),
        },
        {
          question: bi('What does the teacher ask the children at the end?', 'अंत में अध्यापक बच्चों से क्या कहते हैं?'),
          options: [bi('to take him in their spacecraft', 'उन्हें भी यान में ले जाना'), bi('to stop asking questions', 'सवाल पूछना बंद करना'), bi('to look at the sun', 'सूर्य को देखना')],
          answer: 0,
          why: bi('He is sure they will be fine scientists, and wants a ride!', 'उन्हें भरोसा है कि बच्चे अच्छे वैज्ञानिक बनेंगे, और वे साथ जाना चाहते हैं।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: the sun', 'सही या गलत: सूर्य'),
      intro: bi('Think about what you learnt.', 'सोचो, तुमने क्या सीखा।'),
      rounds: [
        { statement: bi('The sun is a planet.', 'सूर्य एक ग्रह है।'), isTrue: false, why: bi('The sun is a star.', 'सूर्य एक तारा है।') },
        { statement: bi('The sun is closer to us than the moon.', 'सूर्य चाँद से ज्यादा पास है।'), isTrue: false, why: bi('The moon is near; the sun is very far.', 'चाँद पास है; सूर्य बहुत दूर है।') },
        { statement: bi('Aditya-L1 landed on the sun.', 'आदित्य-एल 1 सूर्य पर उतरा।'), isTrue: false, why: bi('It stays at a safe distance, at the point एल 1.', 'वह एल 1 बिंदु पर सुरक्षित दूरी पर रहता है।') },
        { statement: bi(`Aditya-L1 sent pictures of the sun in ${SUN_COLOURS} colours.`, `आदित्य-एल 1 ने सूर्य के ${SUN_COLOURS} रंगों के चित्र भेजे।`), isTrue: true, why: bi('The teacher shows them on a mobile.', 'अध्यापक उन्हें मोबाइल पर दिखाते हैं।') },
        { statement: bi('We may look straight at the sun.', 'हम सूर्य को सीधे देख सकते हैं।'), isTrue: false, why: bi('It harms the eyes. Never do it.', 'इससे आँखों को नुकसान होता है। कभी मत देखो।') },
        { statement: bi('Lagrange was a mathematician from Italy.', 'लगरांज इटली के गणितज्ञ थे।'), isTrue: true, why: bi('He lived in the 1700s and found five such points.', 'वे 18वीं सदी में थे और उन्होंने पाँच बिंदु खोजे।') },
      ],
    },
    {
      id: 'c4-hindi-ch13-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Who said it? (in our words)', 'किसने कहा? (हमारे शब्दों में)'),
          pairs: [
            { left: hi('सूर्य एक तारा है।'), right: hi('रवि') },
            { left: hi('सूरज एक ग्रह है।'), right: hi('सुमन') },
            { left: hi('गरमी में धूप पसंद नहीं।'), right: hi('भास्कर') },
            { left: hi('सूर्य गरम गैसों से बना है।'), right: hi('धरा') },
          ],
        },
        {
          prompt: bi('Match each word with its opposite.', 'हर शब्द को उसके विपरीत से मिलाओ।'),
          pairs: OPPOSITES.map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Add the prefix: match the parts with the word.', 'उपसर्ग जोड़ो: हिस्सों को शब्द से मिलाओ।'),
          pairs: PREFIX_WORDS.slice(0, 4).map(w => ({ left: hi(`${w.pre} + ${w.root}`), right: hi(w.word) })),
        },
        {
          prompt: bi('Match each mark with its job.', 'हर चिह्न को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi(','), right: bi('a short pause', 'थोड़ा रुकना') },
            { left: hi('!'), right: bi('surprise', 'हैरानी') },
            { left: hi('?'), right: bi('a question', 'सवाल') },
            { left: hi('।'), right: bi('end of a sentence', 'वाक्य पूरा') },
          ],
        },
        {
          prompt: bi('What does the word mean here?', 'यहाँ शब्द का अर्थ क्या है?'),
          pairs: [
            { left: hi('नदी का जल'), right: bi('water', 'पानी') },
            { left: hi('दीया जल रहा है'), right: bi('burning', 'जलना') },
            { left: hi('कर जोड़कर नमस्ते'), right: bi('hand', 'हाथ') },
            { left: hi('काम कर लो'), right: bi('to do', 'करना') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch13-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Which family is the word in?', 'शब्द किस परिवार का है?'),
          bins: [hi('संज्ञा'), hi('सर्वनाम'), hi('विशेषण')],
          items: [
            ...FAMILIES.noun.slice(4, 7).map(w => ({ text: hi(w), bin: 0 })),
            ...FAMILIES.pronoun.slice(3, 6).map(w => ({ text: hi(w), bin: 1 })),
            ...FAMILIES.adjective.slice(5, 7).map(w => ({ text: hi(w), bin: 2 })),
          ],
        },
        {
          prompt: bi('Masculine or feminine?', 'पुल्लिंग या स्त्रीलिंग?'),
          bins: [hi('पुल्लिंग'), hi('स्त्रीलिंग')],
          items: [...GENDER.masculine.map(w => ({ text: hi(w), bin: 0 })), ...GENDER.feminine.map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('Is it true of the sun or of the moon?', 'यह सूर्य की बात है या चाँद की?'),
          bins: [hi('सूर्य'), hi('चाँद')],
          items: [
            { text: bi('a star', 'एक तारा है'), bin: 0 },
            { text: bi('a ball of hot gases', 'गरम गैसों का गोला'), bin: 0 },
            { text: bi('studied by Aditya-L1', 'आदित्य-एल 1 इसे जानता है'), bin: 0 },
            { text: bi('very close to the earth', 'पृथ्वी के बहुत पास'), bin: 1 },
            { text: bi('reached by चंद्रयान', 'चंद्रयान यहाँ पहुँचा'), bin: 1 },
            { text: bi('hides the sun in an eclipse', 'ग्रहण में सूर्य को ढकता है'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which prefix does the word start with?', 'शब्द किस उपसर्ग से शुरू होता है?'),
          bins: [hi('प्र'), hi('वि'), hi('सु')],
          items: [
            { text: hi('प्रभाव'), bin: 0 },
            { text: hi('प्रगति'), bin: 0 },
            { text: hi('विशाल'), bin: 1 },
            { text: hi('विदेश'), bin: 1 },
            { text: hi('सुगंध'), bin: 2 },
            { text: hi('सुप्रभात'), bin: 2 },
          ],
        },
        {
          prompt: bi('Safe to do, or never do?', 'करना ठीक है, या कभी नहीं?'),
          bins: [bi('safe', 'ठीक है'), bi('never', 'कभी नहीं')],
          items: [
            { text: bi('dry clothes in the sun', 'धूप में कपड़े सुखाना'), bin: 0 },
            { text: bi('sit in winter sunshine', 'सर्दी की धूप में बैठना'), bin: 0 },
            { text: bi('see pictures by Aditya-L1', 'आदित्य-एल 1 के चित्र देखना'), bin: 0 },
            { text: bi('stare straight at the sun', 'सूर्य को सीधे देखना'), bin: 1 },
            { text: bi('watch an eclipse with bare eyes', 'खुली आँखों से ग्रहण देखना'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch13-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The talk in class.', 'कक्षा की बातचीत।'),
          items: [bi('What is the sun?', 'सूर्य क्या है?'), bi('Why is it so hot?', 'यह इतना गरम क्यों है?'), bi('What is Aditya-L1?', 'आदित्य-एल 1 क्या है?'), bi('Pictures of the sun', 'सूर्य के चित्र'), bi('We will be scientists!', 'हम वैज्ञानिक बनेंगे!')],
        },
        {
          prompt: bi('Aditya-L1’s journey.', 'आदित्य-एल 1 की यात्रा।'),
          items: [bi('scientists build it', 'वैज्ञानिक इसे बनाते हैं'), bi(`launched in ${LAUNCH.year}`, `${LAUNCH.year} में भेजा गया`), bi('it reaches एल 1', 'यह एल 1 पहुँचता है'), bi('it sends pictures', 'यह चित्र भेजता है')],
        },
        {
          prompt: bi('From the sun outwards, as in our drawing.', 'सूर्य से बाहर की ओर, हमारे चित्र जैसा।'),
          items: [hi('सूर्य'), hi('एल 1'), hi('पृथ्वी'), hi('एल 2')],
        },
        {
          prompt: bi('Rainbow colours, from the outside in.', 'इंद्रधनुष के रंग, बाहर से भीतर।'),
          items: RAINBOW.slice(0, 5).map(w => hi(w)),
        },
        {
          prompt: bi('Line up for a solar eclipse.', 'सूर्यग्रहण की पंक्ति बनाओ।'),
          items: [hi('सूर्य'), hi('चंद्रमा'), hi('पृथ्वी')],
        },
      ],
    },
    {
      id: 'c4-hindi-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the small word that fits.', 'सही छोटा शब्द चुनो।'),
      rounds: [
        ...SMALL_FILL.map((f, i) => ({
          sentence: hi(f.sentence),
          options: [hi(f.answer), ...(['ओर', 'भी', 'ही', 'और', 'बहुत'].filter(w => w !== f.answer).slice(i % 2, (i % 2) + 2).map(w => hi(w)))],
          answer: 0,
          why: bi(`${f.answer} fits here: ${f.sentence.replace('___', f.answer)}`, `यहाँ ${f.answer} आएगा: ${f.sentence.replace('___', f.answer)}`),
        })),
        {
          sentence: bi('अरे ___ कितनी तेज धूप है।', 'अरे ___ कितनी तेज धूप है।'),
          options: [hi('!'), hi('?'), hi(',')],
          answer: 0,
          why: bi('अरे! shows surprise.', 'अरे! हैरानी दिखाता है।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch13-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this spacecraft that studies the sun?', 'सूर्य को जानने वाला यह यान कौन-सा है?'),
          options: [hi('आदित्य-एल 1'), hi('चंद्रयान'), hi('पतंग')],
          answer: 0,
          why: bi('Aditya-L1 watches the sun from the point एल 1.', 'आदित्य-एल 1 एल 1 बिंदु से सूर्य को देखता है।'),
          scene: picture(d => {
            glyph(d, spacecraft, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What carried Aditya-L1 into space?', 'आदित्य-एल 1 को अंतरिक्ष में कौन ले गया?'),
          options: [bi('a rocket', 'रॉकेट'), bi('a kite', 'पतंग'), bi('a train', 'रेलगाड़ी')],
          answer: 0,
          why: bi('A rocket launched it in 2023.', '2023 में एक रॉकेट ने इसे भेजा।'),
          scene: picture(d => {
            ground(d, 210);
            glyph(d, rocket, { at: [160, 125], size: 80 });
          }),
        },
        {
          question: bi('What is this called?', 'इसे क्या कहते हैं?'),
          options: [hi('इंद्रधनुष'), hi('सूर्यग्रहण'), hi('आँधी')],
          answer: 0,
          why: bi('A rainbow has seven colours.', 'इंद्रधनुष में सात रंग होते हैं।'),
          scene: picture(d => {
            const roles = ['accent', 'ink', 'primary'] as const;
            RAINBOW.forEach((_, i) => d.path(arc([160, 210], 130 - i * 14, 180, 360, 24), { role: roles[i % 3] ?? 'ink', stroke: 3, at: i * 0.15 }));
          }),
        },
        {
          question: bi('What does this panel make from sunlight?', 'यह पैनल धूप से क्या बनाता है?'),
          options: [bi('electricity', 'बिजली'), bi('rain', 'बारिश'), bi('food', 'भोजन')],
          answer: 0,
          why: bi('A solar panel turns sunlight into electricity.', 'सौर पैनल धूप से बिजली बनाता है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [60, 55], size: 28 });
            glyph(d, solarPanel, { at: [190, 140], size: 60, start: 0.4 });
          }),
        },
        {
          question: bi('What is happening here?', 'यहाँ क्या हो रहा है?'),
          options: [hi('सूर्यग्रहण'), hi('इंद्रधनुष'), hi('बारिश')],
          answer: 0,
          why: bi('The moon is between the sun and the earth.', 'चंद्रमा सूर्य और पृथ्वी के बीच है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [55, 120], size: 36 });
            thing(d, 'moon', { at: [170, 120], size: 12, start: 0.4 });
            glyph(d, earthBall, { at: [270, 120], size: 24, start: 0.6 });
          }),
        },
        {
          question: bi('Vani heard the sun rides in one of these. What is it?', 'वाणी ने सुना कि सूर्य इसमें चलता है। यह क्या है?'),
          options: [hi('रथ'), hi('नाव'), hi('यान')],
          answer: 0,
          why: bi('A chariot pulled by seven horses, in the old story.', 'पुरानी कहानी में सात घोड़ों वाला रथ।'),
          scene: picture(d => {
            ground(d, 200);
            glyph(d, chariot, { at: [160, 128], size: 70 });
          }),
        },
      ],
    },
  ],
};
