/**
 * Chapter games for Class 3 Hindi, chapter 15: India (भारत). Book: Veena, chve115.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Poem lines appear only as short
 * phrases. Game ids start with `c3-hindi-ch15-`. Test: __tests__/chapterGames/class3/hindi/ch15.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { crown, flag, gem, spectacles } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { GEMS, GRID_WORDS, MEANINGS, MOUNTAINS, RHYMES, RIVERS } from '@/lineart/lessons/class3/hindi/ch15';

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 15,
  topicId: 'class3.hindi.15',
  games: [
    {
      id: 'c3-hindi-ch15-poem-quiz',
      kind: 'quiz',
      title: bi('The poem भारत', 'कविता: भारत'),
      intro: bi('Questions on the poem.', 'कविता पर सवाल।'),
      rounds: [
        {
          question: bi('In the poem, what is India’s crown?', 'कविता में भारत का मुकुट क्या है?'),
          options: [hi('हिमालय'), hi('समुंदर'), hi('गंगा')],
          answer: 0,
          why: bi('The tall हिमालय stands at India’s top.', 'ऊँचा हिमालय भारत के सबसे ऊपर है।'),
          scene: picture(d => {
            glyph(d, crown, { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('What washes India’s feet?', 'भारत के चरण कौन धोता है?'),
          options: [hi('समुंदर'), hi('बादल'), hi('बारिश')],
          answer: 0,
          why: bi('The sea lies at India’s south, at its feet.', 'समुंदर भारत के दक्षिण में, चरणों में है।'),
        },
        {
          question: bi('Which rivers does the poem name?', 'कविता में कौन-सी नदियाँ हैं?'),
          options: [bi('गंगा, यमुना', 'गंगा, यमुना'), bi('नर्मदा, कावेरी', 'नर्मदा, कावेरी'), bi('गोदावरी, कृष्णा', 'गोदावरी, कृष्णा')],
          answer: 0,
          why: bi('It speaks of the गंगा and यमुना.', 'कविता में गंगा यमुना की धारा है।'),
        },
        {
          question: bi('What does India give us, says the poem?', 'कविता के अनुसार भारत हमें क्या देता है?'),
          options: [bi('grain, flowers, fruit, water', 'अन्न, फूल, फल, जल'), bi('toys and sweets', 'खिलौने और मिठाई'), bi('only gold', 'केवल सोना')],
          answer: 0,
          why: bi('These are India’s gifts in the poem.', 'कविता में यही भारत की देन हैं।'),
        },
        {
          question: bi('What do the children promise at the end?', 'अंत में बच्चे क्या वादा करते हैं?'),
          options: [bi('to raise India’s good name', 'भारत का सुयश बढ़ाना'), bi('to leave India', 'भारत छोड़ना'), bi('to sleep more', 'ज़्यादा सोना')],
          answer: 0,
          why: bi('They will always sing its praise and raise its name.', 'वे सदा इसके गुण गाएँगे और इसका यश बढ़ाएँगे।'),
          scene: picture(d => {
            glyph(d, flag, { at: [160, 200], size: 60, standing: true });
          }),
        },
        {
          question: bi('Who wrote the poem?', 'कविता किसने लिखी?'),
          options: [hi('सोहन लाल द्विवेदी'), hi('तिमक्का'), hi('सिमरन')],
          answer: 0,
          why: bi('The poet’s name is under the poem.', 'कवि का नाम कविता के नीचे लिखा है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch15-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think about the poem and our country.', 'कविता और अपने देश के बारे में सोचो।'),
      rounds: [
        { statement: bi('The poem says India is unlike all other lands.', 'कविता कहती है कि भारत सब देशों से न्यारा है।'), isTrue: true, why: bi('न्यारा: special, different.', 'न्यारा यानी अलग, निराला।') },
        { statement: bi('The हिमालय is in the south of India.', 'हिमालय भारत के दक्षिण में है।'), isTrue: false, why: bi('It is in the north, like a crown.', 'वह उत्तर में है, मुकुट की तरह।') },
        { statement: bi('Our flag has three bands.', 'हमारे ध्वज में तीन रंग की पट्टियाँ हैं।'), isTrue: true, why: bi('So it is called तिरंगा.', 'इसीलिए इसे तिरंगा कहते हैं।') },
        { statement: bi('The wheel on our flag has 12 spokes.', 'तिरंगे के चक्र में 12 तीलियाँ हैं।'), isTrue: false, why: bi('It has 24 spokes.', 'इसमें 24 तीलियाँ हैं।') },
        { statement: bi('हीरा is a gem.', 'हीरा एक रत्न है।'), isTrue: true, why: bi('A diamond is a precious stone.', 'हीरा कीमती पत्थर है।') },
        { statement: bi('नर्मदा is a mountain.', 'नर्मदा एक पर्वत है।'), isTrue: false, why: bi('नर्मदा is a river.', 'नर्मदा एक नदी है।') },
      ],
    },
    {
      id: 'c3-hindi-ch15-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the rhyming words.', 'समान ध्वनि वाले शब्द मिलाओ।'),
          pairs: RHYMES.slice(1, 6).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match the word with one of its meanings.', 'शब्द को उसके एक अर्थ से मिलाओ।'),
          pairs: MEANINGS.map(([w, , m2]) => ({ left: hi(w), right: bi(m2[0], m2[1]) })),
        },
        {
          prompt: bi('Match the meaning with the poem’s words.', 'अर्थ को कविता के शब्दों से मिलाओ।'),
          pairs: [
            { left: bi('India is unlike all lands', 'भारत सब देशों से भिन्न है'), right: hi('न्यारा') },
            { left: bi('the rivers make the world pure', 'नदियों से संसार पवित्र है'), right: hi('पवित्र जग') },
            { left: bi('we always praise you', 'हम सदा तेरी प्रशंसा करें'), right: hi('गुण गाएँ') },
            { left: bi('we raise the country’s name', 'हम देश का नाम ऊँचा करें'), right: hi('सुयश बढ़ाएँ') },
          ],
        },
        {
          prompt: bi('Match the gem with its English name.', 'रत्न को उसके अंग्रेज़ी नाम से मिलाओ।'),
          pairs: GEMS.slice(0, 5).map(([h, en]) => ({ left: hi(h), right: bi(en, en) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('मुकुट'), right: bi('crown', 'ताज') },
            { left: hi('चरण'), right: bi('feet', 'पैर') },
            { left: hi('नामी'), right: bi('famous', 'प्रसिद्ध') },
            { left: hi('सुयश'), right: bi('good name', 'अच्छा नाम') },
            { left: hi('सदैव'), right: bi('always', 'हमेशा') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch15-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('River or mountain?', 'नदी या पर्वत?'),
          bins: [bi('river', 'नदी'), bi('mountain', 'पर्वत')],
          items: [...RIVERS.slice(0, 4).map(r => ({ text: hi(r), bin: 0 })), ...MOUNTAINS.slice(0, 4).map(m => ({ text: hi(m), bin: 1 }))],
        },
        {
          prompt: bi('Is it a gem?', 'क्या यह रत्न है?'),
          bins: [bi('gem', 'रत्न'), bi('not a gem', 'रत्न नहीं')],
          items: [...GEMS.slice(0, 4).map(([h]) => ({ text: hi(h), bin: 0 })), { text: hi('ईंट'), bin: 1 }, { text: hi('रेत'), bin: 1 }],
        },
        {
          prompt: bi('Which word rhymes with?', 'किससे मेल खाता है?'),
          bins: [hi('प्यारा'), hi('सुंदर'), hi('नामी')],
          items: [
            { text: hi('न्यारा'), bin: 0 },
            { text: hi('धारा'), bin: 0 },
            { text: hi('समुंदर'), bin: 1 },
            { text: hi('बंदर'), bin: 1 },
            { text: hi('अंतर्यामी'), bin: 2 },
            { text: hi('स्वामी'), bin: 2 },
          ],
        },
        {
          prompt: bi('Is it in the word grid?', 'क्या यह वर्ग पहेली में है?'),
          bins: [bi('in the grid', 'वर्ग में है'), bi('not in it', 'वर्ग में नहीं')],
          items: [...GRID_WORDS.slice(0, 5).map(([w]) => ({ text: hi(w), bin: 0 })), { text: hi('हिमालय'), bin: 1 }, { text: hi('समुंदर'), bin: 1 }],
        },
        {
          prompt: bi('In the poem, or not?', 'कविता में है या नहीं?'),
          bins: [bi('in the poem', 'कविता में'), bi('not in the poem', 'कविता में नहीं')],
          items: [
            { text: hi('हिमालय'), bin: 0 },
            { text: hi('गंगा'), bin: 0 },
            { text: hi('रत्न'), bin: 0 },
            { text: hi('अन्न'), bin: 0 },
            { text: hi('रेलगाड़ी'), bin: 1 },
            { text: hi('बर्फ़'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch15-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('भारत तू है हमको ___', 'भारत तू है हमको ___'),
          options: [hi('प्यारा'), hi('खारा'), hi('हारा')],
          answer: 0,
          why: bi('India is dear to us.', 'भारत हमें प्यारा है।'),
        },
        {
          sentence: bi('मुकुट ___ तेरा सुंदर', 'मुकुट ___ तेरा सुंदर'),
          options: [hi('हिमालय'), hi('समुंदर'), hi('यमुना')],
          answer: 0,
          why: bi('The हिमालय is the crown.', 'हिमालय मुकुट है।'),
        },
        {
          sentence: bi('खिलते रंग-बिरंगे ___ (it rhymes with धूल)', 'खिलते रंग-बिरंगे ___'),
          options: [hi('फूल'), hi('फल'), hi('पत्ते')],
          answer: 0,
          why: bi('फूल rhymes with धूल, and flowers bloom.', 'फूल खिलते हैं, और फूल–धूल का अंत एक जैसा है।'),
        },
        {
          sentence: bi('वह मेरा भारत ___', 'वह मेरा भारत ___'),
          options: [hi('महान'), hi('मकान'), hi('दुकान')],
          answer: 0,
          why: bi('महान means great.', 'महान यानी बहुत बड़ा, श्रेष्ठ।'),
        },
        {
          sentence: bi('A small piece of a precious stone is a ___.', 'कीमती पत्थर का छोटा टुकड़ा ___ है।'),
          options: [hi('रत्न'), hi('मुकुट'), hi('चरण')],
          answer: 0,
          why: bi('हीरा, मोती, पन्ना are रत्न.', 'हीरा, मोती, पन्ना रत्न हैं।'),
        },
        {
          sentence: bi('Our flag is called ___.', 'हमारे राष्ट्रीय ध्वज को ___ कहते हैं।'),
          options: [hi('तिरंगा'), hi('चौरंगा'), hi('दोरंगा')],
          answer: 0,
          why: bi('It has three bands.', 'इसमें तीन रंग हैं।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch15-order',
      kind: 'order',
      title: bi('Put them in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The flag’s bands, top to bottom.', 'ध्वज के रंग, ऊपर से नीचे।'),
          items: [bi('saffron', 'केसरिया'), bi('white', 'सफ़ेद'), bi('green', 'हरा')],
        },
        {
          prompt: bi('India from north to south.', 'भारत, उत्तर से दक्षिण।'),
          items: [bi('the हिमालय', 'हिमालय'), bi('the plains of the गंगा', 'गंगा के मैदान'), bi('the sea', 'समुंदर')],
        },
        {
          prompt: bi('What the poem talks of, in order.', 'कविता में क्रम से क्या आता है?'),
          items: [bi('India is dear', 'भारत प्यारा'), bi('the crown and the sea', 'मुकुट और समुंदर'), bi('Ganga and Yamuna', 'गंगा यमुना'), bi('grain, fruit, gems', 'अन्न, फल, रत्न'), bi('our promise', 'हमारा वादा')],
        },
        {
          prompt: bi('Make the line.', 'पंक्ति बनाओ।'),
          items: [hi('भारत'), hi('तू'), hi('है'), hi('हमको'), hi('प्यारा')],
        },
        {
          prompt: bi('Make a crown, in order.', 'मुकुट बनाओ, क्रम से।'),
          items: [bi('cut a long strip of paper', 'कागज़ की लंबी पट्टी काटो'), bi('cut points on one edge', 'एक किनारे पर नोकें काटो'), bi('stick on paper jewels', 'कागज़ के रत्न चिपकाओ'), bi('join the ends into a ring', 'सिरों को जोड़कर गोल करो')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch15-picture-quiz',
      kind: 'quiz',
      title: bi('What do you see?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('मुकुट'), hi('चश्मा'), hi('रत्न')],
          answer: 0,
          why: bi('A crown is worn on the head.', 'मुकुट सिर पर पहनते हैं।'),
          scene: picture(d => {
            glyph(d, crown, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('चश्मा'), hi('मुकुट'), hi('ध्वज')],
          answer: 0,
          why: bi('Two eyes over your eyes: spectacles.', 'आँखों के ऊपर दो आँखें: चश्मा।'),
          scene: picture(d => {
            glyph(d, spectacles, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('हीरा'), hi('मोती'), hi('फूल')],
          answer: 0,
          why: bi('A cut diamond has many flat faces.', 'कटे हुए हीरे में कई सपाट तल होते हैं।'),
          scene: picture(d => {
            glyph(d, gem, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('तिरंगा'), hi('पतंग'), hi('किताब')],
          answer: 0,
          why: bi('Our national flag, with three bands and a wheel.', 'तीन रंग और चक्र वाला हमारा राष्ट्रीय ध्वज।'),
          scene: picture(d => {
            glyph(d, flag, { at: [160, 200], size: 80, standing: true });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('नदी'), hi('पर्वत'), hi('मुकुट')],
          answer: 0,
          why: bi('Water flowing across the land: a river.', 'धरती पर बहता पानी: नदी।'),
          scene: picture(d => {
            thing(d, 'river', { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('पर्वत'), hi('नदी'), hi('समुंदर')],
          answer: 0,
          why: bi('High peaks of rock and snow.', 'चट्टान और बर्फ़ की ऊँची चोटियाँ।'),
          scene: picture(d => {
            thing(d, 'mountain', { at: [160, 196], size: 70 });
            ground(d);
          }),
        },
      ],
    },
  ],
};
