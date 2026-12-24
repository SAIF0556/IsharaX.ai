/**
 * Chapter games for Class 3 Hindi, chapter 3: How Many Legs? (कितने पैर?). Book: Veena, chve103.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch3-`. Test: __tests__/chapterGames/class3/hindi/ch3.test.ts.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground } from '@/lineart/gen/figures';
import { buffalo, earthworm, kangaroo } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { CENTIPEDE_PAIRS, FOUR_WORDS, LEGS, NUMBER_NAMES, PARTRIDGES, PUZZLE_LEGS, SHOES_PLANNED, antSpiderMixes, centipedeLegs, deva, type Creature } from '@/lineart/lessons/class3/hindi/ch3';

/** Three leg counts with the right one first. */
const legOptions = (right: number, others: number[]) => [right, ...others].map(n => same(String(n)));
/** Sort creatures into bins by their legs. */
const byLegs = (names: readonly Creature[], counts: readonly number[]) => names.map(n => ({ text: hi(n), bin: counts.indexOf(LEGS[n]) }));

const [[MIX_ANTS, MIX_SPIDERS] = [0, 0]] = antSpiderMixes(PUZZLE_LEGS.antsAndSpiders);

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 3,
  topicId: 'class3.hindi.3',
  games: [
    {
      id: 'c3-hindi-ch3-legs-quiz',
      kind: 'quiz',
      title: bi('How many legs?', 'कितने पैर?'),
      intro: bi('Look at the creature. Choose its number of legs.', 'जीव को देखो। उसके पैरों की संख्या चुनो।'),
      rounds: [
        {
          question: bi('How many legs does a केंचुआ have?', 'केंचुए के कितने पैर होते हैं?'),
          options: legOptions(LEGS.केंचुआ, [2, 6]),
          answer: 0,
          why: bi('It has no legs. It slides on its belly.', 'उसके पैर नहीं होते। वह पेट के बल सरकता है।'),
          scene: picture(d => {
            glyph(d, earthworm, { at: [160, 150], size: 90 });
            ground(d);
          }),
        },
        {
          question: bi('How many legs does a hen have?', 'मुर्गी के कितने पैर होते हैं?'),
          options: legOptions(LEGS.चिड़िया, [4, 6]),
          answer: 0,
          why: bi('All birds are द्विपाद: two legs.', 'सारी चिड़ियाँ द्विपाद हैं: दो पैर।'),
          scene: picture(d => {
            animal(d, 'hen', { at: [160, 196], scale: 2 });
            ground(d);
          }),
        },
        {
          question: bi('How many legs does a buffalo have?', 'भैंस के कितने पैर होते हैं?'),
          options: legOptions(LEGS.भैंस, [2, 8]),
          answer: 0,
          why: bi('A buffalo is a चतुष्पाद: four legs.', 'भैंस चतुष्पाद है: चार पैर।'),
          scene: picture(d => {
            glyph(d, buffalo, { at: [160, 196], size: 60, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('How many legs does an ant have?', 'चींटी के कितने पैर होते हैं?'),
          options: legOptions(LEGS.चींटी, [4, 8]),
          answer: 0,
          why: bi('मीना counted them: six.', 'मीना ने गिने थे: छह।'),
          scene: picture(d => {
            animal(d, 'ant', { at: [160, 160], scale: 3 });
          }),
        },
        {
          question: bi('How many legs does a spider have?', 'मकड़ी के कितने पैर होते हैं?'),
          options: legOptions(LEGS.मकड़ी, [6, 10]),
          answer: 0,
          why: bi('A spider has eight legs.', 'मकड़ी के आठ पैर होते हैं।'),
        },
        {
          question: bi(`A कनखजूरा with ${CENTIPEDE_PAIRS.min} pairs of legs has how many legs?`, `${CENTIPEDE_PAIRS.min} जोड़ी पैर वाले कनखजूरे के कितने पैर?`),
          options: legOptions(centipedeLegs(CENTIPEDE_PAIRS.min), [CENTIPEDE_PAIRS.min, CENTIPEDE_PAIRS.min + 10]),
          answer: 0,
          why: bi(`A pair is two: ${CENTIPEDE_PAIRS.min} × 2 = ${centipedeLegs(CENTIPEDE_PAIRS.min)}.`, `एक जोड़ी में दो: ${CENTIPEDE_PAIRS.min} × 2 = ${centipedeLegs(CENTIPEDE_PAIRS.min)}।`),
        },
      ],
    },
    {
      id: 'c3-hindi-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: legs', 'सही या गलत: पैर'),
      intro: bi('These are the book’s own statements. Which are right?', 'किताब के कथन: कौन-से सही हैं?'),
      rounds: [
        { statement: bi('All creatures have only two legs.', 'हर जीव के सिर्फ़ दो पैर होते हैं।'), isTrue: false, why: bi('Legs go from 0 to hundreds.', 'पैर 0 से लेकर सैकड़ों तक हो सकते हैं।') },
        { statement: bi('Earthworms slide on their bellies because they have no legs.', 'केंचुओं के पैर नहीं होते, इसलिए वे पेट के बल सरकते हैं।'), isTrue: true, why: bi('That is how a legless केंचुआ moves.', 'बिना पैर का केंचुआ ऐसे ही चलता है।') },
        { statement: bi('Two-legged creatures are called द्विपाद.', 'द्विपाद उन जीवों को कहते हैं जिनके दो पैर हों।'), isTrue: true, why: bi('द्वि is two and पाद is leg.', 'द्वि यानी दो, पाद यानी पैर।') },
        { statement: bi('A cow, a buffalo and a goat are चतुष्पाद.', 'गाय, भैंस और बकरी चतुष्पाद हैं।'), isTrue: true, why: bi('Each has four legs.', 'इन सबके चार पैर हैं।') },
        { statement: bi('A kangaroo carries its baby on its back.', 'कंगारू अपने बच्चे को पीठ पर ले जाता है।'), isTrue: false, why: bi('The baby rides in a pouch (थैली) on its belly.', 'बच्चा पेट की थैली में रहता है।') },
        { statement: bi('Centipedes like dry, sunny places.', 'कनखजूरे सूखी, धूप वाली जगह पसंद करते हैं।'), isTrue: false, why: bi('They live where it is damp and dark.', 'वे सीलन और अँधेरे वाली जगह रहते हैं।') },
      ],
    },
    {
      id: 'c3-hindi-ch3-sort',
      kind: 'sort',
      title: bi('Sort by legs', 'पैरों के अनुसार छाँटो'),
      intro: bi('Put each creature in the box with its number of legs.', 'हर जीव को उसके पैरों वाले डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Two legs or four legs?', 'दो पैर या चार पैर?'),
          bins: [same('2'), same('4')],
          items: byLegs(['मनुष्य', 'चिड़िया', 'कंगारू', 'गाय', 'कुत्ता', 'घोड़ा'], [2, 4]),
        },
        {
          prompt: bi('Four, six or eight legs?', 'चार, छह या आठ पैर?'),
          bins: [same('4'), same('6'), same('8')],
          items: byLegs(['बिल्ली', 'बकरी', 'चींटी', 'तितली', 'झींगुर', 'मकड़ी'], [4, 6, 8]),
        },
        {
          prompt: bi('No legs, or six legs?', 'बिना पैर, या छह पैर?'),
          bins: [same('0'), same('6')],
          items: byLegs(['केंचुआ', 'मक्खी', 'चींटी', 'तितली'], [0, 6]),
        },
        {
          prompt: bi('Do we have one or two of these?', 'शरीर में ये एक हैं या दो?'),
          bins: [bi('one', 'एक'), bi('two', 'दो')],
          items: [
            { text: bi('nose', 'नाक'), bin: 0 },
            { text: bi('mouth', 'मुँह'), bin: 0 },
            { text: bi('eyes', 'आँखें'), bin: 1 },
            { text: bi('ears', 'कान'), bin: 1 },
            { text: bi('hands', 'हाथ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Good for your feet, or bad?', 'पैरों के लिए अच्छा या बुरा?'),
          bins: [bi('good', 'अच्छा'), bi('bad', 'बुरा')],
          items: [
            { text: bi('cut toenails', 'नाखून काटना'), bin: 0 },
            { text: bi('wash and dry feet', 'पैर धोकर सुखाना'), bin: 0 },
            { text: bi('wear चप्पल outside', 'बाहर चप्पल पहनना'), bin: 0 },
            { text: bi('walk on thorns', 'काँटों पर चलना'), bin: 1 },
            { text: bi('long dirty nails', 'लंबे गंदे नाखून'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the name with its digit.', 'नाम को अंक से मिलाओ।'),
          pairs: [3, 5, 7, 9].map(n => ({ left: hi(NUMBER_NAMES[n - 1] ?? ''), right: same(String(n)) })),
        },
        {
          prompt: bi('Match the two kinds of digits.', 'दोनों तरह के अंक मिलाओ।'),
          pairs: [2, 4, 6, 8, 10].map(n => ({ left: same(String(n)), right: hi(deva(n)) })),
        },
        {
          prompt: bi('Match each "four" word with its meaning.', 'चार वाले शब्द को अर्थ से मिलाओ।'),
          pairs: FOUR_WORDS.map(([w, m]) => ({ left: hi(w), right: hi(m) })),
        },
        {
          prompt: bi('Match the creature with its legs.', 'जीव को उसके पैरों से मिलाओ।'),
          pairs: [
            { left: hi('केंचुआ'), right: bi('no legs', 'कोई पैर नहीं') },
            { left: hi('कंगारू'), right: bi('2 legs and a pouch', '2 पैर और थैली') },
            { left: hi('मकड़ी'), right: bi('8 legs', '8 पैर') },
            { left: hi('कनखजूरा'), right: bi('30 to 382 legs', '30 से 382 पैर') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('द्विपाद'), right: bi('two-legged', 'दो पैर वाला') },
            { left: hi('चतुष्पाद'), right: bi('four-legged', 'चार पैर वाला') },
            { left: hi('पंचपाद'), right: bi('five: 4 legs and a tail', 'पाँच: 4 पैर और पूँछ') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch3-puzzle-quiz',
      kind: 'quiz',
      title: bi('Leg puzzles and riddles', 'पैरों की पहेलियाँ'),
      intro: bi('Count and think. Choose one answer.', 'गिनो और सोचो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi(`Buffaloes have ${PUZZLE_LEGS.buffaloes} legs in all. How many buffaloes?`, `भैंसों के कुल ${PUZZLE_LEGS.buffaloes} पैर हैं। कितनी भैंसें?`),
          options: legOptions(PUZZLE_LEGS.buffaloes / LEGS.भैंस, [PUZZLE_LEGS.buffaloes / 2, PUZZLE_LEGS.buffaloes / LEGS.मकड़ी]),
          answer: 0,
          why: bi(`${PUZZLE_LEGS.buffaloes} ÷ 4 = ${PUZZLE_LEGS.buffaloes / 4}.`, `${PUZZLE_LEGS.buffaloes} ÷ 4 = ${PUZZLE_LEGS.buffaloes / 4}।`),
        },
        {
          question: bi(`Spiders have ${PUZZLE_LEGS.spiders} legs in all. How many spiders?`, `मकड़ियों के कुल ${PUZZLE_LEGS.spiders} पैर हैं। कितनी मकड़ियाँ?`),
          options: legOptions(PUZZLE_LEGS.spiders / LEGS.मकड़ी, [PUZZLE_LEGS.spiders / LEGS.भैंस, 6]),
          answer: 0,
          why: bi(`${PUZZLE_LEGS.spiders} ÷ 8 = ${PUZZLE_LEGS.spiders / 8}.`, `${PUZZLE_LEGS.spiders} ÷ 8 = ${PUZZLE_LEGS.spiders / 8}।`),
        },
        {
          question: bi(`Ants and spiders have ${PUZZLE_LEGS.antsAndSpiders} legs. How many of each?`, `चींटियों और मकड़ियों के कुल ${PUZZLE_LEGS.antsAndSpiders} पैर। कितनी-कितनी?`),
          options: [
            bi(`${MIX_ANTS} ants, ${MIX_SPIDERS} spiders`, `${MIX_ANTS} चींटियाँ, ${MIX_SPIDERS} मकड़ियाँ`),
            bi(`${MIX_SPIDERS} ants, ${MIX_ANTS} spiders`, `${MIX_SPIDERS} चींटियाँ, ${MIX_ANTS} मकड़ियाँ`),
            bi(`${MIX_ANTS + 1} ants, ${MIX_SPIDERS} spiders`, `${MIX_ANTS + 1} चींटियाँ, ${MIX_SPIDERS} मकड़ियाँ`),
          ],
          answer: 0,
          why: bi(`${MIX_ANTS} × 6 + ${MIX_SPIDERS} × 8 = ${PUZZLE_LEGS.antsAndSpiders}.`, `${MIX_ANTS} × 6 + ${MIX_SPIDERS} × 8 = ${PUZZLE_LEGS.antsAndSpiders}।`),
        },
        {
          question: bi('A lamp in its wings, flying on dark nights, with no oil. What is it?', 'पंखों में लालटेन, अँधेरी रात में उड़े, तेल नहीं। कौन?'),
          options: [hi('जुगनू'), hi('तितली'), hi('मकड़ी')],
          answer: 0,
          why: bi('A firefly (जुगनू) glows at night.', 'जुगनू रात में चमकता है।'),
        },
        {
          question: bi('Two partridges in front of one, two behind one… How many in all?', 'तीतर के दो आगे तीतर, दो पीछे तीतर… कुल कितने?'),
          options: legOptions(PARTRIDGES, [PARTRIDGES + 2, PARTRIDGES + 3]),
          answer: 0,
          why: bi('Stand 3 in a line: the first has 2 behind, the last has 2 in front.', '3 को लाइन में रखो: पहले के पीछे 2, आखिरी के आगे 2।'),
        },
        {
          question: bi('How many legs does a kangaroo hop on?', 'कंगारू कितने पैरों पर कूदता है?'),
          options: legOptions(LEGS.कंगारू, [4, 6]),
          answer: 0,
          why: bi('It hops on its two big back legs.', 'वह दो बड़े पिछले पैरों पर कूदता है।'),
          scene: picture(d => {
            glyph(d, kangaroo, { at: [160, 196], size: 80, standing: true });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('A creature with 4 legs is a ___.', 'चार पैर वाला जीव ___ कहलाता है।'),
          options: [hi('चतुष्पाद'), hi('द्विपाद'), hi('पंचपाद')],
          answer: 0,
          why: bi('चतु means four.', 'चतु यानी चार।'),
        },
        {
          sentence: bi('The everyday word for चतुष्पाद is ___.', 'चतुष्पाद का आम शब्द है ___।'),
          options: [hi('चौपाया'), hi('चौराहा'), hi('चौकोर')],
          answer: 0,
          why: bi('चौपाया: an animal with four legs.', 'चौपाया यानी चार पैर वाला।'),
        },
        {
          sentence: bi('A kangaroo’s baby rides in its ___.', 'कंगारू का बच्चा उसकी ___ में रहता है।'),
          options: [hi('थैली'), hi('पूँछ'), hi('पीठ')],
          answer: 0,
          why: bi('The pouch (थैली) is on its belly.', 'थैली उसके पेट पर होती है।'),
        },
        {
          sentence: bi(`${deva(8)} is the number ___.`, `${deva(8)} का मतलब है ___।`),
          options: [hi(NUMBER_NAMES[7] ?? ''), hi(NUMBER_NAMES[6] ?? ''), hi(NUMBER_NAMES[2] ?? '')],
          answer: 0,
          why: bi(`${deva(8)} = 8 = आठ.`, `${deva(8)} = 8 = आठ।`),
        },
        {
          sentence: bi(`The frog thought he had to make ___ shoes.`, `मेंढक ने सोचा कि ___ जूते बनाने होंगे।`),
          options: legOptions(SHOES_PLANNED, [2, 4]),
          answer: 0,
          why: bi('An ant’s friend should have six legs, like the ant.', 'चींटे का दोस्त भी चींटे जैसा छह पैर वाला होगा, उसने सोचा।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('From fewest legs to most legs.', 'सबसे कम पैर से सबसे ज़्यादा पैर तक।'),
          items: [hi('केंचुआ'), hi('चिड़िया'), hi('गाय'), hi('चींटी'), hi('मकड़ी')],
        },
        {
          prompt: bi('Put the numbers in order.', 'संख्याओं को क्रम में लगाओ।'),
          items: [3, 4, 5, 6, 7].map(n => hi(NUMBER_NAMES[n - 1] ?? '')),
        },
        {
          prompt: bi('Put the Devanagari digits in order.', 'अंकों को क्रम में लगाओ।'),
          items: [1, 3, 5, 7, 9].map(n => hi(deva(n))),
        },
        {
          prompt: bi('The friend’s shoes: what happened first?', 'दोस्त के जूते: पहले क्या हुआ?'),
          items: [bi('Ant passes with गुड़', 'चींटा गुड़ लेकर निकला'), bi('Frog asks for गुड़', 'मेंढक ने गुड़ माँगा'), bi('Frog gets half', 'मेंढक को आधा गुड़ मिला'), bi('Friend comes: कनखजूरा', 'दोस्त आया: कनखजूरा')],
        },
        {
          prompt: bi('Make a sentence: a spider has eight legs.', 'वाक्य बनाओ: मकड़ी के आठ पैर होते हैं।'),
          items: [hi('मकड़ी'), hi('के'), hi('आठ'), hi('पैर'), hi('होते हैं')],
        },
      ],
    },
  ],
};
