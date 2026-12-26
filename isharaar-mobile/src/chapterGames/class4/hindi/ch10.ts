/**
 * Chapter games for Class 4 Hindi, chapter 10: The Camera (कैमरा). Book: Veena, dhve110.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch10-`. Test: __tests__/chapterGames/class4/hindi/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { camera, drone, easel, eye, incense, squirrel, tamarind, videoCamera } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { hi, lab } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { CAMERA_KINDS, FATHER_SIDE, MOTHER_SIDE, OPPOSITES, RHYMES, SEED_DREAM, WHO_SAID, oppositeOf } from '@/lineart/lessons/class4/hindi/ch10';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 10,
  topicId: 'class4.hindi.10',
  games: [
    {
      id: 'c4-hindi-ch10-poem-quiz',
      kind: 'quiz',
      title: bi('The camera poem', 'कैमरा कविता'),
      intro: bi('Questions on the poem. Choose one answer.', 'कविता पर सवाल। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who brings the new camera home?', 'नया कैमरा कौन लाता है?'),
          options: [hi('चाचा'), hi('छोटू'), hi('दादा'), hi('अम्मा')],
          answer: 0,
          why: bi('चाचा brings it and calls छोटू from the door.', 'चाचा कैमरा लाते हैं और दरवाजे से छोटू को पुकारते हैं।'),
        },
        {
          question: bi('What does छोटू think hides inside the camera?', 'छोटू को लगता है कि कैमरे में कौन छिपा है?'),
          options: [bi('a painter', 'पेंटर'), bi('a bird', 'चिड़िया'), bi('a magician', 'जादूगर')],
          answer: 0,
          why: bi('He asks if a पेंटर hides in it.', 'वह पूछता है कि क्या इसमें पेंटर छिपा है।'),
          scene: picture(d => {
            glyph(d, camera, { at: [160, 110], size: 60 });
            glyph(d, easel, { at: [160, 118], size: 20 });
          }),
        },
        {
          question: bi('How does चाचा explain the camera?', 'चाचा कैमरे को कैसे समझाते हैं?'),
          options: [bi('a game of light and shade', 'प्रकाश-छाया का खेल'), bi('a box of paints', 'रंगों का डिब्बा'), bi('a little magic', 'थोड़ा जादू')],
          answer: 0,
          why: bi('He calls it प्रकाश-छाया का खेल.', 'वे इसे प्रकाश-छाया का खेल कहते हैं।'),
        },
        {
          question: bi('In the poem, who is बड़के भैया?', 'कविता में बड़के भैया कौन हैं?'),
          options: [bi('the elder brother', 'बड़े भाई'), bi('the uncle', 'चाचा जी'), bi('the younger brother', 'छोटे भाई')],
          answer: 0,
          why: bi('बड़के भैया means the elder brother.', 'बड़के भैया का अर्थ है बड़ा भाई।'),
        },
        {
          question: bi('What does the poem call the camera at the end?', 'कविता के अंत में कैमरे को क्या कहा गया है?'),
          options: [hi('मित्र'), hi('शत्रु'), hi('पेंटर')],
          answer: 0,
          why: bi('Think of it as your friend: अपना मित्र.', 'इसे अपना मित्र समझो।'),
        },
        {
          question: bi('What does चाचा call छोटू when he laughs?', 'हँसकर चाचा छोटू को क्या कहते हैं?'),
          options: [hi('बुद्धू'), hi('होशियार'), hi('शरारती')],
          answer: 0,
          why: bi('He says छोटू is still a बुद्धू.', 'वे कहते हैं, छोटू अब भी बुद्धू ही रहा।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: the camera', 'सही या गलत: कैमरा'),
      intro: bi('Think about what the poem says.', 'सोचो, कविता क्या कहती है।'),
      rounds: [
        { statement: bi('चाचा calls छोटू from the door.', 'चाचा दरवाजे से ही छोटू को पुकारते हैं।'), isTrue: true, why: bi('He shouts for him as he comes in.', 'आते ही वे उसे पुकारते हैं।') },
        { statement: bi('A painter really sits inside the camera.', 'कैमरे के अंदर सच में पेंटर बैठा है।'), isTrue: false, why: bi('It is a game of light and shade.', 'यह प्रकाश-छाया का खेल है।') },
        { statement: bi('The camera shows us just as we are.', 'कैमरा हमें बिलकुल वैसा ही दिखाता है जैसे हम हैं।'), isTrue: true, why: bi('The picture comes हू-ब-हू, exactly the same.', 'चित्र हू-ब-हू आता है।') },
        { statement: bi('Only people can come into a photo.', 'फोटो में केवल लोग आ सकते हैं।'), isTrue: false, why: bi('Flowers, a कोयल, a कौआ come in too.', 'फूल, कोयल, कौआ भी फोटो में आते हैं।') },
        { statement: bi('Our eye works a bit like a camera.', 'हमारी आँख कुछ-कुछ कैमरे जैसा काम करती है।'), isTrue: true, why: bi('Both let light in through a lens.', 'दोनों में रोशनी लेंस से भीतर जाती है।') },
        { statement: bi('A selfie at a river’s edge is safe.', 'नदी के किनारे सेल्फी लेना सुरक्षित है।'), isTrue: false, why: bi('Never take selfies near water, trains or roads.', 'पानी, रेल या सड़क के पास सेल्फी कभी मत लो।') },
      ],
    },
    {
      id: 'c4-hindi-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the opposites.', 'विपरीत अर्थ वाले शब्द मिलाओ।'),
          pairs: OPPOSITES.slice(0, 4).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('More opposites.', 'और विपरीत शब्द।'),
          pairs: OPPOSITES.slice(4, 8).map(([a, c]) => ({ left: hi(a), right: hi(c) })),
        },
        {
          prompt: bi('Who said it, and to whom?', 'किसने, किससे कहा?'),
          pairs: [
            ...WHO_SAID.map(w => ({ left: hi(w.line), right: bi(`${w.by} to ${w.to}`, `${w.by} ने ${w.to} से`) })),
            { left: hi('क्या ही खूब!'), right: bi('the heart', 'मन') },
          ],
        },
        {
          prompt: bi('Match the words that rhyme.', 'तुक वाले शब्द मिलाओ।'),
          pairs: RHYMES.map(g => ({ left: hi(g[0]), right: hi(g[1]) })),
        },
        {
          prompt: bi('Match the family word with who it is.', 'रिश्ते को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('मामा'), right: bi('mother’s brother', 'माँ के भाई') },
            { left: hi('बुआ'), right: bi('father’s sister', 'पिता की बहन') },
            { left: hi('मौसी'), right: bi('mother’s sister', 'माँ की बहन') },
            { left: hi('दादा'), right: bi('father’s father', 'पिता के पिता') },
            { left: hi('नाना'), right: bi('mother’s father', 'माँ के पिता') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch10-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Naming word or describing word?', 'संज्ञा या विशेषण?'),
          bins: [hi('संज्ञा'), hi('विशेषण')],
          items: [
            { text: hi('कैमरा'), bin: 0 },
            { text: hi('कोयल'), bin: 0 },
            { text: hi('कागज'), bin: 0 },
            { text: hi('दादी'), bin: 0 },
            { text: hi('नया'), bin: 1 },
            { text: hi('सुंदर'), bin: 1 },
            { text: hi('मोटा'), bin: 1 },
            { text: hi('नकली'), bin: 1 },
          ],
        },
        {
          prompt: bi('Father’s side or mother’s side?', 'पिता की ओर या माँ की ओर?'),
          bins: [bi('father’s side', 'पिता की ओर'), bi('mother’s side', 'माँ की ओर')],
          items: [...FATHER_SIDE.map(w => ({ text: hi(w), bin: 0 })), ...MOTHER_SIDE.map(w => ({ text: hi(w), bin: 1 }))].slice(0, 8),
        },
        {
          prompt: bi('Which group does it rhyme with?', 'किसके साथ तुक मिलती है?'),
          bins: [hi('खेल'), hi('जैसा'), hi('आए')],
          items: [
            { text: hi('मेल'), bin: 0 },
            { text: hi('रेल'), bin: 0 },
            { text: hi('वैसा'), bin: 1 },
            { text: hi('कैसा'), bin: 1 },
            { text: hi('लाए'), bin: 2 },
            { text: hi('खाए'), bin: 2 },
          ],
        },
        {
          prompt: bi('A selfie here: safe or not?', 'यहाँ सेल्फी: सुरक्षित या नहीं?'),
          bins: [bi('safe', 'सुरक्षित'), bi('not safe', 'सुरक्षित नहीं')],
          items: [
            { text: bi('in a park with mother', 'माँ के साथ पार्क में'), bin: 0 },
            { text: bi('at home with family', 'घर पर परिवार के साथ'), bin: 0 },
            { text: bi('in the school garden', 'विद्यालय के बगीचे में'), bin: 0 },
            { text: bi('near a train line', 'रेल की पटरी के पास'), bin: 1 },
            { text: bi('at a river’s edge', 'नदी के किनारे'), bin: 1 },
            { text: bi('in the middle of a road', 'सड़क के बीच में'), bin: 1 },
          ],
        },
        {
          prompt: bi('In the poem’s picture: a bird or a person?', 'कविता के चित्र में: पक्षी या व्यक्ति?'),
          bins: [bi('bird', 'पक्षी'), bi('person', 'व्यक्ति')],
          items: [
            { text: hi('कोयल'), bin: 0 },
            { text: hi('कौआ'), bin: 0 },
            { text: hi('गौरैया'), bin: 0 },
            { text: hi('दादी'), bin: 1 },
            { text: hi('अम्मा'), bin: 1 },
            { text: hi('बड़के भैया'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch10-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happens in the poem?', 'कविता में क्या-क्या होता है?'),
          items: [bi('uncle brings a camera', 'चाचा कैमरा लाते हैं'), bi('he calls छोटू', 'वे छोटू को बुलाते हैं'), bi('छोटू asks about a painter', 'छोटू पेंटर के बारे में पूछता है'), bi('uncle laughs and explains', 'चाचा हँसकर समझाते हैं')],
        },
        {
          prompt: bi('How a photo is made.', 'फोटो कैसे बनती है।'),
          items: [bi('light falls on a thing', 'चीज़ पर रोशनी पड़ती है'), bi('light enters the lens', 'रोशनी लेंस में जाती है'), bi('a picture forms inside', 'भीतर चित्र बनता है'), bi('it comes on paper', 'वह कागज पर आता है')],
        },
        {
          prompt: bi('The tamarind seed’s dream, start to end.', 'इमली के दाने का सपना, शुरू से अंत तक।'),
          items: SEED_DREAM.map(w => hi(w)),
        },
        {
          prompt: bi('Make a stick photo frame.', 'स्टिक से फोटो फ्रेम बनाओ।'),
          items: [bi('lay four sticks in a square', 'चार स्टिक चौकोर रखो'), bi('glue the corners', 'कोनों पर गोंद लगाओ'), bi('stick a photo inside', 'बीच में फोटो चिपकाओ'), bi('show it in class', 'कक्षा में दिखाओ')],
        },
        {
          prompt: bi('Take a selfie safely.', 'सावधानी से सेल्फी लो।'),
          items: [bi('find a safe open place', 'खुली सुरक्षित जगह चुनो'), bi('keep an adult near', 'किसी बड़े को पास रखो'), bi('look around', 'चारों ओर देखो'), bi('smile and click', 'मुस्कुराओ और क्लिक करो')],
        },
      ],
    },
    {
      id: 'c4-hindi-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('Uncle called out from the door ___ (right at the door).', 'चाचा दरवाजे से ___ चिल्लाए।'),
          options: [hi('ही'), hi('भी')],
          answer: 0,
          why: bi('ही means right there, at the very door.', 'ही से पता चलता है: दरवाजे पर पहुँचते ही।'),
        },
        {
          sentence: bi('The ___ sings sweetly.', '___ मीठा गाती है।'),
          options: [hi('कोयल'), hi('कौआ')],
          answer: 0,
          why: bi('The कोयल (koel) has a sweet song.', 'कोयल मीठा गाती है।'),
        },
        {
          sentence: bi('“Come, sit ___, I’ll take a photo!”', 'जल्दी आ छोटू, बैठ ___, खींचूँगा फोटू!'),
          options: [hi('यहाँ'), hi('वहाँ')],
          answer: 0,
          why: bi('यहाँ means here, near uncle.', 'यहाँ, यानी चाचा के पास।'),
        },
        {
          sentence: bi('The camera took an exactly-same (___) picture.', 'कैमरे ने ___ चित्र खींचा।'),
          options: [hi('हू-ब-हू'), hi('हु-ब-हु')],
          answer: 0,
          why: bi('It is spelt हू-ब-हू, with long ू.', 'सही वर्तनी है हू-ब-हू।'),
        },
        {
          sentence: bi('Come quickly, do not be ___ (late).', 'जल्दी आओ, ___ मत करो।'),
          options: [hi(oppositeOf('जल्दी') ?? 'देर'), hi('भलाई'), hi('मित्र')],
          answer: 0,
          why: bi('जल्दी ↔ देर.', 'जल्दी का विपरीत देर है।'),
        },
        {
          sentence: bi('Do good, not bad: करो ___, बुराई नहीं.', 'बुराई नहीं, ___ करो।'),
          options: [hi(oppositeOf('बुराई') ?? 'भलाई'), hi('देर'), hi('शत्रु')],
          answer: 0,
          why: bi('बुराई ↔ भलाई.', 'बुराई का विपरीत भलाई है।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch10-picture-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और बताओ'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('Which camera is this?', 'यह कौन-सा कैमरा है?'),
          options: [hi(CAMERA_KINDS[2].name), hi(CAMERA_KINDS[3].name), hi(CAMERA_KINDS[1].name)],
          answer: 0,
          why: bi('It has propellers and flies.', 'इसमें पंखे हैं, यह उड़ता है।'),
          scene: picture(d => {
            glyph(d, drone, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Which camera is this?', 'यह कौन-सा कैमरा है?'),
          options: [hi(CAMERA_KINDS[3].name), hi(CAMERA_KINDS[2].name), hi(CAMERA_KINDS[0].name)],
          answer: 0,
          why: bi('A video camera makes moving pictures.', 'वीडियो कैमरा चलती तस्वीरें बनाता है।'),
          scene: picture(d => {
            glyph(d, videoCamera, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Which part of us works like a camera?', 'हमारा कौन-सा अंग कैमरे जैसा काम करता है?'),
          options: [hi('आँख'), hi('कान'), hi('नाक')],
          answer: 0,
          why: bi('The eye lets light in through a lens.', 'आँख में रोशनी लेंस से भीतर जाती है।'),
          scene: picture(d => {
            glyph(d, eye, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Who runs off with the seed in the poem?', 'कविता में दाना कौन ले भागता है?'),
          options: [hi('गिलहरी'), hi('चूहा'), hi('कौआ')],
          answer: 0,
          why: bi('A squirrel (गिलहरी) takes it.', 'गिलहरी दाना ले भागती है।'),
          scene: picture(d => {
            glyph(d, squirrel, { at: [130, 120], size: 60 });
            d.circle([175, 140], 5, { role: 'accent', fill: 'accent' });
          }),
        },
        {
          question: bi('What is this pod?', 'यह कौन-सी फली है?'),
          options: [hi('इमली'), hi('मटर'), hi('केला')],
          answer: 0,
          why: bi('A brown tamarind pod with seeds.', 'बीजों वाली भूरी इमली की फली।'),
          scene: picture(d => {
            glyph(d, tamarind, { at: [160, 110], size: 80 });
          }),
        },
        {
          question: bi('Both are called धूप. Which word is it?', 'दोनों को धूप कहते हैं। यह शब्द कौन-सा है?'),
          options: [hi('धूप'), hi('बत्ती'), hi('सूरज')],
          answer: 0,
          why: bi('धूप means sunshine and also incense.', 'धूप का अर्थ रोशनी भी है और पूजा की बत्ती भी।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [90, 100], size: 30 });
            glyph(d, incense, { at: [230, 105], size: 45 });
            lab(d, [160, 200], '= ?', { size: 22, role: 'accent' });
          }),
        },
      ],
    },
  ],
};
