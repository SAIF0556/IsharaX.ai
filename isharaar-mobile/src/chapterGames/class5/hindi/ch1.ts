/**
 * Chapter games for Class 5 Hindi, chapter 1: The Sunbeam (किरन). Book: Veena, ehve101.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c5-hindi-ch1-`. Test: __tests__/chapterGames/class5/hindi/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { childInBed, deskLamp, earthLit, squirrel, wind } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { EVENING_WORDS, OPPOSITES, POEM_EVENTS, SYNONYMS, oppositeOf, synonymOf } from '@/lineart/lessons/class5/hindi/ch1';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 1,
  topicId: 'class5.hindi.1',
  games: [
    {
      id: 'c5-hindi-ch1-poem-quiz',
      kind: 'quiz',
      title: bi('The sunbeam', 'किरन'),
      intro: bi('Questions on the poem. Look at the picture and choose.', 'कविता पर सवाल। चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Where is the girl when Kiran comes?', 'किरन आई, तब लड़की कहाँ थी?'),
          options: [bi('in bed', 'बिस्तर में'), bi('in the garden', 'बगीचे में'), bi('at school', 'स्कूल में')],
          answer: 0,
          why: bi('She had not yet got out of bed.', 'वह अभी बिस्तर से निकली भी नहीं थी।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [250, 60], size: 20 });
            childInBed(d, [60, 190], 160);
          }),
        },
        {
          question: bi('What was the girl doing when Kiran came?', 'जब किरन आई, लड़की क्या कर रही थी?'),
          options: [bi('sleeping', 'सो रही थी'), bi('playing', 'खेल रही थी'), bi('writing', 'लिख रही थी')],
          answer: 0,
          why: bi('She was still asleep in bed.', 'वह अभी बिस्तर में सो रही थी।'),
        },
        {
          question: bi('What did the girl read late at night?', 'लड़की रात में देर तक क्या पढ़ती रही?'),
          options: [hi('परी कथाएँ'), bi('a letter', 'चिट्ठी'), bi('a newspaper', 'अखबार')],
          answer: 0,
          why: bi('She read fairy tales till she fell asleep.', 'वह सोने तक परी कथाएँ पढ़ती रही।'),
          scene: picture(d => {
            glyph(d, deskLamp, { at: [110, 130], size: 50 });
            thing(d, 'book', { at: [210, 150], size: 34 });
            thing(d, 'moon', { at: [250, 50], size: 18 });
          }),
        },
        {
          question: bi('Where does Kiran go at night?', 'रात में किरन कहाँ जाती है?'),
          options: [bi('to another world', 'दूसरी दुनिया में'), bi('to sleep in bed', 'बिस्तर में सोने'), bi('into the sea', 'समुद्र में')],
          answer: 0,
          why: bi('It is day there, on the far side of the earth.', 'धरती के उस पार तब दिन होता है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [60, 110], size: 26 });
            earthLit(d, [200, 110], 64, 'left');
          }),
        },
        {
          question: bi('When does Kiran come back here?', 'किरन यहाँ फिर कब लौटती है?'),
          options: [bi('when it is evening there', 'जब वहाँ शाम हो जाती है'), bi('when the girl calls', 'जब लड़की बुलाती है'), bi('when it rains', 'जब बारिश होती है')],
          answer: 0,
          why: bi('Evening there means morning here.', 'वहाँ शाम होती है, तो यहाँ सुबह हो जाती है।'),
        },
        {
          question: bi('In the poem, which word tells us the girl was left alone?', 'कविता का कौन-सा शब्द बताता है कि लड़की अकेली रह गई?'),
          options: [hi('अकेली'), hi('सखी'), hi('जल्दी')],
          answer: 0,
          why: bi('अकेली means with nobody else.', 'अकेली यानी जिसके साथ कोई न हो।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: the sunbeam', 'सही या गलत: किरन'),
      intro: bi('Think about the poem and the chapter.', 'कविता और पाठ के बारे में सोचो।'),
      rounds: [
        { statement: bi('Kiran played with the girl until evening.', 'किरन शाम तक लड़की के साथ खेली।'), isTrue: true, why: bi('They played in the sunlight all day.', 'वे दिन भर धूप में खेले।') },
        { statement: bi('Kiran sleeps all night long.', 'किरन पूरी रात सोती है।'), isTrue: false, why: bi('She never sleeps: she goes to wake other children.', 'वह सोती ही नहीं, दूसरे बच्चों को जगाने जाती है।') },
        { statement: bi('The girl slept late because she was reading.', 'लड़की पढ़ते-पढ़ते देर से सोई।'), isTrue: true, why: bi('She read fairy tales for a long time.', 'वह बहुत देर तक परी कथाएँ पढ़ती रही।') },
        { statement: bi('The earth is flat like a plate.', 'धरती थाली जैसी चपटी है।'), isTrue: false, why: bi('The earth is round like a ball.', 'धरती गेंद की तरह गोल है।') },
        { statement: bi('The side of the earth facing the sun has day.', 'धरती के जिस भाग पर धूप पड़ती है, वहाँ दिन होता है।'), isTrue: true, why: bi('The other, dark side has night.', 'दूसरे, अँधेरे भाग में रात होती है।') },
        { statement: bi('In the reading, Bua bought the squirrel at a shop.', 'पढ़ने वाले पाठ में बुआ ने गिलहरी दुकान से खरीदी।'), isTrue: false, why: bi('The tree brought it; nobody bought it.', 'पेड़ के कारण वह खुद आई, किसी ने नहीं खरीदी।') },
      ],
    },
    {
      id: 'c5-hindi-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match each word with a word of the same meaning.', 'हर शब्द को उसके समानार्थी शब्द से मिलाओ।'),
          pairs: SYNONYMS.map(s => ({ left: hi(s.word), right: hi(s.same[0]) })),
        },
        {
          prompt: bi('Match the same pairs again, with the other word.', 'फिर से मिलाओ, इस बार दूसरे समानार्थी शब्द से।'),
          pairs: SYNONYMS.map(s => ({ left: hi(s.word), right: hi(s.same[1]) })),
        },
        {
          prompt: bi('These words did not fit. Match each one with its meaning.', 'ये शब्द मेल नहीं खाते थे। हर एक को उसके अर्थ से मिलाओ।'),
          pairs: SYNONYMS.map(s => ({ left: hi(s.odd), right: s.oddMeaning })),
        },
        {
          prompt: bi('Match each word with its opposite.', 'हर शब्द को उसके विपरीत शब्द से मिलाओ।'),
          pairs: OPPOSITES.slice(0, 5).map(([a, z]) => ({ left: hi(a), right: hi(z) })),
        },
        {
          prompt: bi('Match what nature gives with where it comes from.', 'प्रकृति की देन को उसके स्रोत से मिलाओ।'),
          pairs: [
            { left: hi('प्रकाश'), right: bi('the sun', 'सूरज') },
            { left: hi('फल'), right: bi('a tree', 'पेड़') },
            { left: hi('पानी'), right: bi('a river', 'नदी') },
            { left: hi('शहद'), right: bi('bees', 'मधुमक्खियाँ') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch1-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it mean the same as फूल?', 'क्या इसका अर्थ फूल जैसा है?'),
          bins: [bi('same meaning', 'समान अर्थ'), bi('not the same', 'अलग अर्थ')],
          items: [
            { text: hi('कुसुम'), bin: 0 },
            { text: hi('सुमन'), bin: 0 },
            { text: hi('सरिता'), bin: 1 },
            { text: hi('पवन'), bin: 1 },
            { text: hi('अंबर'), bin: 1 },
          ],
          why: bi('कुसुम and सुमन mean a flower. सरिता is a river.', 'कुसुम और सुमन फूल को कहते हैं। सरिता नदी को।'),
        },
        {
          prompt: bi('Sky or air?', 'आकाश या हवा?'),
          bins: [bi('the sky', 'आकाश'), bi('air', 'हवा')],
          items: [
            { text: hi('नभ'), bin: 0 },
            { text: hi('अंबर'), bin: 0 },
            { text: hi('व्योम'), bin: 0 },
            { text: hi('वायु'), bin: 1 },
            { text: hi('पवन'), bin: 1 },
          ],
          why: bi('व्योम is another word for the sky, not the air.', 'व्योम भी आकाश को कहते हैं, हवा को नहीं।'),
        },
        {
          prompt: bi('Another word for शाम, or not?', 'शाम का समानार्थी है या नहीं?'),
          bins: [bi('means evening', 'शाम'), bi('does not', 'शाम नहीं')],
          items: [
            ...EVENING_WORDS.map(w => ({ text: hi(w), bin: 0 })),
            { text: hi('सुबह'), bin: 1 },
            { text: hi('दोपहर'), bin: 1 },
          ],
          why: bi('संध्या, साँझ and सायं all mean evening.', 'संध्या, साँझ और सायं का अर्थ शाम है।'),
        },
        {
          prompt: bi('Do you see it by day or at night?', 'यह दिन में दिखता है या रात में?'),
          bins: [bi('by day', 'दिन में'), bi('at night', 'रात में')],
          items: [
            { text: hi('सूरज'), bin: 0 },
            { text: hi('किरन'), bin: 0 },
            { text: hi('धूप'), bin: 0 },
            { text: hi('चाँद'), bin: 1 },
            { text: hi('तारे'), bin: 1 },
          ],
          why: bi('Sunlight comes by day; the moon and stars shine at night.', 'धूप दिन में आती है; चाँद-तारे रात में चमकते हैं।'),
        },
        {
          prompt: bi('Is it good for nature, or bad?', 'यह प्रकृति के लिए अच्छा है या बुरा?'),
          bins: [bi('good', 'अच्छा'), bi('bad', 'बुरा')],
          items: [
            { text: bi('plant a tree', 'पेड़ लगाना'), bin: 0 },
            { text: bi('turn off the tap', 'नल बंद करना'), bin: 0 },
            { text: bi('feed the birds', 'पक्षियों को दाना देना'), bin: 0 },
            { text: bi('cut a tree', 'पेड़ काटना'), bin: 1 },
            { text: bi('throw litter in a river', 'नदी में कचरा फेंकना'), bin: 1 },
          ],
          why: bi('We should look after nature, as it looks after us.', 'प्रकृति हमारा ध्यान रखती है, हमें भी उसका रखना चाहिए।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch1-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first, then next, in the poem?', 'कविता में पहले क्या हुआ, फिर क्या?'),
          items: POEM_EVENTS,
          why: bi('Play, evening, a late night, then an early morning.', 'खेल, शाम, देर रात, फिर सुबह-सुबह।'),
        },
        {
          prompt: bi('Put the times of the day in order.', 'दिन के समय क्रम से लगाओ।'),
          items: [hi('सुबह'), hi('दोपहर'), hi('शाम'), hi('रात')],
          why: bi('The day starts in the morning and ends at night.', 'दिन सुबह से शुरू होकर रात को खत्म होता है।'),
        },
        {
          prompt: bi('Order Kiran’s trip, starting at night here.', 'किरन की यात्रा क्रम से लगाओ। शुरू: यहाँ रात।'),
          items: [
            bi('The girl falls asleep', 'लड़की सो जाती है'),
            bi('Kiran goes to the other world', 'किरन दूसरी दुनिया में जाती है'),
            bi('She wakes children there', 'वहाँ बच्चों को जगाती है'),
            bi('Evening falls there', 'वहाँ शाम हो जाती है'),
            bi('Kiran comes back here', 'किरन यहाँ लौट आती है'),
          ],
          why: bi('Kiran goes round and round, from world to world.', 'किरन एक दुनिया से दूसरी में आती-जाती रहती है।'),
        },
        {
          prompt: bi('Tell the story of the tree in order.', 'पेड़ वाली कहानी क्रम से लगाओ।'),
          items: [
            bi('A boy sees a squirrel', 'लड़का गिलहरी देखता है'),
            bi('He asks where Bua bought it', 'वह पूछता है, कहाँ से खरीदी'),
            bi('Bua says the tree brought it', 'बुआ कहती हैं, पेड़ से आई'),
            bi('Grow a tree at home', 'घर में पेड़ उगाओ'),
          ],
          why: bi('A question first, then Bua’s answer and her advice.', 'पहले सवाल, फिर बुआ का जवाब और उनकी सलाह।'),
        },
        {
          prompt: bi('Make a sentence: put the words in order.', 'शब्दों को क्रम से लगाकर वाक्य बनाओ।'),
          items: [hi('किरन'), hi('सुबह'), hi('जल्दी'), hi('आई।')],
          why: bi('Who, when, how, and the doing word at the end.', 'कौन, कब, कैसे, और अंत में काम वाला शब्द।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the opposite', 'विपरीत शब्द भरो'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('मैं आज खेलूँगा, तुम ___ खेलना। (आज ↔ ?)', 'मैं आज खेलूँगा, तुम ___ खेलना।'),
          options: [hi(oppositeOf('आज')), hi('अभी'), hi('रोज़')],
          answer: 0,
          why: bi('The opposite of आज (today) is कल.', 'आज का विपरीत कल है।'),
        },
        {
          sentence: bi('मैं आई, तब तक वह चली ___ थी। (आना ↔ ?)', 'मैं आई, तब तक वह चली ___ थी।'),
          options: [hi('गई'), hi('आई'), hi('खेली')],
          answer: 0,
          why: bi('आई (came) and गई (went) are opposites.', 'आई और गई एक-दूसरे के विपरीत हैं।'),
        },
        {
          sentence: bi('सूरज ___ निकलता है और शाम को ढलता है।', 'सूरज ___ निकलता है और शाम को ढलता है।'),
          options: [hi(oppositeOf('शाम')), hi('रात को'), hi('दोपहर')],
          answer: 0,
          why: bi('The sun rises in the morning: सुबह is the opposite of शाम.', 'सूरज सुबह निकलता है। सुबह शाम का विपरीत है।'),
        },
        {
          sentence: bi('रात को ___ और सुबह जागना अच्छा है।', 'रात को ___ और सुबह जागना अच्छा है।'),
          options: [hi(oppositeOf('जागना')), hi('खाना'), hi('खेलना')],
          answer: 0,
          why: bi('सोना (to sleep) is the opposite of जागना.', 'सोना जागना का विपरीत है।'),
        },
        {
          sentence: bi('किरन आज ___ आई, पर लड़की देर से उठी।', 'किरन आज ___ आई, पर लड़की देर से उठी।'),
          options: [hi(oppositeOf('देर')), hi('धीरे'), hi('रात')],
          answer: 0,
          why: bi('जल्दी (early) is the opposite of देर (late).', 'जल्दी देर का विपरीत है।'),
        },
        {
          sentence: bi('पेड़ का एक समानार्थी शब्द ___ है।', 'पेड़ का एक समानार्थी शब्द ___ है।'),
          options: [hi(synonymOf('पेड़').same[0]), hi('विशाल'), hi('पवन')],
          answer: 0,
          why: bi('वृक्ष also means a tree.', 'वृक्ष भी पेड़ को कहते हैं।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch1-picture-quiz',
      kind: 'quiz',
      title: bi('Name the picture', 'चित्र पहचानो'),
      intro: bi('Look at the picture. Choose its Hindi word.', 'चित्र देखो। उसका सही शब्द चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('बादल'), hi('चाँद'), hi('पत्ता')],
          answer: 0,
          why: bi('A बादल floats in the sky and brings rain.', 'बादल आसमान में तैरता है और बारिश लाता है।'),
          scene: picture(d => {
            thing(d, 'cloud', { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('तितली'), hi('चिड़िया'), hi('गिलहरी')],
          answer: 0,
          why: bi('A तितली has big wings and flies from flower to flower.', 'तितली के बड़े पंख होते हैं। वह फूल-फूल पर उड़ती है।'),
          scene: picture(d => {
            animal(d, 'butterfly', { at: [160, 150], scale: 2 });
          }),
        },
        {
          question: bi('Which animal is on the tree?', 'पेड़ पर कौन-सा जीव है?'),
          options: [hi('गिलहरी'), hi('बिल्ली'), hi('तोता')],
          answer: 0,
          why: bi('It has a big bushy tail: a squirrel.', 'इसकी झबरी पूँछ है: यह गिलहरी है।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [160, 200], size: 80 });
            glyph(d, squirrel, { at: [196, 150], size: 30, start: 0.4 });
          }),
        },
        {
          question: bi('Which word means this?', 'यह चित्र किस शब्द का है?'),
          options: [hi('पवन'), hi('सरिता'), hi('कुसुम')],
          answer: 0,
          why: bi('पवन means the wind, the moving air.', 'पवन का अर्थ हवा है।'),
          scene: picture(d => {
            glyph(d, wind, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('Which half of this earth has night?', 'इस धरती के किस आधे भाग में रात है?'),
          options: [bi('the right half', 'दायाँ आधा भाग'), bi('the left half', 'बायाँ आधा भाग')],
          answer: 0,
          why: bi('The light comes from the left, so the right half is dark.', 'रोशनी बाईं ओर से आ रही है, इसलिए दायाँ भाग अँधेरा है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [56, 110], size: 26 });
            earthLit(d, [200, 110], 66, 'left');
          }),
        },
      ],
    },
  ],
};
