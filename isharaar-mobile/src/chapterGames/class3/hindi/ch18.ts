/**
 * Chapter games for Class 3 Hindi, chapter 18: We are many, yet one (हम अनेक किंतु एक). Book: Veena, chve118.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch18-`. Test: __tests__/chapterGames/class3/hindi/ch18.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { dandiya, dhokla, flag, garland, hand, idli } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { BHOOMI, FRIENDS, GREETINGS, MEANINGS, OWN_RHYMES, POET, RHYMES } from '@/lineart/lessons/class3/hindi/ch18';

export const CHAPTER_18_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 18,
  topicId: 'class3.hindi.18',
  games: [
    {
      id: 'c3-hindi-ch18-poem-quiz',
      kind: 'quiz',
      title: bi('Many, yet one', 'अनेक, फिर भी एक'),
      intro: bi('Questions on the poem.', 'कविता पर सवाल।'),
      rounds: [
        {
          question: bi('Who wrote the poem?', 'यह कविता किसने लिखी?'),
          options: [hi(POET), hi('भगवान सिंह'), hi('रामधारी सिंह दिनकर')],
          answer: 0,
          why: bi(`The poem is by ${POET}.`, `यह कविता ${POET} की है।`),
        },
        {
          question: bi('What is the poem about?', 'कविता किसके बारे में है?'),
          options: [bi('India: many people, one country', 'भारत: अनेक लोग, एक देश'), bi('a hungry lion', 'एक भूखा सिंह'), bi('the moon', 'चाँद')],
          answer: 0,
          why: bi('It says we are many, yet one.', 'कविता कहती है: हम अनेक किंतु एक।'),
        },
        {
          question: bi('Our states are many. How many countries?', 'प्रदेश अनेक हैं, देश कितने?'),
          options: [bi('one', 'एक'), bi('many', 'अनेक'), bi('two', 'दो')],
          answer: 0,
          why: bi('Many states make one country.', 'अनेक प्रदेश मिलकर एक देश बनाते हैं।'),
          scene: picture(d => {
            glyph(d, flag, { at: [160, 210], size: 70, standing: true });
          }),
        },
        {
          question: bi('In बोलियाँ हजार हैं, what does हजार mean?', 'बोलियाँ हजार हैं में हजार का अर्थ क्या है?'),
          options: [bi('very many', 'बहुत सारी'), bi('exactly 1000', 'ठीक हज़ार')],
          answer: 0,
          why: bi('The poet means a great many languages.', 'कवि का अर्थ है बहुत सारी भाषाएँ।'),
        },
        {
          question: bi('What does भारतीय वेश एक mean?', 'भारतीय वेश एक का अर्थ क्या है?'),
          options: [bi('many dresses, but all Indian', 'पहनावे अनेक, पर सब भारतीय'), bi('all Indians wear one dress', 'सब भारतीयों का एक पहनावा')],
          answer: 0,
          why: bi('India has many kinds of dress, and all Indians are one.', 'भारत में अनेक वेश-भूषाएँ हैं, और सब भारतीय एक हैं।'),
        },
        {
          question: bi('In मिला कदम, how do we walk?', 'मिला कदम में हम कैसे चलते हैं?'),
          options: [bi('together, in step', 'साथ-साथ, कदम मिलाकर'), bi('each alone', 'सब अकेले'), bi('backwards', 'उलटे')],
          answer: 0,
          why: bi('We all walk together towards one goal.', 'हम सब मिलकर एक लक्ष्य की ओर चलते हैं।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch18-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think about the poem and the children.', 'कविता और बच्चों के बारे में सोचो।'),
      rounds: [
        { statement: bi('India has only one language.', 'भारत में केवल एक भाषा है।'), isTrue: false, why: bi('India has very many languages.', 'भारत में बहुत सारी भाषाएँ हैं।') },
        { statement: bi('कंठ means the throat.', 'कंठ का अर्थ गला है।'), isTrue: true, why: bi('कंठ and गला mean the same.', 'कंठ और गला का अर्थ एक है।') },
        { statement: bi('गुरप्रीत talks in sign language.', 'गुरप्रीत संकेत भाषा में बात करता है।'), isTrue: true, why: bi('He talks with his hands.', 'वह हाथों से बात करता है।') },
        { statement: bi('पूर्वा speaks Tamil.', 'पूर्वा तमिल बोलती है।'), isTrue: false, why: bi('पूर्वा speaks Marathi; वेंकट speaks Tamil.', 'पूर्वा मराठी बोलती है; वेंकट तमिल बोलता है।') },
        { statement: bi('समक्ष means behind.', 'समक्ष का अर्थ पीछे है।'), isTrue: false, why: bi('समक्ष means in front (सामने).', 'समक्ष का अर्थ सामने है।') },
        { statement: bi('Many flowers on one thread make one garland.', 'कई फूल एक धागे में पिरोकर एक माला बनती है।'), isTrue: true, why: bi('Many, yet one, like us.', 'अनेक, फिर भी एक, हमारी तरह।') },
      ],
    },
    {
      id: 'c3-hindi-ch18-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: MEANINGS.map(([w, m]) => ({ left: hi(w), right: hi(m) })),
        },
        {
          prompt: bi('Match the child with the place.', 'बच्चे को उसकी जगह से मिलाओ।'),
          pairs: FRIENDS.slice(0, 5).map(f => ({ left: hi(f.name), right: hi(f.place) })),
        },
        {
          prompt: bi('Match the child with the food.', 'बच्चे को उसके पसंद के खाने से मिलाओ।'),
          pairs: [FRIENDS[0], FRIENDS[2], FRIENDS[3], FRIENDS[4], FRIENDS[5]].map(f => ({ left: hi(f.name), right: hi(f.likes) })),
        },
        {
          prompt: bi('Match the भूमि word with its meaning.', 'भूमि वाले शब्द को उसके अर्थ से मिलाओ।'),
          pairs: BHOOMI.map(([, w, en, h]) => ({ left: hi(w), right: bi(en, h) })),
        },
        {
          prompt: bi('Match hello with its language.', 'नमस्ते के रूप को उसकी भाषा से मिलाओ।'),
          pairs: GREETINGS.map(([g, h, en]) => ({ left: hi(g), right: bi(en, h) })),
        },
        {
          prompt: bi('Match the words that end alike.', 'एक जैसी ध्वनि वाले शब्दों की जोड़ी बनाओ।'),
          pairs: RHYMES.map(r => ({ left: hi(r[0]), right: hi(r[1]) })),
        },
      ],
    },
    {
      id: 'c3-hindi-ch18-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Which end like बोली, which like राग?', 'कौन बोली जैसे, कौन राग जैसे खत्म होते हैं?'),
          bins: [hi('बोली'), hi('राग')],
          items: [...OWN_RHYMES['बोली'].map(w => ({ text: hi(w), bin: 0 })), ...OWN_RHYMES['राग'].map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('Is it a state or a language?', 'यह प्रदेश है या भाषा?'),
          bins: [bi('state', 'प्रदेश'), bi('language', 'भाषा')],
          items: [
            { text: hi('महाराष्ट्र'), bin: 0 },
            { text: hi('तमिलनाडु'), bin: 0 },
            { text: hi('गुजरात'), bin: 0 },
            { text: hi('मणिपुर'), bin: 0 },
            { text: hi('मराठी'), bin: 1 },
            { text: hi('तमिल'), bin: 1 },
            { text: hi('गुजराती'), bin: 1 },
            { text: hi('मणिपुरी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Food, language or dance?', 'खाना, भाषा या नृत्य?'),
          bins: [bi('food', 'खाना'), bi('language', 'भाषा'), bi('dance', 'नृत्य')],
          items: [
            { text: hi('इडली सांभर'), bin: 0 },
            { text: hi('ढोकला'), bin: 0 },
            { text: hi('पूरणपोली'), bin: 0 },
            { text: hi('मराठी'), bin: 1 },
            { text: hi('तमिल'), bin: 1 },
            { text: hi('संकेत भाषा'), bin: 1 },
            { text: hi('गरबा'), bin: 2 },
            { text: hi('डांडिया'), bin: 2 },
          ],
        },
        {
          prompt: bi('In the poem, what is one and what is many?', 'कविता में क्या एक है और क्या अनेक?'),
          bins: [bi('one', 'एक'), bi('many', 'अनेक')],
          items: [
            { text: hi('देश'), bin: 0 },
            { text: hi('मातृभूमि'), bin: 0 },
            { text: hi('गीत-बोल'), bin: 0 },
            { text: hi('लक्ष्य'), bin: 0 },
            { text: hi('प्रदेश'), bin: 1 },
            { text: hi('बोलियाँ'), bin: 1 },
            { text: hi('कंठ'), bin: 1 },
            { text: hi('राग'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which end like रंग, which like हम?', 'कौन रंग जैसे, कौन हम जैसे खत्म होते हैं?'),
          bins: [hi('रंग'), hi('हम')],
          items: [
            { text: hi('अंग'), bin: 0 },
            { text: hi('संग'), bin: 0 },
            { text: hi('तंग'), bin: 0 },
            { text: hi('कदम'), bin: 1 },
            { text: hi('कम'), bin: 1 },
            { text: hi('दम'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch18-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Pick the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('कंठ means ___.', 'कंठ का अर्थ ___ है।'),
          options: [hi('गला'), hi('हाथ'), hi('सामने')],
          answer: 0,
          why: bi('कंठ is the throat.', 'कंठ यानी गला।'),
        },
        {
          sentence: bi('पूर्वा speaks ___.', 'पूर्वा ___ भाषा बोलती है।'),
          options: [hi('मराठी'), hi('तमिल'), hi('गुजराती')],
          answer: 0,
          why: bi('पूर्वा lives in Maharashtra and speaks Marathi.', 'पूर्वा महाराष्ट्र की है और मराठी बोलती है।'),
        },
        {
          sentence: bi('वेंकट likes to eat ___.', 'वेंकट को खाने में ___ पसंद है।'),
          options: [hi('इडली सांभर'), hi('ढोकला'), hi('एरोम्बा')],
          answer: 0,
          why: bi('वेंकट is from Tamil Nadu.', 'वेंकट तमिलनाडु का है।'),
        },
        {
          sentence: bi('गुरप्रीत talks in ___ भाषा.', 'गुरप्रीत ___ भाषा में बात करता है।'),
          options: [hi('संकेत'), hi('मराठी'), hi('तमिल')],
          answer: 0,
          why: bi('He talks with his hands: sign language.', 'वह हाथों से बात करता है: संकेत भाषा।'),
        },
        {
          sentence: bi('मातृ + भूमि = ___', 'मातृ + भूमि = ___'),
          options: [hi('मातृभूमि'), hi('रणभूमि'), hi('पितृभूमि')],
          answer: 0,
          why: bi('मातृभूमि means motherland.', 'मातृभूमि यानी अपनी धरती, माँ जैसी।'),
        },
        {
          sentence: bi('हंसा loves the ___ dance.', 'हंसा को ___ नृत्य पसंद है।'),
          options: [hi('गरबा-डांडिया'), hi('भांगड़ा'), hi('कथक')],
          answer: 0,
          why: bi('हंसा is from Gujarat.', 'हंसा गुजरात की है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch18-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the title of the poem in order.', 'कविता का शीर्षक क्रम से लगाओ।'),
          items: [hi('हम'), hi('अनेक'), hi('किंतु'), hi('एक')],
        },
        {
          prompt: bi('The poem’s ideas, in order.', 'कविता की बातें, क्रम से।'),
          items: [bi('many states, one country', 'प्रदेश अनेक, देश एक'), bi('many languages, one song', 'बोलियाँ अनेक, गीत एक'), bi('one land, walking in step', 'भूमि एक, मिलकर कदम')],
        },
        {
          prompt: bi('Make the sentence: my name is Venkat.', 'वाक्य बनाओ: मेरा नाम वेंकट है।'),
          items: [hi('मेरा'), hi('नाम'), hi('वेंकट'), hi('है')],
        },
        {
          prompt: bi('Make the sentence: Purva speaks Marathi.', 'वाक्य बनाओ: पूर्वा मराठी बोलती है।'),
          items: [hi('पूर्वा'), hi('मराठी'), hi('भाषा'), hi('बोलती है')],
        },
        {
          prompt: bi('How a garland is made.', 'माला कैसे बनती है?'),
          items: [bi('pick many kinds of flowers', 'तरह-तरह के फूल चुनो'), bi('thread them one by one', 'एक-एक करके धागे में पिरोओ'), bi('tie the ends: one garland', 'सिरे बाँधो: एक माला')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch18-picture-quiz',
      kind: 'quiz',
      title: bi('Look and name', 'देखो और नाम बताओ'),
      intro: bi('Name what you see.', 'जो दिखे उसका नाम बताओ।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('माला'), hi('झंडा'), hi('पेड़')],
          answer: 0,
          why: bi('Many flowers on one thread: a garland.', 'एक धागे में कई फूल: माला।'),
          scene: picture(d => {
            glyph(d, garland, { at: [160, 120], size: 100 });
          }),
        },
        {
          question: bi('Whose favourite food is this?', 'यह किसका पसंदीदा खाना है?'),
          options: [hi('वेंकट'), hi('हंसा'), hi('अथोइबी')],
          answer: 0,
          why: bi('Idli sambhar: वेंकट’s favourite.', 'इडली सांभर: वेंकट को पसंद है।'),
          scene: picture(d => {
            glyph(d, idli, { at: [160, 110], size: 100 });
          }),
        },
        {
          question: bi('Which dance needs these sticks?', 'ये डंडियाँ किस नृत्य में काम आती हैं?'),
          options: [hi('डांडिया'), hi('कथक'), hi('भांगड़ा')],
          answer: 0,
          why: bi('हंसा loves garba-dandiya, danced with sticks.', 'हंसा को गरबा-डांडिया पसंद है, जो डंडियों से होता है।'),
          scene: picture(d => {
            glyph(d, dandiya, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('What is this hand doing?', 'यह हाथ क्या कर रहा है?'),
          options: [bi('making a sign', 'संकेत कर रहा है'), bi('eating', 'खा रहा है'), bi('sleeping', 'सो रहा है')],
          answer: 0,
          why: bi('Sign language is made with the hands, like गुरप्रीत’s.', 'संकेत भाषा हाथों से बनती है, जैसे गुरप्रीत की।'),
          scene: picture(d => {
            glyph(d, hand, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('What is this food from Gujarat?', 'गुजरात का यह खाना क्या है?'),
          options: [hi('ढोकला'), hi('इडली'), hi('रोटी')],
          answer: 0,
          why: bi('Soft square dhokla: हंसा likes it.', 'नरम चौकोर ढोकला: हंसा को पसंद है।'),
          scene: picture(d => {
            glyph(d, dhokla, { at: [160, 110], size: 100 });
          }),
        },
      ],
    },
  ],
};
