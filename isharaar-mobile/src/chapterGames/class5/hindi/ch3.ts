/**
 * Chapter games for Class 5 Hindi, chapter 3: The Moon’s Kurta (चाँद का कुरता). Book: Veena, ehve103.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c5-hindi-ch3-`. Test: __tests__/chapterGames/class5/hindi/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { gloves, hand, kurta, lotus, moonPhase, socks, sweater, tape, umbrella, woolCap } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { BHAR, CLOTHES, COLD_WORDS, FINGERS, FULL_MOON, NEW_MOON, NOT_COLD, SENTENCE, TWICE, doubled } from '@/lineart/lessons/class5/hindi/ch3';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 3,
  topicId: 'class5.hindi.3',
  games: [
    {
      id: 'c5-hindi-ch3-poem-quiz',
      kind: 'quiz',
      title: bi('The moon’s kurta', 'चाँद का कुरता'),
      intro: bi('Questions on the poem. Look at the picture and choose.', 'कविता पर सवाल। चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Whom did the moon ask for a kurta?', 'चाँद ने कुरता किससे माँगा?'),
          options: [bi('his mother', 'अपनी माँ से'), bi('the sun', 'सूरज से'), bi('a tailor', 'दर्ज़ी से')],
          answer: 0,
          why: bi('The poem is a talk between the moon and his mother.', 'कविता चाँद और उसकी माँ की बातचीत है।'),
        },
        {
          question: bi('Why did the moon want a thick kurta?', 'चाँद को मोटा कुरता क्यों चाहिए था?'),
          options: [bi('to look smart', 'सुंदर दिखने के लिए'), bi('he felt cold at night', 'उसे रात में ठंड लगती थी'), bi('his old one tore', 'पुराना फट गया था')],
          answer: 1,
          why: bi('The cold wind blew all night as he travelled.', 'यात्रा में रात भर ठंडी हवा चलती थी।'),
        },
        {
          question: bi('If a new kurta could not be made, what else would do?', 'नया कुरता न बने, तो चाँद ने और क्या माँगा?'),
          options: [bi('a blanket', 'कंबल'), bi('a cap', 'टोपी'), bi('a kurta on hire', 'भाड़े का कुरता')],
          answer: 2,
          why: bi('He said even a hired kurta would be fine.', 'उसने कहा, भाड़े का कुरता भी चलेगा।'),
          scene: picture(d => {
            glyph(d, kurta, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('What worried the mother?', 'माँ को किस बात की चिंता थी?'),
          options: [bi('the moon’s size keeps changing', 'चाँद का आकार बदलता रहता है'), bi('there is no cloth', 'कपड़ा नहीं है'), bi('the moon is naughty', 'चाँद शरारती है')],
          answer: 0,
          why: bi('A kurta of one size would not fit him the next day.', 'एक नाप का कुरता अगले दिन ठीक नहीं आएगा।'),
          scene: picture(d => {
            [0.1, 0.25, 0.5].forEach((f, i) => moonPhase(d, [80 + i * 80, 110], 30, f, { at: i * 0.4 }));
          }),
        },
        {
          question: bi('What does the mother need to sew a kurta?', 'कुरता सिलवाने के लिए माँ को क्या चाहिए?'),
          options: [bi('a needle only', 'सिर्फ़ सुई'), bi('the moon’s measurements', 'चाँद का नाप'), bi('a lamp', 'दीया')],
          answer: 1,
          why: bi('A tailor needs the size of the body first.', 'दर्ज़ी को पहले शरीर का नाप चाहिए।'),
          scene: picture(d => {
            glyph(d, tape, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('On which night is the moon not seen at all?', 'किस रात चाँद बिल्कुल नहीं दिखता?'),
          options: [hi(FULL_MOON), hi(NEW_MOON), hi('ग्रहण')],
          answer: 1,
          why: bi(`On ${NEW_MOON} the lit side of the moon faces away from us.`, `${NEW_MOON} को चाँद का रोशन भाग हमारी ओर नहीं होता।`),
        },
      ],
    },
    {
      id: 'c5-hindi-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: the poem', 'सही या गलत: कविता'),
      intro: bi('Think about the poem and the sky.', 'कविता और आकाश के बारे में सोचो।'),
      rounds: [
        { statement: bi('The moon travels across the sky at night.', 'चाँद रात में आसमान की यात्रा करता है।'), isTrue: true, why: bi('The poem says he shivers on his night trip.', 'कविता कहती है कि वह रात की यात्रा में काँपता है।') },
        { statement: bi('The moon asked for a cotton kurta.', 'चाँद ने सूती कुरता माँगा।'), isTrue: false, why: bi('He wanted a thick woollen one for the cold.', 'ठंड के लिए उसे ऊन का मोटा कुरता चाहिए था।') },
        { statement: bi('The mother says the moon is never the same size.', 'माँ कहती है कि चाँद कभी एक नाप का नहीं रहता।'), isTrue: true, why: bi('Some days he is thin, some days round.', 'किसी दिन वह पतला, किसी दिन गोल होता है।') },
        { statement: bi(`On ${FULL_MOON} we see the whole round moon.`, `${FULL_MOON} को हमें पूरा गोल चाँद दिखता है।`), isTrue: true, why: bi('The whole lit side faces us that night.', 'उस रात पूरा रोशन भाग हमारी ओर होता है।') },
        { statement: bi('The moon really grows and shrinks.', 'चाँद सच में बढ़ता और घटता है।'), isTrue: false, why: bi('Only the part of the lit half we can see changes.', 'बस रोशन भाग का दिखने वाला हिस्सा बदलता है।') },
        { statement: bi('The mother got the kurta made at last.', 'आखिर में माँ ने कुरता सिलवा दिया।'), isTrue: false, why: bi('She asks on which day to measure him; no kurta is made.', 'वह पूछती है कि नाप किस दिन लें; कुरता नहीं बनता।') },
      ],
    },
    {
      id: 'c5-hindi-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match each phrase with what it means.', 'हर वाक्यांश को उसके अर्थ से मिलाओ।'),
          pairs: BHAR.map(p => ({ left: hi(p.phrase), right: bi(p.en, p.hi) })),
        },
        {
          prompt: bi('Match the word with the word said twice.', 'शब्द को उसके दोहराए रूप से मिलाओ।'),
          pairs: TWICE.map(t => ({ left: hi(t.once), right: hi(t.twice) })),
        },
        {
          prompt: bi('Match each word of the sentence with its kind.', 'वाक्य के हर शब्द को उसके भेद से मिलाओ।'),
          pairs: SENTENCE.map(s => ({ left: hi(s.word), right: hi(s.kind) })),
        },
        {
          prompt: bi('Match the season with what to wear.', 'मौसम को उसके कपड़े से मिलाओ।'),
          pairs: [
            { left: bi('winter', 'सर्दी'), right: hi('स्वेटर') },
            { left: bi('rain', 'बारिश'), right: hi('छाता') },
            { left: bi('summer', 'गरमी'), right: hi('सूती कपड़े') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('झिंगोला'), right: bi('a loose kurta', 'ढीला कुरता') },
            { left: hi('ठिठुरना'), right: bi('to shiver with cold', 'ठंड से काँपना') },
            { left: hi('भाड़ा'), right: bi('rent paid for a while', 'किराया') },
            { left: hi('नाप'), right: bi('the size of a body', 'शरीर का माप') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch3-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does the phrase tell us about the cold?', 'क्या यह बात ठंड के बारे में है?'),
          bins: [bi('about the cold', 'ठंड की बात'), bi('not about the cold', 'ठंड की नहीं')],
          items: [
            ...COLD_WORDS.map(w => ({ text: hi(w), bin: 0 })),
            { text: hi(NOT_COLD), bin: 1 },
            { text: hi('अंगुल-भर चौड़ा'), bin: 1 },
          ],
          why: bi('Wool, a whistling wind and shivering all speak of cold.', 'ऊन, सन-सन हवा और ठिठुरना, सब ठंड की बातें हैं।'),
        },
        {
          prompt: bi('For the cold or for the rain?', 'सर्दी के लिए या बारिश के लिए?'),
          bins: [bi('cold', 'सर्दी'), bi('rain', 'बारिश')],
          items: [...CLOTHES.winter.map(w => ({ text: hi(w), bin: 0 })), ...CLOTHES.rain.map(w => ({ text: hi(w), bin: 1 }))],
          why: bi('Wool keeps us warm; an umbrella and raincoat keep us dry.', 'ऊनी कपड़े गरम रखते हैं; छाता और बरसाती सूखा रखते हैं।'),
        },
        {
          prompt: bi('A naming word (संज्ञा) or an action word (क्रिया)?', 'संज्ञा या क्रिया?'),
          bins: [hi('संज्ञा'), hi('क्रिया')],
          items: [
            { text: hi('चाँद'), bin: 0 },
            { text: hi('माँ'), bin: 0 },
            { text: hi('कुरता'), bin: 0 },
            { text: hi('बोला'), bin: 1 },
            { text: hi('सिलवाना'), bin: 1 },
            { text: hi('चलती'), bin: 1 },
          ],
          why: bi('A संज्ञा names someone or something; a क्रिया tells what is done.', 'संज्ञा किसी का नाम बताती है; क्रिया बताती है कि क्या किया।'),
        },
        {
          prompt: bi('Said once, or said twice?', 'एक बार कहा या दो बार?'),
          bins: [bi('once', 'एक बार'), bi('twice', 'दो बार')],
          items: [
            { text: hi('जल्दी'), bin: 0 },
            { text: hi('धीरे'), bin: 0 },
            { text: hi('ठिठुरकर'), bin: 0 },
            { text: hi(doubled('जल्दी')), bin: 1 },
            { text: hi(doubled('धीरे')), bin: 1 },
            { text: hi('ठिठुर-ठिठुरकर'), bin: 1 },
          ],
          why: bi('A word said twice is joined with a small line (-).', 'दो बार कहे शब्द के बीच छोटी रेखा (-) लगती है।'),
        },
        {
          prompt: bi('Is the moon growing or shrinking?', 'चाँद बढ़ रहा है या घट रहा है?'),
          bins: [bi('growing', 'बढ़ता चाँद'), bi('shrinking', 'घटता चाँद')],
          items: [
            { text: bi(`just after ${NEW_MOON}`, `${NEW_MOON} के ठीक बाद`), bin: 0 },
            { text: bi(`a few nights before ${FULL_MOON}`, `${FULL_MOON} से कुछ रात पहले`), bin: 0 },
            { text: bi('from a thin line to half', 'पतली रेखा से आधा'), bin: 0 },
            { text: bi(`just after ${FULL_MOON}`, `${FULL_MOON} के ठीक बाद`), bin: 1 },
            { text: bi('from half to a thin line', 'आधे से पतली रेखा'), bin: 1 },
            { text: bi(`a few nights before ${NEW_MOON}`, `${NEW_MOON} से कुछ रात पहले`), bin: 1 },
          ],
          why: bi(`The moon grows up to ${FULL_MOON}, then shrinks down to ${NEW_MOON}.`, `चाँद ${FULL_MOON} तक बढ़ता है, फिर ${NEW_MOON} तक घटता है।`),
        },
      ],
    },
    {
      id: 'c5-hindi-ch3-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('How does the poem go?', 'कविता में पहले क्या, फिर क्या?'),
          items: [
            bi('the moon asks for a woollen kurta', 'चाँद ऊनी कुरता माँगता है'),
            bi('he says he shivers at night', 'वह कहता है कि रात में काँपता है'),
            bi('he says a hired one will do', 'वह कहता है, भाड़े का भी चलेगा'),
            bi('mother says his size keeps changing', 'माँ कहती है, उसका नाप बदलता है'),
            bi('mother asks which day to measure', 'माँ पूछती है, नाप किस दिन लें'),
          ],
          why: bi('First the wish, then the reason, then mother’s problem.', 'पहले माँग, फिर कारण, फिर माँ की मुश्किल।'),
        },
        {
          prompt: bi('Order the moon from no moon to full moon.', 'चाँद को अमावस्या से पूर्णिमा तक क्रम से लगाओ।'),
          items: [hi(NEW_MOON), bi('a thin line', 'पतली रेखा'), bi('half a moon', 'आधा चाँद'), bi('nearly round', 'लगभग गोल'), hi(FULL_MOON)],
          why: bi('Each night a little more of the lit half shows.', 'हर रात रोशन भाग थोड़ा ज़्यादा दिखता है।'),
        },
        {
          prompt: bi('Order the moon’s day of shopping.', 'चाँद की खरीदारी क्रम से लगाओ।'),
          items: [
            bi('asks the shopkeeper for cloth', 'दुकानदार से कपड़ा माँगता है'),
            bi('cannot say how many metres', 'मीटर नहीं बता पाता'),
            bi('goes to the tailor', 'दर्ज़ी के पास जाता है'),
            bi('the tailor offers a kurta each day', 'दर्ज़ी हर दिन कुरता सिलने को कहता है'),
          ],
          why: bi('Cloth first, then the tailor.', 'पहले कपड़ा, फिर दर्ज़ी।'),
        },
        {
          prompt: bi('Order the morning in the poem जागो प्यारे.', '‘जागो प्यारे’ की सुबह को क्रम से लगाओ।'),
          items: [
            bi('mother calls the child', 'माँ बच्चे को पुकारती है'),
            bi('she says water is ready', 'वह कहती है, पानी रखा है'),
            bi('she tells of lotuses and the sun', 'वह कमल और सूरज की बात बताती है'),
            bi('she says do not waste the morning', 'वह कहती है, सुबह मत गँवाओ'),
          ],
          why: bi('She calls, gets the water ready, shows the morning, then urges.', 'पुकारना, पानी रखना, सुबह दिखाना, फिर समझाना।'),
        },
        {
          prompt: bi('Make a sentence: put the words in order.', 'शब्दों को क्रम से लगाकर वाक्य बनाओ।'),
          items: SENTENCE.map(s => hi(s.word)),
          why: bi('मुझे, then the describing word, the thing, and the action last.', 'मुझे, फिर विशेषण, फिर संज्ञा, और अंत में क्रिया।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('ठंडी हवा रात ___ चलती रही।', 'ठंडी हवा रात ___ चलती रही।'),
          options: [hi('भर'), hi('को'), hi('से')],
          answer: 0,
          why: bi('रात भर means all night long.', 'रात भर यानी पूरी रात।'),
        },
        {
          sentence: bi('प्यास लगी है, एक गिलास ___ पानी दो।', 'प्यास लगी है, एक गिलास ___ पानी दो।'),
          options: [hi('में'), hi('भर'), hi('पर')],
          answer: 1,
          why: bi('गिलास भर पानी is a glass full of water.', 'गिलास भर पानी यानी पूरा भरा गिलास।'),
        },
        {
          sentence: bi('बस छूट जाएगी, ___ चलो!', 'बस छूट जाएगी, ___ चलो!'),
          options: [hi('धीरे-धीरे'), hi('कल'), hi('जल्दी-जल्दी')],
          answer: 2,
          why: bi('To catch the bus we must hurry.', 'बस पकड़ने के लिए जल्दी करनी होगी।'),
        },
        {
          sentence: bi('“मुझे मोटा झिंगोला दो” में ___ विशेषण है।', '“मुझे मोटा झिंगोला दो” में ___ विशेषण है।'),
          options: [hi('मोटा'), hi('दो'), hi('मुझे')],
          answer: 0,
          why: bi('मोटा tells what the kurta is like.', 'मोटा बताता है कि झिंगोला कैसा है।'),
        },
        {
          sentence: bi('बारिश में भीगने से बचने के लिए ___ लो।', 'बारिश में भीगने से बचने के लिए ___ लो।'),
          options: [hi('स्वेटर'), hi('छाता'), hi('दस्ताने')],
          answer: 1,
          why: bi('An umbrella keeps the rain off.', 'छाता बारिश से बचाता है।'),
        },
        {
          sentence: bi('पूरे गोल चाँद वाली रात को ___ कहते हैं।', 'पूरे गोल चाँद वाली रात को ___ कहते हैं।'),
          options: [hi(NEW_MOON), hi('ग्रहण'), hi(FULL_MOON)],
          answer: 2,
          why: bi(`${FULL_MOON} is the night of the full moon.`, `${FULL_MOON} पूरे चाँद की रात है।`),
        },
      ],
    },
    {
      id: 'c5-hindi-ch3-picture-quiz',
      kind: 'quiz',
      title: bi('Look and choose', 'देखो और चुनो'),
      intro: bi('Look at the picture. Choose the right word.', 'चित्र देखो। सही शब्द चुनो।'),
      rounds: [
        {
          question: bi('What is this called?', 'इसे क्या कहते हैं?'),
          options: [hi('दस्ताने'), hi('मोज़े'), hi('टोपी')],
          answer: 0,
          why: bi('Gloves keep the hands warm.', 'दस्ताने हाथों को गरम रखते हैं।'),
          scene: picture(d => {
            glyph(d, gloves, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What is this called?', 'इसे क्या कहते हैं?'),
          options: [hi('स्वेटर'), hi('छाता'), hi('मोज़े')],
          answer: 2,
          why: bi('Socks keep the feet warm.', 'मोज़े पैरों को गरम रखते हैं।'),
          scene: picture(d => {
            glyph(d, socks, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('In which season do we need this?', 'यह किस मौसम में चाहिए?'),
          options: [bi('winter', 'सर्दी'), bi('rain', 'बारिश'), bi('summer', 'गरमी')],
          answer: 1,
          why: bi('An umbrella keeps us dry in the rain.', 'छाता बारिश में हमें सूखा रखता है।'),
          scene: picture(d => {
            glyph(d, umbrella, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which of these is woollen?', 'इनमें से ऊनी क्या है?'),
          options: [hi('स्वेटर'), hi('छाता'), hi('कमल')],
          answer: 0,
          why: bi('A sweater is knitted from wool.', 'स्वेटर ऊन से बुना जाता है।'),
          scene: picture(d => {
            glyph(d, sweater, { at: [110, 120], size: 46 });
            glyph(d, woolCap, { at: [220, 120], size: 40, start: 0.4 });
          }),
        },
        {
          question: bi('How does the moon look tonight?', 'आज रात चाँद कैसा दिख रहा है?'),
          options: [bi('half', 'आधा'), bi('full', 'पूरा'), bi('not seen', 'दिखता ही नहीं')],
          answer: 0,
          why: bi('We see half of the moon’s face lit.', 'हमें चाँद का आधा भाग रोशन दिखता है।'),
          scene: picture(d => {
            d.rect([60, 30], [260, 210], { role: 'grid', fill: 'ink', fillOpacity: 0.1, stroke: 1.5 });
            moonPhase(d, [160, 120], 56, 0.25);
          }),
        },
        {
          question: bi('Which flower opens in the morning in the poem जागो प्यारे?', '‘जागो प्यारे’ में सुबह कौन-सा फूल खिलता है?'),
          options: [hi('गुलाब'), hi('कमल'), hi('गेंदा')],
          answer: 1,
          why: bi('The mother says the lotuses have opened.', 'माँ कहती है कि कमल खिल गए हैं।'),
          scene: picture(d => {
            glyph(d, lotus, { at: [160, 140], size: 70 });
            thing(d, 'sun', { at: [270, 50], size: 22, start: 0.5 });
          }),
        },
        {
          question: bi('How many fingers do these two hands have?', 'इन दो हाथों में कितनी उँगलियाँ हैं?'),
          options: [bi('5', '5'), bi('8', '8'), bi(String(FINGERS), String(FINGERS))],
          answer: 2,
          why: bi('Five on each hand: 5 + 5 = 10.', 'हर हाथ में पाँच: 5 + 5 = 10।'),
          scene: picture(d => {
            glyph(d, hand, { at: [110, 120], size: 56 });
            glyph(d, hand, { at: [210, 120], size: 56, start: 0.4 });
          }),
        },
      ],
    },
  ],
};
