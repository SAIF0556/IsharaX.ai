/**
 * Chapter games for Class 4 Hindi, chapter 12: Checkmate (शतरंज में मात). Book: Veena, dhve112.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch12-`. Test: __tests__/chapterGames/class4/hindi/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { chessCamel, chessElephant, chessHorse, chessPawn, goldCoin, king, razor, spinningTop } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { face, hi } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { AA_WORDS, DESCRIBED, FEELINGS, LOAN_COINS, SAME_MEANING, WHO_SAID } from '@/lineart/lessons/class4/hindi/ch12';

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 12,
  topicId: 'class4.hindi.12',
  games: [
    {
      id: 'c4-hindi-ch12-play-quiz',
      kind: 'quiz',
      title: bi('Checkmate', 'शतरंज में मात'),
      intro: bi('Questions on the play. Choose one answer.', 'नाटक पर सवाल। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('In whose court was Tenali Raman?', 'तेनालीरामन किसके दरबार में थे?'),
          options: [hi('कृष्णदेव राय'), hi('अकबर'), hi('विक्रमादित्य')],
          answer: 0,
          why: bi('King Krishnadevaraya of Vijayanagar.', 'विजयनगर के राजा कृष्णदेव राय के।'),
        },
        {
          question: bi('What do the courtiers want?', 'दरबारी क्या चाहते हैं?'),
          options: [bi('to get Tenali in trouble', 'तेनाली को फँसाना'), bi('to learn chess', 'शतरंज सीखना'), bi('to praise Tenali', 'तेनाली की प्रशंसा करना')],
          answer: 0,
          why: bi('They are jealous and want the king angry with him.', 'वे जलते हैं और चाहते हैं कि राजा उससे नाराज़ हों।'),
        },
        {
          question: bi('What does the king threaten if Tenali loses again?', 'फिर हारने पर राजा क्या सजा की धमकी देते हैं?'),
          options: [hi('मुंडन'), bi('jail', 'जेल'), bi('leaving the city', 'नगर छोड़ना')],
          answer: 0,
          why: bi('A shaved head in front of the whole court.', 'भरी सभा में मुंडन।'),
          scene: picture(d => {
            glyph(d, razor, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('What does Tenali say he did with his hair?', 'तेनाली अपने बालों के बारे में क्या कहता है?'),
          options: [bi('borrowed money on it', 'उन पर उधार लिया है'), bi('sold it', 'उन्हें बेच दिया'), bi('dyed it', 'उन्हें रंग लिया')],
          answer: 0,
          why: bi(`He borrowed ${LOAN_COINS} gold coins on it.`, `उन पर ${LOAN_COINS} अशर्फियाँ उधार लीं।`),
        },
        {
          question: bi('Why does the king finally stop the barber?', 'आखिर में राजा नाई को क्यों रोकते हैं?'),
          options: [bi('he fears harm to himself', 'उन्हें अपने ऊपर विपत्ति का डर'), bi('the razor is blunt', 'उस्तरा भोथरा है'), bi('Tenali ran away', 'तेनाली भाग गया')],
          answer: 0,
          why: bi('Tenali calls him his parent; shaving is done when parents pass away.', 'तेनाली उन्हें माता-पिता बताता है; मुंडन माता-पिता के न रहने पर होता है।'),
        },
        {
          question: bi('Where does the king take Tenali at the end?', 'अंत में राजा तेनाली को कहाँ ले जाते हैं?'),
          options: [hi('बाग में'), hi('जेल में'), hi('रसोई में')],
          answer: 0,
          why: bi('He is pleased by Tenali’s wit and walks with him in the garden.', 'तेनाली की चतुराई से प्रसन्न होकर वे बाग में चलते हैं।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: the play', 'सही या गलत: नाटक'),
      intro: bi('Think about what happened.', 'सोचो, क्या हुआ था।'),
      rounds: [
        { statement: bi('Tenali was really a chess master.', 'तेनाली सच में शतरंज का माहिर था।'), isTrue: false, why: bi('He knew nothing about chess.', 'उसे शतरंज का ज्ञान नहीं था।') },
        { statement: bi('The king tipped over the chess board in anger.', 'राजा ने गुस्से में बिसात उलट दी।'), isTrue: true, why: bi('He threw the pieces and called for the barber.', 'उन्होंने मोहरे फेंके और नाई बुलवाया।') },
        { statement: bi('The barber was scared when he was brought in.', 'लाए जाने पर नाई डरा हुआ था।'), isTrue: true, why: bi('He thought he was being punished.', 'उसे लगा, उसे दंड मिल रहा है।') },
        { statement: bi('The king refused to pay Tenali’s loan.', 'राजा ने तेनाली का कर्ज़ चुकाने से मना किया।'), isTrue: false, why: bi(`He sent ${LOAN_COINS} coins to his house.`, `उन्होंने ${LOAN_COINS} अशर्फियाँ उसके घर भिजवाईं।`) },
        { statement: bi('Tenali’s head was shaved in the end.', 'अंत में तेनाली का मुंडन हो गया।'), isTrue: false, why: bi('The king took back the punishment.', 'राजा ने दंड वापस ले लिया।') },
        { statement: bi('The courtiers were happy at the end.', 'अंत में दरबारी खुश थे।'), isTrue: false, why: bi('Tenali’s wit beat them again.', 'तेनाली की बुद्धि ने उन्हें फिर मात दी।') },
      ],
    },
    {
      id: 'c4-hindi-ch12-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match words of the same meaning.', 'समान अर्थ वाले शब्द मिलाओ।'),
          pairs: SAME_MEANING.slice(0, 3).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('More words of the same meaning.', 'और समान अर्थ वाले शब्द।'),
          pairs: SAME_MEANING.slice(3).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Who said it?', 'किसने कहा?'),
          pairs: [WHO_SAID[1], WHO_SAID[2], WHO_SAID[3], WHO_SAID[4]].map(w => ({ left: hi(w.line), right: hi(w.by === 'राजा' ? 'राजा (नाई से)' : w.by) })),
        },
        {
          prompt: bi('Match the describing word with its word.', 'विशेषण को उसकी संज्ञा से मिलाओ।'),
          pairs: [DESCRIBED[0], DESCRIBED[1], DESCRIBED[3], DESCRIBED[5]].map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match the clue with its आ word.', 'संकेत को आ वाले शब्द से मिलाओ।'),
          pairs: AA_WORDS.slice(1).map(w => ({ left: w.clue, right: hi(w.word) })),
        },
      ],
    },
    {
      id: 'c4-hindi-ch12-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Naming word or not?', 'संज्ञा है या नहीं?'),
          bins: [hi('संज्ञा'), bi('not a naming word', 'संज्ञा नहीं')],
          items: [
            { text: hi('महल'), bin: 0 },
            { text: hi('घोड़ा'), bin: 0 },
            { text: hi('नदी'), bin: 0 },
            { text: hi('पुस्तक'), bin: 0 },
            { text: hi('मीठा'), bin: 1 },
            { text: hi('तुम'), bin: 1 },
            { text: hi('पढ़ना'), bin: 1 },
            { text: hi('नीला'), bin: 1 },
          ],
        },
        {
          prompt: bi('How does it move?', 'यह कैसे चलता है?'),
          bins: [bi('straight', 'सीधा'), bi('slanting', 'तिरछा'), bi('L-jump', 'ढाई घर')],
          items: [
            { text: hi('हाथी'), bin: 0 },
            { text: hi('प्यादा'), bin: 0 },
            { text: hi('ऊँट'), bin: 1 },
            { text: hi('घोड़ा'), bin: 2 },
          ],
          why: bi('A pawn moves straight ahead; a camel slants; a horse jumps in an L.', 'प्यादा सीधा आगे, ऊँट तिरछा, घोड़ा ढाई घर चलता है।'),
        },
        {
          prompt: bi('Which feeling?', 'कौन-सा मनोभाव?'),
          bins: [hi('प्रसन्न'), hi('दुखी'), hi('चकित')],
          items: [
            { text: bi('I won the race!', 'मैं दौड़ जीत गया!'), bin: 0 },
            { text: bi('Found my lost book!', 'खोई किताब मिल गई!'), bin: 0 },
            { text: bi('My kite is torn.', 'मेरी पतंग फट गई।'), bin: 1 },
            { text: bi('My friend moved away.', 'मेरा दोस्त दूर चला गया।'), bin: 1 },
            { text: bi('A rainbow at night?', 'रात में इंद्रधनुष?'), bin: 2 },
            { text: bi('Chess and me?', 'शतरंज और मैं?'), bin: 2 },
          ],
        },
        {
          prompt: bi('In the play: did Tenali do it?', 'नाटक में: क्या तेनाली ने ऐसा किया?'),
          bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')],
          items: [
            { text: bi('bowed to the king', 'राजा को प्रणाम किया'), bin: 0 },
            { text: bi('said he knew no chess', 'कहा कि शतरंज नहीं आता'), bin: 0 },
            { text: bi('prayed on the stage', 'मंच पर प्रार्थना की'), bin: 0 },
            { text: bi('won the chess game', 'शतरंज जीता'), bin: 1 },
            { text: bi('ran away from court', 'दरबार से भाग गया'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who is it?', 'यह कौन है?'),
          bins: [hi('राजा'), hi('तेनाली'), hi('दरबारी')],
          items: [
            { text: bi('throws the chess pieces', 'मोहरे फेंकता है'), bin: 0 },
            { text: bi('pays the 5000 coins', '5000 अशर्फियाँ भिजवाता है'), bin: 0 },
            { text: bi('borrows on his hair', 'बालों पर उधार लेता है'), bin: 1 },
            { text: bi('calls the king his parent', 'राजा को माता-पिता कहता है'), bin: 1 },
            { text: bi('makes up the chess story', 'शतरंज की बात गढ़ता है'), bin: 2 },
            { text: bi('laughs behind his hand', 'मुँह छिपाकर हँसता है'), bin: 2 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch12-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Scene 1.', 'पहला दृश्य।'),
          items: [bi('courtiers grumble', 'दरबारी बड़बड़ाते हैं'), bi('one finds a plan', 'एक को उपाय सूझता है'), bi('the king arrives', 'राजा आते हैं'), bi('they praise Tenali at chess', 'वे तेनाली को शतरंज का माहिर बताते हैं')],
        },
        {
          prompt: bi('Scene 2.', 'दूसरा दृश्य।'),
          items: [bi('the game begins', 'खेल शुरू होता है'), bi('Tenali moves the minister', 'तेनाली मंत्री चलता है'), bi('the king warns him', 'राजा चेतावनी देते हैं'), bi('Tenali loses his king', 'तेनाली का राजा पिटता है'), bi('the king calls for a barber', 'राजा नाई बुलवाते हैं')],
        },
        {
          prompt: bi('Scene 3.', 'तीसरा दृश्य।'),
          items: [bi('the barber is brought', 'नाई लाया जाता है'), bi('Tenali tells of his loan', 'तेनाली उधार की बात कहता है'), bi('the king pays it', 'राजा उधार चुकाते हैं'), bi('Tenali prays', 'तेनाली प्रार्थना करता है'), bi('the punishment is dropped', 'दंड वापस होता है')],
        },
        {
          prompt: bi('Take the minister to the king: naming words only.', 'मंत्री को राजा तक: केवल संज्ञा।'),
          items: [hi('मंत्री'), hi('महल'), hi('नदी'), hi('घोड़ा'), hi('राजा')],
        },
        {
          prompt: bi('Make the आ words, short to long.', 'आ वाले शब्द, छोटे से लंबे।'),
          items: [hi('आओ'), hi('आभार'), hi('आवश्यक')],
        },
      ],
    },
    {
      id: 'c4-hindi-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('Tenali was clever: ___ तेनाली.', '___ तेनाली।'),
          options: [hi('चतुर'), hi('पाँच हजार'), hi('नई')],
          answer: 0,
          why: bi('चतुर describes a clever person.', 'चतुर व्यक्ति की विशेषता बताता है।'),
        },
        {
          sentence: bi('The king paid ___ अशर्फियाँ.', 'राजा ने ___ अशर्फियाँ भिजवाईं।'),
          options: [hi('पाँच हजार'), hi('सौ'), hi('दस')],
          answer: 0,
          why: bi(`Tenali had borrowed ${LOAN_COINS} on his hair.`, `तेनाली ने बालों पर ${LOAN_COINS} उधार ली थीं।`),
        },
        {
          sentence: bi('प्रशंसा means ___.', 'प्रशंसा का अर्थ है ___।'),
          options: [hi('बड़ाई'), hi('हार'), hi('उपाय')],
          answer: 0,
          why: bi('प्रशंसा = बड़ाई (praise).', 'प्रशंसा = बड़ाई।'),
        },
        {
          sentence: bi('The opposite of जाना is ___.', 'जाना का विपरीत ___ है।'),
          options: [hi('आना'), hi('आओ'), hi('आभार')],
          answer: 0,
          why: bi('जाना ↔ आना.', 'जाना ↔ आना।'),
        },
        {
          sentence: bi('Tenali says: “शतरंज और मैं!” He feels ___.', 'तेनाली कहता है: “शतरंज और मैं!” वह ___ है।'),
          options: [hi(FEELINGS[1].word), hi(FEELINGS[2].word), hi(FEELINGS[0].word)],
          answer: 0,
          why: bi('He is amazed: चकित.', 'वह हैरान है: चकित।'),
        },
        {
          sentence: bi('The courtiers thought up a plan: ___.', 'दरबारियों ने एक ___ निकाली।'),
          options: [hi('युक्ति'), hi('प्रशंसा'), hi('मात')],
          answer: 0,
          why: bi('युक्ति = उपाय, a plan.', 'युक्ति का अर्थ है उपाय।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch12-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which chess piece is this?', 'यह शतरंज का कौन-सा मोहरा है?'),
          options: [hi('घोड़ा'), hi('हाथी'), hi('ऊँट')],
          answer: 0,
          why: bi('It has a horse’s head.', 'इसका सिर घोड़े जैसा है।'),
          scene: picture(d => {
            glyph(d, chessHorse, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which chess piece is this?', 'यह शतरंज का कौन-सा मोहरा है?'),
          options: [hi('हाथी'), hi('प्यादा'), hi('घोड़ा')],
          answer: 0,
          why: bi('The tower piece is called हाथी.', 'मीनार जैसे मोहरे को हाथी कहते हैं।'),
          scene: picture(d => {
            glyph(d, chessElephant, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('This piece moves only on slanting lines. Which is it?', 'यह मोहरा केवल तिरछा चलता है। यह कौन है?'),
          options: [hi('ऊँट'), hi('राजा'), hi('प्यादा')],
          answer: 0,
          why: bi('The camel (bishop) moves diagonally.', 'ऊँट तिरछा चलता है।'),
          scene: picture(d => {
            glyph(d, chessCamel, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('The smallest piece moves one step ahead. Which is it?', 'सबसे छोटा मोहरा एक घर आगे चलता है। यह कौन है?'),
          options: [hi('प्यादा'), hi('मंत्री'), hi('हाथी')],
          answer: 0,
          why: bi('The pawn (प्यादा, सिपाही).', 'यह प्यादा (सिपाही) है।'),
          scene: picture(d => {
            glyph(d, chessPawn, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Which game uses this toy?', 'यह खिलौना किस खेल का है?'),
          options: [hi('लट्टू'), hi('गुट्टे'), hi('साँप-सीढ़ी')],
          answer: 0,
          why: bi('A spinning top: लट्टू.', 'घूमने वाला लट्टू।'),
          scene: picture(d => {
            glyph(d, spinningTop, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('How does the king feel here?', 'यहाँ राजा कैसा महसूस कर रहे हैं?'),
          options: [hi('प्रसन्न'), hi('दुखी'), hi('क्रोधित')],
          answer: 0,
          why: bi('A smiling face: happy (प्रसन्न), as at the end of the play.', 'मुस्कुराता चेहरा: प्रसन्न, जैसे नाटक के अंत में।'),
          scene: picture(d => {
            ground(d, 200);
            king(d, [130, 200], { height: 110 });
            face(d, [230, 80], 30, 1, { role: 'ink', stroke: 3 });
            glyph(d, goldCoin, { at: [230, 160], size: 18 });
          }),
        },
      ],
    },
  ],
};
