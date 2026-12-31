/**
 * Chapter games for Class 3 Hindi, chapter 13: ‘Timmakka’, Mother of Trees (पेड़ों की अम्मा ‘तिमक्का’). Book: Veena, chve113.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch13-`. Test: __tests__/chapterGames/class3/hindi/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { banyan } from '@/lineart/gen/social/ch7-9-kit';
import { chair, eyes, lotusMedal, mineHill, plantGuard, road } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { CARE, DOUBLES, FACTS, FROM_TREES, JOINTS, LETTER_PARTS, NAMES, NOT_DOUBLES, NOT_FROM_TREES, PICTURE_WORDS, TREE_HELP, TREE_WORDS } from '@/lineart/lessons/class3/hindi/ch13';

const G = 196;

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 13,
  topicId: 'class3.hindi.13',
  games: [
    {
      id: 'c3-hindi-ch13-life-quiz',
      kind: 'quiz',
      title: bi('The life of तिमक्का', 'तिमक्का का जीवन'),
      intro: bi('Questions on the chapter.', 'पाठ पर सवाल।'),
      rounds: [
        {
          question: bi('In which state does तिमक्का live?', 'तिमक्का किस राज्य में रहती हैं?'),
          options: [hi('कर्नाटक'), hi('राजस्थान'), hi('बिहार')],
          answer: 0,
          why: bi('She was born in Tumakuru, कर्नाटक, and lives there.', 'उनका जन्म कर्नाटक के तुमकुरु में हुआ और वे वहीं रहती हैं।'),
        },
        {
          question: bi('Which trees did she plant along the highway?', 'उन्होंने राजमार्ग पर कौन-से पेड़ लगाए?'),
          options: [hi('बरगद'), hi('आम'), hi('नारियल')],
          answer: 0,
          why: bi(`About ${FACTS.banyans} banyan trees.`, `लगभग ${FACTS.banyans} बरगद के पेड़।`),
          scene: picture(d => {
            road(d, 170);
            [80, 160, 240].forEach((x, i) => glyph(d, banyan, { at: [x, 168], size: 34, standing: true, start: i * 0.3 }));
          }),
        },
        {
          question: bi('Why did she first work in a mine?', 'उन्होंने पहले खान में काम क्यों किया?'),
          options: [bi('she had little money', 'पैसे की कमी थी'), bi('she liked stones', 'उन्हें पत्थर पसंद थे'), bi('she was a teacher', 'वे शिक्षिका थीं')],
          answer: 0,
          why: bi('With little money, she worked as a labourer at first.', 'पैसे की कमी के कारण उन्होंने पहले श्रमिक का काम किया।'),
        },
        {
          question: bi('Who helped her fully in her work?', 'इस काम में उनका पूरा सहयोग किसने दिया?'),
          options: [bi('her husband', 'उनके पति'), bi('a king', 'एक राजा'), bi('nobody', 'किसी ने नहीं')],
          answer: 0,
          why: bi('Her husband helped her plant and care for the trees.', 'उनके पति ने पेड़ लगाने और पालने में साथ दिया।'),
        },
        {
          question: bi('What honour did the Government of India give her?', 'भारत सरकार ने उन्हें कौन-सा सम्मान दिया?'),
          options: [hi('पद्मश्री'), bi('a gold cup', 'सोने का कप'), bi('a new house', 'नया घर')],
          answer: 0,
          why: bi(`She got the पद्मश्री in ${FACTS.award}.`, `उन्हें ${FACTS.award} में पद्मश्री मिला।`),
          scene: picture(d => {
            glyph(d, lotusMedal, { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('How old is तिमक्का?', 'तिमक्का की उम्र कितनी है?'),
          options: [bi(`more than ${FACTS.age} years`, `${FACTS.age} वर्ष से अधिक`), bi('about 40 years', 'लगभग 40 वर्ष'), bi('about 10 years', 'लगभग 10 वर्ष')],
          answer: 0,
          why: bi('She is over 100 and still plants trees.', 'वे 100 से ज़्यादा उम्र की हैं और आज भी पेड़ लगाती हैं।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think about तिमक्का and trees.', 'तिमक्का और पेड़ों के बारे में सोचो।'),
      rounds: [
        { statement: bi('People call तिमक्का वृक्षमाता.', 'लोग तिमक्का को वृक्षमाता कहते हैं।'), isTrue: true, why: bi('It means mother of trees.', 'इसका अर्थ है पेड़ों की माँ।') },
        { statement: bi(`The highway with her banyans is ${FACTS.banyans} km long.`, `उनके बरगद वाला राजमार्ग ${FACTS.banyans} किलोमीटर लंबा है।`), isTrue: false, why: bi(`The road is ${FACTS.km} km long; ${FACTS.banyans} is the number of trees.`, `सड़क ${FACTS.km} किलोमीटर लंबी है; ${FACTS.banyans} पेड़ों की संख्या है।`) },
        { statement: bi(`In all, she planted more than ${FACTS.allTrees} trees.`, `कुल मिलाकर उन्होंने ${FACTS.allTrees} से ज़्यादा पेड़ लगाए।`), isTrue: true, why: bi('Besides the highway, she planted in many places.', 'राजमार्ग के अलावा उन्होंने कई जगह पेड़ लगाए।') },
        { statement: bi('सालूमरदा is a Hindi word.', 'सालूमरदा हिंदी का शब्द है।'), isTrue: false, why: bi('It is कन्नड़: a row of trees.', 'यह कन्नड़ शब्द है: पेड़ों की पंक्ति।') },
        { statement: bi('A young plant needs a fence so animals do not eat it.', 'छोटे पौधे को बाड़ चाहिए ताकि पशु उसे न खाएँ।'), isTrue: true, why: bi('Goats and cows eat young plants.', 'बकरियाँ और गायें छोटे पौधे खा जाती हैं।') },
        { statement: bi('We get salt from trees.', 'नमक हमें पेड़ों से मिलता है।'), isTrue: false, why: bi('Salt comes from sea water and rocks.', 'नमक समुद्र के पानी और चट्टानों से मिलता है।') },
      ],
    },
    {
      id: 'c3-hindi-ch13-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match her name with its meaning.', 'नाम को उसके अर्थ से मिलाओ।'),
          pairs: NAMES.map(([n, en, h]) => ({ left: hi(n), right: bi(en, h) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('श्रमिक'), right: hi('मज़दूर') },
            { left: hi('विख्यात'), right: hi('प्रसिद्ध') },
            { left: hi('रमणीय'), right: hi('सुंदर') },
            { left: hi('सहयोग'), right: hi('मदद') },
          ],
        },
        {
          prompt: bi('Match the number with what it counts.', 'संख्या को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi(String(FACTS.banyans)), right: bi('banyans on the highway', 'राजमार्ग के बरगद') },
            { left: hi(String(FACTS.km)), right: bi('km of highway', 'राजमार्ग के किलोमीटर') },
            { left: hi(String(FACTS.award)), right: bi('year of the पद्मश्री', 'पद्मश्री का वर्ष') },
            { left: hi(`${FACTS.allTrees}+`), right: bi('all her trees', 'उनके सारे पेड़') },
          ],
        },
        {
          prompt: bi('Match the parts with the joint letter.', 'वर्णों को संयुक्त अक्षर से मिलाओ।'),
          pairs: JOINTS.map(([a, c, j]) => ({ left: hi(`${a} + ${c}`), right: hi(j) })),
        },
        {
          prompt: bi('Match the language with its word for tree.', 'भाषा को पेड़ के उसके शब्द से मिलाओ।'),
          pairs: TREE_WORDS.slice(0, 4).map(([l, w]) => ({ left: hi(l), right: hi(w) })),
        },
      ],
    },
    {
      id: 'c3-hindi-ch13-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Do we get it from trees?', 'क्या यह हमें पेड़ों से मिलता है?'),
          bins: [bi('from trees', 'पेड़ों से'), bi('not from trees', 'पेड़ों से नहीं')],
          items: [...FROM_TREES.map(([en, h]) => ({ text: bi(en, h), bin: 0 })), ...NOT_FROM_TREES.slice(0, 3).map(([en, h]) => ({ text: bi(en, h), bin: 1 }))],
        },
        {
          prompt: bi('Does the word have a double letter?', 'क्या शब्द में द्वित्व व्यंजन है?'),
          bins: [hi('द्वित्व व्यंजन'), bi('no double letter', 'द्वित्व नहीं')],
          items: [...DOUBLES.slice(1, 5).map(([w]) => ({ text: hi(w), bin: 0 })), ...NOT_DOUBLES.map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('Which joint letter is in the word?', 'शब्द में कौन-सा संयुक्त अक्षर है?'),
          bins: [hi('क्ष'), hi('त्र'), hi('श्र')],
          items: [
            ...PICTURE_WORDS.map(([w, , j]) => ({ text: hi(w), bin: j === 'क्ष' ? 0 : j === 'त्र' ? 1 : 2 })),
            { text: hi('मित्र'), bin: 1 },
            { text: hi('आश्रम'), bin: 2 },
          ],
        },
        {
          prompt: bi('Does a young plant need it?', 'क्या छोटे पौधे को यह चाहिए?'),
          bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')],
          items: [
            { text: bi('water', 'पानी'), bin: 0 },
            { text: bi('sunlight', 'धूप'), bin: 0 },
            { text: bi('a fence', 'बाड़'), bin: 0 },
            { text: bi('soil', 'मिट्टी'), bin: 0 },
            { text: bi('salt', 'नमक'), bin: 1 },
            { text: bi('paint', 'रंग'), bin: 1 },
          ],
        },
        {
          prompt: bi('What a tree does for us, or not?', 'पेड़ हमारे लिए यह करता है या नहीं?'),
          bins: [bi('a tree does it', 'पेड़ करता है'), bi('a tree does not', 'पेड़ नहीं करता')],
          items: [
            ...TREE_HELP.slice(0, 4).map(([en, h]) => ({ text: bi(en, h), bin: 0 })),
            { text: bi('cooks our food', 'खाना पकाता है'), bin: 1 },
            { text: bi('drives a bus', 'बस चलाता है'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('तिमक्का is also known as ___ (mother of trees).', 'तिमक्का को ___ भी कहते हैं।'),
          options: [hi('वृक्षमाता'), hi('राजमाता'), hi('गौमाता')],
          answer: 0,
          why: bi('वृक्ष means tree; माता means mother.', 'वृक्ष यानी पेड़, माता यानी माँ।'),
        },
        {
          sentence: bi('At first she worked in a ___ (mine).', 'पहले उन्होंने एक ___ में काम किया।'),
          options: [hi('खान'), hi('दुकान'), hi('स्कूल')],
          answer: 0,
          why: bi('She worked as a labourer in a mine.', 'उन्होंने खान में श्रमिक का काम किया।'),
        },
        {
          sentence: bi(`She planted about ${FACTS.banyans} ___ trees on the highway.`, `उन्होंने राजमार्ग पर लगभग ${FACTS.banyans} ___ के पेड़ लगाए।`),
          options: [hi('बरगद'), hi('नीम'), hi('आम')],
          answer: 0,
          why: bi('The highway has a long row of banyans.', 'राजमार्ग पर बरगद की लंबी पंक्ति है।'),
        },
        {
          sentence: bi('The trees made the highway ___ (lovely).', 'पेड़ों से राजमार्ग ___ लगने लगा।'),
          options: [hi('रमणीय'), hi('छोटा'), hi('गंदा')],
          answer: 0,
          why: bi('रमणीय means lovely, pleasing to see.', 'रमणीय यानी सुंदर, मन को अच्छा लगने वाला।'),
        },
        {
          sentence: bi('In तिमक्का, क्क is a ___ (double letter).', 'तिमक्का में क्क ___ है।'),
          options: [hi('द्वित्व व्यंजन'), hi('स्वर'), hi('मात्रा')],
          answer: 0,
          why: bi('The same letter comes twice: क् + क.', 'एक ही व्यंजन दो बार आया है: क् + क।'),
        },
        {
          sentence: bi('त् + र = ___', 'त् + र = ___'),
          options: [hi('त्र'), hi('श्र'), hi('क्ष')],
          answer: 0,
          why: bi('त्र as in पत्र and मित्र.', 'त्र, जैसे पत्र और मित्र में।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch13-order',
      kind: 'order',
      title: bi('Put them in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Her life, in order.', 'उनका जीवन, क्रम से।'),
          items: [bi('born in Tumakuru', 'तुमकुरु में जन्म'), bi('works in a mine', 'खान में काम'), bi('plants banyans on the highway', 'राजमार्ग पर बरगद लगाए'), bi(`gets the पद्मश्री (${FACTS.award})`, `पद्मश्री मिला (${FACTS.award})`)],
        },
        {
          prompt: bi('Planting a tree, in order.', 'पौधा लगाना, क्रम से।'),
          items: CARE.map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('From small to big.', 'छोटे से बड़े तक।'),
          items: [bi('seed', 'बीज'), bi('young plant', 'पौधा'), bi('small tree', 'छोटा पेड़'), bi('big banyan', 'बड़ा बरगद')],
        },
        {
          prompt: bi('The parts of a letter, top to bottom.', 'पत्र के भाग, ऊपर से नीचे।'),
          items: LETTER_PARTS.map(([en, h]) => bi(en, h)),
        },
        {
          prompt: bi('From the smallest number to the biggest.', 'सबसे छोटी संख्या से सबसे बड़ी तक।'),
          items: [hi(String(FACTS.km)), hi(String(FACTS.age)), hi(String(FACTS.banyans)), hi(String(FACTS.allTrees))],
        },
      ],
    },
    {
      id: 'c3-hindi-ch13-picture-quiz',
      kind: 'quiz',
      title: bi('Look and choose the word', 'चित्र देखो, शब्द चुनो'),
      intro: bi('Each picture word has a joint letter.', 'हर चित्र के शब्द में संयुक्त अक्षर है।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi(PICTURE_WORDS[0][0]), hi(PICTURE_WORDS[1][0]), hi(PICTURE_WORDS[2][0])],
          answer: 0,
          why: bi('A tree is वृक्ष, with क्ष.', 'पेड़ को वृक्ष कहते हैं, इसमें क्ष है।'),
          scene: picture(d => {
            glyph(d, banyan, { at: [160, G], size: 70, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What are these?', 'ये क्या हैं?'),
          options: [hi(PICTURE_WORDS[1][0]), hi(PICTURE_WORDS[3][0]), hi(PICTURE_WORDS[4][0])],
          answer: 0,
          why: bi('Eyes are नेत्र, with त्र.', 'आँखों को नेत्र कहते हैं, इसमें त्र है।'),
          scene: picture(d => {
            glyph(d, eyes, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('What is this shape?', 'यह कौन-सी आकृति है?'),
          options: [hi(PICTURE_WORDS[2][0]), hi('गोला'), hi('चौकोर')],
          answer: 0,
          why: bi('It has three sides: त्रिभुज.', 'इसकी तीन भुजाएँ हैं: त्रिभुज।'),
          scene: picture(d => {
            d.poly([[100, 180], [220, 180], [160, 60]], { role: 'primary', stroke: 3.5 });
          }),
        },
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: [hi(PICTURE_WORDS[4][0]), hi('राजा'), hi('डॉक्टर')],
          answer: 0,
          why: bi('A worker in a mine is a श्रमिक, with श्र.', 'खान में काम करने वाला श्रमिक है, इसमें श्र है।'),
          scene: picture(d => {
            glyph(d, mineHill, { at: [270, G], size: 46, standing: true });
            person(d, { at: [160, G], pose: 'dig', look: 'adult', height: 110, start: 0.4 });
            ground(d);
          }),
        },
        {
          question: bi('What is made from a tree here?', 'यहाँ पेड़ से क्या बना है?'),
          options: [bi('a wooden chair', 'लकड़ी की कुर्सी'), bi('a glass', 'गिलास'), bi('a stone', 'पत्थर')],
          answer: 0,
          why: bi('Wood comes from trees.', 'लकड़ी पेड़ से मिलती है।'),
          scene: picture(d => {
            glyph(d, chair, { at: [160, G], size: 50, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What keeps this young plant safe?', 'इस छोटे पौधे को कौन बचा रहा है?'),
          options: [hi('बाड़'), hi('टायर'), hi('बाल्टी')],
          answer: 0,
          why: bi('A fence keeps cows and goats away.', 'बाड़ गाय-बकरी को दूर रखती है।'),
          scene: picture(d => {
            thing(d, 'plant', { at: [200, G], size: 26 });
            glyph(d, plantGuard, { at: [200, G], size: 36, standing: true });
            animal(d, 'cow', { at: [80, 170], scale: 1.4, start: 0.4 });
            ground(d);
          }),
        },
      ],
    },
  ],
};
