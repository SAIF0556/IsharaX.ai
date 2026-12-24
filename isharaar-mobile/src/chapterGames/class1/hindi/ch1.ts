/**
 * Chapter games for Class 1 Hindi, chapter 1: Meena’s Family (मीना का परिवार). Book: Sarangi, ahsr101.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch1-`. Test: __tests__/chapterGames/class1/hindi/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { door } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, firstLetter, hi, MATRA, matraSign, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { CHILDREN, COUNTING, DIWAKAR_AGE, FAMILY, GROWN_UPS, PAIRS } from '@/lineart/lessons/class1/hindi/ch1';

/** Sort items into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));

export const DIWAKAR_PARTS = akshars('दिवाकर');

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 1,
  topicId: 'class1.hindi.1',
  games: [
    {
      id: 'c1-hindi-ch1-story-quiz',
      kind: 'quiz',
      title: bi('Meena’s family quiz', 'मीना का परिवार: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How many people are in मीना’s family?', 'मीना के परिवार में कितने लोग हैं?'),
          options: [hi(`${FAMILY.length}`), hi(`${GROWN_UPS.length}`), hi(`${CHILDREN.length}`)],
          answer: 0,
          why: bi(`${GROWN_UPS.length} grown-ups and ${CHILDREN.length} children: ${FAMILY.length} people.`, `${GROWN_UPS.length} बड़े और ${CHILDREN.length} बच्चे: कुल ${FAMILY.length} लोग।`),
          scene: picture(d => {
            xs(FAMILY.length, 40).forEach((x, i) => person(d, { at: [x, 196], pose: 'stand', look: i < 5 ? (i % 2 ? 'woman' : 'adult') : i === 5 ? 'girl' : 'boy', height: i < 5 ? 90 : i === 5 ? 66 : 50, start: i * 0.2 }));
            ground(d);
          }),
        },
        {
          question: bi('What is the name of मीना’s little brother?', 'मीना के छोटे भाई का नाम क्या है?'),
          options: [hi('दिवाकर'), hi('चाचा'), hi('दादा')],
          answer: 0,
          why: bi('Her little brother is दिवाकर.', 'उसका छोटा भाई दिवाकर है।'),
        },
        {
          question: bi('How old is दिवाकर?', 'दिवाकर कितने साल का है?'),
          options: [hi(`${DIWAKAR_AGE}`), hi(`${FAMILY.length}`), hi(`${COUNTING.length}`)],
          answer: 0,
          why: bi(`दिवाकर is ${DIWAKAR_AGE} years old.`, `दिवाकर ${DIWAKAR_AGE} साल का है।`),
        },
        {
          question: bi('Where does दिवाकर hide?', 'दिवाकर कहाँ छिपता है?'),
          options: [bi('Behind the door', 'किवाड़ के पीछे'), bi('Under the bed', 'पलंग के नीचे'), bi('Up a tree', 'पेड़ के ऊपर')],
          answer: 0,
          why: bi('He runs and hides behind the door (किवाड़).', 'वह भागकर किवाड़ के पीछे छिप जाता है।'),
          scene: picture(d => {
            glyph(d, door, { at: [160, 196], size: 70, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('Who picks दिवाकर up in his arms?', 'दिवाकर को गोद में कौन उठाता है?'),
          options: [hi('चाचा'), hi('पिता'), hi('दादा')],
          answer: 0,
          why: bi('चाचा comes and picks him up.', 'चाचाजी आकर उसे गोद में उठाते हैं।'),
        },
        {
          question: bi('What does the family eat together?', 'परिवार मिलकर क्या खाता है?'),
          options: [bi('Fruit', 'फल'), bi('Rotis', 'रोटियाँ'), bi('Sweets', 'मिठाई')],
          answer: 0,
          why: bi('माँ gives fruit to everyone.', 'माँ सबको फल देती हैं।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      rounds: [
        { statement: bi('मीना has a little brother.', 'मीना का एक छोटा भाई है।'), isTrue: true, why: bi('Her little brother is दिवाकर.', 'उसका छोटा भाई दिवाकर है।') },
        { statement: bi(`दिवाकर is ${FAMILY.length} years old.`, `दिवाकर ${FAMILY.length} साल का है।`), isTrue: false, why: bi(`He is ${DIWAKAR_AGE} years old.`, `वह ${DIWAKAR_AGE} साल का है।`) },
        { statement: bi('दिवाकर hides behind the door.', 'दिवाकर किवाड़ के पीछे छिपता है।'), isTrue: true, why: bi('He hides behind the door (किवाड़).', 'वह किवाड़ के पीछे छिपता है।') },
        { statement: bi('दादी and माँ water the plants.', 'दादी और माँ गमलों में पानी देती हैं।'), isTrue: false, why: bi('दादी and माँ cut fruit. पिता and दादा water the plants.', 'दादी और माँ फल काटती हैं। पिता और दादा पानी देते हैं।') },
        { statement: bi('मीना teaches दिवाकर to count.', 'मीना दिवाकर को गिनती सिखाती है।'), isTrue: true, why: bi('She counts with him: एक, दो, तीन, चार.', 'वह उसके साथ गिनती है: एक, दो, तीन, चार।') },
        { statement: bi(`मीना’s family has ${GROWN_UPS.length} people.`, `मीना के परिवार में ${GROWN_UPS.length} लोग हैं।`), isTrue: false, why: bi(`It has ${FAMILY.length} people.`, `परिवार में ${FAMILY.length} लोग हैं।`) },
      ],
    },
    {
      id: 'c1-hindi-ch1-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('दिवाकर hides', 'दिवाकर छिपता है'), bi('मीना finds him', 'मीना उसे ढूँढ़ती है'), bi('दिवाकर laughs', 'दिवाकर हँसता है')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('मीना teaches counting', 'मीना गिनती सिखाती है'), bi('चाचा comes', 'चाचाजी आते हैं'), bi('चाचा picks दिवाकर up', 'चाचाजी दिवाकर को उठाते हैं')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('दादी and माँ cut fruit', 'दादी और माँ फल काटती हैं'), bi('माँ gives fruit to all', 'माँ सबको फल देती हैं'), bi('All eat together', 'सब मिलकर खाते हैं')],
        },
        {
          prompt: bi('Put the numbers in order.', 'गिनती को क्रम में लगाओ।'),
          items: COUNTING.map(hi),
          why: bi('एक, दो, तीन, चार: 1, 2, 3, 4.', 'एक, दो, तीन, चार: 1, 2, 3, 4।'),
        },
        {
          prompt: bi('Put the parts in order to make दिवाकर.', 'दिवाकर बनाने के लिए टुकड़ों को क्रम में लगाओ।'),
          items: DIWAKAR_PARTS.map(hi),
          why: bi(`${DIWAKAR_PARTS.join(' + ')} = दिवाकर.`, `${DIWAKAR_PARTS.join(' + ')} = दिवाकर।`),
        },
        {
          prompt: bi('Put the play song in order.', 'खेल गीत को क्रम में लगाओ।'),
          items: [bi('The cup breaks', 'प्याली टूट जाती है'), bi('मुन्ना is upset', 'मुन्ना रूठ जाता है'), bi('We clap for him', 'हम ताली बजाते हैं'), bi('We eat milk and cream', 'हम दूध-मलाई खाते हैं')],
        },
      ],
    },
    {
      id: 'c1-hindi-ch1-first-letter-sort',
      kind: 'sort',
      title: bi('Sort by the first letter', 'पहले अक्षर से छाँटो'),
      intro: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।'),
      rounds: [
        { prompt: bi('Starts with द or म?', 'द से या म से?'), bins: [hi('द'), hi('म')], items: byRule(['दादा', 'माला', 'दादी', 'मकान', 'दस', 'माँ'], w => firstLetter(w) === 'द') },
        { prompt: bi('Starts with म or न?', 'म से या न से?'), bins: [hi('म'), hi('न')], items: byRule(['मीना', 'नाना', 'मामा', 'नानी', 'मामी', 'नदी'], w => firstLetter(w) === 'म') },
        { prompt: bi('Starts with द or न?', 'द से या न से?'), bins: [hi('द'), hi('न')], items: byRule(['दिवाकर', 'नीम', 'दरवाज़ा', 'नल', 'दाने', 'नानी'], w => firstLetter(w) === 'द') },
        {
          prompt: bi('Look at the last part.', 'अंत का अक्षर देखो।'),
          bins: [bi(`Ends with ${matraSign('आ')}`, `अंत में ${matraSign('आ')}`), bi(`Ends with ${matraSign('ई')}`, `अंत में ${matraSign('ई')}`)],
          items: byRule(PAIRS.flat(), w => !w.endsWith(MATRA['ई'])),
        },
        {
          prompt: bi('Grown-up or child?', 'बड़ा या बच्चा?'),
          bins: [bi('Grown-up', 'बड़े'), bi('Child', 'बच्चे')],
          items: byRule(['दादा', 'दादी', 'चाचा', 'पिता', 'मीना', 'दिवाकर'], w => (GROWN_UPS as readonly string[]).includes(w)),
        },
      ],
    },
    {
      id: 'c1-hindi-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match him with her.', 'जोड़ी मिलाओ।'),
          pairs: PAIRS.map(([he, she]) => ({ left: hi(he), right: hi(she) })),
          why: bi('The same start, a different end.', 'शुरू एक जैसा, अंत अलग।'),
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: ['दादी', 'मीना', 'नदी'].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
        {
          prompt: bi('Who is who?', 'कौन क्या है?'),
          pairs: [
            { left: hi('दादा'), right: bi('Father’s father', 'पिता के पिता') },
            { left: hi('नाना'), right: bi('Mother’s father', 'माँ के पिता') },
            { left: hi('मामा'), right: bi('Mother’s brother', 'माँ के भाई') },
            { left: hi('चाचा'), right: bi('Father’s brother', 'पिता के भाई') },
          ],
        },
        {
          prompt: bi('Match the number with its word.', 'अंक को उसके शब्द से मिलाओ।'),
          pairs: COUNTING.map((w, i) => ({ left: hi(`${i + 1}`), right: hi(w) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('थाली'), right: bi('A big plate', 'खाने का बड़ा बर्तन') },
            { left: hi('प्याली'), right: bi('A small cup', 'पीने का छोटा बर्तन') },
            { left: hi('चंदा मामा'), right: bi('The moon', 'चाँद') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('मीना’s little brother is ___.', 'मीना का छोटा भाई ___ है।'), options: [hi('दिवाकर'), hi('चाचा'), hi('दादा')], answer: 0, why: bi('Her little brother is दिवाकर.', 'उसका छोटा भाई दिवाकर है।') },
        { sentence: bi('दिवाकर is ___ years old.', 'दिवाकर ___ साल का है।'), options: [hi(`${DIWAKAR_AGE}`), hi(`${FAMILY.length}`), hi(`${COUNTING.length}`)], answer: 0, why: bi(`He is ${DIWAKAR_AGE}.`, `वह ${DIWAKAR_AGE} साल का है।`) },
        { sentence: bi('दिवाकर hides ___ the door.', 'दिवाकर किवाड़ के ___ छिपता है।'), options: [bi('behind', 'पीछे'), bi('on top of', 'ऊपर'), bi('inside', 'अंदर')], answer: 0, why: bi('He hides behind the door.', 'वह किवाड़ के पीछे छिपता है।') },
        { sentence: bi('दादी and माँ cut ___.', 'दादी और माँ ___ काटती हैं।'), options: [bi('fruit', 'फल'), bi('rotis', 'रोटियाँ'), bi('paper', 'कागज़')], answer: 0, why: bi('They cut fruit on the veranda.', 'वे बरामदे में फल काटती हैं।') },
        { sentence: bi('पिता and दादा give ___ to the plants.', 'पिता और दादा पौधों को ___ देते हैं।'), options: [bi('water', 'पानी'), bi('milk', 'दूध'), bi('fruit', 'फल')], answer: 0, why: bi('They water the plants in pots.', 'वे गमलों में पानी देते हैं।') },
      ],
    },
  ],
};
