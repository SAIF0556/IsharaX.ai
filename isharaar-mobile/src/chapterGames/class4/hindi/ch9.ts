/**
 * Chapter games for Class 4 Hindi, chapter 9: The Sweets’ Conference (मिठाइयों का सम्मेलन). Book: Veena, dhve109.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch9-`. Test: __tests__/chapterGames/class4/hindi/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { grapes, jalebi, kadhai, karela, rasgulla, samosa } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { hi, lab } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { laddoo, lemon } from '@/lineart/gen/science/ch3-food';
import { IDIOMS, JOINED, MADE_FROM, PAV_PRICE, STATE_SWEETS, TASTE_NOUNS, join, manyOf, priceOf } from '@/lineart/lessons/class4/hindi/ch9';

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 9,
  topicId: 'class4.hindi.9',
  games: [
    {
      id: 'c4-hindi-ch9-play-quiz',
      kind: 'quiz',
      title: bi('The sweets’ meeting', 'मिठाइयों का सम्मेलन'),
      intro: bi('Questions on the play. Choose one answer.', 'पाठ पर सवाल। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where do the sweets hold their meeting?', 'मिठाइयाँ सम्मेलन कहाँ करती हैं?'),
          options: [bi('in the closed shop', 'बंद दुकान में'), bi('in a school', 'विद्यालय में'), bi('at a wedding', 'शादी में')],
          answer: 0,
          why: bi('छगनलाल shut the shop and went home.', 'छगनलाल दुकान बंद करके घर चले गए थे।'),
        },
        {
          question: bi('Who is the chair (अध्यक्ष) of the meeting?', 'सम्मेलन का अध्यक्ष कौन है?'),
          options: [hi('लड्डू दादा'), hi('जलेबी बहन'), hi('रबड़ी जी')],
          answer: 0,
          why: bi('The sweets make लड्डू दादा the chair.', 'लड्डू दादा को अध्यक्ष बनाया गया।'),
          scene: picture(d => {
            glyph(d, laddoo, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Why does गुलाबजामुन ask, “Then who will call us sweets?”', 'गुलाबजामुन क्यों पूछता है, “फिर हमें मिठाई कौन कहेगा?”'),
          options: [bi('he fears less sugar', 'उसे शक्कर कम होने का डर है'), bi('he wants a new name', 'उसे नया नाम चाहिए'), bi('he is angry with Barfi', 'वह बरफ़ी से नाराज़ है')],
          answer: 0,
          why: bi('A sweet with less sugar may not seem sweet to him.', 'उसे लगता है, कम शक्कर से मिठाई मीठी नहीं रहेगी।'),
        },
        {
          question: bi('Why does the play say control your tongue?', 'पाठ में जीभ पर काबू की बात क्यों है?'),
          options: [bi('eating too much harms us', 'ज़्यादा खाने से नुकसान होता है'), bi('sweets cost a lot', 'मिठाई महँगी है'), bi('talking is bad', 'बोलना बुरा है')],
          answer: 0,
          why: bi('Too much brings harm: जहाँ अति, वहाँ क्षति.', 'जहाँ अति, वहाँ क्षति।'),
        },
        {
          question: bi('Who says that sugar is rising in some bodies?', 'कौन कहता है कि कुछ लोगों के शरीर में शक्कर बढ़ रही है?'),
          options: [hi('गुझिया'), hi('पेड़ा'), hi('सोनपापड़ी')],
          answer: 0,
          why: bi('गुझिया says it.', 'यह बात गुझिया कहती है।'),
        },
        {
          question: bi('Which sweet is this?', 'यह कौन-सी मिठाई है?'),
          options: [hi('जलेबी'), hi('बरफ़ी'), hi('रसगुल्ला')],
          answer: 0,
          why: bi('A jalebi is a spiral of loops.', 'जलेबी गोल-गोल घुमावदार होती है।'),
          scene: picture(d => {
            glyph(d, jalebi, { at: [160, 120], size: 70 });
          }),
        },
      ],
    },
    {
      id: 'c4-hindi-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: the play', 'सही या गलत: सम्मेलन'),
      intro: bi('Think about what the sweets said.', 'सोचो, मिठाइयों ने क्या कहा।'),
      rounds: [
        { statement: bi('Doctors stop some people from eating sweets.', 'डॉक्टर कुछ लोगों को मिठाई खाने से रोकते हैं।'), isTrue: true, why: bi('कलाकंद भाई says so.', 'यह कलाकंद भाई बताते हैं।') },
        { statement: bi('बरफ़ी enjoyed being teased.', 'बरफ़ी को मज़ाक अच्छा लगा।'), isTrue: false, why: bi('She asked them not to make fun of her.', 'उसने कहा: मेरा मज़ाक मत उड़ाओ।') },
        { statement: bi('Rasgulla blames their great sweetness.', 'रसगुल्ला अति मिठास को कारण मानता है।'), isTrue: true, why: bi('Too much sweetness makes people avoid them.', 'अति मिठास से लोग उनसे बचते हैं।') },
        { statement: bi('Grandpa Laddoo says: never eat sweets.', 'लड्डू दादा कहते हैं: मिठाई कभी मत खाओ।'), isTrue: false, why: bi('He says eat them, but not too many.', 'वे कहते हैं: खाओ, पर अति मत करो।') },
        { statement: bi('Sweets are shared on happy occasions.', 'शुभ अवसरों पर मिठाई बाँटी जाती है।'), isTrue: true, why: bi('पेड़ा says no one can stop this custom.', 'पेड़ा कहता है: इस प्रथा को कोई नहीं रोक सकता।') },
        { statement: bi('The meeting ends without a decision.', 'सम्मेलन बिना फ़ैसले के खत्म हुआ।'), isTrue: false, why: bi('They decide on less sugar and more care.', 'फ़ैसला हुआ: शक्कर कम, और खाने में संयम।') },
      ],
    },
    {
      id: 'c4-hindi-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Who said it?', 'किसने कहा?'),
          pairs: [
            { left: hi('कलाकंद'), right: bi('doctors stop people', 'डॉक्टर रोकते हैं') },
            { left: hi('रसगुल्ला'), right: bi('we are too sweet', 'हम बहुत मीठे हैं') },
            { left: hi('रबड़ी'), right: bi('too much brings harm', 'अति से क्षति') },
            { left: hi('लड्डू'), right: bi('less sugar in us', 'हममें शक्कर कम हो') },
          ],
        },
        {
          prompt: bi('Join the two parts of the sweet’s name.', 'मिठाई के नाम के दो हिस्से जोड़ो।'),
          pairs: JOINED.slice(1, 6).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
          why: bi('Each pair makes one sweet’s name.', 'हर जोड़ी से एक मिठाई का नाम बनता है।'),
        },
        {
          prompt: bi('Match one with many.', 'एकवचन को बहुवचन से मिलाओ।'),
          pairs: (['जलेबी', 'मिठाई', 'रसगुल्ला', 'पेड़ा'] as const).map(w => ({ left: hi(w), right: hi(manyOf(w)) })),
        },
        {
          prompt: bi('Match the idiom with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: IDIOMS.map(x => ({ left: hi(x.idiom), right: bi(x.en, x.meaning) })),
        },
        {
          prompt: bi('Match the state with its sweet.', 'प्रदेश को उसकी मिठाई से मिलाओ।'),
          pairs: STATE_SWEETS.map(s => ({ left: hi(s.state), right: hi(s.sweet) })),
        },
      ],
    },
    {
      id: 'c4-hindi-ch9-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Which taste is it?', 'इसका स्वाद कैसा है?'),
          bins: [hi('मीठा'), hi('खट्टा'), hi('कड़वा')],
          items: [
            { text: hi('जलेबी'), bin: 0 },
            { text: hi('रसगुल्ला'), bin: 0 },
            { text: hi('नींबू'), bin: 1 },
            { text: hi('इमली'), bin: 1 },
            { text: hi('करेला'), bin: 2 },
            { text: hi('नीम'), bin: 2 },
          ],
        },
        {
          prompt: bi('One or many?', 'एकवचन या बहुवचन?'),
          bins: [bi('one', 'एकवचन'), bi('many', 'बहुवचन')],
          items: [
            { text: hi('इमरती'), bin: 0 },
            { text: hi('पेड़ा'), bin: 0 },
            { text: hi('मिठाई'), bin: 0 },
            { text: hi(manyOf('जलेबी')), bin: 1 },
            { text: hi(manyOf('रसगुल्ला')), bin: 1 },
            { text: hi(manyOf('बरफ़ी')), bin: 1 },
          ],
        },
        {
          prompt: bi('Which group does it come from?', 'यह किस समूह से है?'),
          bins: [hi('अनाज'), hi('दलहन'), hi('तिलहन')],
          items: [
            { text: hi('गेहूँ'), bin: 0 },
            { text: hi('चावल'), bin: 0 },
            { text: hi('चना'), bin: 1 },
            { text: hi('मूँग'), bin: 1 },
            { text: hi('तिल'), bin: 2 },
            { text: hi('मूँगफली'), bin: 2 },
          ],
          why: bi('Grains, pulses and oil seeds are the page 110 groups.', 'अनाज, दलहन और तिलहन पृष्ठ 110 के समूह हैं।'),
        },
        {
          prompt: bi('Laddoo’s advice: do it or not?', 'लड्डू दादा की सलाह: करो या न करो?'),
          bins: [bi('do it', 'करो'), bi('do not', 'न करो')],
          items: [
            { text: bi('eat a little', 'थोड़ा खाओ'), bin: 0 },
            { text: bi('exercise', 'मेहनत करो'), bin: 0 },
            { text: bi('stay healthy', 'स्वस्थ रहो'), bin: 0 },
            { text: bi('eat too much', 'अति करो'), bin: 1 },
            { text: bi('obey a greedy tongue', 'चटोरी जीभ की मानो'), bin: 1 },
          ],
        },
        {
          prompt: bi('A sweet or a vegetable?', 'मिठाई या साग-भाजी?'),
          bins: [hi('मिठाई'), hi('साग-भाजी')],
          items: [
            { text: hi('इमरती'), bin: 0 },
            { text: hi('गुझिया'), bin: 0 },
            { text: hi('कलाकंद'), bin: 0 },
            { text: hi('बैंगन'), bin: 1 },
            { text: hi('लौकी'), bin: 1 },
            { text: hi('पालक'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch9-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happens in the play?', 'पाठ में क्या-क्या होता है?'),
          items: [bi('the shop shuts', 'दुकान बंद होती है'), bi('the sweets meet', 'मिठाइयाँ मिलती हैं'), bi('they talk of doctors', 'डॉक्टरों की बात होती है'), bi('Laddoo decides', 'लड्डू दादा फ़ैसला सुनाते हैं'), bi('the meeting ends', 'सम्मेलन खत्म होता है')],
        },
        {
          prompt: bi('Make the chaat.', 'चाट बनाओ।'),
          items: [bi('sprouts in a bowl', 'कटोरे में अंकुरित दाने'), bi('add vegetables', 'सब्ज़ियाँ डालो'), bi('add salt and masala', 'नमक-मसाला डालो'), bi('mix well', 'अच्छी तरह मिलाओ')],
        },
        {
          prompt: bi('How a jalebi is made.', 'जलेबी कैसे बनती है।'),
          items: [bi('make spirals of batter', 'घोल से घेरे बनाओ'), bi('fry in a hot pan', 'गरम कड़ाही में तलो'), bi('dip in syrup', 'चाशनी में डुबाओ'), bi('sell them hot', 'गरमागरम बेचो')],
        },
        {
          prompt: bi('Number words, small to big (the jalebi maze).', 'संख्याएँ, छोटी से बड़ी (जलेबी भूल-भुलैया)।'),
          items: [hi('ग्यारह'), hi('बारह'), hi('तेरह'), hi('चौदह'), hi('पंद्रह')],
        },
        {
          prompt: bi('More number words, small to big.', 'और संख्याएँ, छोटी से बड़ी।'),
          items: [hi('सोलह'), hi('सत्रह'), hi('अठारह'), hi('उन्नीस'), hi('बीस')],
        },
      ],
    },
    {
      id: 'c4-hindi-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('Too much brings harm: जहाँ ___, वहाँ क्षति.', 'जहाँ ___, वहाँ क्षति।'),
          options: [hi('अति'), hi('मिठास'), hi('मात्रा')],
          answer: 0,
          why: bi('अति (too much) brings क्षति (harm).', 'अति से क्षति होती है।'),
        },
        {
          sentence: bi('रस + मलाई = ___', 'रस + मलाई = ___'),
          options: [hi(join(['रस', 'मलाई'])), hi('रसगुल्ला'), hi('मलाईरस')],
          answer: 0,
          why: bi('Join them in the same order.', 'उसी क्रम में जोड़ो।'),
        },
        {
          sentence: bi('मीठा gives the naming word ___.', 'मीठा से संज्ञा बनती है: ___।'),
          options: [hi(TASTE_NOUNS[0][1]), hi('खटास'), hi('मीठापन')],
          answer: 0,
          why: bi('मीठा → मिठास.', 'मीठा → मिठास।'),
        },
        {
          sentence: bi('Seeing the gift, मोनू felt laddoos ___ in his heart!', 'उपहार देखकर मोनू के मन में लड्डू ___ लगे!'),
          options: [hi('फूटने'), hi('गिरने'), hi('पकने')],
          answer: 0,
          why: bi('मन में लड्डू फूटना: to feel very happy.', 'मन में लड्डू फूटना: बहुत खुश होना।'),
        },
        {
          sentence: bi(`One पाव of jalebi costs ₹${PAV_PRICE}; 3 पाव cost ₹___.`, `एक पाव जलेबी ₹${PAV_PRICE} की; 3 पाव ₹___ की।`),
          options: [priceOf(3), priceOf(2), PAV_PRICE + 3].map(n => bi(String(n), String(n))),
          answer: 0,
          why: bi(`${PAV_PRICE} × 3 = ${priceOf(3)}.`, `${PAV_PRICE} × 3 = ${priceOf(3)}।`),
        },
        {
          sentence: bi('तिल के लड्डू are made from ___.', 'तिल के लड्डू ___ से बनते हैं।'),
          options: [hi('तिल'), hi('चना'), hi('गाजर')],
          answer: 0,
          why: bi(`${MADE_FROM[2].from}, an oil seed (${MADE_FROM[2].group}).`, `${MADE_FROM[2].from} से, जो ${MADE_FROM[2].group} है।`),
        },
      ],
    },
    {
      id: 'c4-hindi-ch9-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is this taste?', 'इसका स्वाद कैसा है?'),
          options: [hi('खट्टा'), hi('मीठा'), hi('कड़वा')],
          answer: 0,
          why: bi('A lemon (नींबू) is sour.', 'नींबू खट्टा होता है।'),
          scene: picture(d => {
            glyph(d, lemon, { at: [160, 110], size: 60 });
            lab(d, [160, 200], hi('नींबू'), { size: 18 });
          }),
        },
        {
          question: bi('This vegetable is…?', 'यह सब्ज़ी कैसी होती है?'),
          options: [hi('कड़वा'), hi('मीठा'), hi('नमकीन')],
          answer: 0,
          why: bi('करेला (bitter gourd) is bitter.', 'करेला कड़वा होता है।'),
          scene: picture(d => {
            glyph(d, karela, { at: [160, 105], size: 65 });
            lab(d, [160, 200], hi('करेला'), { size: 18 });
          }),
        },
        {
          question: bi('Which taste is a samosa?', 'समोसा कैसा होता है?'),
          options: [hi('नमकीन'), hi('मीठा'), hi('खट्टा')],
          answer: 0,
          why: bi('A samosa is salty: नमकीन.', 'समोसा नमकीन होता है।'),
          scene: picture(d => {
            glyph(d, samosa, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Which sweet sits in syrup like this?', 'चाशनी में ऐसी कौन-सी मिठाई रहती है?'),
          options: [hi('रसगुल्ला'), hi('बरफ़ी'), hi('लड्डू')],
          answer: 0,
          why: bi('A rasgulla is a soft ball in syrup.', 'रसगुल्ला चाशनी में डूबा नरम गोला है।'),
          scene: picture(d => {
            glyph(d, rasgulla, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What is this pan called?', 'इस बर्तन को क्या कहते हैं?'),
          options: [hi('कड़ाही'), hi('कटोरा'), hi('थाली')],
          answer: 0,
          why: bi('Jalebis are fried in a कड़ाही.', 'जलेबी कड़ाही में तली जाती है।'),
          scene: picture(d => {
            glyph(d, kadhai, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which idiom uses this fruit?', 'किस मुहावरे में यह फल है?'),
          options: [hi('अंगूर खट्टे हैं'), hi('मन में लड्डू फूटना'), hi('दाल में काला होना')],
          answer: 0,
          why: bi('These are grapes: अंगूर.', 'ये अंगूर हैं।'),
          scene: picture(d => {
            glyph(d, grapes, { at: [160, 120], size: 60 });
          }),
        },
      ],
    },
  ],
};
