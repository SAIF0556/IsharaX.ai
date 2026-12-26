/**
 * Chapter games for Class 5 Hindi, chapter 7: My Childhood (मेरा बचपन). Book: Veena, ehve107.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c5-hindi-ch7-`. Test: __tests__/chapterGames/class5/hindi/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { chabenaBowl, crutch, firstAidBox, gulliDanda, hopscotch, kauri, puppet, stage, thapi, top } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import {
  ADJ_PAIRS,
  AUTHOR_AGE,
  DAY_PAHARS,
  FEE_RUPEES,
  HALDHAR_AGE,
  HALDHAR_OLDER_BY,
  HOURS_IN_DAY_AND_NIGHT,
  MAKEUP_HOUR,
  PAHAR_HOURS,
  PAHARS_IN_DAY_AND_NIGHT,
  PETKAR,
  PETKAR_GOLD_YEAR,
} from '@/lineart/lessons/class5/hindi/ch7';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 7,
  topicId: 'class5.hindi.7',
  games: [
    {
      id: 'c5-hindi-ch7-story-quiz',
      kind: 'quiz',
      title: bi('My childhood', 'मेरा बचपन'),
      intro: bi('Questions on Premchand’s memories.', 'प्रेमचंद की यादों पर सवाल।'),
      rounds: [
        {
          question: bi('Who went to study with the writer?', 'लेखक के साथ पढ़ने कौन जाता था?'),
          options: [bi('his cousin हलधर', 'चचेरा भाई हलधर'), bi('his father', 'उनके पिताजी'), bi('his friend कावेरी', 'सहेली कावेरी')],
          answer: 0,
          why: bi('The two cousins walked to another village.', 'दोनों चचेरे भाई दूसरे गाँव पढ़ने जाते थे।'),
        },
        {
          question: bi('How old was हलधर?', 'हलधर की उम्र कितनी थी?'),
          options: [AUTHOR_AGE, HALDHAR_AGE, HALDHAR_AGE + 2].map(n => bi(`${n} years`, `${n} साल`)),
          answer: 1,
          why: bi(`The writer was ${AUTHOR_AGE}; हलधर was ${HALDHAR_OLDER_BY} years older.`, `लेखक ${AUTHOR_AGE} साल के थे; हलधर ${HALDHAR_OLDER_BY} साल बड़े।`),
        },
        {
          question: bi('What did the boys take to eat each morning?', 'दोनों हर सुबह खाने के लिए क्या ले जाते थे?'),
          options: [bi('चबेना of peas and barley', 'मटर और जौ का चबेना'), bi('rotis and dal', 'रोटी और दाल'), bi('mangoes', 'आम')],
          answer: 0,
          why: bi('They munched roasted peas and barley.', 'वे भुने मटर और जौ चबाते थे।'),
          scene: picture(d => {
            glyph(d, chabenaBowl, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Which game does he call the king of games?', 'लेखक किस खेल को खेलों का राजा कहते हैं?'),
          options: [hi('गुल्ली-डंडा'), bi('cricket', 'क्रिकेट'), hi('कबड्डी')],
          answer: 0,
          why: bi('It needs no costly things and anyone can play.', 'इसमें महँगा सामान नहीं लगता, कोई भी खेल सकता है।'),
          scene: picture(d => {
            glyph(d, gulliDanda, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Why did his family get angry?', 'लेखक के घर वाले नाराज़ क्यों होते?'),
          options: [bi('he forgot to bathe and eat', 'वे नहाना-खाना भूल जाते'), bi('he lost his books', 'उनकी किताबें खो गईं'), bi('he cut a big tree', 'उन्होंने बड़ा पेड़ काटा')],
          answer: 0,
          why: bi('He played गुल्ली-डंडा from morning on.', 'वे सुबह से गुल्ली-डंडा खेलने निकल जाते।'),
        },
        {
          question: bi('How is गुल्ली-डंडा better than foreign games, he says?', 'लेखक के अनुसार गुल्ली-डंडा विलायती खेलों से कैसे अच्छा है?'),
          options: [bi('it costs nothing to play', 'इसमें कुछ खर्च नहीं होता'), bi('it can never hurt', 'इसमें कभी चोट नहीं लगती'), bi('it is played indoors', 'यह घर के अंदर खेलते हैं')],
          answer: 0,
          why: bi('Foreign games need costly things; a गुल्ली is cut from a twig.', 'विलायती खेलों का सामान महँगा है; गुल्ली टहनी से बनती है।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: my childhood', 'सही या गलत: मेरा बचपन'),
      intro: bi('Think about the story.', 'पाठ के बारे में सोचो।'),
      rounds: [
        { statement: bi('As a child, the writer lived in a big pucca house.', 'बचपन में लेखक बड़े पक्के मकान में रहते थे।'), isTrue: false, why: bi('His house was कच्चा and broken.', 'उनका घर कच्चा और टूटा हुआ था।') },
        { statement: bi('The रामलीला ground was close to his house.', 'रामलीला का मैदान लेखक के घर के पास था।'), isTrue: true, why: bi('It was only a short way off.', 'वह थोड़ी ही दूर था।') },
        { statement: bi(`The actors’ make-up began at ${MAKEUP_HOUR} in the afternoon.`, `पात्रों की सजावट दिन में ${MAKEUP_HOUR} बजे शुरू होती थी।`), isTrue: true, why: bi('And the boy came even earlier, at noon.', 'और लेखक उससे पहले, दोपहर से ही आ बैठते।') },
        { statement: bi('You need a lawn and a court for गुल्ली-डंडा.', 'गुल्ली-डंडा के लिए लॉन और कोर्ट चाहिए।'), isTrue: false, why: bi('A twig and two players are enough.', 'एक टहनी और दो खिलाड़ी काफ़ी हैं।') },
        { statement: bi('A गुल्ली left a mark on his forehead.', 'गुल्ली से लेखक के माथे पर दाग पड़ा।'), isTrue: true, why: bi('The mark is still there.', 'वह दाग आज भी है।') },
        { statement: bi('In the game, rich boys were treated better.', 'खेल में अमीर लड़कों को ज़्यादा मान मिलता था।'), isTrue: false, why: bi('Rich and poor were all the same there.', 'वहाँ अमीर-गरीब में कोई भेद नहीं था।') },
      ],
    },
    {
      id: 'c5-hindi-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('कौड़ी'), right: bi('a shell once used as money', 'पैसे जैसी सीपी') },
            { left: hi('थापी'), right: bi('a bat to beat clothes', 'कपड़े पीटने का डंडा') },
            { left: hi('घूमना'), right: bi('to walk here and there', 'इधर-उधर चलना') },
            { left: hi('चबेना'), right: bi('roasted grain to chew', 'चबाने का भुना अनाज') },
          ],
        },
        {
          prompt: bi('Match the विशेषण with its संज्ञा.', 'विशेषण को उसकी संज्ञा से मिलाओ।'),
          pairs: ADJ_PAIRS.slice(0, 5).map(p => ({ left: hi(p.adj), right: hi(p.noun) })),
        },
        {
          prompt: bi('Match the पहर with its hours.', 'पहर को उसके समय से मिलाओ।'),
          pairs: DAY_PAHARS.map(([a, z], i) => ({ left: bi(`पहर ${i + 1} of the day`, `दिन का पहर ${i + 1}`), right: bi(`${a} to ${z}`, `${a} से ${z} बजे`) })),
        },
        {
          prompt: bi('What happened in that year?', 'उस साल क्या हुआ?'),
          pairs: PETKAR.map(p => ({ left: hi(String(p.year)), right: bi(p.en, p.hi) })),
        },
        {
          prompt: bi('What do you play it with?', 'इसे किससे खेलते हैं?'),
          pairs: [
            { left: hi('गुल्ली-डंडा'), right: bi('two pieces of a twig', 'टहनी के दो टुकड़े') },
            { left: hi('पतंग'), right: bi('paper and a string', 'कागज़ और धागा') },
            { left: hi('इकड़ी-दुकड़ी'), right: bi('squares on the ground', 'ज़मीन पर बने खाने') },
            { left: bi('cricket', 'क्रिकेट'), right: bi('a costly bat and ball', 'महँगा बल्ला और गेंद') },
          ],
        },
      ],
    },
    {
      id: 'c5-hindi-ch7-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Needed for गुल्ली-डंडा, or not?', 'गुल्ली-डंडा के लिए चाहिए या नहीं?'),
          bins: [bi('needed', 'चाहिए'), bi('not needed', 'नहीं चाहिए')],
          items: [
            { text: bi('a twig', 'टहनी'), bin: 0 },
            { text: bi('two players', 'दो खिलाड़ी'), bin: 0 },
            { text: bi('a lawn', 'लॉन'), bin: 1 },
            { text: bi('a court', 'कोर्ट'), bin: 1 },
            { text: bi('a bat', 'बल्ला'), bin: 1 },
          ],
          why: bi('Cut a twig, make a गुल्ली, and two can play.', 'टहनी काटो, गुल्ली बनाओ, और दो लोग खेल लो।'),
        },
        {
          prompt: bi('विशेषण or संज्ञा?', 'विशेषण या संज्ञा?'),
          bins: [hi('विशेषण'), hi('संज्ञा')],
          items: [
            { text: hi('विलायती'), bin: 0 },
            { text: hi('महँगे'), bin: 0 },
            { text: hi('सरल'), bin: 0 },
            { text: hi('खेल'), bin: 1 },
            { text: hi('सामान'), bin: 1 },
            { text: hi('स्वभाव'), bin: 1 },
          ],
          why: bi('A विशेषण tells what a संज्ञा is like.', 'विशेषण बताता है कि संज्ञा कैसी है।'),
        },
        {
          prompt: bi('Does it go in a first-aid box?', 'क्या यह प्राथमिक चिकित्सा पेटी में रखते हैं?'),
          bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')],
          items: [
            { text: hi('पट्टी'), bin: 0 },
            { text: hi('रुई'), bin: 0 },
            { text: hi('दवा'), bin: 0 },
            { text: hi('लट्टू'), bin: 1 },
            { text: hi('चबेना'), bin: 1 },
          ],
          why: bi('The box holds things to care for a cut or a hurt.', 'पेटी में चोट की देखभाल की चीज़ें रहती हैं।'),
        },
        {
          prompt: bi('Is it a तमाशा (a show to watch)?', 'क्या यह तमाशा है?'),
          bins: [bi('a show', 'तमाशा'), bi('not a show', 'तमाशा नहीं')],
          items: [
            { text: hi('कठपुतली का खेल'), bin: 0 },
            { text: hi('बाइस्कोप'), bin: 0 },
            { text: hi('रामलीला'), bin: 0 },
            { text: hi('थापी'), bin: 1 },
            { text: hi('कौड़ी'), bin: 1 },
          ],
          why: bi('A तमाशा is something fun to watch.', 'तमाशा वह है जिसे देखकर मज़ा आए।'),
        },
        {
          prompt: bi('Which चबेना is better for the body?', 'कौन-सा चबेना शरीर के लिए अच्छा है?'),
          bins: [bi('home-made', 'घर का बना'), bi('market packet', 'बाज़ार का पैकेट')],
          items: [
            { text: bi('roasted chana', 'भुना चना'), bin: 0 },
            { text: bi('roasted peas', 'भुने मटर'), bin: 0 },
            { text: bi('puffed rice from home', 'घर के मुरमुरे'), bin: 0 },
            { text: bi('crisps in a packet', 'पैकेट के कुरकुरे'), bin: 1 },
            { text: bi('packet namkeen', 'पैकेट का नमकीन'), bin: 1 },
          ],
          why: bi('Packets are tasty but less healthy than home-made चबेना.', 'पैकेट स्वादिष्ट हैं, पर घर के चबेने जितने सेहतमंद नहीं।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch7-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Order the memories as the writer tells them.', 'यादों को उसी क्रम में लगाओ जैसे लेखक बताते हैं।'),
          items: [
            bi('the mud house and straw bed', 'कच्चा घर, पयाल का बिछौना'),
            bi('school with हलधर', 'हलधर के साथ पढ़ाई'),
            bi('the रामलीला next door', 'पास की रामलीला'),
            bi('गुल्ली-डंडा, king of games', 'खेलों का राजा गुल्ली-डंडा'),
            bi('the angry family', 'नाराज़ घर वाले'),
          ],
        },
        {
          prompt: bi('How do you get a game of गुल्ली-डंडा going?', 'गुल्ली-डंडा का खेल कैसे शुरू होता है?'),
          items: [bi('climb a tree', 'पेड़ पर चढ़ो'), bi('cut a twig', 'टहनी काटो'), bi('make the गुल्ली and डंडा', 'गुल्ली-डंडा बनाओ'), bi('start playing', 'खेल शुरू करो')],
        },
        {
          prompt: bi('How is चबेना made?', 'चबेना कैसे बनता है?'),
          items: [bi('roast with salt in a कड़ाही', 'नमक डालकर कड़ाही में भूनो'), bi('mix in a little oil', 'थोड़ा तेल मिलाओ'), bi('add chutney, onion, garlic', 'चटनी, प्याज़, लहसुन डालो')],
        },
        {
          prompt: bi('Put the four पहर of the day in order.', 'दिन के चार पहर क्रम से लगाओ।'),
          items: DAY_PAHARS.map(([a, z]) => bi(`${a} to ${z}`, `${a} से ${z} बजे`)),
        },
        {
          prompt: bi('Order मुरलीकांत पेटकर’s life.', 'मुरलीकांत पेटकर का जीवन क्रम से लगाओ।'),
          items: PETKAR.map(p => bi(`${p.year}: ${p.en}`, `${p.year}: ${p.hi}`)),
        },
      ],
    },
    {
      id: 'c5-hindi-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'सही शब्द भरो'),
      intro: bi('Choose the word that fits.', 'जो शब्द ठीक बैठे, उसे चुनो।'),
      rounds: [
        {
          sentence: bi('The writer slept on a bed of ___.', 'लेखक ___ के बिछौने पर सोते थे।'),
          options: [hi('पयाल'), hi('चबेना'), hi('थापी')],
          answer: 0,
          why: bi('पयाल is dry straw.', 'पयाल सूखी घास को कहते हैं।'),
        },
        {
          sentence: bi(`One पहर is ___ hours.`, `एक पहर ___ घंटे का होता है।`),
          options: [2, PAHAR_HOURS, 6].map(n => hi(String(n))),
          answer: 1,
          why: bi(`${HOURS_IN_DAY_AND_NIGHT} hours make ${PAHARS_IN_DAY_AND_NIGHT} पहर.`, `${HOURS_IN_DAY_AND_NIGHT} घंटों में ${PAHARS_IN_DAY_AND_NIGHT} पहर होते हैं।`),
        },
        {
          sentence: bi(`Schools took ${FEE_RUPEES[0]}–${FEE_RUPEES[1]} rupees a year as a ___ fee.`, `स्कूल साल के ${FEE_RUPEES[0]}-${FEE_RUPEES[1]} रुपये ___ की फीस लेते थे।`),
          options: [bi('games', 'खेल'), bi('food', 'खाने'), bi('books', 'किताबों')],
          answer: 0,
          why: bi('It was only for playing games.', 'वह केवल खेलने की फीस थी।'),
        },
        {
          sentence: bi('Children often use a ___ like a bat.', 'बच्चे अक्सर ___ को बल्ले की तरह काम में लेते हैं।'),
          options: [hi('थापी'), hi('कौड़ी'), hi('रुई')],
          answer: 0,
          why: bi('A थापी is a flat wooden bat for washing clothes.', 'थापी कपड़े धोने का चपटा डंडा है।'),
        },
        {
          sentence: bi('In महँगे सामान, महँगे is a ___.', '"महँगे सामान" में "महँगे" ___ है।'),
          options: [hi('विशेषण'), hi('संज्ञा')],
          answer: 0,
          why: bi('महँगे tells what the things are like.', '"महँगे" सामान की विशेषता बताता है।'),
        },
        {
          sentence: bi(`पेटकर won a gold medal in ___.`, `पेटकर ने ___ में स्वर्ण पदक जीता।`),
          options: PETKAR.slice(1, 4).map(p => hi(String(p.year))),
          answer: 1,
          why: bi(`It was India’s first Paralympic gold, in ${PETKAR_GOLD_YEAR}.`, `${PETKAR_GOLD_YEAR} में, भारत का पहला पैरालंपिक स्वर्ण।`),
        },
      ],
    },
    {
      id: 'c5-hindi-ch7-picture-quiz',
      kind: 'quiz',
      title: bi('What is in the picture?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और उसका नाम चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('थापी'), hi('डंडा'), hi('बैसाखी')],
          answer: 0,
          why: bi('A flat, wide end: a थापी for washing clothes.', 'चपटा और चौड़ा सिरा: कपड़े धोने की थापी।'),
          scene: picture(d => {
            glyph(d, thapi, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('कौड़ी'), hi('सिक्का'), hi('मटर')],
          answer: 0,
          why: bi('A small sea shell with a toothed slit: a कौड़ी.', 'दाँतेदार दरार वाली छोटी सीपी: कौड़ी।'),
          scene: picture(d => {
            glyph(d, kauri, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Which game is this?', 'यह कौन-सा खेल है?'),
          options: [hi('कबड्डी'), hi('इकड़ी-दुकड़ी'), hi('पतंग')],
          answer: 1,
          why: bi('Squares drawn on the ground: इकड़ी-दुकड़ी.', 'ज़मीन पर बने खाने: इकड़ी-दुकड़ी।'),
          scene: picture(d => {
            glyph(d, hopscotch, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('Which toy is this?', 'यह कौन-सा खिलौना है?'),
          options: [hi('पतंग'), hi('लट्टू'), hi('गुल्ली')],
          answer: 1,
          why: bi('It spins on its pointed end: a लट्टू.', 'यह नोक पर घूमता है: लट्टू।'),
          scene: picture(d => {
            glyph(d, top, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [bi('a first-aid box', 'प्राथमिक चिकित्सा पेटी'), bi('a school bag', 'स्कूल का बस्ता'), bi('a lunch box', 'खाने का डिब्बा')],
          answer: 0,
          why: bi('The plus sign marks a first-aid box.', 'धन का निशान प्राथमिक चिकित्सा पेटी पर होता है।'),
          scene: picture(d => {
            glyph(d, firstAidBox, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('बैसाखी'), hi('थापी'), hi('पतंग')],
          answer: 0,
          why: bi('A crutch helps a hurt person walk.', 'बैसाखी के सहारे घायल व्यक्ति चलता है।'),
          scene: picture(d => {
            glyph(d, crutch, { at: [160, 116], size: 90 });
          }),
        },
        {
          question: bi('What kind of show is this?', 'यह कौन-सा तमाशा है?'),
          options: [hi('कठपुतली का खेल'), hi('रामलीला'), hi('करतब')],
          answer: 0,
          why: bi('A doll moved by strings: a puppet show.', 'धागों से चलती गुड़िया: कठपुतली का खेल।'),
          scene: picture(d => {
            ground(d);
            glyph(d, stage, { at: [160, 196], size: 80, standing: true });
            glyph(d, puppet, { at: [160, 120], size: 46 });
          }),
        },
      ],
    },
  ],
};
