/**
 * Chapter games for Class 4 Hindi, chapter 7: The Fake Diamonds (नकली हीरे). Book: Veena, dhve107.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch7-`. Test: __tests__/chapterGames/class4/hindi/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { brokenDiamond, crown, diamond, dustCloud, magnifier, throne } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { MEANINGS, POLITE, REPEATS, STORY_STEPS } from '@/lineart/lessons/class4/hindi/ch7';

const REPEAT_HI = ['एक के बाद एक', 'आराम से', 'एक संग', 'कई बार', 'अलग-अलग'] as const;

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 7,
  topicId: 'class4.hindi.7',
  games: [
    {
      id: 'c4-hindi-ch7-story-quiz',
      kind: 'quiz',
      title: bi('The fake diamonds', 'नकली हीरे'),
      intro: bi('Questions on the picture story.', 'चित्रकथा पर सवाल।'),
      rounds: [
        {
          question: bi('What did the king ask his courtiers?', 'राजा ने दरबारियों से क्या पूछा?'),
          options: [bi('Am I wise and honest?', 'क्या मैं बुद्धिमान और ईमानदार हूँ?'), bi('Where are the diamonds?', 'हीरे कहाँ हैं?'), bi('Who is the best cook?', 'सबसे अच्छा रसोइया कौन है?')],
          answer: 0,
          why: bi('He wanted to test their answers.', 'वह उनके उत्तर परखना चाहता था।'),
          scene: picture(d => {
            ground(d);
            glyph(d, throne, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('Who checked the diamonds?', 'हीरों की जाँच किसने की?'),
          options: [bi('the king’s son', 'राजा का बेटा'), bi('a jeweller', 'एक जौहरी'), bi('the young courtier', 'नौजवान दरबारी')],
          answer: 1,
          why: bi('The courtiers took them to a jeweller (जौहरी).', 'दरबारी उन्हें जौहरी के पास ले गए।'),
          scene: picture(d => {
            glyph(d, diamond, { at: [150, 130], size: 40 });
            glyph(d, magnifier, { at: [170, 116], size: 60 });
          }),
        },
        {
          question: bi('The courtiers had the gift checked at once. What does this show?', 'दरबारियों ने उपहार की तुरंत जाँच करवाई। इससे क्या पता चलता है?'),
          options: [bi('they trusted the king fully', 'उन्हें राजा पर पूरा भरोसा था'), bi('they did not want diamonds', 'उन्हें हीरे नहीं चाहिए थे'), bi('they cared about its price', 'उन्हें उसकी कीमत की चिंता थी')],
          answer: 2,
          why: bi('They rushed to find out how much it was worth.', 'वे जल्दी जानना चाहते थे कि हीरा कितने का है।'),
        },
        {
          question: bi('Which is true about the young courtier?', 'नौजवान दरबारी के बारे में कौन-सी बात सही है?'),
          options: [bi('he always told lies', 'वह हमेशा झूठ बोलता था'), bi('he wanted to look different', 'वह अलग दिखना चाहता था'), bi('he was polite and honest', 'वह विनम्र और सच्चा था')],
          answer: 2,
          why: bi('He said sorry first, then told the truth gently.', 'उसने पहले क्षमा माँगी, फिर नरमी से सच कहा।'),
        },
        {
          question: bi('Who becomes the son’s adviser?', 'बेटे का सलाहकार कौन बनता है?'),
          options: [bi('the honest young man', 'सच्चा नौजवान'), bi('the jeweller', 'जौहरी'), bi('the oldest courtier', 'सबसे बूढ़ा दरबारी')],
          answer: 0,
          why: bi('The king trusts the one who told the truth.', 'राजा सच बोलने वाले पर भरोसा करता है।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 110 });
          }),
        },
      ],
    },
    {
      id: 'c4-hindi-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about the king and his courtiers.', 'राजा और दरबारियों के बारे में सोचो।'),
      rounds: [
        { statement: bi('The king had many sons.', 'राजा के कई बेटे थे।'), isTrue: false, why: bi('He had only one son: एक ही बेटा.', 'उसका एक ही बेटा था।') },
        { statement: bi('All the courtiers but one praised the king.', 'एक को छोड़ सब दरबारियों ने राजा की तारीफ़ की।'), isTrue: true, why: bi('Only the young man spoke differently.', 'केवल नौजवान ने अलग बात कही।') },
        { statement: bi('The young man got a fake diamond.', 'नौजवान को नकली हीरा मिला।'), isTrue: false, why: bi('His was the real one.', 'उसे असली हीरा मिला।') },
        { statement: bi('The king was angry at the young man.', 'राजा नौजवान से नाराज़ हुआ।'), isTrue: false, why: bi('He was pleased.', 'राजा प्रसन्न हुआ।') },
        { statement: bi('The story is told in pictures and speech bubbles.', 'यह कहानी चित्रों और संवाद के गुब्बारों में है।'), isTrue: true, why: bi('It is a चित्रकथा.', 'यह एक चित्रकथा है।') },
        { statement: bi('धन्यवाद is a polite word.', 'धन्यवाद एक विनम्र शब्द है।'), isTrue: true, why: bi('We say it to thank someone.', 'इसे धन्यवाद देने के लिए कहते हैं।') },
      ],
    },
    {
      id: 'c4-hindi-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        { prompt: bi('Word and meaning.', 'शब्द और अर्थ।'), pairs: MEANINGS.map(m => ({ left: hi(m.word), right: hi(m.meaning) })) },
        { prompt: bi('Which polite word when?', 'कब कौन-सा विनम्र शब्द?'), pairs: POLITE.map(p => ({ left: hi(p.word), right: p.when })) },
        { prompt: bi('Twin word and meaning.', 'जोड़ा शब्द और अर्थ।'), pairs: REPEATS.map((r, i) => ({ left: hi(r.word), right: bi(r.en, REPEAT_HI[i] ?? r.word) })) },
        {
          prompt: bi('Who got what?', 'किसे क्या मिला?'),
          pairs: [
            { left: bi('the courtiers', 'दरबारी'), right: bi('fake diamonds', 'नकली हीरे') },
            { left: bi('the young man', 'नौजवान'), right: bi('a real diamond', 'असली हीरा') },
            { left: bi('the son', 'राजा का बेटा'), right: bi('an honest adviser', 'सच्चा सलाहकार') },
          ],
        },
        {
          prompt: bi('Opposites.', 'उलटे अर्थ।'),
          pairs: [
            { left: hi('नकली'), right: hi('असली') },
            { left: hi('सच'), right: hi('झूठ') },
            { left: hi('बूढ़ा'), right: hi('जवान') },
            { left: hi('प्रसन्न'), right: hi('अप्रसन्न') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch7-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Real or fake?', 'असली या नकली?'),
          bins: [bi('real', 'असली'), bi('fake', 'नकली')],
          items: [
            { text: bi('the young man’s diamond', 'नौजवान का हीरा'), bin: 0 },
            { text: bi('the young man’s answer', 'नौजवान का उत्तर'), bin: 0 },
            { text: bi('the courtiers’ diamonds', 'दरबारियों के हीरे'), bin: 1 },
            { text: bi('the courtiers’ praise', 'दरबारियों की तारीफ़'), bin: 1 },
          ],
        },
        {
          prompt: bi('Polite or not?', 'विनम्र या नहीं?'),
          bins: [bi('polite', 'विनम्र'), bi('not polite', 'विनम्र नहीं')],
          items: [
            { text: hi('कृपया पानी दीजिए।'), bin: 0 },
            { text: hi('क्षमा कीजिए, देर हो गई।'), bin: 0 },
            { text: hi('आपका आभार।'), bin: 0 },
            { text: hi('पानी दो, जल्दी!'), bin: 1 },
            { text: hi('हटो यहाँ से!'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it have ही?', 'इसमें ही है या नहीं?'),
          bins: [bi('with ही', 'ही वाला'), bi('without ही', 'बिना ही')],
          items: [
            { text: hi('राजा का एक ही बेटा था।'), bin: 0 },
            { text: hi('नौजवान ही चुप रहा।'), bin: 0 },
            { text: hi('मुझे यही चाहिए।'), bin: 0 },
            { text: hi('राजा बूढ़ा था।'), bin: 1 },
            { text: hi('सब खुश थे।'), bin: 1 },
          ],
        },
        {
          prompt: bi('A twin word, or not?', 'जोड़ा शब्द है या नहीं?'),
          bins: [bi('twin word', 'जोड़ा शब्द'), bi('single word', 'अकेला शब्द')],
          items: [
            { text: hi('धीरे-धीरे'), bin: 0 },
            { text: hi('बार-बार'), bin: 0 },
            { text: hi('साथ-साथ'), bin: 0 },
            { text: hi('धीमा'), bin: 1 },
            { text: hi('साथी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who said it?', 'यह किसने कहा?'),
          bins: [bi('the king', 'राजा'), bi('the courtiers', 'दरबारी')],
          items: [
            { text: hi('आपके उत्तर के लिए धन्यवाद।'), bin: 0 },
            { text: hi('ठहरिए, मैं समझाता हूँ।'), bin: 0 },
            { text: hi('हीरे तो नकली हैं!'), bin: 1 },
            { text: hi('आप जैसा कोई नहीं!'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch7-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The story in order.', 'कहानी क्रम से।'), items: STORY_STEPS.map(s => bi(s.en, s.hi)) },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('राजा का'), hi('एक ही'), hi('बेटा था')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('सबने'), hi('बारी-बारी से'), hi('उत्तर'), hi('दिया')] },
        { prompt: bi('Make a polite request.', 'विनम्र बात बनाओ।'), items: [hi('कृपया'), hi('मुझे'), hi('किताब'), hi('दीजिए')] },
        { prompt: bi('Reading a comic: which box first?', 'चित्रकथा: पहले कौन-सा खंड?'), items: [bi('top left', 'ऊपर बायाँ'), bi('top right', 'ऊपर दायाँ'), bi('bottom left', 'नीचे बायाँ'), bi('bottom right', 'नीचे दायाँ')] },
      ],
    },
    {
      id: 'c4-hindi-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('The king had ___ one son.', 'राजा का एक ___ बेटा था।'), options: [hi('ही'), hi('भी'), hi('तो')], answer: 0, why: bi('ही means only.', 'ही यानी केवल।') },
        { sentence: bi('The courtiers answered in turns: ___ से.', 'दरबारियों ने ___ से उत्तर दिया।'), options: [hi('धीरे-धीरे'), hi('बारी-बारी'), hi('साथ-साथ')], answer: 1, why: bi('One after another: बारी-बारी.', 'एक के बाद एक: बारी-बारी।') },
        { sentence: bi('Please give me water: ___ पानी दीजिए.', '___ पानी दीजिए।'), options: [hi('धन्यवाद'), hi('हटो'), hi('कृपया')], answer: 2, why: bi('We say कृपया when we ask.', 'माँगते समय कृपया कहते हैं।') },
        { sentence: bi('The diamonds were not real: हीरे ___ थे.', 'हीरे ___ थे।'), options: [hi('असली'), hi('नकली'), hi('बड़े')], answer: 1, why: bi('The jeweller found them fake.', 'जौहरी ने बताया कि हीरे नकली थे।') },
        { sentence: bi('“___, I will explain,” said the king (wait).', '“___, मैं समझाता हूँ।”'), options: [hi('ठहरिए'), hi('भागिए'), hi('सोइए')], answer: 0, why: bi('ठहरना means to stop or wait.', 'ठहरना यानी रुकना।') },
        { sentence: bi('The snail moves ___ (slowly).', 'घोंघा ___ चलता है।'), options: [hi('बार-बार'), hi('धीरे-धीरे'), hi('बारी-बारी')], answer: 1, why: bi('धीरे-धीरे means slowly.', 'धीरे-धीरे यानी आराम से।') },
      ],
    },
    {
      id: 'c4-hindi-ch7-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        { question: bi('Who wears this?', 'इसे कौन पहनता है?'), options: [bi('a jeweller', 'जौहरी'), bi('a king', 'राजा'), bi('a courtier', 'दरबारी')], answer: 1, why: bi('A crown (मुकुट) is worn by a king.', 'मुकुट राजा पहनता है।'), scene: picture(d => glyph(d, crown, { at: [160, 120], size: 60 })) },
        { question: bi('What is this?', 'यह क्या है?'), options: [hi('हीरा'), hi('मुकुट'), hi('सिंहासन')], answer: 0, why: bi('A cut diamond.', 'यह हीरा है।'), scene: picture(d => glyph(d, diamond, { at: [160, 120], size: 60 })) },
        { question: bi('This diamond broke into pieces. It was…', 'यह हीरा टूट गया। यह था…'), options: [hi('असली'), hi('नकली')], answer: 1, why: bi('A fake stone breaks easily.', 'नकली पत्थर जल्दी टूटता है।'), scene: picture(d => glyph(d, brokenDiamond, { at: [160, 120], size: 60 })) },
        { question: bi('Who sits on this?', 'इस पर कौन बैठता है?'), options: [bi('a postman', 'डाकिया'), bi('a farmer', 'किसान'), bi('a king', 'राजा')], answer: 2, why: bi('A throne (सिंहासन) is the king’s seat.', 'सिंहासन राजा का आसन है।'), scene: picture(d => { ground(d); glyph(d, throne, { at: [160, 196], size: 70, standing: true }); }) },
        { question: bi('In the poem, who chases the wind?', 'कविता में हवा के पीछे कौन उड़ती है?'), options: [hi('धूल'), hi('चिड़िया'), hi('पतंग')], answer: 0, why: bi('The dust flies after the wind.', 'धूल हवा के पीछे उड़ती है।'), scene: picture(d => glyph(d, dustCloud, { at: [160, 120], size: 60 })) },
        { question: bi('What does she like doing?', 'उसे क्या करना पसंद है?'), options: [hi('चित्र बनाना'), hi('गीत गाना'), hi('बागवानी')], answer: 0, why: bi('A palette and brush: she likes drawing.', 'रंग-पट्टी और ब्रश: उसे चित्र बनाना पसंद है।'), scene: picture(d => { thing(d, 'palette', { at: [130, 120], size: 40 }); thing(d, 'brush', { at: [210, 110], size: 30 }); }) },
      ],
    },
  ],
};
