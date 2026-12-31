/**
 * Chapter games for Class 4 Hindi, chapter 3: Neem (नीम). Book: Veena, dhve103.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch3-`. Test: __tests__/chapterGames/class4/hindi/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import {
  cactus,
  datun,
  factory,
  mangoLeaf,
  mapSheet,
  neemTree,
  papayaLeaf,
  peepalLeaf,
  semalLeaf,
  wristwatch,
} from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { ACTIONS, BASKET, LEAF_SHAPES, PLANT_STEPS, PRA_WORDS } from '@/lineart/lessons/class4/hindi/ch3';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 3,
  topicId: 'class4.hindi.3',
  games: [
    {
      id: 'c4-hindi-ch3-poem-quiz',
      kind: 'quiz',
      title: bi('The neem poem', 'नीम कविता'),
      intro: bi('Questions on the poem.', 'कविता पर सवाल।'),
      rounds: [
        {
          question: bi('Which bird is NOT named in the poem?', 'किस पक्षी का नाम कविता में नहीं है?'),
          options: [hi('मोर'), hi('कौआ'), hi('तोता'), hi('चिड़िया')],
          answer: 0,
          why: bi('The poem names चिड़िया, कौआ and तोता.', 'कविता में चिड़िया, कौआ और तोता हैं।'),
        },
        {
          question: bi('The neem is not a doctor. What does it still do?', 'नीम डॉक्टर नहीं है। फिर भी क्या करता है?'),
          options: [bi('gives sweets', 'मिठाई देता है'), bi('drives away illness', 'रोग भगाता है'), bi('makes noise', 'शोर करता है')],
          answer: 1,
          why: bi('Its leaves and twigs are used as medicine.', 'उसकी पत्तियाँ और टहनियाँ दवा का काम करती हैं।'),
        },
        {
          question: bi('What does the neem do to dirty air?', 'नीम गंदी हवा का क्या करता है?'),
          options: [bi('makes it clean', 'उसे शुद्ध बनाता है'), bi('makes it hot', 'उसे गर्म करता है'), bi('stops it', 'उसे रोक देता है')],
          answer: 0,
          why: bi('Trees help clean the air.', 'पेड़ हवा को साफ़ करने में मदद करते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, factory, { at: [80, 196], size: 50, standing: true });
            glyph(d, neemTree, { at: [220, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('The neem is bitter, but it teaches us to keep our heart…', 'नीम कड़वा है, पर सिखाता है कि मन रखो…'),
          options: [hi('कड़वा'), hi('खट्टा'), hi('मीठा')],
          answer: 2,
          why: bi('Bitter body, sweet heart.', 'तन कड़वा, मन मीठा।'),
        },
        {
          question: bi('What does the neem take from anyone?', 'नीम किसी से क्या लेता है?'),
          options: [bi('nothing at all', 'कुछ भी नहीं'), bi('water and food', 'पानी और खाना'), bi('the birds’ fruit', 'पक्षियों के फल')],
          answer: 0,
          why: bi('It gives so much and takes nothing.', 'वह बहुत देता है, कुछ नहीं लेता।'),
        },
        {
          question: bi('In the poem, नेह means…', 'कविता में नेह का अर्थ है…'),
          options: [bi('love', 'प्यार'), bi('rain', 'बारिश'), bi('leaf', 'पत्ता')],
          answer: 0,
          why: bi('नेह is love and care.', 'नेह यानी प्यार और स्नेह।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: neem', 'सही या गलत: नीम'),
      intro: bi('Think about the neem tree.', 'नीम के पेड़ के बारे में सोचो।'),
      rounds: [
        { statement: bi('Neem leaves taste sweet.', 'नीम की पत्तियाँ मीठी होती हैं।'), isTrue: false, why: bi('They are bitter (कड़वी).', 'वे कड़वी होती हैं।') },
        { statement: bi('A neem twig can be used to clean teeth.', 'नीम की टहनी से दाँत साफ़ कर सकते हैं।'), isTrue: true, why: bi('It is called a दातुन.', 'इसे दातुन कहते हैं।') },
        { statement: bi('The fruit of the neem is called निबौरी.', 'नीम के फल को निबौरी कहते हैं।'), isTrue: true, why: bi('Yes, निबौरी.', 'हाँ, निबौरी।') },
        { statement: bi('Neem is a medicine tree.', 'नीम औषधीय वृक्ष है।'), isTrue: true, why: bi('Its twigs, leaves and fruit are useful as medicine.', 'उसकी टहनियाँ, पत्तियाँ और फल दवा के काम आते हैं।') },
        { statement: bi('In the poem, नीम is स्त्रीलिंग.', 'कविता में नीम स्त्रीलिंग है।'), isTrue: false, why: bi('The poem says लहराता, हँसता: पुल्लिंग.', 'कविता कहती है लहराता, हँसता: पुल्लिंग।') },
        { statement: bi('Cactus (नागफनी) needs a lot of water.', 'नागफनी को बहुत पानी चाहिए।'), isTrue: false, why: bi('It needs little water.', 'उसे कम पानी चाहिए।') },
      ],
    },
    {
      id: 'c4-hindi-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Which leaf looks like what?', 'कौन-सी पत्ती किस जैसी?'),
          pairs: LEAF_SHAPES.slice(0, 4).map(s => ({ left: hi(s.leaf), right: bi(s.en, s.hi) })),
        },
        {
          prompt: bi('Match the doing word with its meaning.', 'क्रिया को उसके अर्थ से मिलाओ।'),
          pairs: ACTIONS.map(a => ({ left: hi(a.word), right: bi(a.en, a.hi) })),
        },
        {
          prompt: bi('Match the riddle with its answer.', 'पहेली को उत्तर से मिलाओ।'),
          pairs: [
            { left: bi('hides in पगरी, गगरी, नगरी', 'पगरी, गगरी, नगरी में'), right: hi('गरी') },
            { left: bi('cannot run, yet is tied on', 'भागती नहीं, फिर भी बँधती'), right: hi('हाथ घड़ी') },
            { left: bi('rivers and seas, but no cars', 'नदी-समुद्र, पर गाड़ी नहीं'), right: hi('मानचित्र') },
            { left: bi('seen, but never touched', 'दिखती है, छूते नहीं'), right: hi('छाया') },
          ],
        },
        {
          prompt: bi('Which part of the neem is used how?', 'नीम का कौन-सा भाग किस काम आता है?'),
          pairs: [
            { left: bi('soft twig', 'कोमल टहनी'), right: bi('to clean teeth', 'दाँत साफ़ करने') },
            { left: bi('dry leaves', 'सूखी पत्तियाँ'), right: bi('kept in grain', 'अनाज में रखने') },
            { left: bi('branches', 'डालियाँ'), right: bi('for a swing', 'झूला डालने') },
          ],
        },
        {
          prompt: bi('Match the girl’s word with the boy’s word.', 'लड़की वाले शब्द को लड़के वाले से मिलाओ।'),
          pairs: [
            { left: hi('पढ़ती'), right: hi('पढ़ता') },
            { left: hi('गाती'), right: hi('गाता') },
            { left: hi('हँसती'), right: hi('हँसता') },
            { left: hi('खट्टी'), right: hi('खट्टा') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch3-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('स्त्रीलिंग or पुल्लिंग?', 'स्त्रीलिंग या पुल्लिंग?'),
          bins: [hi('स्त्रीलिंग'), hi('पुल्लिंग')],
          items: [...BASKET.स्त्रीलिंग.slice(0, 3).map(w => ({ text: hi(w), bin: 0 })), ...BASKET.पुल्लिंग.slice(0, 3).map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('Who does it: a girl or a boy?', 'कौन करता है: लड़की या लड़का?'),
          bins: [bi('girl', 'लड़की'), bi('boy', 'लड़का')],
          items: [
            { text: hi('पतंग उड़ाती है'), bin: 0 },
            { text: hi('पुस्तक पढ़ती है'), bin: 0 },
            { text: hi('झूला झूलती है'), bin: 0 },
            { text: hi('पतंग उड़ाता है'), bin: 1 },
            { text: hi('गीत गाता है'), bin: 1 },
            { text: hi('दौड़ता है'), bin: 1 },
          ],
        },
        {
          prompt: bi('Starts with प्र or with प?', 'प्र से शुरू या प से?'),
          bins: [hi('प्र'), hi('प')],
          items: [...PRA_WORDS.slice(0, 4).map(w => ({ text: hi(w), bin: 0 })), { text: hi('पत्ता'), bin: 1 }, { text: hi('पतंग'), bin: 1 }, { text: hi('परी'), bin: 1 }],
        },
        {
          prompt: bi('A medicine plant or not?', 'औषधीय पौधा है या नहीं?'),
          bins: [bi('medicine plant', 'औषधीय'), bi('not used as medicine', 'औषधीय नहीं')],
          items: [
            { text: hi('नीम'), bin: 0 },
            { text: hi('तुलसी'), bin: 0 },
            { text: hi('आँवला'), bin: 0 },
            { text: hi('नागफनी'), bin: 1 },
            { text: hi('खजूर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Bitter or sweet?', 'कड़वा या मीठा?'),
          bins: [hi('कड़वा'), hi('मीठा')],
          items: [
            { text: hi('नीम की पत्ती'), bin: 0 },
            { text: hi('करेला'), bin: 0 },
            { text: hi('आम'), bin: 1 },
            { text: hi('गुड़'), bin: 1 },
            { text: hi('शहद'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch3-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Plant a seed in a pot.', 'गमले में बीज लगाओ।'), items: PLANT_STEPS.map(s => bi(s.en, s.hi)) },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('नीम'), hi('रोग'), hi('भगाता'), hi('है')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('लड़की'), hi('पुस्तक'), hi('पढ़ती'), hi('है')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('मनीषा'), hi('पतंग'), hi('उड़ाती'), hi('है')] },
        {
          prompt: bi('From smallest leaf to biggest.', 'सबसे छोटी पत्ती से सबसे बड़ी तक।'),
          items: [hi('इमली'), hi('नीम'), hi('केला'), hi('हाथीकान')],
        },
      ],
    },
    {
      id: 'c4-hindi-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('The girl ___ a song.', 'लड़की गीत ___ है।'), options: [hi('गाती'), hi('गाता'), hi('गाते')], answer: 0, why: bi('लड़की is स्त्रीलिंग: गाती.', 'लड़की स्त्रीलिंग है: गाती।') },
        { sentence: bi('Arvind ___ on the swing.', 'अरविंद झूला ___ है।'), options: [hi('झूलती'), hi('झूलता'), hi('झूलते')], answer: 1, why: bi('अरविंद is a boy: झूलता.', 'अरविंद लड़का है: झूलता।') },
        { sentence: bi('इमली ___ है.', 'इमली ___ है।'), options: [hi('खट्टा'), hi('खट्टी'), hi('मीठा')], answer: 1, why: bi('इमली is स्त्रीलिंग: खट्टी.', 'इमली स्त्रीलिंग है: खट्टी।') },
        { sentence: bi('Smoke makes the air ___.', 'धुआँ हवा को ___ करता है।'), options: [hi('प्रदूषित'), hi('प्रसन्न'), hi('प्रणाम')], answer: 0, why: bi('प्रदूषित means dirty.', 'प्रदूषित यानी गंदा।') },
        { sentence: bi('The neem is always ___ (happy).', 'नीम हमेशा ___ रहता है।'), options: [hi('प्रदूषित'), hi('प्रसन्न'), hi('प्रश्न')], answer: 1, why: bi('प्रसन्न means happy.', 'प्रसन्न यानी खुश।') },
        { sentence: bi('We hang a ___ of mango leaves on the door.', 'दरवाज़े पर आम की पत्तियों का ___ लगाते हैं।'), options: [hi('दातुन'), hi('निबौरी'), hi('बंदनवार')], answer: 2, why: bi('A बंदनवार is a string of leaves.', 'बंदनवार पत्तियों की लड़ी है।') },
      ],
    },
    {
      id: 'c4-hindi-ch3-picture-quiz',
      kind: 'quiz',
      title: bi('Name the picture', 'चित्र पहचानो'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और नाम चुनो।'),
      rounds: [
        {
          question: bi('Which leaf is this? It is shaped like a star.', 'यह कौन-सी पत्ती है? तारे जैसी है।'),
          options: [hi('पपीता'), hi('पीपल'), hi('आम')],
          answer: 0,
          why: bi('Papaya leaves look like a star.', 'पपीते की पत्ती तारे जैसी होती है।'),
          scene: picture(d => glyph(d, papayaLeaf, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('Which leaf is this? It is shaped like a heart.', 'यह कौन-सी पत्ती है? दिल जैसी है।'),
          options: [hi('पपीता'), hi('पीपल'), hi('सेमल')],
          answer: 1,
          why: bi('Peepal leaves look like a heart.', 'पीपल की पत्ती दिल जैसी होती है।'),
          scene: picture(d => glyph(d, peepalLeaf, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('Which leaf is this? It is like a hand.', 'यह कौन-सी पत्ती है? पंजे जैसी है।'),
          options: [hi('आम'), hi('इमली'), hi('सेमल')],
          answer: 2,
          why: bi('Semal leaves spread like fingers.', 'सेमल की पत्ती उँगलियों जैसी फैली होती है।'),
          scene: picture(d => glyph(d, semalLeaf, { at: [160, 130], size: 80 })),
        },
        {
          question: bi('These long leaves make a बंदनवार. Which tree?', 'इन लंबी पत्तियों से बंदनवार बनता है। कौन-सा पेड़?'),
          options: [hi('आम'), hi('केला'), hi('नीम')],
          answer: 0,
          why: bi('Mango leaves are long and pointed.', 'आम की पत्ती लंबी और नुकीली होती है।'),
          scene: picture(d => glyph(d, mangoLeaf, { at: [160, 120], size: 90 })),
        },
        {
          question: bi('What is this neem twig for teeth called?', 'दाँतों के लिए इस नीम की टहनी को क्या कहते हैं?'),
          options: [hi('दातुन'), hi('तुलसी'), hi('गरी')],
          answer: 0,
          why: bi('A दातुन cleans teeth.', 'दातुन से दाँत साफ़ होते हैं।'),
          scene: picture(d => glyph(d, datun, { at: [160, 120], size: 90 })),
        },
        {
          question: bi('Which riddle answer is this?', 'यह किस पहेली का उत्तर है?'),
          options: [hi('हाथ घड़ी'), hi('मानचित्र'), hi('छाया')],
          answer: 1,
          why: bi('A map has rivers and seas, but no cars.', 'मानचित्र में नदी-समुद्र हैं, पर गाड़ियाँ नहीं।'),
          scene: picture(d => glyph(d, mapSheet, { at: [160, 120], size: 100 })),
        },
        {
          question: bi('It cannot run, yet people tie it on. What is it?', 'भाग नहीं सकती, फिर भी लोग बाँधते हैं। क्या है?'),
          options: [hi('छाया'), hi('मानचित्र'), hi('हाथ घड़ी')],
          answer: 2,
          why: bi('We tie a watch on the wrist.', 'हाथ घड़ी कलाई पर बाँधते हैं।'),
          scene: picture(d => glyph(d, wristwatch, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('This plant has thorns and needs little water. Its name?', 'इस पौधे में काँटे हैं और कम पानी चाहिए। नाम?'),
          options: [hi('तुलसी'), hi('नागफनी'), hi('नीम')],
          answer: 1,
          why: bi('A cactus (नागफनी) stores water.', 'नागफनी कम पानी में जीती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, cactus, { at: [160, 196], size: 80, standing: true });
          }),
        },
      ],
    },
  ],
};
