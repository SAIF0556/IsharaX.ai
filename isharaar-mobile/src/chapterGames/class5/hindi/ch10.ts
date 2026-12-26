/**
 * Chapter games for Class 5 Hindi, chapter 10: The Three Fish (तीन मछलियाँ). Book: Veena, ehve110.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c5-hindi-ch10-`. Test: __tests__/chapterGames/class5/hindi/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { fishGlyph, fox, grapes, net } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { JOIN_SENTENCES, LOOKS, MEANINGS, NUMBER_PAIRS, PANCHATANTRA, PUNCTUATION, SAME_PAIR, WORD_KINDS, puzzleRow } from '@/lineart/lessons/class5/hindi/ch10';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 10,
  topicId: 'class5.hindi.10',
  games: [
    {
      id: 'c5-hindi-ch10-story-quiz',
      kind: 'quiz',
      title: bi('The three fish', 'तीन मछलियाँ'),
      intro: bi('Questions on the story.', 'कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('Why did all the fish hold a meeting?', 'सब मछलियों ने सभा क्यों की?'),
          options: [bi('to find a way to save their lives', 'जान बचाने का उपाय ढूँढ़ने'), bi('to chat and gossip', 'गप-शप के लिए'), bi('to trap the fishermen', 'मछुआरों को फँसाने')],
          answer: 0,
          why: bi('The fishermen planned to net them all next morning.', 'मछुआरे अगली सुबह सबको जाल में पकड़ने वाले थे।'),
        },
        {
          question: bi('Why was अनागतविधाता called very wise?', 'अनागतविधाता को बहुत बुद्धिमती क्यों कहा गया?'),
          options: [bi('she solved trouble ahead of time', 'वह संकट का हल पहले से सोचती थी'), bi('she left all to luck', 'वह सब भाग्य पर छोड़ती थी'), bi('she avoided hard work', 'वह मेहनत से बचती थी')],
          answer: 0,
          why: bi('Her name means just that: she planned ahead.', 'उसका नाम भी यही कहता है: वह पहले से उपाय सोचती थी।'),
        },
        {
          question: bi('Why was प्रत्युत्पन्नमति thrown out of the net?', 'मछुआरों ने प्रत्युत्पन्नमति को जाल से बाहर क्यों फेंका?'),
          options: [bi('they wanted only live fish', 'उन्हें ज़िंदा मछलियाँ चाहिए थीं'), bi('she did not look pretty', 'वह सुंदर नहीं लगी'), bi('the net was too heavy', 'जाल बहुत भारी था')],
          answer: 0,
          why: bi('She lay still as if dead, so they threw her back.', 'वह मरी-सी पड़ी रही, इसलिए उन्होंने उसे फेंक दिया।'),
          scene: picture(d => {
            glyph(d, net, { at: [160, 120], size: 80 });
            glyph(d, fishGlyph({ ...LOOKS.प्रत्युत्पन्नमति, shut: true }), { at: [160, 120], size: 30 });
          }),
        },
        {
          question: bi('What did अनागतविधाता suggest?', 'अनागतविधाता ने क्या उपाय सुझाया?'),
          options: [bi('leave for the nearby lake', 'पास के सरोवर में चले जाना'), bi('stay and hide', 'यहीं छिप जाना'), bi('wait and see', 'रुककर देखना')],
          answer: 0,
          why: bi('Go before dawn, before the net comes.', 'सवेरे जाल आने से पहले ही चले जाना।'),
        },
        {
          question: bi('Whose belief was "what will be, will be"?', '"जो होना होगा सो होगा" किसका मानना था?'),
          options: [hi('यद्भविष्य'), hi('अनागतविधाता'), hi('प्रत्युत्पन्नमति')],
          answer: 0,
          why: bi('She left everything to luck, and was caught.', 'वह सब भाग्य पर छोड़ती थी, और पकड़ी गई।'),
          scene: picture(d => {
            glyph(d, fishGlyph(LOOKS.यद्भविष्य), { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which book does this story come from?', 'यह कहानी किस ग्रंथ से है?'),
          options: [hi('पंचतंत्र'), hi('रामायण'), bi('a newspaper', 'अखबार')],
          answer: 0,
          why: bi(`The पंचतंत्र, thought to be by ${PANCHATANTRA.author}.`, `पंचतंत्र से, जिसके लेखक ${PANCHATANTRA.author} माने जाते हैं।`),
        },
      ],
    },
    {
      id: 'c5-hindi-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: the three fish', 'सही या गलत: तीन मछलियाँ'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { statement: bi('The fishermen had seen this lake many times.', 'मछुआरों ने यह सरोवर कई बार देखा था।'), isTrue: false, why: bi('They had never seen it before.', 'उन्होंने यह सरोवर पहले कभी नहीं देखा था।') },
        { statement: bi('There were two fishermen.', 'मछुआरे दो थे।'), isTrue: true, why: bi('Two men stopped by the lake to rest.', 'दो मछुआरे सरोवर के किनारे आराम करने बैठे।') },
        { statement: bi('अनागतविधाता was caught in the net.', 'अनागतविधाता जाल में फँस गई।'), isTrue: false, why: bi('She had left for the nearby lake.', 'वह तो पास के सरोवर में चली गई थी।') },
        { statement: bi('प्रत्युत्पन्नमति played dead to escape.', 'प्रत्युत्पन्नमति बचने के लिए मरी हुई बन गई।'), isTrue: true, why: bi('She curled up and shut her eyes.', 'उसने शरीर सिकोड़ा और आँखें बंद कर लीं।') },
        { statement: bi('यद्भविष्य was lazy by nature.', 'यद्भविष्य स्वभाव से आलसी थी।'), isTrue: true, why: bi('She avoided work and thought.', 'वह मेहनत और सोच-विचार से बचती थी।') },
        { statement: bi('The fishermen came at night.', 'मछुआरे रात को आए।'), isTrue: false, why: bi('They came in the morning with a big net.', 'वे सवेरे बड़ा जाल लेकर आए।') },
      ],
    },
    {
      id: 'c5-hindi-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match each word with the one it goes with.', 'हर शब्द को उससे जुड़े शब्द से मिलाओ।'),
          pairs: [
            { left: hi('सुंदर'), right: hi('सरोवर') },
            { left: hi('अनागतविधाता'), right: hi('बुद्धिमती') },
            { left: hi('प्रत्युत्पन्नमति'), right: hi('तीक्ष्ण और तीव्र बुद्धि') },
            { left: hi('बड़ी-बड़ी'), right: hi('मछलियाँ') },
            { left: hi('यद्भविष्य'), right: hi('आलसी') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: MEANINGS.slice(0, 5).map(m => ({ left: hi(m.word), right: hi(m.meaning) })),
        },
        {
          prompt: bi('Match one with many.', 'एकवचन को बहुवचन से मिलाओ।'),
          pairs: NUMBER_PAIRS.slice(0, 5).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match the mark with its name.', 'चिह्न को उसके नाम से मिलाओ।'),
          pairs: PUNCTUATION.slice(0, 5).map(p => ({ left: hi(p.mark), right: hi(p.name) })),
        },
        {
          prompt: bi('How did each fish end?', 'हर मछली का क्या हुआ?'),
          pairs: [
            { left: hi('अनागतविधाता'), right: bi('left in time', 'समय रहते चली गई') },
            { left: hi('प्रत्युत्पन्नमति'), right: bi('played dead, escaped', 'मरी बनकर बच गई') },
            { left: hi('यद्भविष्य'), right: bi('was carried off', 'मछुआरे ले गए') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch10-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('संज्ञा (a name) or क्रिया (an action)?', 'संज्ञा या क्रिया?'),
          bins: [hi('संज्ञा'), hi('क्रिया')],
          items: [...WORD_KINDS.संज्ञा.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), ...WORD_KINDS.क्रिया.slice(0, 4).map(w => ({ text: hi(w), bin: 1 }))],
          why: bi('A संज्ञा names; a क्रिया is something done.', 'संज्ञा नाम बताती है; क्रिया काम।'),
        },
        {
          prompt: bi('सर्वनाम or विशेषण?', 'सर्वनाम या विशेषण?'),
          bins: [hi('सर्वनाम'), hi('विशेषण')],
          items: [...WORD_KINDS.सर्वनाम.map(w => ({ text: hi(w), bin: 0 })), ...WORD_KINDS.विशेषण.slice(0, 4).map(w => ({ text: hi(w), bin: 1 }))],
          why: bi('A सर्वनाम stands for a name; a विशेषण describes one.', 'सर्वनाम नाम की जगह आता है; विशेषण उसकी विशेषता बताता है।'),
        },
        {
          prompt: bi('One or many?', 'एकवचन या बहुवचन?'),
          bins: [hi('एकवचन'), hi('बहुवचन')],
          items: [
            ...NUMBER_PAIRS.slice(0, 3).map(([a]) => ({ text: hi(a), bin: 0 })),
            ...NUMBER_PAIRS.slice(3).map(([, c]) => ({ text: hi(c), bin: 1 })),
          ],
          why: bi('मछली, ध्वनि, मैं: one. मछुआरे, सभाएँ, आँखें: many.', 'मछली, ध्वनि, मैं: एक। मछुआरे, सभाएँ, आँखें: अनेक।'),
        },
        {
          prompt: bi('Which fish did it?', 'यह किस मछली ने किया?'),
          bins: [hi('अनागतविधाता'), hi('प्रत्युत्पन्नमति'), hi('यद्भविष्य')],
          items: [
            { text: bi('called the meeting', 'सभा बुलाई'), bin: 0 },
            { text: bi('left before dawn', 'सवेरे से पहले गई'), bin: 0 },
            { text: bi('said: I’ll find a way', 'बोली: उपाय ढूँढ़ लूँगी'), bin: 1 },
            { text: bi('shut her eyes in the net', 'जाल में आँखें बंद कीं'), bin: 1 },
            { text: bi('trusted luck', 'भाग्य के भरोसे रही'), bin: 2 },
            { text: bi('would not leave home', 'घर नहीं छोड़ा'), bin: 2 },
          ],
          why: bi('Plan ahead, think fast, or wait for luck: one way each.', 'पहले सोचना, झट सोचना, या भाग्य पर छोड़ना: हर मछली का एक ढंग।'),
        },
        {
          prompt: bi('Ends a sentence, or inside a sentence?', 'वाक्य के अंत में या बीच में?'),
          bins: [bi('at the end', 'अंत में'), bi('inside', 'बीच में')],
          items: [
            ...PUNCTUATION.slice(0, 3).map(p => ({ text: hi(p.name), bin: 0 })),
            ...PUNCTUATION.slice(3).map(p => ({ text: hi(p.name), bin: 1 })),
          ],
          why: bi('।, ? and ! close a sentence; the others sit inside.', '।, ? और ! वाक्य खत्म करते हैं; बाकी बीच में आते हैं।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Order the story (1).', 'कहानी क्रम से लगाओ (1)।'),
          items: [bi('two fishermen see the lake', 'मछुआरे सरोवर देखते हैं'), bi('they plan to come with a net', 'जाल लाने की योजना'), bi('the fish hold a meeting', 'मछलियों की सभा'), bi('many fish leave at night', 'बहुत-सी मछलियाँ चली जाती हैं')],
        },
        {
          prompt: bi('Order the story (2).', 'कहानी क्रम से लगाओ (2)।'),
          items: [bi('the net comes down', 'जाल डाला जाता है'), bi('the fish are caught', 'मछलियाँ फँसती हैं'), bi('one fish plays dead', 'एक मछली मरी बनती है'), bi('she is thrown back', 'उसे वापस फेंका जाता है'), bi('the rest are taken', 'बाकी ले जाई जाती हैं')],
        },
        {
          prompt: bi('Order प्रत्युत्पन्नमति’s escape.', 'प्रत्युत्पन्नमति का बचना क्रम से लगाओ।'),
          items: [bi('she is caught in the net', 'जाल में फँसती है'), bi('she learns: live fish only', 'समझती है: ज़िंदा मछली चाहिए'), bi('she curls up, eyes shut', 'शरीर सिकोड़, आँखें बंद'), bi('back into the lake', 'वापस सरोवर में')],
        },
        {
          prompt: bi('Order the fox’s story.', 'लोमड़ी की कहानी क्रम से लगाओ।'),
          items: [bi('a hungry fox', 'भूखी लोमड़ी'), bi('sees grapes up high', 'ऊँचे अंगूर दिखते हैं'), bi('jumps, cannot reach', 'उछलती है, पहुँच नहीं पाती'), bi('says: they’re sour', 'कहती है: खट्टे हैं')],
        },
        {
          prompt: bi('Oldest first.', 'सबसे पुराना पहले।'),
          items: [bi('the पंचतंत्र is made', 'पंचतंत्र रचा गया'), bi('it reaches Arab lands', 'अरब देशों तक पहुँचा'), bi('Aesop’s fables in Greece', 'यूनान में ईसप-कथाएँ'), bi('we read it in class 5', 'हम कक्षा 5 में पढ़ते हैं')],
        },
      ],
    },
    {
      id: 'c5-hindi-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the joining word', 'जोड़ने वाला शब्द भरो'),
      intro: bi('Choose the little word that fits.', 'सही छोटा शब्द चुनो।'),
      rounds: [
        ...JOIN_SENTENCES.map(s => ({
          sentence: bi(`${s.hi} (${s.en})`, s.hi),
          options: [s.answer, ...(['ने', 'में', 'को', 'का', 'पर'] as const).filter(w => w !== s.answer).slice(0, 2)].map(w => hi(w)),
          answer: 0,
          why: bi(`${s.hi.replace('___', s.answer)}`, `${s.hi.replace('___', s.answer)}`),
        })),
        {
          sentence: bi('एक दिन ___ समय दो मछुआरे आए। (one evening)', 'एक दिन ___ समय दो मछुआरे आए।'),
          options: [hi('शाम के'), hi('सवेरे के'), hi('रात के')],
          answer: 0,
          why: bi('They came by one evening and planned for the morning.', 'वे एक शाम आए और सवेरे की योजना बनाई।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch10-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which two fish are exactly alike?', 'कौन-सी दो मछलियाँ बिलकुल एक जैसी हैं?'),
          options: [bi(`${SAME_PAIR[0]} and ${SAME_PAIR[1]}`, `${SAME_PAIR[0]} और ${SAME_PAIR[1]}`), bi('1 and 2', '1 और 2'), bi('3 and 5', '3 और 5')],
          answer: 0,
          why: bi('Spots, a back fin and a forked tail: only those two.', 'धब्बे, पीठ का पंख और दो-फाँक पूँछ: केवल उन दो में।'),
          scene: picture(d => {
            puzzleRow(d);
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('जाल'), hi('टोकरी'), hi('नाव')],
          answer: 0,
          why: bi('The fishermen caught the fish in a जाल (net).', 'मछुआरों ने जाल से मछलियाँ पकड़ीं।'),
          scene: picture(d => {
            glyph(d, net, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which story is this?', 'यह कौन-सी कहानी है?'),
          options: [hi('खट्टे हैं अंगूर'), hi('तीन मछलियाँ'), hi('न्याय')],
          answer: 0,
          why: bi('A fox who cannot reach grapes calls them sour.', 'अंगूर न मिलने पर लोमड़ी उन्हें खट्टा कहती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, grapes, { at: [240, 60], size: 30 });
            glyph(d, fox, { at: [120, 196], size: 50, standing: true });
          }),
        },
        {
          question: bi('This fish shuts her eyes in the net. Who is she?', 'जाल में आँखें बंद करने वाली मछली कौन है?'),
          options: [hi('प्रत्युत्पन्नमति'), hi('यद्भविष्य'), hi('अनागतविधाता')],
          answer: 0,
          why: bi('Playing dead was her quick idea.', 'मरी बनने का झटपट उपाय उसी का था।'),
          scene: picture(d => {
            glyph(d, fishGlyph({ ...LOOKS.प्रत्युत्पन्नमति, shut: true }), { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('The fishermen came at this time. When?', 'मछुआरे इस समय आए। कब?'),
          options: [bi('in the morning', 'सवेरे'), bi('at night', 'रात को'), bi('at noon', 'दोपहर को')],
          answer: 0,
          why: bi('They came at dawn, as they had planned.', 'योजना के अनुसार वे सवेरे आए।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'sun', { at: [160, 170], size: 30 });
          }),
        },
      ],
    },
  ],
};

