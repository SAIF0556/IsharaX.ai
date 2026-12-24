/**
 * Chapter games for Class 1 Hindi, chapter 19: The Moon's Baby (चाँद का बच्चा). Book: Sarangi, ahsr119.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch19-`. Test: __tests__/chapterGames/class1/hindi/ch19.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { chest, crow, fullMoon, potWith, samosa, thinMoon } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { hasLetter, hi } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { GARDEN, RHYMES, SHAPES, house } from '@/lineart/lessons/class1/hindi/ch19';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));

export const CHAPTER_19_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 19,
  topicId: 'class1.hindi.19',
  games: [
    {
      id: 'c1-hindi-ch19-quiz',
      kind: 'quiz',
      title: bi('The moon’s baby: quiz', 'चाँद का बच्चा: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does the child call this thin moon?', 'बच्चा इस पतले चाँद को क्या कहता है?'),
          options: [bi('The moon’s baby', 'चाँद का बच्चा'), bi('The sun', 'सूरज')],
          answer: 0,
          why: bi('So thin and small: a baby moon.', 'इतना पतला और छोटा: चाँद का बच्चा।'),
          scene: picture(d => {
            glyph(d, thinMoon, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('Whom does the round moon play hide and seek with?', 'गोल चाँद किसके साथ छुपन-छुपाई खेलता है?'),
          options: [bi('The clouds', 'बादलों के साथ'), bi('The trees', 'पेड़ों के साथ'), bi('The sea', 'समुद्र के साथ')],
          answer: 0,
          why: bi('It hides behind the clouds and comes out again.', 'वह बादलों के पीछे छिपता और फिर निकल आता।'),
          scene: picture(d => {
            glyph(d, fullMoon, { at: [222, 76], size: 38 });
            thing(d, 'cloud', { at: [120, 140], size: 60 });
          }),
        },
        {
          question: bi('What shape is this?', 'यह कैसा है?'),
          options: [hi(SHAPES[0].word), hi(SHAPES[1].word), hi(SHAPES[2].word)],
          answer: 2,
          why: bi('A samosa has three corners.', 'समोसे के तीन कोने हैं, वह तिकोना है।'),
          scene: picture(d => {
            glyph(d, samosa, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('What shape is this box?', 'यह संदूक कैसा है?'),
          options: [hi(SHAPES[0].word), hi(SHAPES[1].word), hi(SHAPES[2].word)],
          answer: 1,
          why: bi('The box is square.', 'संदूक चौकोर है।'),
          scene: picture(d => {
            glyph(d, chest, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('What will the crow drop into the pot?', 'कौआ मटके में क्या डालेगा?'),
          options: [bi('Leaves', 'पत्ते'), bi('Pebbles', 'कंकड़')],
          answer: 1,
          why: bi('Pebbles push the water up to its beak.', 'कंकड़ डालने से पानी ऊपर आता है।'),
          scene: picture(d => {
            glyph(d, potWith(0.2), { at: [200, 150], size: 46 });
            glyph(d, crow, { at: [110, 112], size: 30, standing: true });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch19-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child calls the thin moon the moon’s baby.', 'बच्चा पतले चाँद को चाँद का बच्चा कहता है।'), isTrue: true, why: bi('It is thin and small like a baby.', 'वह बच्चे जैसा पतला और छोटा है।') },
        { statement: bi('The moon always looks round.', 'चाँद हमेशा गोल दिखता है।'), isTrue: false, why: bi('Some days it is thin.', 'कभी-कभी चाँद पतला दिखता है।') },
        { statement: bi('A wheel is round.', 'पहिया गोल होता है।'), isTrue: true, why: bi('A wheel is गोल.', 'पहिया गोल होता है।') },
        { statement: bi('चाँद and माँद rhyme.', 'चाँद और माँद की तुक मिलती है।'), isTrue: true, why: bi('Both end in ाँद.', 'दोनों का अंत ाँद है।') },
        { statement: bi('The crow drinks with its beak at once.', 'कौआ तुरंत पानी पी लेता है।'), isTrue: false, why: bi('First it drops pebbles to raise the water.', 'पहले वह कंकड़ डालकर पानी ऊपर लाता है।') },
        { statement: bi('ढोलक has the letter ठ.', 'ढोलक में ठ है।'), isTrue: hasLetter('ढोलक', 'ठ'), why: bi('ढोलक has ढ, not ठ.', 'ढोलक में ढ है, ठ नहीं।') },
      ],
    },
    {
      id: 'c1-hindi-ch19-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Tell the crow story in order.', 'कौए की कहानी क्रम में लगाओ।'),
          items: [bi('The crow is thirsty', 'कौआ प्यासा है'), bi('It finds a pot', 'उसे मटका मिला'), bi('It drops pebbles', 'वह कंकड़ डालता है'), bi('It drinks and flies', 'पानी पीकर उड़ गया')],
        },
        {
          prompt: bi('How does the baby moon grow?', 'छोटा चाँद कैसे बड़ा होता है?'),
          items: [bi('Thin moon', 'पतला चाँद'), bi('Half moon', 'आधा चाँद'), bi('Round moon', 'गोल चाँद')],
        },
        { prompt: bi('Make the word मकड़ी.', 'मकड़ी शब्द बनाओ।'), items: [hi('म'), hi('क'), hi('ड़ी')] },
        { prompt: bi('Make the word ढोलक.', 'ढोलक शब्द बनाओ।'), items: [hi('ढो'), hi('ल'), hi('क')] },
        { prompt: bi('Make the word चुकंदर.', 'चुकंदर शब्द बनाओ।'), items: [hi('चु'), hi('कं'), hi('द'), hi('र')] },
      ],
    },
    {
      id: 'c1-hindi-ch19-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Match the words that rhyme.', 'तुक वाले शब्द मिलाओ।'), pairs: RHYMES.map(([a, c]) => ({ left: hi(a), right: hi(c) })) },
        { prompt: bi('Match the thing with its shape.', 'चीज़ को उसके आकार से मिलाओ।'), pairs: SHAPES.map(s => ({ left: hi(s.thing), right: hi(s.word) })) },
        { prompt: bi('Who eats what? Match.', 'कौन क्या खाता है? मिलाओ।'), pairs: GARDEN.map(g => ({ left: hi(g.saw), right: hi(g.ate) })) },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('माँद'), right: bi('An animal’s den', 'जानवर का घर') },
            { left: hi('लोटा'), right: bi('A small water pot', 'पानी का छोटा बर्तन') },
            { left: hi('अम्मा'), right: bi('Mother', 'माँ') },
          ],
        },
        {
          prompt: bi('Match the word with its house.', 'शब्द को उसके घर से मिलाओ।'),
          pairs: [
            { left: hi('ठेला'), right: hi('ठ') },
            { left: hi('धागा'), right: hi('ध') },
            { left: hi('ढक्कन'), right: hi('ढ') },
            { left: hi('उषा'), right: hi('ष') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch19-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('ठ or ढ?', 'ठ या ढ?'), bins: [hi('ठ'), hi('ढ')], items: byRule([...house('ठ').slice(0, 3), ...house('ढ').slice(0, 3)], w => hasLetter(w, 'ठ')) },
        { prompt: bi('ध or ष?', 'ध या ष?'), bins: [hi('ध'), hi('ष')], items: byRule(['धोती', 'धान', 'धागा', 'उषा', 'षट्कोण'], w => hasLetter(w, 'ध')) },
        {
          prompt: bi('Round or not round?', 'गोल या गोल नहीं?'),
          bins: [bi('Round', 'गोल'), bi('Not round', 'गोल नहीं')],
          items: [
            { text: bi('A wheel', 'पहिया'), bin: 0 },
            { text: bi('A full moon', 'पूरा चाँद'), bin: 0 },
            { text: bi('A ball', 'गेंद'), bin: 0 },
            { text: bi('A samosa', 'समोसा'), bin: 1 },
            { text: bi('A box', 'संदूक'), bin: 1 },
          ],
        },
        {
          prompt: bi('In the sky or on the ground?', 'आसमान में या ज़मीन पर?'),
          bins: [bi('Sky', 'आसमान'), bi('Ground', 'ज़मीन')],
          items: [
            { text: hi('चाँद'), bin: 0 },
            { text: hi('बादल'), bin: 0 },
            { text: hi('तारे'), bin: 0 },
            { text: hi('मटका'), bin: 1 },
            { text: hi('पेड़'), bin: 1 },
          ],
        },
        { prompt: bi('Ends in कड़ी or not?', 'अंत में कड़ी है या नहीं?'), bins: [bi('Ends in कड़ी', 'कड़ी वाला'), bi('No', 'नहीं')], items: byRule(['मकड़ी', 'ककड़ी', 'लकड़ी', 'भालू', 'बंदर'], w => w.endsWith('कड़ी')) },
      ],
    },
    {
      id: 'c1-hindi-ch19-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('पूरा चाँद ___ दिखता है।'), options: [hi('तिकोना'), hi('गोल')], answer: 1, why: bi('A full moon looks round.', 'पूरा चाँद गोल दिखता है।') },
        { sentence: hi('संदूक ___ है।'), options: [hi('गोल'), hi('चौकोर'), hi('तिकोना')], answer: 1, why: bi('A box is square.', 'संदूक चौकोर है।') },
        { sentence: hi('चाँद बादलों के पीछे ___ जाता था।'), options: [hi('छिप'), hi('सो')], answer: 0, why: bi('It hid behind the clouds.', 'चाँद बादलों के पीछे छिप जाता था।') },
        { sentence: hi('भालू ___ खाता है।'), options: [hi('आलू'), hi('चुकंदर'), hi('ककड़ी')], answer: 0, why: bi('भालू and आलू rhyme.', 'भालू और आलू की तुक मिलती है।') },
        { sentence: hi('कौआ मटके में ___ डालता है।'), options: [hi('पत्ते'), hi('कंकड़')], answer: 1, why: bi('Pebbles raise the water.', 'कंकड़ से पानी ऊपर आता है।') },
      ],
    },
  ],
};
