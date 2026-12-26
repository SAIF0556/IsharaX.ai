/**
 * Chapter games for Class 5 Hindi, chapter 11: Our Temples of Art (हमारे ये कलामंदिर). Book: Veena, ehve111.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c5-hindi-ch11-`. Test: __tests__/chapterGames/class5/hindi/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { bus, caves, kailash, palm, train } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { CARE, JOINED, MEANINGS, TRIP, WONDER, ajantaMap, numberWord } from '@/lineart/lessons/class5/hindi/ch11';

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 11,
  topicId: 'class5.hindi.11',
  games: [
    {
      id: 'c5-hindi-ch11-story-quiz',
      kind: 'quiz',
      title: bi('Nisha’s trip', 'निशा की यात्रा'),
      intro: bi('Questions on the story.', 'पाठ पर सवाल।'),
      rounds: [
        {
          question: bi('Why was Nisha keen to see अजंता and एलोरा?', 'निशा अजंता-एलोरा देखने को उत्सुक क्यों थी?'),
          options: [bi('she had read about them', 'उसने उनके बारे में पढ़ा था'), bi('her first plane ride', 'पहली हवाई यात्रा'), bi('a new toy was promised', 'नया खिलौना मिलना था')],
          answer: 0,
          why: bi('Books had made her curious about the caves.', 'किताबों में पढ़कर गुफाएँ देखने की इच्छा जागी थी।'),
        },
        {
          question: bi('How did Nisha feel at अजंता and एलोरा?', 'अजंता-एलोरा देखकर निशा को कैसा लगा?'),
          options: [bi('amazed', 'आश्चर्य हुआ'), bi('let down', 'निराशा हुई'), bi('sad', 'वह उदास हो गई')],
          answer: 0,
          why: bi('She kept saying वाह! and अद्भुत!', 'वह बार-बार वाह! और अद्भुत! कहती रही।'),
        },
        {
          question: bi('Why had the अजंता colours not faded?', 'अजंता के रंग फीके क्यों नहीं पड़े?'),
          options: [bi('made from plants and flowers', 'पौधों-फूलों से बने थे'), bi('painted again every year', 'हर साल फिर से रंगे जाते'), bi('painted on special paper', 'खास कागज़ पर बने थे')],
          answer: 0,
          why: bi('Leaves, herbs and flowers gave lasting colour.', 'पत्तियों, जड़ी-बूटियों और फूलों से पक्के रंग बने।'),
        },
        {
          question: bi('Why did Nisha keep thinking of the art back home?', 'घर लौटकर भी निशा को कलाकृतियाँ क्यों याद आती रहीं?'),
          options: [bi('it was so beautiful', 'वे बहुत सुंदर थीं'), bi('the trip was long', 'यात्रा लंबी थी'), bi('she must go back', 'उसे फिर जाना था')],
          answer: 0,
          why: bi('Such fine art stays in the mind.', 'इतनी सुंदर कला मन में बस जाती है।'),
        },
        {
          question: bi('How did they get from संभाजीनगर to अजंता?', 'संभाजीनगर से अजंता वे कैसे गईं?'),
          options: [bi('by bus', 'बस से'), bi('by train', 'रेलगाड़ी से'), bi('on foot', 'पैदल')],
          answer: 0,
          why: bi('A bus, early in the morning.', 'सुबह-सुबह बस से।'),
          scene: picture(d => {
            ground(d);
            glyph(d, bus, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Which way do the अजंता caves face?', 'अजंता की गुफाओं का मुँह किस ओर है?'),
          options: [bi('east', 'पूरब'), bi('west', 'पश्चिम'), bi('north', 'उत्तर')],
          answer: 0,
          why: bi('So the morning sun shines on them.', 'इसलिए सुबह की धूप उन पर पड़ती है।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: our temples of art', 'सही या गलत: कलामंदिर'),
      intro: bi('Think about the story.', 'पाठ के बारे में सोचो।'),
      rounds: [
        { statement: bi(`अजंता has ${TRIP.caves} caves in a row.`, `अजंता में एक कतार में ${TRIP.caves} गुफाएँ हैं।`), isTrue: true, why: bi('Twenty-nine caves on one hillside.', 'एक पहाड़ी पर उनतीस गुफाएँ।') },
        { statement: bi('The caves were built with bricks.', 'गुफाएँ ईंटों से बनाई गई थीं।'), isTrue: false, why: bi('They were cut out of the hill.', 'वे पहाड़ काटकर बनी थीं।') },
        { statement: bi(`एलोरा is about ${TRIP.elloraKm} km from संभाजीनगर.`, `संभाजीनगर से एलोरा लगभग ${TRIP.elloraKm} कि.मी. है।`), isTrue: true, why: bi('चालीस किलोमीटर: a short bus ride.', 'चालीस किलोमीटर: बस से थोड़ी दूर।') },
        { statement: bi('The अजंता caves are about 200 years old.', 'अजंता की गुफाएँ लगभग 200 साल पुरानी हैं।'), isTrue: false, why: bi(`They are about ${TRIP.yearsOld} years old.`, `वे लगभग ${TRIP.yearsOld} साल पुरानी हैं।`) },
        { statement: bi('The कैलाश temple is carved from one rock.', 'कैलाश मंदिर एक ही चट्टान से बना है।'), isTrue: true, why: bi('Carved from the top downwards.', 'ऊपर से नीचे की ओर तराशा गया।') },
        { statement: bi('Every एलोरा statue is बौद्ध.', 'एलोरा की सब मूर्तियाँ बौद्ध हैं।'), isTrue: false, why: bi('Some are हिंदू and some जैन too.', 'कुछ हिंदू और कुछ जैन भी हैं।') },
      ],
    },
    {
      id: 'c5-hindi-ch11-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: MEANINGS.map(m => ({ left: hi(m.word), right: hi(m.meaning) })),
        },
        {
          prompt: bi('Match the joined word with its two parts.', 'जुड़े शब्द को उसके दो हिस्सों से मिलाओ।'),
          pairs: JOINED.map(j => ({ left: hi(j.word), right: hi(j.parts.join(' + ')) })),
        },
        {
          prompt: bi('Match the number with its Hindi word.', 'संख्या को उसके हिंदी नाम से मिलाओ।'),
          pairs: [21, 25, 29, 33, 38].map(n => ({ left: hi(String(n)), right: hi(numberWord(n)) })),
        },
        {
          prompt: bi('Match the phrase with its meaning.', 'वाक्यांश को उसके अर्थ से मिलाओ।'),
          pairs: WONDER.map(w => ({ left: hi(w.phrase), right: bi(w.en, w.hi) })),
        },
        {
          prompt: bi('Match the place with what is there.', 'जगह को वहाँ की चीज़ से मिलाओ।'),
          pairs: [
            { left: hi('अजंता'), right: bi('29 painted caves', '29 चित्रों वाली गुफाएँ') },
            { left: hi('एलोरा'), right: bi('about 30 cut temples', 'लगभग 30 तराशे मंदिर') },
            { left: hi('कैलाश मंदिर'), right: bi('one great rock', 'एक ही विशाल चट्टान') },
            { left: hi('संभाजीनगर'), right: bi('where the train stopped', 'जहाँ तक रेलगाड़ी गई') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch11-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('अजंता or एलोरा?', 'अजंता या एलोरा?'),
          bins: [hi('अजंता'), hi('एलोरा')],
          items: [
            { text: bi('29 caves in a row', 'कतार में 29 गुफाएँ'), bin: 0 },
            { text: bi('paintings of the Buddha', 'बुद्ध के चित्र'), bin: 0 },
            { text: bi('a pool below the caves', 'गुफाओं के नीचे कुंड'), bin: 0 },
            { text: bi('the कैलाश temple', 'कैलाश मंदिर'), bin: 1 },
            { text: bi('statues of three faiths', 'तीन धर्मों की मूर्तियाँ'), bin: 1 },
            { text: bi('about 30 temples', 'लगभग 30 मंदिर'), bin: 1 },
          ],
          why: bi('अजंता: painted caves. एलोरा: carved temples.', 'अजंता: चित्रों वाली गुफाएँ। एलोरा: तराशे गए मंदिर।'),
        },
        {
          prompt: bi('Is it a विशेषण (describing word)?', 'क्या यह विशेषण है?'),
          bins: [hi('विशेषण'), bi('not a विशेषण', 'विशेषण नहीं')],
          items: [
            ...['सुंदर', 'विशाल', 'सजीव', 'अद्भुत'].map(w => ({ text: hi(w), bin: 0 })),
            ...['गुफा', 'मंदिर', 'देखना', 'नदी'].map(w => ({ text: hi(w), bin: 1 })),
          ],
          why: bi('A विशेषण tells more about a noun: सुंदर चित्र.', 'विशेषण संज्ञा की विशेषता बताता है: सुंदर चित्र।'),
        },
        {
          prompt: bi('At a monument: harmful or caring?', 'स्मारक पर: नुकसान या देखभाल?'),
          bins: [bi('harms it', 'नुकसान'), bi('keeps it safe', 'देखभाल')],
          items: [
            ...CARE.harm.map(t => ({ text: t, bin: 0 })),
            ...CARE.keep.map(t => ({ text: t, bin: 1 })),
            { text: bi('litter in the bin', 'कचरा कूड़ेदान में'), bin: 1 },
          ],
          why: bi('Look, do not touch; keep it clean.', 'देखो, छुओ नहीं; साफ़ रखो।'),
        },
        {
          prompt: bi('21 to 29, or 30 to 40?', '21 से 29 या 30 से 40?'),
          bins: [bi('21 to 29', '21 से 29'), bi('30 to 40', '30 से 40')],
          items: [
            ...[22, 25, 28, 29].map(n => ({ text: hi(numberWord(n)), bin: 0 })),
            ...[30, 32, 36, 40].map(n => ({ text: hi(numberWord(n)), bin: 1 })),
          ],
          why: bi('उनतीस is 29: one less than तीस.', 'उनतीस यानी 29: तीस से एक कम।'),
        },
        {
          prompt: bi('Two words joined, or one word?', 'दो शब्दों का मेल या एक शब्द?'),
          bins: [bi('two joined', 'दो का मेल'), bi('one word', 'एक शब्द')],
          items: [
            ...JOINED.slice(0, 4).map(j => ({ text: hi(j.word), bin: 0 })),
            ...['नदी', 'गुफा', 'मौसी', 'चित्र'].map(w => ({ text: hi(w), bin: 1 })),
          ],
          why: bi('विश्रामगृह = विश्राम + गृह; नदी is just one word.', 'विश्रामगृह = विश्राम + गृह; नदी एक ही शब्द है।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Order the journey.', 'यात्रा क्रम से लगाओ।'),
          items: [bi('train to संभाजीनगर', 'रेल से संभाजीनगर'), bi('night in the rest house', 'विश्रामगृह में रात'), bi('bus to अजंता', 'बस से अजंता'), bi('back to संभाजीनगर', 'वापस संभाजीनगर'), bi('bus to एलोरा', 'बस से एलोरा')],
        },
        {
          prompt: bi('Order the day at अजंता.', 'अजंता का दिन क्रम से लगाओ।'),
          items: [bi('see the river and caves', 'नदी और गुफाएँ दिखीं'), bi('go inside a cave', 'गुफा के अंदर गईं'), bi('see the wall paintings', 'दीवारों के चित्र देखे'), bi('Nisha says वाह!', 'निशा बोली वाह!')],
        },
        {
          prompt: bi('Smallest first.', 'सबसे छोटी संख्या पहले।'),
          items: [21, 26, 29, 33, 40].map(n => hi(numberWord(n))),
        },
        {
          prompt: bi('Order the thank-you card.', 'धन्यवाद कार्ड क्रम से लगाओ।'),
          items: [hi('प्रिय मौसी जी,'), bi('thank you for the trip', 'यात्रा के लिए धन्यवाद'), bi('the caves were wonderful', 'गुफाएँ अद्भुत थीं'), hi('आपकी निशा')],
        },
        {
          prompt: bi('How paint was made from plants.', 'पौधों से रंग कैसे बना?'),
          items: [bi('collect leaves and flowers', 'पत्तियाँ-फूल इकट्ठे करो'), bi('boil and grind them', 'उबालकर पीसो'), bi('strain the mix', 'छान लो'), bi('paint with it', 'उससे चित्र बनाओ')],
        },
      ],
    },
    {
      id: 'c5-hindi-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'सही शब्द भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('अजंता में ___ गुफाएँ हैं। (29)', 'अजंता में ___ गुफाएँ हैं।'),
          options: [hi('उनतीस'), hi('तीस'), hi('चालीस')],
          answer: 0,
          why: bi('उनतीस is 29.', 'उनतीस यानी 29।'),
        },
        {
          sentence: bi('विश्राम + ___ = विश्रामगृह (a rest house)', 'विश्राम + ___ = विश्रामगृह'),
          options: [hi('गृह'), hi('मंदिर'), hi('गाड़ी')],
          answer: 0,
          why: bi('गृह means house.', 'गृह यानी घर।'),
        },
        {
          sentence: bi('दो हज़ार साल बाद भी रंग ___ थे। (unchanged)', 'दो हज़ार साल बाद भी रंग ___ थे।'),
          options: [hi('ज्यों के त्यों'), hi('फीके'), hi('गायब')],
          answer: 0,
          why: bi('ज्यों के त्यों: not changed at all.', 'ज्यों के त्यों यानी बिलकुल न बदले।'),
        },
        {
          sentence: bi('कैलाश मंदिर एक ही ___ से बना है। (one rock)', 'कैलाश मंदिर एक ही ___ से बना है।'),
          options: [hi('चट्टान'), hi('ईंट'), hi('लकड़ी')],
          answer: 0,
          why: bi('One rock, carved from the top.', 'एक चट्टान, ऊपर से तराशी गई।'),
        },
        {
          sentence: bi('गुफाओं का मुँह ___ की ओर है। (east)', 'गुफाओं का मुँह ___ की ओर है।'),
          options: [hi('पूरब'), hi('पश्चिम'), hi('दक्षिण')],
          answer: 0,
          why: bi('The morning sun lights them.', 'सुबह की धूप उन पर पड़ती है।'),
        },
        {
          sentence: bi('चित्र देखकर निशा ___ रह गई। (amazed)', 'चित्र देखकर निशा ___ रह गई।'),
          options: [hi('दंग'), hi('उदास'), hi('नाराज़')],
          answer: 0,
          why: bi('दंग रह जाना: stunned with wonder.', 'दंग रह जाना यानी हैरानी से ठिठक जाना।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch11-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What are these, cut into the hill?', 'पहाड़ी में ये क्या कटे हैं?'),
          options: [hi('गुफाएँ'), hi('घर'), hi('दुकानें')],
          answer: 0,
          why: bi('The अजंता caves, in a row.', 'अजंता की गुफाएँ, एक कतार में।'),
          scene: picture(d => {
            glyph(d, caves, { at: [160, 190], size: 80, standing: true });
          }),
        },
        {
          question: bi('Which famous temple is this?', 'यह कौन-सा प्रसिद्ध मंदिर है?'),
          options: [hi('कैलाश मंदिर'), hi('सूर्य मंदिर'), hi('मीनाक्षी मंदिर')],
          answer: 0,
          why: bi('The कैलाश temple at एलोरा, cut from one rock.', 'एलोरा का कैलाश मंदिर, एक चट्टान से बना।'),
          scene: picture(d => {
            ground(d);
            glyph(d, kailash, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('How did Nisha reach संभाजीनगर?', 'निशा संभाजीनगर कैसे पहुँची?'),
          options: [hi('रेलगाड़ी से'), hi('बस से'), hi('हवाई जहाज़ से')],
          answer: 0,
          why: bi('By train, with a reserved seat.', 'रेलगाड़ी से, आरक्षण करवाकर।'),
          scene: picture(d => {
            ground(d);
            glyph(d, train, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('In the paintings, what is a hand pose called?', 'चित्रों में हाथ की खास स्थिति को क्या कहते हैं?'),
          options: [hi('मुद्रा'), hi('झुर्री'), hi('कुंड')],
          answer: 0,
          why: bi('A मुद्रा is a hand gesture.', 'हाथ की स्थिति को मुद्रा कहते हैं।'),
          scene: picture(d => {
            glyph(d, palm, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('On this map, what does the top-right arrow show?', 'इस मानचित्र में ऊपर दाईं ओर का तीर क्या दिखाता है?'),
          options: [bi('north', 'उत्तर दिशा'), bi('the river', 'नदी'), bi('the caves', 'गुफाएँ')],
          answer: 0,
          why: bi('The arrow marks उत्तर (north).', 'तीर उत्तर दिशा बताता है।'),
          scene: picture(d => {
            ajantaMap(d);
          }),
        },
      ],
    },
  ],
};
