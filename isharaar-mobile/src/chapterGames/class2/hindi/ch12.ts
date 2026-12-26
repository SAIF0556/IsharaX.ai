/**
 * Chapter games for Class 2 Hindi, chapter 12: Tosiya’s Dream (तोसिया का सपना). Book: Sarangi, bhsr112.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch12-`. Test: __tests__/chapterGames/class2/hindi/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, person, thing } from '@/lineart/gen/figures';
import { brinjal, chunni } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { hi } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { EVENTS, FLOWERS, HIDDEN, KITCHEN_COLOURS, SPICES, VEGETABLES } from '@/lineart/lessons/class2/hindi/ch12';

const words = (list: readonly string[]) => list.map(hi);
const colourOf = (t: (typeof KITCHEN_COLOURS)[number]['thing']) => KITCHEN_COLOURS.find(k => k.thing === t)?.colour ?? '';
const where = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 12,
  topicId: 'class2.hindi.12',
  games: [
    {
      id: 'c2-hindi-ch12-story-quiz',
      kind: 'quiz',
      title: bi('तोसिया का सपना: quiz', 'तोसिया का सपना: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('In the dream, what happened to the colours?', 'सपने में रंगों का क्या हुआ?'),
          options: [bi('They flew away', 'उड़ गए'), bi('They got brighter', 'और चमकीले हुए'), bi('They turned red', 'लाल हो गए')],
          answer: 0,
          why: bi('All the colours flew away and all was white.', 'सारे रंग उड़ गए और सब सफ़ेद हो गया।'),
        },
        {
          question: bi('Where did तोसिया see spices?', 'तोसिया ने मसाले कहाँ देखे?'),
          options: [bi('In the kitchen', 'रसोई में'), bi('In the garden', 'बगीचे में'), bi('At school', 'स्कूल में')],
          answer: 0,
          why: bi('The spices were kept in the kitchen.', 'मसाले रसोई में रखे थे।'),
          scene: picture(d => {
            [100, 160, 220].forEach(x => thing(d, 'bowl', { at: [x, 130], size: 26 }));
          }),
        },
        {
          question: bi('Which vegetable is this?', 'यह कौन-सी सब्ज़ी है?'),
          options: words(['बैंगन', 'गाजर', 'मटर']),
          answer: 0,
          why: bi('A long purple vegetable with a green cap: बैंगन.', 'हरी टोपी वाली लंबी सब्ज़ी बैंगन है।'),
          scene: picture(d => {
            glyph(d, brinjal, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Who went to the market with तोसिया?', 'तोसिया के साथ बाज़ार कौन गया?'),
          options: words(['मम्मी', 'नानी', 'पापा']),
          answer: 0,
          why: bi('She went with Mummy.', 'वह मम्मी के साथ गई।'),
        },
        {
          question: bi('What is this at the market?', 'बाज़ार में यह क्या है?'),
          options: words(['चुन्नी', 'पतंग', 'गुब्बारा']),
          answer: 0,
          why: bi('A long scarf: चुन्नी. Mummy went to the chunni shop.', 'लंबा दुपट्टा: चुन्नी। मम्मी चुन्नी की दुकान पर गईं।'),
          scene: picture(d => {
            glyph(d, chunni, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Whose hair is white?', 'किसके बाल सफ़ेद हैं?'),
          options: [bi('Nani’s friends', 'नानी की सहेलियों के'), bi('तोसिया’s', 'तोसिया के'), bi('Mummy’s', 'मम्मी के')],
          answer: 0,
          why: bi('Nani and her friends have white hair.', 'नानी और उनकी सहेलियों के बाल सफ़ेद हैं।'),
          scene: picture(d => {
            [110, 210].forEach(x => person(d, { at: [x, 200], pose: 'stand', look: 'woman', height: 140 }));
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch12-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      intro: bi('Put the story in order.', 'कहानी को क्रम से लगाओ।'),
      rounds: [
        { prompt: bi('Order the start of the story.', 'कहानी की शुरुआत क्रम से लगाओ।'), items: EVENTS.slice(0, 4), why: bi('Dream, kitchen, garden, then the market.', 'सपना, रसोई, बगीचा, फिर बाज़ार।') },
        { prompt: bi('Order the end of the story.', 'कहानी का अंत क्रम से लगाओ।'), items: EVENTS.slice(2, 6), why: bi('After the market she napped, then asked Nani.', 'बाज़ार के बाद वह सोई, फिर नानी से पूछा।') },
        { prompt: bi('Order these three.', 'ये तीन क्रम से लगाओ।'), items: [EVENTS[0], EVENTS[3], EVENTS[5]], why: bi('The dream comes first; the question to Nani comes last.', 'सपना सबसे पहले; नानी से सवाल सबसे आखिर में।') },
        { prompt: bi('Where did she go, in order?', 'वह कहाँ-कहाँ गई, क्रम से?'), items: [bi('Kitchen', 'रसोई'), bi('Garden', 'बगीचा'), bi('Market', 'बाज़ार')], why: bi('Kitchen, then garden, then the market.', 'पहले रसोई, फिर बगीचा, फिर बाज़ार।') },
        { prompt: bi('Make the sentence: the colours are not gone.', 'वाक्य बनाओ: रंग गायब नहीं हुए।'), items: words(['रंग', 'गायब', 'नहीं', 'हुए']), why: bi('रंग गायब नहीं हुए.', 'रंग गायब नहीं हुए।') },
      ],
    },
    {
      id: 'c2-hindi-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('तोसिया often has dreams.', 'तोसिया बहुत सपने देखती है।'), isTrue: true, why: bi('The story says she dreams a lot.', 'कहानी बताती है कि वह बहुत सपने देखती है।') },
        { statement: bi('The colours really did go away.', 'रंग सच में गायब हो गए।'), isTrue: false, why: bi('It was only a dream; she found colours everywhere.', 'यह सिर्फ़ सपना था; उसे हर जगह रंग मिले।') },
        { statement: bi('गेंदा and गुलाब grow in the garden.', 'बगीचे में गेंदा और गुलाब खिले थे।'), isTrue: true, why: bi(`The garden had ${FLOWERS.join(', ')}.`, `बगीचे में ${FLOWERS.join(', ')} थे।`) },
        { statement: bi('तोसिया saw kites in the kitchen.', 'तोसिया ने रसोई में पतंगें देखीं।'), isTrue: false, why: bi('The kites were at the market.', 'पतंगें बाज़ार में थीं।') },
        { statement: bi('Nani says her hair was black once.', 'नानी कहती हैं कि पहले उनके बाल काले थे।'), isTrue: true, why: bi('Then, she jokes, the colour went into तोसिया’s hair.', 'फिर, वे हँसकर कहती हैं, रंग तोसिया के बालों में चला गया।') },
        { statement: bi(`हल्दी is ${colourOf('मिर्च')}.`, `हल्दी ${colourOf('मिर्च')} होती है।`), isTrue: false, why: bi(`हल्दी is ${colourOf('हल्दी')}; chilli is ${colourOf('मिर्च')}.`, `हल्दी ${colourOf('हल्दी')} होती है; मिर्च ${colourOf('मिर्च')}।`) },
      ],
    },
    {
      id: 'c2-hindi-ch12-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Which word hides in the colour?', 'रंग में कौन-सा शब्द छिपा है?'), pairs: HIDDEN.map(h => ({ left: hi(h.colour), right: hi(h.inner) })), why: bi('The colour word starts with the hidden word.', 'रंग का नाम छिपे शब्द से शुरू होता है।') },
        { prompt: bi('What colour is it?', 'इसका रंग कैसा है?'), pairs: KITCHEN_COLOURS.map(k => ({ left: hi(k.thing), right: hi(k.colour) })) },
        {
          prompt: bi('Where did she see it?', 'उसने यह कहाँ देखा?'),
          pairs: [
            { left: hi('जीरा'), right: hi('रसोई') },
            { left: hi('चमेली'), right: hi('बगीचा') },
            { left: hi('चुन्नियाँ'), right: hi('बाज़ार') },
          ],
        },
        {
          prompt: bi('Which group does it belong to?', 'यह किसमें आता है?'),
          pairs: [
            { left: hi('सूरजमुखी'), right: hi('फूल') },
            { left: hi('सेम'), right: hi('सब्ज़ी') },
            { left: hi('मेथी'), right: hi('मसाला') },
          ],
        },
        {
          prompt: bi('What does the word mean?', 'शब्द का अर्थ क्या है?'),
          pairs: [
            { left: hi('सपना'), right: bi('a dream', 'नींद में दिखी बात') },
            { left: hi('घबरा गई'), right: bi('got scared', 'डर गई') },
            { left: hi('गायब'), right: bi('gone', 'कहीं नहीं') },
            { left: hi('सहेलियाँ'), right: bi('friends (girls)', 'दोस्त') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch12-sort',
      kind: 'sort',
      title: bi('Sort what she saw', 'जो देखा, छाँटो'),
      rounds: [
        { prompt: bi('Flower or vegetable?', 'फूल या सब्ज़ी?'), bins: [bi('Flower', 'फूल'), bi('Vegetable', 'सब्ज़ी')], items: where([[FLOWERS[0], 0], [VEGETABLES[0], 1], [FLOWERS[3], 0], [VEGETABLES[2], 1], [FLOWERS[4], 0], [VEGETABLES[4], 1]]) },
        { prompt: bi('Spice or flower?', 'मसाला या फूल?'), bins: [bi('Spice', 'मसाला'), bi('Flower', 'फूल')], items: where([[SPICES[1], 0], [FLOWERS[1], 1], [SPICES[2], 0], [FLOWERS[2], 1], [SPICES[4], 0]]) },
        { prompt: bi('Spice or vegetable?', 'मसाला या सब्ज़ी?'), bins: [bi('Spice', 'मसाला'), bi('Vegetable', 'सब्ज़ी')], items: where([['हल्दी', 0], ['बैंगन', 1], ['धनिया', 0], ['सेम', 1]]) },
        { prompt: bi('Kitchen or market?', 'रसोई में या बाज़ार में?'), bins: [bi('Kitchen', 'रसोई'), bi('Market', 'बाज़ार')], items: where([['मसाले', 0], ['पतंगें', 1], ['गुब्बारे', 1], ['जीरा', 0], ['चुन्नियाँ', 1]]) },
        {
          prompt: bi('Is it a colour word?', 'क्या यह रंग का नाम है?'),
          bins: [bi('Colour', 'रंग'), bi('Not a colour', 'रंग नहीं')],
          items: where([['गुलाबी', 0], ['गुलाब', 1], ['आसमानी', 0], ['आसमान', 1], ['भूरी', 0]]),
          why: bi('गुलाब and आसमान are things; गुलाबी and आसमानी are colours.', 'गुलाब और आसमान चीज़ें हैं; गुलाबी और आसमानी रंग।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch12-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'सही शब्द भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi(`मिर्च ___ रंग की होती है।`, `मिर्च ___ रंग की होती है।`), options: words([colourOf('मिर्च'), 'नीले', 'सफ़ेद']), answer: 0, why: bi('Chilli is red: लाल.', 'मिर्च लाल होती है।') },
        { sentence: bi(`हल्दी ___ रंग की होती है।`, `हल्दी ___ रंग की होती है।`), options: words(['पीले', 'काले', 'नीले']), answer: 0, why: bi('Turmeric is yellow: पीले रंग की.', 'हल्दी पीले रंग की होती है।') },
        { sentence: bi(`गुलाबी में ___ छिपा है।`, `गुलाबी में ___ छिपा है।`), options: words(['गुलाब', 'बीज', 'लाल']), answer: 0, why: bi('गुलाबी starts with गुलाब.', 'गुलाबी की शुरुआत गुलाब से होती है।') },
        { sentence: bi(`आसमानी में ___ छिपा है।`, `आसमानी में ___ छिपा है।`), options: words(['आसमान', 'आम', 'नानी']), answer: 0, why: bi('आसमानी starts with आसमान.', 'आसमानी की शुरुआत आसमान से होती है।') },
        { sentence: bi('दोपहर को तोसिया ___ गई।', 'दोपहर को तोसिया ___ गई।'), options: words(['सो', 'रो', 'खो']), answer: 0, why: bi('She came home and slept in the afternoon.', 'घर आकर वह दोपहर को सो गई।') },
        { sentence: bi('रात को वह ___ के पास सोई थी।', 'रात को वह ___ के पास सोई थी।'), options: words(['नानी', 'मम्मी', 'पापा']), answer: 0, why: bi('She slept beside Nani, whose hair is white.', 'वह नानी के पास सोई थी, जिनके बाल सफ़ेद हैं।') },
      ],
    },
  ],
};

