/**
 * Chapter games for Class 1 Hindi, chapter 13: The Fair (मेला). Book: Sarangi, ahsr113.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch13-`. Test: __tests__/chapterGames/class1/hindi/ch13.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { cart, doll, jalebi, specs } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { hasVowel, hi, matraSign, tail } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { AAT_WORDS, AI_WORDS, ATE, CHILDREN, E_WORDS, ELA_WORDS, HAND_HOLDER, MADE, TOY_COUNT } from '@/lineart/lessons/class1/hindi/ch13';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const hasAi = (w: string) => hasVowel(w, 'ऐ');
const E = matraSign('ए');
const AI = matraSign('ऐ');

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 13,
  topicId: 'class1.hindi.13',
  games: [
    {
      id: 'c1-hindi-ch13-poem-quiz',
      kind: 'quiz',
      title: bi('The fair: quiz', 'मेला: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where is the fair in the poem?', 'कविता में मेला कहाँ लगा था?'),
          options: [hi('घर के पास'), bi('At school', 'स्कूल में'), bi('By the river', 'नदी के पास')],
          answer: 0,
          why: bi('The fair is near home.', 'मेला घर के पास लगा था।'),
        },
        {
          question: bi('What do the children eat?', 'बच्चों ने मेले में क्या खाया?'),
          options: [hi('जलेबी'), hi(ATE), hi('केला')],
          answer: 1,
          why: bi('A chaat cart comes, and they eat चाट.', 'चाट का ठेला आया और बच्चों ने चाट खाई।'),
          scene: picture(d => {
            glyph(d, cart, { at: [160, 196], size: 70, standing: true });
            thing(d, 'bowl', { at: [140, 122], size: 14 });
            thing(d, 'bowl', { at: [176, 122], size: 14 });
            ground(d);
          }),
        },
        {
          question: bi('How many toys do the children bring?', 'बच्चे कितने खिलौने लाए?'),
          options: [bi('Two (2)', 'दो (2)'), bi('Three (3)', 'तीन (3)'), bi(`Four (${TOY_COUNT})`, `चार (${TOY_COUNT})`)],
          answer: 2,
          why: bi('They bring four colourful toys.', 'बच्चे चार रंग-बिरंगे खिलौने लाए।'),
          scene: picture(d => {
            glyph(d, doll, { at: [70, 110], size: 28 });
            thing(d, 'ball', { at: [130, 118], size: 18 });
            thing(d, 'drum', { at: [190, 114], size: 24 });
            thing(d, 'kite', { at: [250, 110], size: 26 });
          }),
        },
        {
          question: bi('Who holds a hand at the fair?', 'मेले में किसने हाथ पकड़ा था?'),
          options: CHILDREN.map(hi),
          answer: CHILDREN.indexOf(HAND_HOLDER),
          why: bi(`${HAND_HOLDER} holds a hand.`, `${HAND_HOLDER} ने हाथ पकड़ा था।`),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi('ऐनक'), hi('थैला'), hi('पैसे')],
          answer: 0,
          why: bi('These are spectacles: ऐनक.', 'यह ऐनक है।'),
          scene: picture(d => {
            glyph(d, specs, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('What is this sweet?', 'यह कौन-सी मिठाई है?'),
          options: [hi('लड्डू'), hi('जलेबी')],
          answer: 1,
          why: bi('It is round and curly: a जलेबी.', 'गोल-गोल घुमावदार मिठाई जलेबी है।'),
          scene: picture(d => {
            glyph(d, jalebi, { at: [160, 110], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: the fair', 'सही या गलत: मेला'),
      rounds: [
        { statement: bi('The fair is far from home.', 'मेला घर से बहुत दूर लगा था।'), isTrue: false, why: bi('The fair is near home.', 'मेला घर के पास लगा था।') },
        { statement: bi('A chaat cart comes to the fair.', 'मेले में चाट का ठेला आया।'), isTrue: true, why: bi('Yes, and the children eat चाट.', 'हाँ, बच्चों ने चाट खाई।') },
        { statement: bi('The children ride the swings.', 'बच्चों ने झूले झूले।'), isTrue: true, why: bi('A swing man comes and they ride.', 'झूलेवाला आया और बच्चे झूलों पर बैठे।') },
        { statement: bi('The children are sad at the fair.', 'मेले में बच्चे दुखी थे।'), isTrue: false, why: bi('They are so happy their joy will not fit inside.', 'बच्चे बहुत खुश थे।') },
        { statement: bi('The toys are colourful.', 'खिलौने रंग-बिरंगे थे।'), isTrue: true, why: bi('The four toys are colourful and pretty.', 'चारों खिलौने रंग-बिरंगे और सुंदर थे।') },
        { statement: bi('ठेला has the matra ै.', 'ठेला में ै की मात्रा है।'), isTrue: hasAi('ठेला'), why: bi('ठेला has े (one stroke). थैला has ै.', 'ठेला में े है। थैला में ै है।') },
      ],
    },
    {
      id: 'c1-hindi-ch13-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('What comes first in the poem?', 'कविता में पहले क्या आया?'),
          items: [bi('The chaat cart', 'चाट का ठेला'), bi('The swing man', 'झूलेवाला'), bi('The toy seller', 'खिलौनेवाला')],
        },
        {
          prompt: bi('Put the poem in order.', 'कविता को क्रम में लगाओ।'),
          items: [bi('They eat chaat', 'चाट खाई'), bi('They ride swings', 'झूले झूले'), bi('They bring toys', 'खिलौने लाए'), bi('They see all the fair', 'मन-भर मेला देखा')],
        },
        {
          prompt: bi('Make the word खिलौने.', 'खिलौने शब्द बनाओ।'),
          items: [hi('खि'), hi('लौ'), hi('ने')],
          why: bi('खि + लौ + ने = खिलौने.', 'खि + लौ + ने = खिलौने।'),
        },
        {
          prompt: bi('Make the word जलेबी.', 'जलेबी शब्द बनाओ।'),
          items: [hi('ज'), hi('ले'), hi('बी')],
        },
        {
          prompt: bi('Make the word बैंगन.', 'बैंगन शब्द बनाओ।'),
          items: [hi('बैं'), hi('ग'), hi('न')],
        },
      ],
    },
    {
      id: 'c1-hindi-ch13-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('ठेला'), right: bi('A cart', 'चीज़ें बेचने की गाड़ी') },
            { left: hi('हाट'), right: bi('A market', 'बाज़ार') },
            { left: hi('ऐनक'), right: bi('Spectacles', 'चश्मा') },
            { left: hi('पैसे'), right: bi('Money', 'रुपये-सिक्के') },
          ],
        },
        {
          prompt: bi('Match the two blocks with the word they make.', 'दो टुकड़ों को उनसे बने शब्द से मिलाओ।'),
          pairs: MADE.slice(0, 4).map(parts => ({ left: hi(parts.join(' + ')), right: hi(parts.join('')) })),
        },
        {
          prompt: bi('Match words that end the same way.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: [
            { left: hi(ELA_WORDS[0]), right: hi(ELA_WORDS[1]) },
            { left: hi(AAT_WORDS[0]), right: hi(AAT_WORDS[2]) },
            { left: hi('झूले'), right: hi('फूले') },
          ],
          why: bi('Look at the last block of each pair.', 'हर जोड़ी का आखिरी टुकड़ा देखो।'),
        },
        {
          prompt: bi('Who came to the fair? Match.', 'मेले में कौन आया? मिलाओ।'),
          pairs: [
            { left: hi('चाट का ठेला'), right: bi('Sells chaat', 'चाट बेचता है') },
            { left: hi('झूलेवाला'), right: bi('Runs the swings', 'झूले झुलाता है') },
            { left: hi('खिलौनेवाला'), right: bi('Sells toys', 'खिलौने बेचता है') },
          ],
        },
        {
          prompt: bi('Match the letter with its matra.', 'अक्षर को उसकी मात्रा से मिलाओ।'),
          pairs: [
            { left: hi('ए'), right: hi(E) },
            { left: hi('ऐ'), right: hi(AI) },
            { left: hi('आ'), right: hi(matraSign('आ')) },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch13-sort',
      kind: 'sort',
      title: bi('Sort by the matra', 'मात्रा से छाँटो'),
      intro: bi('े has one stroke. ै has two.', 'े में एक रेखा है। ै में दो।'),
      rounds: [
        { prompt: bi('Which matra: े or ै?', 'कौन-सी मात्रा: े या ै?'), bins: [hi(AI), hi(E)], items: byRule([...AI_WORDS, ...E_WORDS.slice(1)], hasAi) },
        { prompt: bi('Which matra: े or ै?', 'कौन-सी मात्रा: े या ै?'), bins: [hi(AI), hi(E)], items: byRule(['मैना', 'तैरना', 'मेला', 'केला', 'बेर'], hasAi) },
        { prompt: bi('Starts with ए or ऐ?', 'ए से या ऐ से?'), bins: [hi('ऐ'), hi('ए')], items: byRule(['ऐनक', 'ऐसा', 'एक', 'एड़ी'], w => w.startsWith('ऐ')) },
        { prompt: bi('Ends like मेला or like चाट?', 'मेला जैसा अंत या चाट जैसा?'), bins: [hi('मेला'), hi('चाट')], items: byRule([...ELA_WORDS.slice(1), 'अकेला', ...AAT_WORDS.slice(1)], w => tail(w) === tail('मेला')) },
        {
          prompt: bi('Ride it or eat it?', 'झूलें या खाएँ?'),
          bins: [bi('Ride', 'झूलें'), bi('Eat', 'खाएँ')],
          items: byRule(['झूला', 'बड़ा झूला', 'चाट', 'जलेबी', 'केला'], w => w.includes('झूला')),
        },
      ],
    },
    {
      id: 'c1-hindi-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('बच्चों के घर के पास ___ लगा।'), options: [hi('मेला'), hi('ठेला'), hi('केला')], answer: 0, why: bi('A fair (मेला) came up near home.', 'घर के पास मेला लगा।') },
        { sentence: hi('बच्चों ने ठेले पर ___ खाई।'), options: [hi('रोटी'), hi('चाट')], answer: 1, why: bi('They ate चाट at the cart.', 'बच्चों ने चाट खाई।') },
        { sentence: hi('बच्चे ___ खिलौने लाए।'), options: [hi('चार'), hi('दो'), hi('दस')], answer: 0, why: bi('They brought four toys.', 'बच्चे चार खिलौने लाए।') },
        { sentence: hi('छोटू ने ___ पकड़ा था।'), options: [hi('झूला'), hi('हाथ'), hi('ठेला')], answer: 1, why: bi('छोटू held a hand.', 'छोटू ने हाथ पकड़ा था।') },
        { sentence: hi('थ___ला'), options: [hi(AI), hi(E)], answer: 0, why: bi('थैला has ै (two strokes).', 'थैला में ै है।') },
        { sentence: hi('स___ब'), options: [hi(AI), hi(E)], answer: 1, why: bi('सेब has े (one stroke).', 'सेब में े है।') },
      ],
    },
  ],
};
