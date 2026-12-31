/**
 * Chapter games for Class 3 Hindi, chapter 2: The Ant (चींटी). Book: Veena, chve102.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch2-`. Test: __tests__/chapterGames/class3/hindi/ch2.test.ts.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground } from '@/lineart/gen/figures';
import { anthill, chappals, grain, karela } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi, tail } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { temple } from '@/lineart/gen/hindi/ch12-art';
import { ANT_COUNT, ANT_LEAVES, ANT_LIKES, ANT_TEACHES, ENDING_PAIRS, HIDE_SEEK, MEANINGS, POET } from '@/lineart/lessons/class3/hindi/ch2';

const BINDU = '\u0902';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 2,
  topicId: 'class3.hindi.2',
  games: [
    {
      id: 'c3-hindi-ch2-poem-quiz',
      kind: 'quiz',
      title: bi('The ant poem', 'चींटी कविता: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does the ant carry home?', 'चींटी घर क्या ले जाती है?'),
          options: [bi('Grains', 'दाने'), bi('Stones', 'पत्थर'), bi('Leaves of a tree', 'पेड़ के पत्ते')],
          answer: 0,
          why: bi('She picks up grains and takes them home.', 'चींटी दाने चुनकर घर ले जाती है।'),
          scene: picture(d => {
            animal(d, 'ant', { at: [120, 196], scale: 1 });
            glyph(d, grain, { at: [124, 156], size: 14 });
            glyph(d, anthill, { at: [250, 196], size: 40, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('What does the poem call the ant?', 'कविता में चींटी को क्या कहा गया है?'),
          options: [hi('कलाकार'), hi('राजा'), hi('डाकिया')],
          answer: 0,
          why: bi('She decorates her home like an artist.', 'वह कलाकार की तरह अपना घर सजाती है।'),
        },
        {
          question: bi('Where does the ant climb with its tiny feet?', 'नन्हे पैरों से चींटी कहाँ चढ़ जाती है?'),
          options: [bi('A mountain', 'पर्वत पर'), bi('The moon', 'चाँद पर'), bi('A ship', 'जहाज़ पर')],
          answer: 0,
          why: bi('Step by step, it climbs a पर्वत (mountain).', 'कदम-कदम चलकर वह पर्वत पर चढ़ जाती है।'),
          scene: picture(d => {
            d.path([[40, 196], [190, 60], [290, 196]], { stroke: 3 });
            animal(d, 'ant', { at: [190, 58], scale: 0.6 });
          }),
        },
        {
          question: bi('Which food will ants NOT go for?', 'चींटियाँ किस चीज़ के पास नहीं जाएँगी?'),
          options: [hi(ANT_LEAVES[0]), hi(ANT_LIKES[1]), hi(ANT_LIKES[2])],
          answer: 0,
          why: bi('Ants love sweet things. करेला is bitter.', 'चींटियों को मीठा पसंद है। करेला कड़वा है।'),
          scene: picture(d => {
            glyph(d, karela, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Who wrote the poem?', 'यह कविता किसने लिखी?'),
          options: [hi(POET), hi('श्रीनाथ सिंह'), hi('तुलसीदास')],
          answer: 0,
          why: bi(`The poem is by ${POET}.`, `यह कविता ${POET} की है।`),
        },
        {
          question: bi('How did the elephant find the ant in the temple?', 'हाथी ने मंदिर में चींटी को कैसे ढूँढ़ा?'),
          options: [bi('Her shoes were outside', 'बाहर उसकी चप्पलें थीं'), bi('She was huge', 'वह बहुत बड़ी थी'), bi('She waved', 'उसने हाथ हिलाया')],
          answer: 0,
          why: bi('We leave shoes outside a temple. Her tiny चप्पल gave her away.', 'मंदिर के बाहर चप्पल उतारते हैं। छोटी चप्पलों से पता चल गया।'),
          scene: picture(d => {
            glyph(d, temple, { at: [130, 110], size: 70 });
            glyph(d, chappals, { at: [250, 182], size: 14 });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: the ant', 'सही या गलत: चींटी'),
      rounds: [
        { statement: bi('The ant works only when the weather is nice.', 'चींटी सिर्फ़ अच्छे मौसम में काम करती है।'), isTrue: false, why: bi('She works in hot sun and in rain.', 'वह धूप में भी काम करती है और बारिश में भी।') },
        { statement: bi('The ant’s body is small but its plans are big.', 'चींटी का शरीर छोटा, पर इरादे बड़े हैं।'), isTrue: true, why: bi('The poem says so: small body, big plans.', 'कविता यही कहती है।') },
        { statement: bi('The ant gets scared easily.', 'चींटी जल्दी घबरा जाती है।'), isTrue: false, why: bi('The poem says she never panics.', 'कविता कहती है कि वह कभी नहीं घबराती।') },
        { statement: bi('The ant keeps her home neat and pretty.', 'चींटी अपना घर सुंदर सजाकर रखती है।'), isTrue: true, why: bi('That is why the poem calls her an artist.', 'इसीलिए कविता उसे कलाकार कहती है।') },
        { statement: bi(`The word चींटी comes ${ANT_COUNT} times in the poem.`, `चींटी शब्द इस कविता में ${ANT_COUNT} बार लिखा है।`), isTrue: true, why: bi('Count the ends of the lines.', 'पंक्तियों के आखिरी शब्द गिनकर देखो।') },
        { statement: bi('The elephant hid inside the temple.', 'हाथी मंदिर के अंदर छिपा।'), isTrue: false, why: bi(`The elephant hid behind a tree. The ant hid in the ${HIDE_SEEK.antHidesIn}.`, `हाथी पेड़ के पीछे छिपा। चींटी ${HIDE_SEEK.antHidesIn} में छिपी।`) },
      ],
    },
    {
      id: 'c3-hindi-ch2-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Will ants go for it?', 'क्या चींटियाँ इसके पास जाएँगी?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [...ANT_LIKES.map(w => ({ text: hi(w), bin: 0 })), ...ANT_LEAVES.map(w => ({ text: hi(w), bin: 1 })), { text: bi('Stone', 'पत्थर'), bin: 1 }],
          why: bi('Ants go for sweet things and grains.', 'चींटियाँ मीठी चीज़ों और अनाज के पास जाती हैं।'),
        },
        {
          prompt: bi('Which ending does each word have?', 'हर शब्द का अंत कैसा है?'),
          bins: [hi(tail('दाना')), hi(tail('कड़ी'))],
          items: ['दाना', 'गाना', 'खाना', 'कड़ी', 'घड़ी', 'छड़ी'].map(w => ({ text: hi(w), bin: tail(w) === tail('दाना') ? 0 : 1 })),
        },
        {
          prompt: bi('Which ending does each word have?', 'हर शब्द का अंत कैसा है?'),
          bins: [hi(tail('धूप')), hi(tail('राग'))],
          items: ['धूप', 'सूप', 'रूप', 'राग', 'बाग', 'नाग'].map(w => ({ text: hi(w), bin: tail(w) === tail('धूप') ? 0 : 1 })),
        },
        {
          prompt: bi('Does the ant do this?', 'क्या चींटी ऐसा करती है?'),
          bins: [bi('The ant does', 'चींटी करती है'), bi('The ant does not', 'चींटी नहीं करती')],
          items: [
            { text: bi('works hard', 'मेहनत करती है'), bin: 0 },
            { text: bi('climbs a mountain', 'पर्वत पर चढ़ती है'), bin: 0 },
            { text: bi('decorates her home', 'घर सजाती है'), bin: 0 },
            { text: bi('gives up', 'हार मान लेती है'), bin: 1 },
            { text: bi('sleeps all day', 'दिन भर सोती है'), bin: 1 },
          ],
        },
        {
          prompt: bi(`Has a dot on top (${'\u25CC' + BINDU})?`, `ऊपर बिंदु (${'\u25CC' + BINDU}) है या नहीं?`),
          bins: [bi('Dot on top', 'बिंदु है'), bi('No dot', 'बिंदु नहीं')],
          items: ['चींटी', 'पंख', 'मंदिर', 'दाना', 'घर', 'धूप'].map(w => ({ text: hi(w), bin: w.includes(BINDU) ? 0 : 1 })),
          why: bi('चींटी, पंख and मंदिर have a small dot (बिंदु) on top.', 'चींटी, पंख और मंदिर में ऊपर बिंदु है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: MEANINGS.map(([w, m]) => ({ left: hi(w), right: hi(m) })),
        },
        {
          prompt: bi('Match words with the same written ending.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: ENDING_PAIRS.map(([a, c]) => ({ left: hi(a), right: hi(c) })),
          why: bi('Look at the last letters of each word.', 'हर शब्द के आखिरी अक्षर देखो।'),
        },
        {
          prompt: bi('Hide-and-seek: who hid where?', 'छुपन-छुपाई: कौन कहाँ छिपा?'),
          pairs: [
            { left: hi('हाथी'), right: bi('behind a tree', 'पेड़ के पीछे') },
            { left: hi('चींटी'), right: bi('in a temple', 'मंदिर में') },
            { left: bi('shoes', 'चप्पलें'), right: bi('outside the temple', 'मंदिर के बाहर') },
          ],
        },
        {
          prompt: bi('Match the ant’s actions.', 'चींटी के काम मिलाओ।'),
          pairs: [
            { left: bi('grains', 'दाना'), right: bi('picks up', 'चुनकर लाती') },
            { left: bi('home', 'घर'), right: bi('decorates', 'सजाती') },
            { left: bi('mountain', 'पर्वत'), right: bi('climbs', 'चढ़ जाती') },
            { left: bi('fear', 'डर'), right: bi('never feels', 'कभी नहीं') },
          ],
        },
        {
          prompt: bi('Big or small? Match each animal.', 'बड़ा या छोटा? मिलाओ।'),
          pairs: [
            { left: hi('हाथी'), right: bi('a very big body', 'बहुत बड़ा शरीर') },
            { left: hi('चींटी'), right: bi('a tiny body', 'नन्हा शरीर') },
            { left: hi('गाय'), right: bi('a big body', 'बड़ा शरीर') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('The ant decorates her ___.', 'चींटी अपना ___ सजाती है।'),
          options: [hi('घर'), hi('पर्वत'), hi('दाना')],
          answer: 0,
          why: bi('She keeps her home (घर) neat and pretty.', 'वह अपना घर सुंदर रखती है।'),
        },
        {
          sentence: bi('श्रम means ___.', 'श्रम का अर्थ है ___।'),
          options: [hi('मेहनत'), hi('आराम'), hi('खेल')],
          answer: 0,
          why: bi('श्रम is hard work, मेहनत.', 'श्रम यानी मेहनत।'),
        },
        {
          sentence: bi('The ant teaches us: ___.', 'चींटी सिखाती है: ___।'),
          options: [hi(ANT_TEACHES[1]), hi('आलस करना'), hi('डरकर रुकना')],
          answer: 0,
          why: bi('The ant never panics and never stops.', 'चींटी न घबराती है, न रुकती है।'),
        },
        {
          sentence: bi('दाना and ___ end the same way.', 'दाना और ___ का अंत एक जैसा है।'),
          options: [hi('खाना'), hi('दादी'), hi('दाल')],
          answer: 0,
          why: bi(`Both end in ${tail('दाना')}.`, `दोनों के अंत में ${tail('दाना')} है।`),
        },
        {
          sentence: bi(`The word चींटी comes ___ times in the poem.`, `चींटी शब्द इस कविता में ___ बार लिखा है।`),
          options: [ANT_COUNT, ANT_COUNT - 2, ANT_COUNT + 2].map(n => same(String(n))),
          answer: 0,
          why: bi('It ends line 1, line 2 and every second line after.', 'पहली, दूसरी और फिर हर दूसरी पंक्ति के अंत में।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch2-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('In what order does the poem tell it?', 'कविता में बातें किस क्रम में आती हैं?'),
          items: [bi('picks up grains', 'दाने चुनती है'), bi('decorates home', 'घर सजाती है'), bi('climbs a mountain', 'पर्वत पर चढ़ती है'), bi('teaches us', 'हमें सिखाती है')],
        },
        {
          prompt: bi('Hide-and-seek: what happened first?', 'छुपन-छुपाई: पहले क्या हुआ?'),
          items: [bi('Elephant hides', 'हाथी छिपा'), bi('Ant finds him', 'चींटी ने ढूँढ़ा'), bi('Ant hides in temple', 'चींटी मंदिर में छिपी'), bi('Elephant sees shoes', 'हाथी ने चप्पलें देखीं')],
        },
        {
          prompt: bi('Make a sentence: the ant brings grains.', 'वाक्य बनाओ: चींटी दाना लाती है।'),
          items: [hi('चींटी'), hi('दाना'), hi('लाती'), hi('है')],
        },
        {
          prompt: bi('Make a sentence: the ant never gets scared.', 'वाक्य बनाओ: चींटी कभी नहीं घबराती।'),
          items: [hi('चींटी'), hi('कभी'), hi('नहीं'), hi('घबराती')],
        },
        {
          prompt: bi('From smallest to biggest.', 'सबसे छोटे से सबसे बड़े तक।'),
          items: [hi('चींटी'), hi('चूहा'), hi('गाय'), hi('हाथी')],
          why: bi('The ant is tiny; the elephant is the biggest.', 'चींटी सबसे छोटी है, हाथी सबसे बड़ा।'),
        },
      ],
    },
  ],
};

