/**
 * Chapter games for Class 3 Hindi, chapter 17: The Talking Cave (बोलने वाली माँद). Book: Veena, chve117.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch17-`. Test: __tests__/chapterGames/class3/hindi/ch17.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { den, jackal, lionSide, mouse, net, pawPrint, pawTrail, waterfall } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { GENDER, HOOVES, IDIOMS, IF_THEN, NAMES, OPPOSITES, PAWS, STORY, SYNONYMS } from '@/lineart/lessons/class3/hindi/ch17';

const G = 196;

export const CHAPTER_17_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 17,
  topicId: 'class3.hindi.17',
  games: [
    {
      id: 'c3-hindi-ch17-story-quiz',
      kind: 'quiz',
      title: bi('The talking den', 'बोलने वाली माँद'),
      intro: bi('Questions on the story.', 'कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('What was the lion called?', 'सिंह का नाम क्या था?'),
          options: [hi(NAMES.lion), hi(NAMES.jackal), hi('मोती')],
          answer: 0,
          why: bi(`The lion was ${NAMES.lion}; the jackal was ${NAMES.jackal}.`, `सिंह का नाम ${NAMES.lion} था; सियार का ${NAMES.jackal}।`),
          scene: picture(d => {
            glyph(d, lionSide(), { at: [160, G], size: 50, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('Whose home was the den?', 'वह माँद किसका घर थी?'),
          options: [bi('the jackal’s', 'सियार का'), bi('the lion’s', 'सिंह का'), bi('a mouse’s', 'चूहे का')],
          answer: 0,
          why: bi(`${NAMES.jackal} the jackal lived in it.`, `उसमें ${NAMES.jackal} सियार रहता था।`),
        },
        {
          question: bi('Why did the lion hide in the den?', 'सिंह माँद में छिपकर क्यों बैठा?'),
          options: [bi('to catch the animal living there', 'वहाँ रहने वाले पशु को पकड़ने'), bi('to hide from the rain', 'बारिश से बचने'), bi('to hide from a hunter', 'शिकारी से छिपने')],
          answer: 0,
          why: bi('He was hungry and waited for the animal to come home.', 'वह भूखा था और पशु के लौटने का इंतज़ार कर रहा था।'),
        },
        {
          question: bi('What did the jackal see at the door?', 'सियार को द्वार पर क्या दिखा?'),
          options: [bi('the lion’s footprints', 'सिंह के पैरों के निशान'), bi('the lion’s tail', 'सिंह की पूँछ'), bi('a hunter’s net', 'शिकारी का जाल')],
          answer: 0,
          why: bi('The prints went in, and none came out.', 'निशान भीतर जाते थे, बाहर आने वाला कोई नहीं।'),
          scene: picture(d => {
            glyph(d, den, { at: [262, G], size: 58, standing: true });
            ground(d);
            pawTrail(d, [40, 218], [200, 218], 4, 9);
          }),
        },
        {
          question: bi('What did the jackal do then?', 'फिर सियार ने क्या किया?'),
          options: [bi('called out to the den', 'माँद को पुकारा'), bi('went straight in', 'सीधा भीतर चला गया'), bi('fought the lion', 'सिंह से लड़ा')],
          answer: 0,
          why: bi('He pretended the den always answers him.', 'उसने बहाना बनाया कि माँद उसे हमेशा उत्तर देती है।'),
        },
        {
          question: bi('Why did the lion answer?', 'सिंह ने उत्तर क्यों दिया?'),
          options: [bi('he believed the den talks', 'उसे लगा माँद बोलती है'), bi('he wanted a friend', 'उसे दोस्त चाहिए था'), bi('he was angry with the den', 'वह माँद से नाराज़ था')],
          answer: 0,
          why: bi('He thought the den was silent out of fear, so he answered.', 'उसे लगा माँद डर से चुप है, इसलिए उसने उत्तर दिया।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch17-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think about the story and its words.', 'कहानी और उसके शब्दों के बारे में सोचो।'),
      rounds: [
        { statement: bi('The lion found plenty of food that day.', 'उस दिन सिंह को खूब भोजन मिला।'), isTrue: false, why: bi('He did not find even a mouse.', 'उसे एक चूहा तक नहीं मिला।') },
        { statement: bi('The footprints went in, but none came out.', 'निशान भीतर गए, पर बाहर कोई नहीं आया।'), isTrue: true, why: bi('So the jackal knew the lion was inside.', 'इसी से सियार समझ गया कि सिंह भीतर है।') },
        { statement: bi('The den really talked to the jackal every day.', 'माँद सचमुच रोज़ सियार से बात करती थी।'), isTrue: false, why: bi('A den cannot talk. It was the jackal’s trick.', 'माँद बोल नहीं सकती। यह सियार की चाल थी।') },
        { statement: bi('The lion answered the jackal himself.', 'सिंह ने खुद सियार को उत्तर दिया।'), isTrue: true, why: bi('He roared, and gave himself away.', 'वह दहाड़ा और पकड़ा गया कि भीतर है।') },
        { statement: bi('The jackal went into the den after the answer.', 'उत्तर सुनकर सियार माँद में चला गया।'), isTrue: false, why: bi('He ran away at once.', 'वह तुरंत भाग गया।') },
        { statement: bi('माँद and गुफा mean the same.', 'माँद और गुफा का अर्थ एक ही है।'), isTrue: true, why: bi('Both mean a cave.', 'दोनों का अर्थ गुफा है।') },
      ],
    },
    {
      id: 'c3-hindi-ch17-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the words that mean the same.', 'समान अर्थ वाले शब्दों की जोड़ी बनाओ।'),
          pairs: SYNONYMS.map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match each word with its opposite.', 'हर शब्द को उसके उलटे अर्थ वाले शब्द से मिलाओ।'),
          pairs: OPPOSITES.map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match the saying with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: IDIOMS.map(([s, en, h]) => ({ left: hi(s), right: bi(en, h) })),
        },
        {
          prompt: bi('Match the name with who it is.', 'नाम को उसकी पहचान से मिलाओ।'),
          pairs: [
            { left: hi(NAMES.lion), right: bi('the lion', 'सिंह') },
            { left: hi(NAMES.jackal), right: bi('the jackal', 'सियार') },
            { left: hi('माँद'), right: bi('the jackal’s home', 'सियार का घर') },
          ],
        },
        {
          prompt: bi('Match the beginning with an ending.', 'वाक्य की शुरुआत को उसके अंत से मिलाओ।'),
          pairs: IF_THEN.map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Match the footprint with the animal.', 'पदचिह्न को पशु से मिलाओ।'),
          pairs: [
            { left: bi('a pad and four toes', 'गद्दी और चार उँगलियाँ'), right: hi('कुत्ता') },
            { left: bi('a hoof in two halves', 'दो हिस्सों वाला खुर'), right: hi('गाय') },
            { left: bi('three thin toes', 'तीन पतली उँगलियाँ'), right: hi('मुर्गी') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch17-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Which goes with भूल गई, which with भूल गया?', 'किसके साथ भूल गई आएगा, किसके साथ भूल गया?'),
          bins: [hi('भूल गई'), hi('भूल गया')],
          items: [...GENDER.gai.filter(([w]) => w !== 'माँद').map(([w]) => ({ text: hi(w), bin: 0 })), ...GENDER.gaya.filter(([w]) => w !== 'जाल').map(([w]) => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('More words: गई or गया?', 'और शब्द: गई या गया?'),
          bins: [hi('भूल गई'), hi('भूल गया')],
          items: [
            { text: hi('माँद'), bin: 0 },
            { text: hi('किताब'), bin: 0 },
            { text: hi('रात'), bin: 0 },
            { text: hi('जाल'), bin: 1 },
            { text: hi('घर'), bin: 1 },
            { text: hi('दिन'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does the word have चंद्रबिंदु ( ँ )?', 'क्या शब्द में चंद्रबिंदु ( ँ ) है?'),
          bins: [bi('with ँ', 'ँ वाले'), bi('without ँ', 'ँ के बिना')],
          items: [
            { text: hi('माँद'), bin: 0 },
            { text: hi('अँधेरा'), bin: 0 },
            { text: hi('गूँज'), bin: 0 },
            { text: hi('मुँह'), bin: 0 },
            { text: hi('जंगल'), bin: 1 },
            { text: hi('सिंह'), bin: 1 },
            { text: hi('गुफा'), bin: 1 },
            { text: hi('द्वार'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who did it: the lion or the jackal?', 'यह किसने किया: सिंह ने या सियार ने?'),
          bins: [bi('the lion', 'सिंह'), bi('the jackal', 'सियार')],
          items: [
            { text: bi('looked for food all day', 'दिन भर भोजन खोजा'), bin: 0 },
            { text: bi('hid in the den', 'माँद में छिपा'), bin: 0 },
            { text: bi('roared', 'दहाड़ा'), bin: 0 },
            { text: bi('saw the footprints', 'पैरों के निशान देखे'), bin: 1 },
            { text: bi('called out to the den', 'माँद को पुकारा'), bin: 1 },
            { text: bi('ran away', 'भाग गया'), bin: 1 },
          ],
        },
        {
          prompt: bi('Paw prints or hoof prints?', 'पंजे के निशान या खुर के?'),
          bins: [bi('paw', 'पंजा'), bi('hoof', 'खुर')],
          items: [...PAWS.map(w => ({ text: hi(w), bin: 0 })), ...HOOVES.map(w => ({ text: hi(w), bin: 1 }))],
        },
      ],
    },
    {
      id: 'c3-hindi-ch17-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Pick the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('The lion hid ___ the den. (inside)', 'सिंह माँद के ___ छिपा था।'),
          options: [hi('भीतर'), hi('बाहर'), hi('ऊपर')],
          answer: 0,
          why: bi('He hid inside to catch the animal.', 'वह पशु को पकड़ने के लिए भीतर छिपा था।'),
        },
        {
          sentence: bi('The jackal stood ___ the den. (outside)', 'सियार माँद के ___ खड़ा था।'),
          options: [hi('बाहर'), hi('भीतर'), hi('नीचे')],
          answer: 0,
          why: bi('He never went in.', 'वह भीतर गया ही नहीं।'),
        },
        {
          sentence: bi('In the evening it began to get ___. (dark)', 'शाम को ___ होने लगा।'),
          options: [hi('अँधेरा'), hi('उजाला'), hi('सवेरा')],
          answer: 0,
          why: bi('After evening comes the dark night.', 'शाम के बाद अँधेरी रात आती है।'),
        },
        {
          sentence: bi('Another word for शेर is ___.', 'शेर का दूसरा नाम ___ है।'),
          options: [hi('सिंह'), hi('सियार'), hi('चूहा')],
          answer: 0,
          why: bi('शेर and सिंह mean the same.', 'शेर और सिंह का अर्थ एक है।'),
        },
        {
          sentence: bi('जंगल is also called ___.', 'जंगल को ___ भी कहते हैं।'),
          options: [hi('वन'), hi('माँद'), hi('द्वार')],
          answer: 0,
          why: bi('जंगल and वन mean the same.', 'जंगल और वन का अर्थ एक है।'),
        },
        {
          sentence: bi('नदी! क्या तू भूल ___?', 'नदी! क्या तू भूल ___?'),
          options: [hi('गई'), hi('गया')],
          answer: 0,
          why: bi('नदी goes with गई, like माँद.', 'नदी के साथ गई आता है, जैसे माँद के साथ।'),
        },
        {
          sentence: bi('पहाड़! क्या तू भूल ___?', 'पहाड़! क्या तू भूल ___?'),
          options: [hi('गया'), hi('गई')],
          answer: 0,
          why: bi('पहाड़ goes with गया, like जाल.', 'पहाड़ के साथ गया आता है, जैसे जाल के साथ।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch17-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first? The lion’s part.', 'पहले क्या हुआ? सिंह वाला हिस्सा।'),
          items: STORY.slice(0, 3).map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('Then the jackal came home. Put it in order.', 'फिर सियार घर आया। क्रम से लगाओ।'),
          items: STORY.slice(2).map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('The whole story in five steps.', 'पूरी कहानी पाँच हिस्सों में।'),
          items: [STORY[0], STORY[1], STORY[3], STORY[4], STORY[5]].map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('From the smallest animal to the biggest.', 'सबसे छोटे पशु से सबसे बड़े तक।'),
          items: [hi('चूहा'), hi('सियार'), hi('सिंह'), hi('हाथी')],
        },
        {
          prompt: bi('Make the sentence: if it gets dark, we light a lamp.', 'वाक्य बनाओ: अँधेरा होने पर दीया जलाना।'),
          items: [hi('यदि'), hi('अँधेरा हुआ'), hi('तो'), hi('दीया जलाएँगे')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch17-picture-quiz',
      kind: 'quiz',
      title: bi('Look and name', 'देखो और नाम बताओ'),
      intro: bi('Name what you see.', 'जो दिखे उसका नाम बताओ।'),
      rounds: [
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: [hi('सियार'), hi('सिंह'), hi('चूहा')],
          answer: 0,
          why: bi('A jackal: big pointed ears and a bushy tail.', 'सियार: बड़े नुकीले कान और घनी पूँछ।'),
          scene: picture(d => {
            glyph(d, jackal, { at: [160, G], size: 60, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('माँद'), hi('पेड़'), hi('घर')],
          answer: 0,
          why: bi('A den: a cave in a hill, where an animal lives.', 'माँद: पहाड़ी में गुफा, जहाँ पशु रहता है।'),
          scene: picture(d => {
            glyph(d, den, { at: [160, G], size: 90, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: [hi('चूहा'), hi('सियार'), hi('बिल्ली')],
          answer: 0,
          why: bi('A mouse: small, with a long thin tail.', 'चूहा: छोटा, लंबी पतली पूँछ वाला।'),
          scene: picture(d => {
            glyph(d, mouse, { at: [160, 130], size: 80 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('जाल'), hi('झरना'), hi('बादल')],
          answer: 0,
          why: bi('A net: we say जाल! क्या तू भूल गया?', 'जाल: हम कहते हैं, जाल! क्या तू भूल गया?'),
          scene: picture(d => {
            glyph(d, net, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('झरना'), hi('नदी'), hi('पहाड़')],
          answer: 0,
          why: bi('A waterfall: water falling from a cliff.', 'झरना: ऊँचाई से गिरता पानी।'),
          scene: picture(d => {
            glyph(d, waterfall, { at: [160, 210], size: 90, standing: true });
          }),
        },
        {
          question: bi('Whose footprint is this?', 'यह किसका पदचिह्न है?'),
          options: [bi('a lion’s', 'सिंह का'), bi('a cow’s', 'गाय का'), bi('a hen’s', 'मुर्गी का')],
          answer: 0,
          why: bi('A pad and four toes: a paw. Cows have hooves.', 'गद्दी और चार उँगलियाँ: पंजा। गाय के खुर होते हैं।'),
          scene: picture(d => {
            pawPrint(d, [150, 140], 30, -Math.PI / 2);
          }),
        },
      ],
    },
  ],
};
