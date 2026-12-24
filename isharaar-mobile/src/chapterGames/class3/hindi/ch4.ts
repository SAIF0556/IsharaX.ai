/**
 * Chapter games for Class 3 Hindi, chapter 4: Baya, Our Bird Queen! (बया हमारी चिड़िया रानी!). Book: Veena,
 * chve104.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch4-`. Test: __tests__/chapterGames/class3/hindi/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph } from '@/lineart/gen/figures';
import { bayaNest, blackBird, parrot, tank } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { BIRD_RIDDLES, ENDING_PAIRS, KETAKI_STEPS, OPPOSITES, PLURALS, POET, pluralOf, reversed } from '@/lineart/lessons/class3/hindi/ch4';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 4,
  topicId: 'class3.hindi.4',
  games: [
    {
      id: 'c3-hindi-ch4-poem-quiz',
      kind: 'quiz',
      title: bi('The baya poem', 'बया की कविता'),
      intro: bi(`Questions on the poem by ${POET}.`, `${POET} की कविता पर सवाल।`),
      rounds: [
        {
          question: bi('Where does the baya hang its nest?', 'बया अपना घोंसला कहाँ लटकाती है?'),
          options: [bi('on a high branch', 'ऊँची डाली पर'), bi('on the ground', 'ज़मीन पर'), bi('in a river', 'नदी में')],
          answer: 0,
          why: bi('It hangs from a high branch, safe from harm.', 'घोंसला ऊँची डाली से लटका रहता है।'),
          scene: picture(d => {
            d.path([[30, 40], [290, 30]], { stroke: 4 });
            glyph(d, bayaNest, { at: [180, 100], size: 60 });
          }),
        },
        {
          question: bi('Where does the baya get its grain?', 'बया दाना कहाँ से लाती है?'),
          options: [bi('from the fields', 'खेतों से'), bi('from a shop', 'दुकान से'), bi('from the river', 'नदी से')],
          answer: 0,
          why: bi('She flies to the fields for grain.', 'वह खेतों से दाना लाती है।'),
        },
        {
          question: bi('What will the children fill the हौज with?', 'बच्चे हौज में क्या भरेंगे?'),
          options: [bi('sweet, cool water', 'मीठा ठंडा पानी'), bi('grain', 'दाने'), bi('straws', 'तिनके')],
          answer: 0,
          why: bi('A हौज is a water tank.', 'हौज पानी की टंकी है।'),
          scene: picture(d => {
            glyph(d, tank, { at: [160, 130], size: 70 });
          }),
        },
        {
          question: bi('How will the children watch the chicks?', 'बच्चे चूज़ों की निगरानी कैसे करेंगे?'),
          options: [bi('by turns, one after another', 'बारी-बारी से'), bi('all asleep', 'सोते-सोते'), bi('from far away', 'दूर से')],
          answer: 0,
          why: bi('बारी-बारी means taking turns.', 'बारी-बारी यानी एक के बाद एक।'),
        },
        {
          question: bi('What do the chicks become when they fly away?', 'उड़ जाने पर चूज़े क्या बनेंगे?'),
          options: [hi('बया'), hi('तोता'), hi('कौआ')],
          answer: 0,
          why: bi('Baya chicks grow into bayas.', 'बया के बच्चे बड़े होकर बया ही बनते हैं।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: the baya', 'सही या गलत: बया'),
      intro: bi('Think about the poem.', 'कविता के बारे में सोचो।'),
      rounds: [
        { statement: bi('The baya builds its nest with straws.', 'बया तिनकों से घोंसला बनाती है।'), isTrue: true, why: bi('She brings तिनके and weaves them.', 'वह तिनके लाकर बुनती है।') },
        { statement: bi('The children want the baya to go far away.', 'बच्चे चाहते हैं कि बया दूर चली जाए।'), isTrue: false, why: bi('They say they will not let her go far.', 'वे उसे दूर नहीं जाने देंगे।') },
        { statement: bi('The poem calls the baya a queen (रानी).', 'कविता बया को रानी कहती है।'), isTrue: true, why: bi('चिड़िया रानी: bird queen.', 'चिड़िया रानी कहकर पुकारा है।') },
        { statement: bi('Chicks come out of eggs.', 'अंडों से चूज़े निकलते हैं।'), isTrue: true, why: bi('The baya sits on her eggs until they hatch.', 'बया अंडों पर बैठती है, फिर बच्चे निकलते हैं।') },
        { statement: bi('The children tell the baya to cry.', 'बच्चे बया से रोने को कहते हैं।'), isTrue: false, why: bi('They say: do not cry (मत रोना).', 'वे कहते हैं: मत रोना।') },
      ],
    },
    {
      id: 'c3-hindi-ch4-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match each word with its opposite.', 'हर शब्द को उसके विपरीत से मिलाओ।'),
          pairs: OPPOSITES.map(([w, o]) => ({ left: hi(w), right: hi(o) })),
        },
        {
          prompt: bi('Match each word with the word it makes turned round.', 'शब्द को उलटकर बने शब्द से मिलाओ।'),
          pairs: ['नदी', 'बस', 'नीरा', 'खीरा', 'दबा'].map(w => ({ left: hi(w), right: hi(reversed(w)) })),
        },
        {
          prompt: bi('Match the words that end alike.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: ENDING_PAIRS.slice(0, 5).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match one with many.', 'एक को अनेक से मिलाओ।'),
          pairs: PLURALS.map(([one, many]) => ({ left: hi(one), right: hi(many) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('हौज'), right: bi('water tank', 'पानी की टंकी') },
            { left: hi('निगरानी'), right: bi('watching over', 'देखभाल') },
            { left: hi('तिनका'), right: bi('a dry straw', 'सूखी घास का टुकड़ा') },
            { left: hi('आँगन'), right: bi('courtyard', 'घर का खुला हिस्सा') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch4-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it one, or many?', 'एक है या अनेक?'),
          bins: [bi('one', 'एक'), bi('many', 'अनेक')],
          items: [
            ...PLURALS.map(([one]) => ({ text: hi(one), bin: 0 })),
            ...PLURALS.map(([, many]) => ({ text: hi(many), bin: 1 })),
          ],
        },
        {
          prompt: bi('Baya’s work, or your work?', 'बया का काम या तुम्हारा काम?'),
          bins: [bi('baya', 'बया'), bi('me', 'मैं')],
          items: [
            { text: bi('bring straws', 'तिनके लाना'), bin: 0 },
            { text: bi('weave a nest', 'घोंसला बुनना'), bin: 0 },
            { text: bi('sit on eggs', 'अंडे सेना'), bin: 0 },
            { text: bi('get ready for school', 'स्कूल के लिए तैयार होना'), bin: 1 },
            { text: bi('do homework', 'गृहकार्य करना'), bin: 1 },
            { text: bi('brush my teeth', 'दाँत साफ़ करना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which word ends like पानी, which like लाती?', 'कौन पानी जैसा, कौन लाती जैसा?'),
          bins: [hi('पानी'), hi('लाती')],
          items: [
            { text: hi('रानी'), bin: 0 },
            { text: hi('नानी'), bin: 0 },
            { text: hi('कहानी'), bin: 0 },
            { text: hi('बनाती'), bin: 1 },
            { text: hi('गाती'), bin: 1 },
            { text: hi('जाती'), bin: 1 },
          ],
        },
        {
          prompt: bi('What do we build a house with? What does the baya use?', 'हमारा घर किससे बनता है? बया का किससे?'),
          bins: [bi('our house', 'हमारा घर'), bi('baya’s nest', 'बया का घोंसला')],
          items: [
            { text: bi('bricks', 'ईंटें'), bin: 0 },
            { text: bi('cement', 'सीमेंट'), bin: 0 },
            { text: bi('iron rods', 'लोहे की छड़ें'), bin: 0 },
            { text: hi('तिनके'), bin: 1 },
            { text: bi('grass blades', 'घास की पत्तियाँ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which bird is green, which is black?', 'कौन-सा पक्षी हरा, कौन-सा काला?'),
          bins: [bi('green', 'हरा'), bi('black', 'काला')],
          items: [
            { text: hi('तोता'), bin: 0 },
            { text: hi('कोयल'), bin: 1 },
            { text: hi('कौआ'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('One तिनका, many ___.', 'एक तिनका, अनेक ___।'),
          options: [hi(pluralOf('तिनका')), hi('तिनकी'), hi('तिनको')],
          answer: 0,
          why: bi('ा becomes े: तिनका → तिनके.', 'ा बदलकर े: तिनका → तिनके।'),
        },
        {
          sentence: bi('The opposite of ठंडा is ___.', 'ठंडा का विपरीत है ___।'),
          options: [hi('गर्म'), hi('नीची'), hi('निकट')],
          answer: 0,
          why: bi('ठंडा is cold; गर्म is hot.', 'ठंडा का उलटा गर्म।'),
        },
        {
          sentence: bi(`Turn नदी round and you get ___.`, `नदी को उलटो तो बनता है ___।`),
          options: [hi(reversed('नदी')), hi('दनी'), hi('नीद')],
          answer: 0,
          why: bi('न दी → दी न.', 'न दी → दी न।'),
        },
        {
          sentence: bi('The children will fill the ___ with grain.', 'बच्चे ___ को दानों से भर देंगे।'),
          options: [hi('आँगन'), hi('हौज'), hi('नदी')],
          answer: 0,
          why: bi('Grain goes in the courtyard; water goes in the हौज.', 'आँगन में दाने, हौज में पानी।'),
        },
        {
          sentence: bi('रानी ends like ___.', 'रानी का अंत ___ जैसा है।'),
          options: [hi('पानी'), hi('लाती'), hi('तिनके')],
          answer: 0,
          why: bi('Both end in ानी.', 'दोनों के अंत में ानी है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('केतकी’s house for the baya: first to last.', 'केतकी का बया-घर: पहले से आखिर तक।'),
          items: KETAKI_STEPS.slice(0, 5).map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('The baya’s story: first to last.', 'बया की कहानी: पहले से आखिर तक।'),
          items: [bi('builds a nest', 'घोंसला बनाती है'), bi('lays eggs', 'अंडे देती है'), bi('chicks hatch', 'चूज़े निकलते हैं'), bi('wings grow', 'पर निकलते हैं'), bi('chicks fly away', 'चूज़े उड़ जाते हैं')],
        },
        {
          prompt: bi('Make a sentence: the baya makes a nest.', 'वाक्य बनाओ: बया घोंसला बनाती है।'),
          items: [hi('बया'), hi('घोंसला'), hi('बनाती'), hi('है')],
        },
        {
          prompt: bi('Make a sentence: do not cry, bird queen.', 'वाक्य बनाओ: तू मत रोना चिड़िया रानी।'),
          items: [hi('तू'), hi('मत'), hi('रोना'), hi('चिड़िया'), hi('रानी')],
        },
        {
          prompt: bi('Put the blocks in order to write कहानी.', 'खाने जोड़कर कहानी लिखो।'),
          items: [hi('क'), hi('हा'), hi('नी')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch4-bird-quiz',
      kind: 'quiz',
      title: bi('Which bird?', 'कौन-सा पक्षी?'),
      intro: bi('Look at the bird or read the riddle.', 'पक्षी देखो या पहेली पढ़ो।'),
      rounds: [
        {
          question: bi('Green clothes and a red beak. Who?', 'हरे कपड़े और लाल चोंच। कौन?'),
          options: BIRD_RIDDLES.map(hi),
          answer: 0,
          why: bi('A parrot (तोता).', 'तोता।'),
          scene: picture(d => {
            glyph(d, parrot, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Black, with a sweet song everyone loves. Who?', 'काली, मीठा गीत जो सबको भाए। कौन?'),
          options: [hi(BIRD_RIDDLES[1]), hi(BIRD_RIDDLES[0]), hi(BIRD_RIDDLES[2])],
          answer: 0,
          why: bi('The koel (कोयल) sings sweetly.', 'कोयल मीठा गाती है।'),
          scene: picture(d => {
            glyph(d, blackBird(true), { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Black, on the roof in the morning, in every village. Who?', 'काला, सुबह छत पर, हर गाँव में। कौन?'),
          options: [hi(BIRD_RIDDLES[2]), hi(BIRD_RIDDLES[1]), hi(BIRD_RIDDLES[0])],
          answer: 0,
          why: bi('The crow (कौआ) caws: काँव-काँव.', 'कौआ काँव-काँव करता है।'),
        },
        {
          question: bi('Which bird hangs a woven nest from a branch?', 'कौन-सी चिड़िया डाली से बुना घोंसला लटकाती है?'),
          options: [hi('बया'), hi('कौआ'), hi('मुर्गी')],
          answer: 0,
          why: bi('The baya is a weaver bird.', 'बया बुनकर चिड़िया है।'),
          scene: picture(d => {
            d.path([[30, 40], [290, 30]], { stroke: 4 });
            glyph(d, bayaNest, { at: [200, 100], size: 60 });
            animal(d, 'bird', { at: [100, 120], scale: 1.2 });
          }),
        },
        {
          question: bi('Whom does the poem call चिड़िया रानी?', 'कविता में चिड़िया रानी किसे कहा है?'),
          options: [hi('बया'), hi('कोयल'), hi('तोता')],
          answer: 0,
          why: bi('The poem talks to the baya and calls her the bird queen.', 'कविता बया से बात करती है और उसे चिड़िया रानी कहती है।'),
        },
      ],
    },
  ],
};
