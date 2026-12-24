/**
 * Chapter games for Class 1 Hindi, chapter 4: Rani Too (रानी भी). Book: Sarangi, ahsr104.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch4-`. Test: __tests__/chapterGames/class1/hindi/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { clothBag, schoolBag } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, firstLetter, hasLetter, hi, MATRA, withMatra } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { AA_LETTERS, BAGS, BIG, backToFront, COPIES, NAME, SMALL } from '@/lineart/lessons/class1/hindi/ch4';

/** Sort items into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
/** The parts of a word, to put in order. */
const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 4,
  topicId: 'class1.hindi.4',
  games: [
    {
      id: 'c1-hindi-ch4-story-quiz',
      kind: 'quiz',
      title: bi('रानी भी: quiz', 'रानी भी: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who are the two sisters?', 'दो बहनें कौन हैं?'),
          options: [bi(`${BIG} and ${SMALL}`, `${BIG} और ${SMALL}`), bi('मीना and दीपा', 'मीना और दीपा'), bi('दादी and माँ', 'दादी और माँ')],
          answer: 0,
          why: bi(`${BIG} and ${SMALL} are sisters.`, `${BIG} और ${SMALL} बहनें हैं।`),
          scene: picture(d => {
            person(d, { at: [130, 196], pose: 'stand', look: 'girl', height: 92 });
            person(d, { at: [190, 196], pose: 'wave', look: 'girl', height: 64, facing: 'left' });
            ground(d);
          }),
        },
        {
          question: bi(`What does ${SMALL} pick up?`, `${SMALL} क्या उठाती है?`),
          options: [hi(BAGS[SMALL]), hi(BAGS[BIG]), hi('कंघा')],
          answer: 0,
          why: bi(`${SMALL} picks up a cloth bag (${BAGS[SMALL]}).`, `${SMALL} एक ${BAGS[SMALL]} उठा लेती है।`),
          scene: picture(d => {
            glyph(d, clothBag, { at: [110, 120], size: 34 });
            glyph(d, schoolBag, { at: [220, 120], size: 34 });
          }),
        },
        {
          question: bi(`Who goes to school?`, 'स्कूल कौन जाती है?'),
          options: [hi(BIG), hi(SMALL)],
          answer: 0,
          why: bi(`${BIG} goes. ${SMALL} stays at home.`, `${BIG} जाती है। ${SMALL} घर पर रहती है।`),
        },
        {
          question: bi(`Why does माँ keep ${SMALL} at home?`, `माँ ने ${SMALL} को घर पर क्यों रखा?`),
          options: [bi('She is still very small', 'वह अभी बहुत छोटी है'), bi('She is ill', 'वह बीमार है'), bi('It is night', 'रात हो गई है')],
          answer: 0,
          why: bi('माँ says she is still very small.', 'माँ कहती हैं कि वह अभी बहुत छोटी है।'),
        },
        {
          question: bi('What is the name of the cloth bag?', 'कपड़े के थैले को क्या कहते हैं?'),
          options: [hi('झोला'), hi('चप्पल'), hi('कंघा')],
          answer: 0,
          why: bi('A झोला is a cloth bag.', 'झोला कपड़े का थैला है।'),
        },
        {
          question: bi('क + ा makes which part?', 'क + ा से क्या बनता है?'),
          options: [hi(withMatra('क', 'आ')), hi('क'), hi('कल')],
          answer: 0,
          why: bi(`क + ${MATRA['आ']} = ${withMatra('क', 'आ')}.`, `क + ${MATRA['आ']} = ${withMatra('क', 'आ')}।`),
        },
      ],
    },
    {
      id: 'c1-hindi-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi(`${BIG} and ${SMALL} are sisters.`, `${BIG} और ${SMALL} बहनें हैं।`), isTrue: true, why: bi('The story is about two sisters.', 'यह कहानी दो बहनों की है।') },
        { statement: bi(`${SMALL} went to school with ${BIG}.`, `${SMALL} ${BIG} के साथ स्कूल गई।`), isTrue: false, why: bi(`माँ did not let ${SMALL} go.`, `माँ ने ${SMALL} को जाने नहीं दिया।`) },
        { statement: bi(`${BIG} picks up a ${BAGS[BIG]}.`, `${BIG} ${BAGS[BIG]} उठाती है।`), isTrue: true, why: bi(`${BIG}’s school bag is a ${BAGS[BIG]}.`, `${BIG} अपना ${BAGS[BIG]} उठाती है।`) },
        { statement: bi(`${SMALL} is bigger than ${BIG}.`, `${SMALL} ${BIG} से बड़ी है।`), isTrue: false, why: bi(`${SMALL} is the little sister.`, `${SMALL} छोटी बहन है।`) },
        { statement: bi('ल is in the word बाल.', 'बाल शब्द में ल है।'), isTrue: hasLetter('बाल', 'ल'), why: bi(`बाल = ${join('बाल')}.`, `बाल = ${join('बाल')}।`) },
        { statement: bi(`${NAME} back to front is ${backToFront(NAME)}.`, `${NAME} का उल्टा ${backToFront(NAME)} है।`), isTrue: true, why: bi(`${join(NAME)} → ${join(backToFront(NAME))}.`, `${join(NAME)} → ${join(backToFront(NAME))}।`) },
      ],
    },
    {
      id: 'c1-hindi-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('बस्ता'), right: bi('A school bag', 'स्कूल का बैग') },
            { left: hi('झोला'), right: bi('A cloth bag', 'कपड़े का थैला') },
            { left: hi('चप्पल'), right: bi('Slippers', 'पैरों में पहनते हैं') },
            { left: hi('कंघा'), right: bi('A comb', 'बाल बनाते हैं') },
          ],
        },
        {
          prompt: bi('Add the sign ा. Match.', 'ा लगाओ। मिलाओ।'),
          pairs: AA_LETTERS.slice(0, 4).map(l => ({ left: hi(l), right: hi(withMatra(l, 'आ')) })),
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: [BIG, 'बाल', 'झोला', 'चप्पल'].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
        {
          prompt: bi('Join the parts. Match.', 'अक्षर जोड़ो। मिलाओ।'),
          pairs: ['माला', 'काम', 'दाल'].map(w => ({ left: hi(join(w)), right: hi(w) })),
        },
        {
          prompt: bi('Match the word with its shape.', 'शब्द को उसकी आकृति से मिलाओ।'),
          pairs: [
            { left: hi('बिंदु'), right: bi('A dot •', 'बिंदु •') },
            { left: hi('रेखा'), right: bi('A line —', 'रेखा —') },
            { left: hi('गोला'), right: bi('A circle ○', 'गोल ○') },
            { left: hi('चौरस'), right: bi('A square □', 'चौकोर □') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi(`What does ${BIG} do? Put it in order.`, `${BIG} क्या करती है? क्रम से लगाओ।`), items: COPIES.map(c => bi(c.en, c.hi)) },
        { prompt: bi('Put the parts in order to make कमल.', 'कमल बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('कमल'), why: bi(`${join('कमल')} = कमल.`, `${join('कमल')} = कमल।`) },
        { prompt: bi('Put the parts in order to make चप्पल.', 'चप्पल बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('चप्पल'), why: bi(`${join('चप्पल')} = चप्पल.`, `${join('चप्पल')} = चप्पल।`) },
        { prompt: bi('Put the parts in order to make गुब्बारा.', 'गुब्बारा बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('गुब्बारा'), why: bi(`${join('गुब्बारा')} = गुब्बारा.`, `${join('गुब्बारा')} = गुब्बारा।`) },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi(`${BIG} picks up her bag`, `${BIG} बस्ता उठाती है`), bi(`${BIG} goes to school`, `${BIG} स्कूल जाती है`), bi(`माँ stops ${SMALL}`, `माँ ${SMALL} को रोकती हैं`), bi('माँ explains', 'माँ समझाती हैं')],
        },
      ],
    },
    {
      id: 'c1-hindi-ch4-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्दों को छाँटो'),
      rounds: [
        { prompt: bi('Has र or has ल?', 'र है या ल?'), bins: [hi('र'), hi('ल')], items: byRule([BIG, SMALL, 'रेखा', 'बाल', 'झोला', 'चप्पल'], w => hasLetter(w, 'र')) },
        { prompt: bi('Has the sign ा or not?', 'ा की मात्रा है या नहीं?'), bins: [bi('Has ा', 'ा है'), bi('No ा', 'ा नहीं')], items: byRule(['नाना', 'काका', 'माला', 'कमल', 'नमन', 'पल'], w => w.includes(MATRA['आ'])) },
        { prompt: bi('Starts with क or म?', 'क से या म से?'), bins: [hi('क'), hi('म')], items: byRule(['काम', 'कमल', 'काका', 'माला', 'मामा', 'मामी'], w => firstLetter(w) === 'क') },
        {
          prompt: bi(`Which sister does it?`, 'कौन-सी बहन करती है?'),
          bins: [hi(BIG), hi(SMALL)],
          items: [
            { text: bi('Goes to school', 'स्कूल जाती है'), bin: 0 },
            { text: bi(`Picks up a ${BAGS[BIG]}`, `${BAGS[BIG]} उठाती है`), bin: 0 },
            { text: bi('Stays at home', 'घर पर रहती है'), bin: 1 },
            { text: bi(`Picks up a ${BAGS[SMALL]}`, `${BAGS[SMALL]} उठाती है`), bin: 1 },
          ],
        },
        {
          prompt: bi('A shape or a thing?', 'आकृति या चीज़?'),
          bins: [bi('Shape', 'आकृति'), bi('Thing', 'चीज़')],
          items: [
            { text: hi('बिंदु'), bin: 0 },
            { text: hi('रेखा'), bin: 0 },
            { text: hi('गोला'), bin: 0 },
            { text: hi('पतंग'), bin: 1 },
            { text: hi('गुब्बारा'), bin: 1 },
            { text: hi('गमला'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi(`${BIG} and ${SMALL} are two ___.`, `${BIG} और ${SMALL} दो ___ हैं।`), options: [bi('sisters', 'बहनें'), bi('brothers', 'भाई')], answer: 0, why: bi('They are sisters.', 'वे दो बहनें हैं।') },
        { sentence: bi(`${SMALL} picks up a ___.`, `${SMALL} ने एक ___ उठा लिया।`), options: [hi(BAGS[SMALL]), hi(BAGS[BIG])], answer: 0, why: bi(`${SMALL} takes a cloth bag (${BAGS[SMALL]}).`, `${SMALL} ने ${BAGS[SMALL]} उठाया।`) },
        { sentence: bi('My father’s father is my ___.', 'मेरे पिता के पिता मेरे ___ हैं।'), options: [hi('दादा'), hi('नाना'), hi('मामा')], answer: 0, why: bi('Father’s father is दादा.', 'पिता के पिता दादा होते हैं।') },
        { sentence: bi(`${NAME} back to front is ___.`, `${NAME} का उल्टा ___ है।`), options: [hi(backToFront(NAME)), hi('नीना'), hi(BIG)], answer: 0, why: bi(`${join(NAME)} → ${join(backToFront(NAME))}.`, `${join(NAME)} → ${join(backToFront(NAME))}।`) },
        { sentence: bi('म + ा = ___', 'म + ा = ___'), options: [hi(withMatra('म', 'आ')), hi('म'), hi('मम')], answer: 0, why: bi(`म + ${MATRA['आ']} = ${withMatra('म', 'आ')}.`, `म + ${MATRA['आ']} = ${withMatra('म', 'आ')}।`) },
      ],
    },
  ],
};
