/**
 * Chapter games for Class 1 Hindi, chapter 17: The Wind (हवा). Book: Sarangi, ahsr117.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch17-`. Test: __tests__/chapterGames/class1/hindi/ch17.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { balloon, gust } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { hasVowel, hi, matraSign } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { AROUND, BALLOON_WORDS, CATCH_IN, GIRL } from '@/lineart/lessons/class1/hindi/ch17';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const hasO = (w: string) => hasVowel(w, 'ओ') && !hasVowel(w, 'औ');
const O = matraSign('ओ');
const AU = matraSign('औ');

export const CHAPTER_17_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 17,
  topicId: 'class1.hindi.17',
  games: [
    {
      id: 'c1-hindi-ch17-poem-quiz',
      kind: 'quiz',
      title: bi('The wind: quiz', 'हवा: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Whom does the wind tease?', 'हवा ने किसे छेड़ा?'),
          options: [hi(GIRL), bi('A horse', 'घोड़े को'), bi('A bird', 'चिड़िया को')],
          answer: 0,
          why: bi(`The wind teases ${GIRL}.`, `हवा ने ${GIRL} को छेड़ा।`),
          scene: picture(d => {
            front(d, { at: [130, 196], pose: 'stand', look: 'girl', height: 100 });
            glyph(d, gust, { at: [220, 100], size: 30 });
            ground(d);
          }),
        },
        {
          question: bi('Where does the wind climb?', 'हवा कहाँ चढ़ गई?'),
          options: [bi('Up a tree', 'पेड़ पर'), bi('Up a wall', 'दीवार पर'), bi('Onto a roof', 'छत पर')],
          answer: 0,
          why: bi('The wind climbs up a tree.', 'हवा पेड़ पर चढ़ गई।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [160, 196], size: 50 });
            glyph(d, gust, { at: [90, 80], size: 26 });
            ground(d);
          }),
        },
        {
          question: bi(`Where will ${GIRL} keep the wind?`, `${GIRL} हवा को कहाँ ले जाएगी?`),
          options: [bi('In a box', 'डिब्बे में'), bi('In a balloon', 'फुग्गे में')],
          answer: 1,
          why: bi(`In a balloon (${CATCH_IN}).`, 'फुग्गे में।'),
          scene: picture(d => {
            glyph(d, balloon, { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi(`What is behind ${GIRL}?`, `${GIRL} के पीछे क्या है?`),
          options: [hi(AROUND.front), hi(AROUND.behind), hi(AROUND.left)],
          answer: 1,
          why: bi('She walks right, away from the dog: it is behind her.', 'वह कुत्ते से आगे चल रही है, कुत्ता पीछे है।'),
          scene: picture(d => {
            person(d, { at: [170, 196], pose: 'walk', look: 'girl', height: 90 });
            thing(d, 'tree', { at: [270, 196], size: 34 });
            animal(d, 'dog', { at: [60, 196], scale: 0.7 });
            ground(d);
          }),
        },
        {
          question: bi('Which letter does the maze horse walk on?', 'भूल-भुलैया का घोड़ा किस अक्षर पर चलता है?'),
          options: [hi('औ'), hi('ओ'), hi('अ')],
          answer: 1,
          why: bi('Only on ओ.', 'केवल ओ पर।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch17-true-false',
      kind: 'true_false',
      title: bi('True or false: the wind', 'सही या गलत: हवा'),
      rounds: [
        { statement: bi('The wind blows up, down, right and left.', 'हवा ऊपर-नीचे, दाएँ-बाएँ चली।'), isTrue: true, why: bi('It blows every way.', 'हवा हर तरफ़ चली।') },
        { statement: bi('The wind climbs up a tree.', 'हवा पेड़ पर चढ़ गई।'), isTrue: true, why: bi('Yes, after teasing मुन्नी.', 'हाँ, मुन्नी को छेड़कर।') },
        { statement: bi(`${GIRL} cries when the wind teases her.`, `हवा के छेड़ने पर ${GIRL} रोने लगी।`), isTrue: false, why: bi(`${GIRL} laughs.`, `${GIRL} हँस पड़ी।`) },
        { statement: bi('The wind says, “You can catch me easily.”', 'हवा बोली, “मुझे आसानी से पकड़ लो।”'), isTrue: false, why: bi('It says she cannot catch it.', 'हवा बोली, पकड़ नहीं पाओगी।') },
        { statement: bi('फुग्गा and गुब्बारा mean the same.', 'फुग्गा और गुब्बारा का एक ही मतलब है।'), isTrue: true, why: bi('Both mean a balloon.', 'दोनों का मतलब गुब्बारा है।') },
        { statement: bi('The horse in the maze walks on औ.', 'भूल-भुलैया का घोड़ा औ पर चलता है।'), isTrue: false, why: bi('It walks only on ओ.', 'घोड़ा केवल ओ पर चलता है।') },
      ],
    },
    {
      id: 'c1-hindi-ch17-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        {
          prompt: bi('Put the poem in order.', 'कविता को क्रम में लगाओ।'),
          items: [bi('The wind blows', 'हवा चली'), bi('It teases मुन्नी', 'मुन्नी को छेड़ा'), bi('It climbs a tree', 'पेड़ पर चढ़ी')],
        },
        {
          prompt: bi('Put the poem in order.', 'कविता को क्रम में लगाओ।'),
          items: [bi('The wind climbs a tree', 'हवा पेड़ पर चढ़ी'), bi('“You can’t catch me!”', '“पकड़ नहीं पाओगी!”'), bi('मुन्नी laughs', 'मुन्नी हँसी'), bi('“Into a balloon!”', '“फुग्गे में भरूँगी!”')],
        },
        { prompt: bi('Make the word पतंग.', 'पतंग शब्द बनाओ।'), items: [hi('प'), hi('तं'), hi('ग')] },
        { prompt: bi('Make the word गुब्बारा.', 'गुब्बारा शब्द बनाओ।'), items: [hi('गु'), hi('ब्बा'), hi('रा')] },
        { prompt: bi('Make the word छेड़कर.', 'छेड़कर शब्द बनाओ।'), items: [hi('छे'), hi('ड़'), hi('क'), hi('र')] },
      ],
    },
    {
      id: 'c1-hindi-ch17-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its opposite.', 'उलटे अर्थ वाले शब्द मिलाओ।'),
          pairs: [
            { left: hi('ऊपर'), right: hi('नीचे') },
            { left: hi('दाएँ'), right: hi('बाएँ') },
            { left: hi('आगे'), right: hi('पीछे') },
          ],
        },
        {
          prompt: bi(`What is around ${GIRL}? Match.`, `${GIRL} के आस-पास क्या है? मिलाओ।`),
          pairs: [
            { left: bi('In front', 'आगे'), right: hi(AROUND.front) },
            { left: bi('Behind', 'पीछे'), right: hi(AROUND.behind) },
            { left: bi('On the right', 'दाईं ओर'), right: hi(AROUND.right) },
            { left: bi('On the left', 'बाईं ओर'), right: hi(AROUND.left) },
          ],
        },
        {
          prompt: bi('Match words that mean the same.', 'एक ही अर्थ वाले शब्द मिलाओ।'),
          pairs: [
            { left: hi(BALLOON_WORDS[0]), right: hi(BALLOON_WORDS[1]) },
            { left: hi('हवा'), right: hi('पवन') },
            { left: hi('पेड़'), right: hi('वृक्ष') },
          ],
        },
        {
          prompt: bi('Match the word with its joined letters.', 'शब्द को उसके जुड़े अक्षर से मिलाओ।'),
          pairs: [
            { left: hi('फुग्गा'), right: hi('ग्ग') },
            { left: hi('गुब्बारा'), right: hi('ब्ब') },
            { left: hi(GIRL), right: hi('न्न') },
          ],
        },
        {
          prompt: bi('Who said it? Match.', 'किसने कहा? मिलाओ।'),
          pairs: [
            { left: bi('“You can’t catch me!”', '“पकड़ नहीं पाओगी!”'), right: bi('The wind', 'हवा') },
            { left: bi('“Stop now, queen wind!”', '“हवा रानी, रुक जाओ!”'), right: hi(GIRL) },
            { left: bi('Walks only on ओ', 'केवल ओ पर चलता है'), right: bi('The horse', 'घोड़ा') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch17-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('ओ or औ?', 'ओ या औ?'), bins: [hi('ओ'), hi('औ')], items: byRule(['ओ', 'औ', 'ओस', 'औरत', 'ओखली'], w => w.startsWith('ओ')) },
        { prompt: bi('Matra ो or ौ?', 'मात्रा ो या ौ?'), bins: [hi(O), hi(AU)], items: byRule(['घोड़ा', 'मोर', 'कौआ', 'पौधा', 'तोता'], hasO) },
        { prompt: bi('Matra ो or ौ?', 'मात्रा ो या ौ?'), bins: [hi(O), hi(AU)], items: byRule(['रोटी', 'चोटी', 'मौसम', 'लौकी', 'नौका'], hasO) },
        {
          prompt: bi('Does the wind move it?', 'क्या हवा इसे उड़ा सकती है?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            { text: bi('A leaf', 'पत्ता'), bin: 0 },
            { text: bi('A kite', 'पतंग'), bin: 0 },
            { text: bi('A balloon', 'फुग्गा'), bin: 0 },
            { text: bi('A big rock', 'बड़ा पत्थर'), bin: 1 },
            { text: bi('A house', 'घर'), bin: 1 },
          ],
        },
        {
          prompt: bi(`In front of ${GIRL} or behind her?`, `${GIRL} के आगे या पीछे?`),
          bins: [bi('In front', 'आगे'), bi('Behind', 'पीछे')],
          items: [
            { text: hi(AROUND.front), bin: 0 },
            { text: hi(AROUND.behind), bin: 1 },
            { text: bi('The forest she walks to', 'जंगल, जहाँ वह जा रही है'), bin: 0 },
            { text: bi('Her house she left', 'घर, जहाँ से निकली'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch17-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('हवा ने ___ को छेड़ा।'), options: [hi(GIRL), hi('घोड़े')], answer: 0, why: bi(`The wind teased ${GIRL}.`, `हवा ने ${GIRL} को छेड़ा।`) },
        { sentence: hi('हवा ___ पर चढ़ गई।'), options: [hi('पेड़'), hi('छत'), hi('दीवार')], answer: 0, why: bi('The wind climbed a tree.', 'हवा पेड़ पर चढ़ गई।') },
        { sentence: hi('मुन्नी हवा को ___ में भरेगी।'), options: [hi('थैले'), hi('फुग्गे')], answer: 1, why: bi('In a balloon.', 'फुग्गे में।') },
        { sentence: hi('ऊपर का उलटा ___ है।'), options: [hi('नीचे'), hi('आगे'), hi('दाएँ')], answer: 0, why: bi('Up and down are opposites.', 'ऊपर का उलटा नीचे है।') },
        { sentence: hi('घ___ड़ा'), options: [hi(O), hi(AU)], answer: 0, why: bi('घोड़ा has ो.', 'घोड़ा में ो है।') },
      ],
    },
  ],
};
