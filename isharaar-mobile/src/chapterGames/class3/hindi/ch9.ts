/**
 * Chapter games for Class 3 Hindi, chapter 9: Festival of Nature — Phooldei (प्रकृति पर्व — फूलदेई). Book: Veena, chve109.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch9-`. Test: __tests__/chapterGames/class3/hindi/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { buransh, doorway, fyonli, sunflower, toran } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import {
  DOORSTEP,
  FESTIVAL,
  FLOWERS,
  GIRL,
  GROUP,
  HOLIDAYS,
  MARKED_PARTS,
  MARKS,
  MONTH,
  MOTHER_WORD,
  MOTHER_WORDS,
  SEASON_FESTIVALS,
  STATE,
  SUN_PARTS,
  SWEET,
  TORAN_THINGS,
} from '@/lineart/lessons/class3/hindi/ch9';

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 9,
  topicId: 'class3.hindi.9',
  games: [
    {
      id: 'c3-hindi-ch9-festival-quiz',
      kind: 'quiz',
      title: bi(`The ${FESTIVAL} festival`, `${FESTIVAL} पर्व`),
      intro: bi('Questions on the festival.', 'पर्व पर सवाल।'),
      rounds: [
        {
          question: bi(`Which state is ${FESTIVAL} from?`, `${FESTIVAL} किस राज्य का त्योहार है?`),
          options: [hi(STATE), hi('केरल'), hi('गुजरात')],
          answer: 0,
          why: bi(`It is a festival of ${STATE}.`, `यह ${STATE} का त्योहार है।`),
        },
        {
          question: bi('Who celebrates it?', 'इसे कौन मनाता है?'),
          options: [bi('children', 'बच्चे'), bi('only elders', 'सिर्फ़ बड़े'), bi('only farmers', 'सिर्फ़ किसान')],
          answer: 0,
          why: bi('So it is called बाल पर्व.', 'इसलिए इसे बाल पर्व कहते हैं।'),
        },
        {
          question: bi('In which month does it start?', 'यह किस महीने में आता है?'),
          options: [hi(MONTH), hi('सावन'), hi('कार्तिक')],
          answer: 0,
          why: bi(`On the first day of ${MONTH}.`, `${MONTH} के पहले दिन।`),
        },
        {
          question: bi('Where do the children put flowers?', 'बच्चे फूल कहाँ डालते हैं?'),
          options: [bi(`on the doorstep (${DOORSTEP})`, `${DOORSTEP} पर`), bi('in the river', 'नदी में'), bi('on the roof', 'छत पर')],
          answer: 0,
          why: bi('At the doorstep of every house.', 'हर घर की देहली पर।'),
          scene: picture(d => {
            glyph(d, doorway, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which season does it welcome?', 'यह किस ऋतु के आने का संकेत है?'),
          options: [hi('वसंत'), hi('सर्दी'), hi('बरसात')],
          answer: 0,
          why: bi('Spring, when the hills bloom.', 'वसंत, जब पहाड़ों पर फूल खिलते हैं।'),
          scene: picture(d => {
            glyph(d, fyonli, { at: [110, 120], size: 40 });
            glyph(d, buransh, { at: [220, 120], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: फूलदेई', 'सही या गलत: फूलदेई'),
      intro: bi(`Think about ${GIRL}’s day.`, `${GIRL} के दिन के बारे में सोचो।`),
      rounds: [
        { statement: bi(`${GIRL} calls her mother ${MOTHER_WORD}.`, `${GIRL} अपनी माँ को ${MOTHER_WORD} कहती है।`), isTrue: true, why: bi('That is the Kumaoni word.', 'यह कुमाऊँ का शब्द है।') },
        { statement: bi('The children pick flowers in the evening.', 'बच्चे शाम को फूल चुनते हैं।'), isTrue: false, why: bi('They go early in the morning.', 'वे सुबह-सुबह जाते हैं।') },
        { statement: bi('Snow melts on the hills in spring.', 'वसंत में पहाड़ों की बर्फ़ पिघलती है।'), isTrue: true, why: bi('The cold days end.', 'ठंड के दिन खत्म होते हैं।') },
        { statement: bi('The houses give the children toys.', 'घर वाले बच्चों को खिलौने देते हैं।'), isTrue: false, why: bi('They give rice, jaggery and money.', 'वे चावल, गुड़ और पैसे देते हैं।') },
        { statement: bi('Everyone eats the food together.', 'सब मिलकर खाना खाते हैं।'), isTrue: true, why: bi('Sharing is part of the festival.', 'बाँटकर खाना पर्व की सीख है।') },
      ],
    },
    {
      id: 'c3-hindi-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the mark with its name.', 'चिह्न को उसके नाम से मिलाओ।'),
          pairs: MARKS.map(m => ({ left: bi(m.mark, m.mark), right: hi(m.name) })),
        },
        {
          prompt: bi('Match the flower with its colour.', 'फूल को उसके रंग से मिलाओ।'),
          pairs: [...FLOWERS.map(f => ({ left: hi(f.name), right: bi(f.en, f.colour) })), { left: hi('सूरजमुखी'), right: bi('gold, like the sun', 'सुनहरा') }],
        },
        {
          prompt: bi('Match the season with its festival.', 'ऋतु को उसके त्योहार से मिलाओ।'),
          pairs: SEASON_FESTIVALS.map(s => ({ left: hi(s.season), right: hi(s.festivals[0]) })),
        },
        {
          prompt: bi('Match the holiday with its season.', 'छुट्टी को उसकी ऋतु से मिलाओ।'),
          pairs: HOLIDAYS.map(([name, season, en]) => ({ left: hi(name), right: bi(en, season) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi(MOTHER_WORD), right: bi('mother', 'माँ') },
            { left: hi('डलिया'), right: bi('small basket', 'छोटी टोकरी') },
            { left: hi(DOORSTEP), right: bi('doorstep', 'दरवाज़े की चौखट') },
            { left: hi(GROUP), right: bi('the children’s group', 'बच्चों की टोली') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch9-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Question or not?', 'सवाल है या नहीं?'),
          bins: [bi('ends in ?', '? वाला'), bi('ends in ।', '। वाला')],
          items: [
            { text: hi('तुम्हारा नाम क्या है?'), bin: 0 },
            { text: hi('तुम कहाँ रहते हो?'), bin: 0 },
            { text: hi('क्या तुम्हें फूल पसंद हैं?'), bin: 0 },
            { text: hi('मेरा नाम जानकी है।'), bin: 1 },
            { text: hi('आज फूलदेई है।'), bin: 1 },
            { text: hi('बर्फ़ पिघल गई।'), bin: 1 },
          ],
        },
        {
          prompt: bi('A word for mother, or not?', 'माँ के लिए शब्द है या नहीं?'),
          bins: [bi('mother', 'माँ'), bi('not mother', 'माँ नहीं')],
          items: [...MOTHER_WORDS.slice(1).map(w => ({ text: hi(w), bin: 0 })), { text: hi('बहन'), bin: 1 }, { text: hi('नानी'), bin: 1 }, { text: hi('मामा'), bin: 1 }],
        },
        {
          prompt: bi('What goes into a toran?', 'तोरण में क्या लगता है?'),
          bins: [bi('toran', 'तोरण में'), bi('not toran', 'तोरण में नहीं')],
          items: [...TORAN_THINGS.map(t => ({ text: hi(t), bin: 0 })), { text: hi('पत्थर'), bin: 1 }, { text: hi('जूते'), bin: 1 }, { text: hi('प्लास्टिक'), bin: 1 }],
        },
        {
          prompt: bi('What do the houses give?', 'घर वाले क्या देते हैं?'),
          bins: [bi('given', 'मिलता है'), bi('not given', 'नहीं मिलता')],
          items: [
            { text: hi('चावल'), bin: 0 },
            { text: hi('गुड़'), bin: 0 },
            { text: hi('पैसे'), bin: 0 },
            { text: hi('खिलौने'), bin: 1 },
            { text: hi('कपड़े'), bin: 1 },
          ],
        },
        {
          prompt: bi('Spring or winter?', 'वसंत या सर्दी?'),
          bins: [hi('वसंत'), hi('सर्दी')],
          items: [
            { text: bi('flowers bloom', 'फूल खिलते हैं'), bin: 0 },
            { text: bi('snow melts', 'बर्फ़ पिघलती है'), bin: 0 },
            { text: hi('फूलदेई'), bin: 0 },
            { text: bi('very cold days', 'बहुत ठंडे दिन'), bin: 1 },
            { text: bi('snow on the hills', 'पहाड़ों पर बर्फ़'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi(`${GIRL}’s day, from the start.`, `${GIRL} का दिन, शुरू से।`),
          items: [bi('wake up early', 'सुबह जल्दी उठी'), bi('take a basket', 'डलिया ली'), bi('pick flowers', 'फूल चुने'), bi('visit every door', 'हर दरवाज़े गई'), bi('eat together', 'सबने मिलकर खाया')],
        },
        {
          prompt: bi('At each house, in order.', 'हर घर पर, क्रम से।'),
          items: [bi('stop at the doorstep', 'देहली पर रुके'), bi('scatter flowers', 'फूल डाले'), bi('sing a blessing', 'शुभकामना गाई'), bi('get rice and jaggery', 'चावल-गुड़ मिला')],
        },
        { prompt: bi('Put the passage in order.', 'वाक्यों को क्रम में लगाओ।'), items: MARKED_PARTS.map(hi) },
        { prompt: bi('The first months of the Hindu year.', 'हिंदू साल के पहले महीने।'), items: [hi(MONTH), hi('वैशाख'), hi('ज्येष्ठ')] },
        { prompt: bi(`From rice and jaggery to ${SWEET}.`, `चावल-गुड़ से ${SWEET} तक।`), items: [bi('collect rice and jaggery', 'चावल-गुड़ जमा करो'), bi('buy ghee', 'घी खरीदो'), bi('cook', 'पकाओ'), bi('share and eat', 'बाँटकर खाओ')] },
      ],
    },
    {
      id: 'c3-hindi-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word or mark that fits.', 'सही शब्द या चिह्न चुनो।'),
      rounds: [
        { sentence: bi('तुम्हारा नाम क्या है___', 'तुम्हारा नाम क्या है___'), options: [bi('?', '?'), bi('।', '।'), bi(',', ',')], answer: 0, why: bi('It is a question.', 'यह सवाल है।') },
        { sentence: bi('हेमा___ गीता और बीर आए।', 'हेमा___ गीता और बीर आए।'), options: [bi(',', ','), bi('?', '?'), bi('।', '।')], answer: 0, why: bi('A comma separates names in a list.', 'सूची के नामों के बीच अल्प विराम।') },
        { sentence: bi(`The children’s group is called ___.`, 'बच्चों की टोली को ___ कहते हैं।'), options: [hi(GROUP), hi('मेला'), hi('सेना')], answer: 0, why: bi(`They are the ${GROUP}.`, `वे ${GROUP} हैं।`) },
        { sentence: bi(`Rice and jaggery make ___.`, `चावल और गुड़ से ___ बनता है।`), options: [hi(SWEET), hi('रोटी'), hi('दाल')], answer: 0, why: bi(`A sweet called ${SWEET}.`, `मीठा ${SWEET}।`) },
        { sentence: bi('सूरज + मुखी = ___', 'सूरज + मुखी = ___'), options: [hi(SUN_PARTS.join('')), hi('सूरजमुख'), hi('मुखसूरज')], answer: 0, why: bi('The flower that faces the sun.', 'जो फूल सूरज की ओर मुख रखे।') },
      ],
    },
    {
      id: 'c3-hindi-ch9-more-quiz',
      kind: 'quiz',
      title: bi('Flowers and festivals', 'फूल और त्योहार'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('तोरण'), hi('पतंग'), hi('झूला')],
          answer: 0,
          why: bi('A string of leaves and flowers over the door.', 'दरवाज़े पर पत्तों और फूलों की लड़ी।'),
          scene: picture(d => {
            glyph(d, doorway, { at: [160, 120], size: 80 });
            glyph(d, toran, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which flower is red?', 'कौन-सा फूल लाल होता है?'),
          options: [hi(FLOWERS[0].name), hi(FLOWERS[1].name), hi('सूरजमुखी')],
          answer: 0,
          why: bi(`${FLOWERS[0].name} is red and used in medicine.`, `${FLOWERS[0].name} लाल होता है, दवा में काम आता है।`),
        },
        {
          question: bi('Which flower is this?', 'यह कौन-सा फूल है?'),
          options: [hi('सूरजमुखी'), hi('गुलाब'), hi('कमल')],
          answer: 0,
          why: bi('A sunflower, with a big round centre.', 'सूरजमुखी, बीच में बड़ा गोल हिस्सा।'),
          scene: picture(d => {
            glyph(d, sunflower, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which festival comes in शरद?', 'शरद में कौन-सा त्योहार आता है?'),
          options: [hi('दशहरा'), hi('होली'), hi('फूलदेई')],
          answer: 0,
          why: bi('दशहरा comes in September–October.', 'दशहरा सितंबर-अक्टूबर में आता है।'),
        },
        {
          question: bi('Which mark ends a sentence that tells?', 'बताने वाला वाक्य किस चिह्न से खत्म होता है?'),
          options: [hi(MARKS[0].name), hi(MARKS[2].name), hi(MARKS[1].name)],
          answer: 0,
          why: bi('The full stop (।).', 'पूर्ण विराम (।)।'),
        },
      ],
    },
  ],
};
