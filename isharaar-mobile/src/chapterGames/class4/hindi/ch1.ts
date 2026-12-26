/**
 * Chapter games for Class 4 Hindi, chapter 1: The Bird’s Song (चिड़िया का गीत). Book: Veena, dhve101.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch1-`. Test: __tests__/chapterGames/class4/hindi/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { bat, blackBird, chickInEgg, hangingBat, heron, nest, owl, parrot, peaPod, peacock, plane, pomegranate, sugarcane } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { BIRD_FOOD, HOMES, OPPOSITES, SARLA, SU_WORDS, manyOf, oppositeOf, withSu } from '@/lineart/lessons/class4/hindi/ch1';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 1,
  topicId: 'class4.hindi.1',
  games: [
    {
      id: 'c4-hindi-ch1-poem-quiz',
      kind: 'quiz',
      title: bi('The bird’s song', 'चिड़िया का गीत'),
      intro: bi('Questions on the poem. Look at the picture and choose.', 'कविता पर सवाल। चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What was the bird’s very first home?', 'चिड़िया का सबसे पहला घर क्या था?'),
          options: [hi('अंडा'), hi('घोंसला'), hi('शाखाएँ')],
          answer: 0,
          why: bi('She began inside an egg.', 'वह अंडे के अंदर थी।'),
          scene: picture(d => {
            glyph(d, chickInEgg, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('What was her nest made of?', 'उसका घोंसला किससे बना था?'),
          options: [bi('dry straws', 'सूखे तिनके'), bi('stones', 'पत्थर'), bi('paper', 'कागज़')],
          answer: 0,
          why: bi('A nest is made of dry straws.', 'घोंसला सूखे तिनकों से बनता है।'),
          scene: picture(d => {
            glyph(d, nest(3), { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What were the branches like?', 'शाखें कैसी थीं?'),
          options: [bi('green and soft', 'हरी-भरी और कोमल'), bi('dry and hard', 'सूखी और कड़ी'), bi('cold and wet', 'ठंडी और गीली')],
          answer: 0,
          why: bi('The poem calls them सुकुमार: soft.', 'कविता उन्हें सुकुमार कहती है, यानी कोमल।'),
        },
        {
          question: bi('Where did she learn the world is very big?', 'उसे कहाँ पता चला कि दुनिया बहुत बड़ी है?'),
          options: [bi('in the sky', 'आसमान में'), bi('in the egg', 'अंडे में'), bi('in the nest', 'घोंसले में')],
          answer: 0,
          why: bi('She spread her wings and flew far.', 'उसने पंख फैलाए और दूर तक उड़ी।'),
        },
        {
          question: bi('In the poem, इतना-सा means…', 'कविता में इतना-सा का अर्थ है…'),
          options: [bi('very small', 'बहुत छोटा'), bi('very long', 'बहुत लंबा'), bi('colourful', 'रंग-बिरंगा')],
          answer: 0,
          why: bi('She thought the world was tiny.', 'उसे दुनिया छोटी-सी लगती थी।'),
        },
        {
          question: bi('How many homes does the bird have in the poem?', 'कविता में चिड़िया के कितने घर हैं?'),
          options: [HOMES.length, HOMES.length - 1, HOMES.length + 2].map(n => bi(String(n), String(n))),
          answer: 0,
          why: bi(`${HOMES.map(h => h[1]).join(', ')}: that is ${HOMES.length}.`, `${HOMES.map(h => h[1]).join(', ')}: कुल ${HOMES.length}।`),
        },
      ],
    },
    {
      id: 'c4-hindi-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: birds and nests', 'सही या गलत: पक्षी और घोंसले'),
      intro: bi('Think about the poem and the chapter.', 'कविता और पाठ के बारे में सोचो।'),
      rounds: [
        { statement: bi('A nest is a bird’s home.', 'घोंसला पक्षी का घर है।'), isTrue: true, why: bi('Birds live and lay eggs in it.', 'पक्षी उसमें रहते हैं और अंडे देते हैं।') },
        { statement: bi('Nests are found only in trees.', 'घोंसले सिर्फ़ पेड़ों पर मिलते हैं।'), isTrue: false, why: bi('Some birds build them in our houses.', 'कुछ पक्षी हमारे घरों में भी बनाते हैं।') },
        { statement: bi('The koel builds a big nest.', 'कोयल बड़ा घोंसला बनाती है।'), isTrue: false, why: bi('The koel never builds a nest of her own.', 'कोयल अपना घोंसला नहीं बनाती।') },
        { statement: bi('The bat sleeps upside down.', 'चमगादड़ उलटा लटककर सोता है।'), isTrue: true, why: bi('It hangs from a branch by its feet.', 'वह पैरों से डाल पकड़कर लटकता है।') },
        { statement: bi('In the end, the bird thinks the world is small.', 'अंत में चिड़िया को दुनिया छोटी लगती है।'), isTrue: false, why: bi('After flying, she knows it is very big.', 'उड़ने के बाद वह जानती है कि दुनिया बहुत बड़ी है।') },
        { statement: bi('Sarla Thakral flew a plane wearing a sari.', 'सरला ठकराल ने साड़ी पहनकर विमान उड़ाया।'), isTrue: true, why: bi('She was the first woman to do so.', 'ऐसा करने वाली वे पहली महिला थीं।') },
      ],
    },
    {
      id: 'c4-hindi-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the सु word with its meaning.', 'सु वाले शब्द को उसके अर्थ से मिलाओ।'),
          pairs: SU_WORDS.slice(0, 4).map(w => ({ left: hi(withSu(w.base)), right: bi(w.en, w.hi) })),
        },
        {
          prompt: bi('Match each word with its opposite.', 'हर शब्द को उसके उलटे शब्द से मिलाओ।'),
          pairs: OPPOSITES.map(([a, z]) => ({ left: hi(a), right: hi(z) })),
        },
        {
          prompt: bi('Match the bird with its food.', 'पक्षी को उसके भोजन से मिलाओ।'),
          pairs: BIRD_FOOD.slice(0, 5).map(r => ({ left: hi(r.bird), right: bi(r.food.en, r.food.hi) })),
        },
        {
          prompt: bi('Match the clue with the answer.', 'संकेत को उत्तर से मिलाओ।'),
          pairs: [
            { left: bi('claws on its wings', 'पंखों पर नाखून'), right: hi('चमगादड़') },
            { left: bi('coins on its tail', 'पूँछ पर पैसे'), right: hi('मोर') },
            { left: bi('sweet juice in a stick', 'लाठी में मीठा रस'), right: hi('गन्ना') },
            { left: bi('pearl-like seeds', 'मोती जैसे दाने'), right: hi('अनार') },
          ],
        },
        {
          prompt: bi('Match the shape with its number of sides.', 'आकार को उसकी भुजाओं से मिलाओ।'),
          pairs: [
            { left: hi('त्रिभुज'), right: bi('3 sides', '3 भुजाएँ') },
            { left: hi('वर्ग'), right: bi('4 equal sides', '4 बराबर भुजाएँ') },
            { left: hi('वृत्त'), right: bi('no corners', 'कोई कोना नहीं') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch1-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('One or many?', 'एक या अनेक?'),
          bins: [bi('one', 'एक'), bi('many', 'अनेक')],
          items: [
            { text: hi('तितली'), bin: 0 },
            { text: hi('गिलहरी'), bin: 0 },
            { text: hi('नदी'), bin: 0 },
            { text: hi(manyOf('चिड़िया')), bin: 1 },
            { text: hi(manyOf('लड़की')), bin: 1 },
            { text: hi('तारे'), bin: 1 },
          ],
        },
        {
          prompt: bi('Out by day or out at night?', 'दिन में निकलता है या रात में?'),
          bins: [bi('day', 'दिन'), bi('night', 'रात')],
          items: [
            { text: hi('तोता'), bin: 0 },
            { text: hi('कबूतर'), bin: 0 },
            { text: hi('मोर'), bin: 0 },
            { text: hi('उल्लू'), bin: 1 },
            { text: hi('चमगादड़'), bin: 1 },
          ],
        },
        {
          prompt: bi('Where does it go: water, land or air?', 'यह कहाँ चलता है: जल, थल या वायु?'),
          bins: [bi('water', 'जल'), bi('land', 'थल'), bi('air', 'वायु')],
          items: [
            { text: hi('जलयान'), bin: 0 },
            { text: hi('नाव'), bin: 0 },
            { text: hi('रेलगाड़ी'), bin: 1 },
            { text: hi('बस'), bin: 1 },
            { text: hi('वायुयान'), bin: 2 },
            { text: hi('पतंग'), bin: 2 },
          ],
        },
        {
          prompt: bi('Wet waste or dry waste?', 'गीला कचरा या सूखा कचरा?'),
          bins: [bi('wet', 'गीला'), bi('dry', 'सूखा')],
          items: [
            { text: bi('banana peel', 'केले का छिलका'), bin: 0 },
            { text: bi('leftover food', 'बचा हुआ खाना'), bin: 0 },
            { text: bi('vegetable peels', 'सब्ज़ी के छिलके'), bin: 0 },
            { text: bi('old paper', 'पुराना कागज़'), bin: 1 },
            { text: bi('plastic bottle', 'प्लास्टिक की बोतल'), bin: 1 },
            { text: bi('empty box', 'खाली डिब्बा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Round, or with corners?', 'गोल या कोनों वाला?'),
          bins: [bi('round', 'गोल'), bi('has corners', 'कोनों वाला')],
          items: [
            { text: hi('वृत्त'), bin: 0 },
            { text: hi('अंडाकार'), bin: 0 },
            { text: hi('वर्ग'), bin: 1 },
            { text: hi('आयत'), bin: 1 },
            { text: hi('त्रिभुज'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch1-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The bird’s homes, from the first.', 'चिड़िया के घर, पहले से आखिर तक।'), items: HOMES.map(([, w]) => hi(w)) },
        {
          prompt: bi('Sarla Thakral’s story, in order.', 'सरला ठकराल की कहानी, क्रम से।'),
          items: [
            bi(`born in ${SARLA.born}`, `${SARLA.born} में जन्म`),
            bi(`practised for ${SARLA.hours} hours`, `${SARLA.hours} घंटे अभ्यास`),
            bi(`licence at ${SARLA.licenceAge}`, `${SARLA.licenceAge} साल में लाइसेंस`),
            bi(`flew alone in ${SARLA.soloYear}`, `${SARLA.soloYear} में अकेले उड़ान`),
          ],
        },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('चिड़िया'), hi('आसमान में'), hi('दूर तक'), hi('उड़ी')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('घोंसला'), hi('सूखे तिनकों से'), hi('बना'), hi('था')] },
        { prompt: bi('From smallest to biggest.', 'सबसे छोटे से सबसे बड़े तक।'), items: [hi('अंडा'), hi('घोंसला'), hi('पेड़'), hi('पहाड़'), hi('आसमान')] },
      ],
    },
    {
      id: 'c4-hindi-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('Wet clothes dry in the sun. Then they are ___.', 'गीले कपड़े धूप में सूखते हैं। फिर वे ___ हो जाते हैं।'),
          options: [hi(oppositeOf('गीला')), hi('पास'), hi('बड़ा')],
          answer: 0,
          why: bi('The opposite of गीला is सूखा.', 'गीला का उलटा सूखा है।'),
        },
        {
          sentence: bi('The shop is not far. It is ___.', 'दुकान दूर नहीं है, ___ है।'),
          options: [hi(oppositeOf('दूर')), hi('गया'), hi('छोटा')],
          answer: 0,
          why: bi('Not far means पास (near).', 'दूर नहीं, यानी पास।'),
        },
        {
          sentence: bi('One गिलहरी, many ___.', 'एक गिलहरी, अनेक ___।'),
          options: [hi(manyOf('गिलहरी')), hi('गिलहरीयाँ'), hi('गिलहरे')],
          answer: 0,
          why: bi('ी becomes ियाँ.', 'ी बदलकर ियाँ।'),
        },
        {
          sentence: bi('सु + कर्म = ___ (good deeds).', 'सु + कर्म = ___ (अच्छे कर्म)।'),
          options: [hi(withSu('कर्म')), hi('कर्मसु'), hi('सुकम')],
          answer: 0,
          why: bi('सु comes first: सुकर्म.', 'सु पहले आता है: सुकर्म।'),
        },
        {
          sentence: bi('I want ___ sweets as you got.', 'मुझे ___ मिठाइयाँ चाहिए, जितनी तुम्हें मिलीं।'),
          options: [hi('उतनी'), hi('कितनी'), hi('इतनी')],
          answer: 0,
          why: bi('जितनी goes with उतनी: the same amount.', 'जितनी के साथ उतनी आता है: बराबर।'),
        },
        {
          sentence: bi('___ coins do you have? Count them.', 'तुम्हारे पास ___ सिक्के हैं? गिनो।'),
          options: [hi('कितने'), hi('उतने'), hi('जितने')],
          answer: 0,
          why: bi('कितने asks how many.', 'कितने से गिनती पूछते हैं।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch1-riddle-quiz',
      kind: 'quiz',
      title: bi('Riddles: who or what am I?', 'पहेलियाँ: मैं कौन हूँ?'),
      intro: bi('Read the clue, look at the picture, choose.', 'संकेत पढ़ो, चित्र देखो, उत्तर चुनो।'),
      rounds: [
        {
          question: bi('I hang upside down and fly at night.', 'मैं उलटा लटकता हूँ और रात को उड़ता हूँ।'),
          options: [hi('चमगादड़'), hi('तोता'), hi('कबूतर')],
          answer: 0,
          why: bi('A bat flies in the dark and sleeps upside down.', 'चमगादड़ अँधेरे में उड़ता है, उलटा सोता है।'),
          scene: picture(d => {
            glyph(d, hangingBat, { at: [110, 110], size: 60 });
            glyph(d, bat, { at: [230, 120], size: 44 });
          }),
        },
        {
          question: bi('I am green like leaves and people keep me at home.', 'मैं पत्तों जैसा हरा हूँ, लोग मुझे घर में पालते हैं।'),
          options: [hi('तोता'), hi('उल्लू'), hi('बगुला')],
          answer: 0,
          why: bi('The parrot is leaf-green.', 'तोता पत्तों जैसा हरा होता है।'),
          scene: picture(d => {
            glyph(d, parrot, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('I hide all day and come out at night.', 'मैं दिन भर छिपा रहता हूँ, रात को निकलता हूँ।'),
          options: [hi('उल्लू'), hi('कोयल'), hi('मोर')],
          answer: 0,
          why: bi('The owl wakes up at night.', 'उल्लू रात को जागता है।'),
          scene: picture(d => {
            thing(d, 'moon', { at: [250, 50], size: 22 });
            glyph(d, owl, { at: [150, 190], size: 60, standing: true });
          }),
        },
        {
          question: bi('I am black and never make my own nest.', 'मैं काली हूँ और अपना घोंसला नहीं बनाती।'),
          options: [hi('कोयल'), hi('गौरैया'), hi('बया')],
          answer: 0,
          why: bi('The koel is called the queen of gardens.', 'कोयल को बागों की रानी कहते हैं।'),
          scene: picture(d => {
            glyph(d, blackBird(true), { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Many green ones live together in one green bag.', 'एक हरी थैली में कई हरे दाने रहते हैं।'),
          options: [hi('मटर'), hi('गन्ना'), hi('अनार')],
          answer: 0,
          why: bi('Peas grow inside a green pod.', 'मटर हरी फली के अंदर होती है।'),
          scene: picture(d => {
            glyph(d, peaPod, { at: [160, 110], size: 80 });
          }),
        },
        {
          question: bi('A bird with coins on its tail. Who?', 'एक पक्षी, जिसकी पूँछ पर पैसे हैं। कौन?'),
          options: [hi('मोर'), hi('हंस'), hi('बाज')],
          answer: 0,
          why: bi('The round spots on its feathers look like coins.', 'उसके पंखों के गोल निशान सिक्कों जैसे दिखते हैं।'),
          scene: picture(d => {
            glyph(d, peacock, { at: [160, 190], size: 80, standing: true });
          }),
        },
        {
          question: bi('A stick with sweet juice inside. What is it?', 'एक लाठी, जिसके अंदर मीठा रस है। क्या?'),
          options: [hi('गन्ना'), hi('सड़क'), hi('मटर')],
          answer: 0,
          why: bi('We get sweet juice from sugarcane.', 'गन्ने से मीठा रस निकलता है।'),
          scene: picture(d => {
            glyph(d, sugarcane, { at: [120, 200], size: 80, standing: true });
            glyph(d, pomegranate, { at: [230, 120], size: 30 });
          }),
        },
      ],
    },
    {
      id: 'c4-hindi-ch1-picture-quiz',
      kind: 'quiz',
      title: bi('Look and name', 'देखो और नाम बताओ'),
      intro: bi('What is in the picture?', 'चित्र में क्या है?'),
      rounds: [
        {
          question: bi('Which bird is this? It stands in water on long legs.', 'यह कौन-सा पक्षी है? यह लंबी टाँगों पर पानी में खड़ा है।'),
          options: [hi('बगुला'), hi('तोता'), hi('कबूतर')],
          answer: 0,
          why: bi('The heron waits in water to catch fish.', 'बगुला मछली पकड़ने के लिए पानी में खड़ा रहता है।'),
          scene: picture(d => {
            glyph(d, heron, { at: [160, 190], size: 80, standing: true });
          }),
        },
        {
          question: bi('What is this? It flies in the air.', 'यह क्या है? यह हवा में उड़ता है।'),
          options: [hi('वायुयान'), hi('जलयान'), hi('रेलगाड़ी')],
          answer: 0,
          why: bi('वायु means air: a वायुयान flies.', 'वायु यानी हवा: वायुयान हवा में उड़ता है।'),
          scene: picture(d => {
            glyph(d, plane, { at: [160, 110], size: 80 });
          }),
        },
        {
          question: bi('What are these?', 'ये क्या हैं?'),
          options: [hi('तितलियाँ'), hi('तितली'), hi('चिड़िया')],
          answer: 0,
          why: bi('There are many, so: तितलियाँ.', 'बहुत सारी हैं, इसलिए तितलियाँ।'),
          scene: picture(d => {
            ([[90, 90], [170, 130], [240, 80]] as const).forEach(([x, y]) => animal(d, 'butterfly', { at: [x, y], scale: 1 }));
          }),
        },
        {
          question: bi('Which home of the bird is this?', 'यह चिड़िया का कौन-सा घर है?'),
          options: [hi('घोंसला'), hi('अंडा'), hi('आसमान')],
          answer: 0,
          why: bi('It is a cup of dry straws.', 'यह सूखे तिनकों का बना है।'),
          scene: picture(d => {
            glyph(d, nest(2), { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which shape is a book cover?', 'किताब का कवर किस आकार का होता है?'),
          options: [hi('आयत'), hi('वृत्त'), hi('त्रिभुज')],
          answer: 0,
          why: bi('It has 4 sides; two are longer.', 'इसकी 4 भुजाएँ हैं, दो लंबी हैं।'),
          scene: picture(d => {
            thing(d, 'book', { at: [160, 110], size: 50 });
          }),
        },
      ],
    },
  ],
};
