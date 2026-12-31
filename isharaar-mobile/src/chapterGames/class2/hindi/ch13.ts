/**
 * Chapter games for Class 2 Hindi, chapter 13: The Pond (तालाब). Book: Sarangi, bhsr113.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch13-`. Test: __tests__/chapterGames/class2/hindi/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { crab, kingfisher, sarus, snake, turtle } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, hi, partsWithLetter } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { KSHA, POND, SEASON } from '@/lineart/lessons/class2/hindi/ch13';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
const hasKsha = (w: string): 0 | 1 => (partsWithLetter(w, KSHA).length > 0 ? 0 : 1);

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 13,
  topicId: 'class2.hindi.13',
  games: [
    {
      id: 'c2-hindi-ch13-who-is-it',
      kind: 'quiz',
      title: bi('Who lives at the pond?', 'तालाब पर कौन है?'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और उसका नाम चुनो।'),
      rounds: [
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: words(['केकड़ा', 'कछुआ', 'साँप']),
          answer: 0,
          why: bi('Two big claws and many legs: a crab (केकड़ा).', 'दो बड़े पंजे और कई टाँगें: केकड़ा।'),
          scene: picture(d => glyph(d, crab, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: words(['कछुआ', 'मेंढक', 'केकड़ा']),
          answer: 0,
          why: bi('It carries a hard shell: a turtle (कछुआ).', 'पीठ पर कड़ा खोल: कछुआ।'),
          scene: picture(d => glyph(d, turtle, { at: [150, 190], size: 70, standing: true })),
        },
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: words(['साँप', 'केंचुआ', 'मछली']),
          answer: 0,
          why: bi('A long body, a head and a forked tongue: a snake.', 'लंबा शरीर और दो-मुँही जीभ: साँप।'),
          scene: picture(d => glyph(d, snake, { at: [150, 100], size: 110 })),
        },
        {
          question: bi('Who is this tall bird?', 'यह लंबा पक्षी कौन है?'),
          options: words([SEASON.visitors, 'कौआ', 'तोता']),
          answer: 0,
          why: bi('Long legs, long neck: a sarus crane (सारस).', 'लंबी टाँगें, लंबी गर्दन: सारस।'),
          scene: picture(d => glyph(d, sarus, { at: [160, 200], size: 90, standing: true })),
        },
        {
          question: bi('Which bird has a long beak and eats fish?', 'किस पक्षी की चोंच लंबी है और वह मछली खाता है?'),
          options: words(['किंगफ़िशर', 'फ़ाख्ता', 'मैना']),
          answer: 0,
          why: bi('The kingfisher has a long beak and likes fish.', 'किंगफ़िशर की चोंच लंबी है और उसे मछली पसंद है।'),
          scene: picture(d => glyph(d, kingfisher, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('What is the pond called?', 'तालाब का नाम क्या है?'),
          options: words([POND.name, 'बड़ा तालाब', 'नीला तालाब']),
          answer: 0,
          why: bi(`Its name is ${POND.name}.`, `उसका नाम ${POND.name} है।`),
        },
      ],
    },
    {
      id: 'c2-hindi-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The cranes will always stay at this pond.', 'ये सारस हमेशा इसी तालाब पर रहेंगे।'), isTrue: false, why: bi('They will leave in a few days.', 'वे कुछ दिनों बाद चले जाएँगे।') },
        { statement: bi('The story happens in summer.', 'यह कहानी गर्मियों की है।'), isTrue: false, why: bi('The writer says these are winter days.', 'लेखिका बताती है कि सर्दियों के दिन हैं।') },
        { statement: bi(`There are ${POND.turtles} turtles with babies.`, `बच्चों के साथ ${POND.turtles} कछुए हैं।`), isTrue: true, why: bi(`The story counts ${POND.turtles} turtles.`, `कहानी में ${POND.turtles} कछुए हैं।`) },
        { statement: bi('Spiders have made webs on the tree.', 'पेड़ पर मकड़ियों के जाले हैं।'), isTrue: true, why: bi('The tree on the bank has spider webs.', 'किनारे के पेड़ पर जाले हैं।') },
        { statement: bi('The फ़ाख्ता looks like a pigeon.', 'फ़ाख्ता कबूतर जैसी दिखती है।'), isTrue: true, why: bi('It is called the spotted dove.', 'उसे स्पॉटेड डव कहते हैं।') },
        { statement: bi('The writer comes to the pond once a year.', 'लेखिका साल में एक बार तालाब पर आती है।'), isTrue: false, why: bi('She comes every day.', 'वह रोज़ आती है।') },
      ],
    },
    {
      id: 'c2-hindi-ch13-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Who does what?', 'कौन क्या करता है?'),
          pairs: [
            { left: hi('मकड़ी'), right: bi('makes a web', 'जाला बनाती है') },
            { left: hi('किंगफ़िशर'), right: bi('eats fish', 'मछली खाता है') },
            { left: hi('सारस'), right: bi('comes in winter', 'सर्दियों में आता है') },
            { left: hi('मछली'), right: bi('swims in water', 'पानी में तैरती है') },
          ],
        },
        {
          prompt: bi('What does it help with?', 'यह किसमें मदद करता है?'),
          pairs: [
            { left: hi('श्रवण-यंत्र'), right: bi('hearing', 'सुनने में') },
            { left: hi('चश्मा'), right: bi('seeing', 'देखने में') },
            { left: hi('व्हीलचेयर'), right: bi('moving about', 'चलने-फिरने में') },
          ],
          why: bi('Each aid helps a child do something more easily.', 'हर साधन किसी काम को आसान बनाता है।'),
        },
        {
          prompt: bi('What does the word mean?', 'शब्द का अर्थ क्या है?'),
          pairs: [
            { left: hi('उड़ाकू'), right: bi('ones that fly', 'उड़ने वाले') },
            { left: hi('चहल-पहल'), right: bi('busy and lively', 'खूब रौनक') },
            { left: hi('किनारा'), right: bi('the edge, the bank', 'पास की ज़मीन') },
            { left: hi('सर्दियाँ'), right: bi('the cold days', 'ठंड के दिन') },
          ],
        },
        {
          prompt: bi('What does the क्ष word mean?', 'क्ष वाले शब्द का अर्थ?'),
          pairs: [
            { left: hi('पक्षी'), right: bi('a bird', 'चिड़िया') },
            { left: hi('कक्षा'), right: bi('a class', 'पढ़ाई का कमरा') },
            { left: hi('अक्षर'), right: bi('a letter', 'वर्ण') },
          ],
        },
        {
          prompt: bi('Which bird is it?', 'यह कौन-सा पक्षी है?'),
          pairs: [
            { left: bi('Long beak', 'लंबी चोंच'), right: hi('किंगफ़िशर') },
            { left: bi('Spots on it', 'चित्तियाँ'), right: hi('फ़ाख्ता') },
            { left: bi('Long legs, tall', 'लंबी टाँगें'), right: hi('सारस') },
            { left: bi('Black all over', 'पूरा काला'), right: hi('कौआ') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch13-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Does it live in the water or on the tree?', 'यह पानी में रहता है या पेड़ पर?'), bins: [bi('In the water', 'पानी में'), bi('On the tree', 'पेड़ पर')], items: sorted([['मछली', 0], ['तोता', 1], ['केकड़ा', 0], ['मकड़ी', 1], ['कछुआ', 0], ['मैना', 1]]) },
        { prompt: bi('Can it fly?', 'क्या यह उड़ता है?'), bins: [bi('Flies', 'उड़ता है'), bi('Does not fly', 'नहीं उड़ता')], items: sorted([['तितली', 0], ['केंचुआ', 1], ['सारस', 0], ['साँप', 1], ['मच्छर', 0]]) },
        { prompt: bi('Does the word have क्ष?', 'क्या शब्द में क्ष है?'), bins: [bi('Has क्ष', 'क्ष है'), bi('No क्ष', 'क्ष नहीं')], items: ['पक्षी', 'पत्ता', 'शिक्षा', 'कमल', 'अक्षर'].map(w => ({ text: hi(w), bin: hasKsha(w) })) },
        { prompt: bi('Is it a bird?', 'क्या यह पक्षी है?'), bins: [bi('Bird', 'पक्षी'), bi('Not a bird', 'पक्षी नहीं')], items: sorted([['कौआ', 0], ['मेंढक', 1], ['फ़ाख्ता', 0], ['गिलहरी', 1]]) },
        { prompt: bi('Does the word have क्ष?', 'क्या शब्द में क्ष है?'), bins: [bi('Has क्ष', 'क्ष है'), bi('No क्ष', 'क्ष नहीं')], items: ['कक्षा', 'कछुआ', 'रक्षा', 'केकड़ा'].map(w => ({ text: hi(w), bin: hasKsha(w) })) },
      ],
    },
    {
      id: 'c2-hindi-ch13-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('प___ी (a bird)', 'प___ी'), options: words([KSHA, 'ख', 'स']), answer: 0, why: bi('पक्षी is spelt with क्ष.', 'पक्षी में क्ष आता है।') },
        { sentence: bi('क___ा (a class)', 'क___ा'), options: words([KSHA, 'प', 'म']), answer: 0, why: bi('कक्षा is spelt with क्ष.', 'कक्षा में क्ष आता है।') },
        { sentence: bi(`सारस ___ में आए हैं।`, `सारस ___ में आए हैं।`), options: words([SEASON.now, 'गर्मियों', 'बरसात']), answer: 0, why: bi('It is winter at the pond.', 'तालाब पर सर्दियों के दिन हैं।') },
        { sentence: bi('तालाब के किनारे एक ___ है।', 'तालाब के किनारे एक ___ है।'), options: words(['पेड़', 'घर', 'स्कूल']), answer: 0, why: bi('A tree stands on the bank.', 'किनारे पर एक पेड़ है।') },
        { sentence: bi('किंगफ़िशर को ___ खाना पसंद है।', 'किंगफ़िशर को ___ खाना पसंद है।'), options: words(['मछलियाँ', 'रोटियाँ', 'पत्तियाँ']), answer: 0, why: bi('Kingfishers like fish.', 'किंगफ़िशर मछलियाँ पसंद करता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch13-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('What happens at the pond?', 'तालाब पर क्या-क्या होता है?'),
          items: [bi('Winter comes', 'सर्दियाँ आईं'), bi('Cranes arrive', 'सारस आए'), bi('Cranes fly away', 'सारस उड़ गए'), bi('The pond misses them', 'तालाब को याद आई')],
          why: bi('Winter brings the cranes; they leave and are missed.', 'सर्दियों में सारस आते हैं, फिर चले जाते हैं।'),
        },
        { prompt: bi('Make the word कछुआ.', 'शब्द बनाओ: कछुआ'), items: words(akshars('कछुआ')), why: bi('क + छु + आ = कछुआ.', 'क + छु + आ = कछुआ।') },
        { prompt: bi('Make the word अक्षर.', 'शब्द बनाओ: अक्षर'), items: words(akshars('अक्षर')), why: bi('अ + क्ष + र = अक्षर.', 'अ + क्ष + र = अक्षर।') },
        { prompt: bi('Make the word केंचुआ.', 'शब्द बनाओ: केंचुआ'), items: words(akshars('केंचुआ')), why: bi('कें + चु + आ = केंचुआ.', 'कें + चु + आ = केंचुआ।') },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: words(['तालाब', 'पर', 'सारस', 'आए']), why: bi('तालाब पर सारस आए.', 'तालाब पर सारस आए।') },
      ],
    },
  ],
};
