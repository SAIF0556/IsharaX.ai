/**
 * Chapter games for Class 2 Hindi, chapter 10: Who? (कौन). Book: Sarangi, bhsr110.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch10-`. Test: __tests__/chapterGames/class2/hindi/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { waterfall } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { hi, rainbow } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { asksOf, doesOf, POEM, RAINBOW } from '@/lineart/lessons/class2/hindi/ch10';

const words = (list: readonly string[]) => list.map(hi);
const QUESTION = 0;
const OTHER = 1;
const asked = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 10,
  topicId: 'class2.hindi.10',
  games: [
    {
      id: 'c2-hindi-ch10-poem-quiz',
      kind: 'quiz',
      title: bi('कौन: quiz', 'कौन: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who shows us the way at night?', 'रात में हमें दिशा कौन दिखाता है?'),
          options: words(['चाँद', 'सूरज', 'फूल']),
          answer: 0,
          why: bi('The चाँद shines at night and shows the way.', 'चाँद रात में चमककर दिशा दिखाता है।'),
          scene: picture(d => {
            thing(d, 'moon', { at: [160, 90], size: 46 });
            thing(d, 'star', { at: [80, 60], size: 10 });
            thing(d, 'star', { at: [250, 150], size: 10 });
          }),
        },
        {
          question: bi('Who makes the day shine like gold?', 'दिन को सोने-सा कौन चमकाता है?'),
          options: words(['सूरज', 'बादल', 'पेड़']),
          answer: 0,
          why: bi('The सूरज makes the day bright like gold.', 'सूरज दिन को सोने-सा चमकाता है।'),
        },
        {
          question: bi('What do clean rivers do for the world?', 'साफ़ नदियाँ दुनिया के लिए क्या करती हैं?'),
          options: [bi('Quench its thirst', 'प्यास बुझाती हैं'), bi('Make it dark', 'अँधेरा करती हैं')],
          answer: 0,
          why: bi('River water quenches everyone’s thirst.', 'नदियों का पानी सबकी प्यास बुझाता है।'),
        },
        {
          question: bi('Who sends down sweet waterfalls?', 'मीठे झरने कौन बहाता है?'),
          options: words(['पर्वत', 'फूल', 'चाँद']),
          answer: 0,
          why: bi('Waterfalls come down from the hills (पर्वत).', 'झरने पर्वतों से नीचे बहते हैं।'),
          scene: picture(d => {
            glyph(d, waterfall, { at: [160, 200], size: 80, standing: true });
          }),
        },
        {
          question: bi('In the poem, who makes the rainbow?', 'कविता में इंद्रधनुष कौन रचता है?'),
          options: words(['बादल', 'पेड़', 'नदियाँ']),
          answer: 0,
          why: bi('The poem says clouds in the sky make it.', 'कविता कहती है कि नभ में बादल इसे रचते हैं।'),
          scene: picture(d => {
            thing(d, 'cloud', { at: [90, 60], size: 34 });
            rainbow(d, [170, 200], 110, 7, { gap: 9 });
          }),
        },
        {
          question: bi('What do flowers do?', 'फूल क्या करते हैं?'),
          options: [bi('Bloom and smile', 'खिलकर मुस्काते हैं'), bi('Give rain', 'बारिश करते हैं')],
          answer: 0,
          why: bi('Flowers open up and seem to smile.', 'फूल खिलते हैं और मुस्काते-से लगते हैं।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The चाँद shows us the way at night.', 'रात में चाँद हमें दिशा दिखाता है।'), isTrue: true, why: bi('That is the poem’s first question.', 'कविता का पहला प्रश्न यही है।') },
        { statement: bi('Trees make the land dry and bare.', 'पेड़ धरती को सूखा और खाली करते हैं।'), isTrue: false, why: bi('Trees spread green: हरियाली.', 'पेड़ हरियाली फैलाते हैं।') },
        { statement: bi('Waterfalls flow from the hills.', 'झरने पर्वतों से बहते हैं।'), isTrue: true, why: bi('The poem says the पर्वत send them.', 'कविता के अनुसार पर्वत झरने बहाते हैं।') },
        { statement: bi('The सूरज shines at night.', 'सूरज रात में चमकता है।'), isTrue: false, why: bi('The सूरज shines by day; the चाँद at night.', 'सूरज दिन में चमकता है; रात में चाँद।') },
        { statement: bi(`A rainbow has ${RAINBOW.length} colours.`, `इंद्रधनुष में ${RAINBOW.length} रंग होते हैं।`), isTrue: true, why: bi(`From ${RAINBOW[0]} to ${RAINBOW[RAINBOW.length - 1]}: ${RAINBOW.length} colours.`, `${RAINBOW[0]} से ${RAINBOW[RAINBOW.length - 1]} तक ${RAINBOW.length} रंग।`) },
        { statement: bi('कब asks about a place.', 'कब से जगह के बारे में पूछते हैं।'), isTrue: false, why: bi('कब asks about a time; कहाँ asks about a place.', 'कब समय पूछता है; कहाँ जगह पूछता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('What does each one do in the poem?', 'कविता में कौन क्या करता है?'),
          pairs: ['चाँद', 'नदियाँ', 'पेड़', 'बादल'].map(t => ({ left: hi(t), right: doesOf(t) })),
          why: bi('Each verse names one thing and what it gives us.', 'हर पंक्ति एक चीज़ और उसका काम बताती है।'),
        },
        {
          prompt: bi('What does each one do in the poem?', 'कविता में कौन क्या करता है?'),
          pairs: ['सूरज', 'पर्वत', 'फूल', 'हम'].map(t => ({ left: hi(t), right: doesOf(t) })),
        },
        {
          prompt: bi('What does each word ask about?', 'कौन-सा शब्द किसके बारे में पूछता है?'),
          pairs: ['कौन', 'क्या', 'कहाँ', 'कब'].map(w => ({ left: hi(w), right: asksOf(w) })),
          why: bi('कौन: a person. क्या: a thing. कहाँ: a place. कब: a time.', 'कौन: व्यक्ति। क्या: चीज़। कहाँ: जगह। कब: समय।'),
        },
        {
          prompt: bi('Which colour is it?', 'यह किस रंग का है?'),
          pairs: [
            { left: bi('A ripe tomato', 'पका टमाटर'), right: hi('लाल') },
            { left: bi('A banana', 'केला'), right: hi('पीला') },
            { left: bi('A fresh leaf', 'ताज़ा पत्ता'), right: hi('हरा') },
            { left: bi('The clear sky', 'साफ़ आसमान'), right: hi('नीला') },
          ],
        },
        {
          prompt: bi('What does the word mean?', 'शब्द का अर्थ क्या है?'),
          pairs: [
            { left: hi('नभ'), right: bi('sky (आकाश)', 'आकाश') },
            { left: hi('निर्मल'), right: bi('clean (साफ़)', 'साफ़') },
            { left: hi('जग'), right: bi('world (दुनिया)', 'दुनिया') },
            { left: hi('पर्वत'), right: bi('hill (पहाड़)', 'पहाड़') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch10-question-blank',
      kind: 'fill_blank',
      title: bi('Fill in the question word', 'प्रश्न-शब्द भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('तुम्हारा नाम ___ है? (your name)', 'तुम्हारा नाम ___ है?'), options: words(['क्या', 'कब', 'कहाँ']), answer: 0, why: bi('A name is a thing we ask with क्या.', 'नाम पूछने के लिए क्या लगता है।') },
        { sentence: bi('तुम ___ रहते हो? (a place)', 'तुम ___ रहते हो?'), options: words(['कहाँ', 'कौन', 'कब']), answer: 0, why: bi('A place is asked with कहाँ.', 'जगह पूछने के लिए कहाँ लगता है।') },
        { sentence: bi('मेला ___ लगेगा? (a time)', 'मेला ___ लगेगा?'), options: words(['कब', 'क्या', 'कौन']), answer: 0, why: bi('A time is asked with कब.', 'समय पूछने के लिए कब लगता है।') },
        { sentence: bi('दरवाज़े पर ___ खड़ा है? (a person)', 'दरवाज़े पर ___ खड़ा है?'), options: words(['कौन', 'कहाँ', 'कब']), answer: 0, why: bi('A person is asked with कौन.', 'व्यक्ति पूछने के लिए कौन लगता है।') },
        { sentence: bi('तुम ___ रो रहे हो? (a reason)', 'तुम ___ रो रहे हो?'), options: words(['क्यों', 'कहाँ', 'कौन']), answer: 0, why: bi('A reason is asked with क्यों.', 'कारण पूछने के लिए क्यों लगता है।') },
        { sentence: bi('अगर पेड़ न होते, तो ___ न होती।', 'अगर पेड़ न होते, तो ___ न होती।'), options: words(['हरियाली', 'रात', 'प्यास']), answer: 0, why: bi('Trees spread हरियाली.', 'पेड़ ही हरियाली फैलाते हैं।') },
      ],
    },
    {
      id: 'c2-hindi-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Rainbow colours, from the outside in.', 'इंद्रधनुष के रंग, बाहर से अंदर।'), items: words(RAINBOW.slice(0, 4)), why: bi('The book lists लाल first, then नारंगी, पीला, हरा.', 'किताब में पहले लाल, फिर नारंगी, पीला, हरा।') },
        { prompt: bi('The rest of the rainbow, in order.', 'इंद्रधनुष के बाकी रंग, क्रम से।'), items: words(RAINBOW.slice(3, 7)), why: bi('After हरा come नीला, जामुनी, बैंगनी.', 'हरे के बाद नीला, जामुनी, बैंगनी।') },
        { prompt: bi('Which comes first in the poem?', 'कविता में पहले कौन आता है?'), items: words(POEM.slice(0, 4).map(p => p.thing)), why: bi('The poem starts with the चाँद and the सूरज.', 'कविता चाँद और सूरज से शुरू होती है।') },
        { prompt: bi('And then? Order the rest of the poem.', 'फिर? कविता का बाकी क्रम लगाओ।'), items: words(POEM.slice(4, 8).map(p => p.thing)), why: bi('It ends with us: हम.', 'कविता हम पर खत्म होती है।') },
        { prompt: bi('Make the question: where do you live?', 'प्रश्न बनाओ: तुम कहाँ रहते हो?'), items: words(['तुम', 'कहाँ', 'रहते', 'हो?']), why: bi('तुम कहाँ रहते हो? The ? comes at the end.', 'तुम कहाँ रहते हो? अंत में ? लगता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch10-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        {
          prompt: bi('Does the word ask a question?', 'क्या यह शब्द प्रश्न पूछता है?'),
          bins: [bi('Asks (प्रश्न-शब्द)', 'प्रश्न-शब्द'), bi('Other word', 'दूसरा शब्द')],
          items: asked([['कौन', QUESTION], ['पेड़', OTHER], ['कहाँ', QUESTION], ['नदी', OTHER], ['कब', QUESTION]]),
          why: bi('कौन, कहाँ, कब ask; पेड़ and नदी name things.', 'कौन, कहाँ, कब पूछते हैं; पेड़ और नदी चीज़ों के नाम हैं।'),
        },
        {
          prompt: bi('Does the word ask a question?', 'क्या यह शब्द प्रश्न पूछता है?'),
          bins: [bi('Asks (प्रश्न-शब्द)', 'प्रश्न-शब्द'), bi('Other word', 'दूसरा शब्द')],
          items: asked([['क्यों', QUESTION], ['फूल', OTHER], ['कैसे', QUESTION], ['बादल', OTHER], ['क्या', QUESTION], ['चाँद', OTHER]]),
        },
        {
          prompt: bi('Does the word ask a question?', 'क्या यह शब्द प्रश्न पूछता है?'),
          bins: [bi('Asks (प्रश्न-शब्द)', 'प्रश्न-शब्द'), bi('Other word', 'दूसरा शब्द')],
          items: asked([['किसने', QUESTION], ['पर्वत', OTHER], ['किसके', QUESTION], ['सूरज', OTHER]]),
        },
        {
          prompt: bi('Is it up in the sky or down on the land?', 'यह आकाश में है या धरती पर?'),
          bins: [bi('In the sky', 'आकाश में'), bi('On the land', 'धरती पर')],
          items: [
            { text: hi('चाँद'), bin: 0 },
            { text: hi('नदी'), bin: 1 },
            { text: hi('बादल'), bin: 0 },
            { text: hi('पेड़'), bin: 1 },
            { text: hi('सूरज'), bin: 0 },
            { text: hi('पर्वत'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a colour of the rainbow?', 'क्या यह इंद्रधनुष का रंग है?'),
          bins: [bi('Rainbow colour', 'इंद्रधनुष का रंग'), bi('Not a colour', 'रंग नहीं')],
          items: asked([['नीला', 0], ['नदी', 1], ['पीला', 0], ['फूल', 1], ['जामुनी', 0]]),
          why: bi(`The rainbow’s colours: ${RAINBOW.join(', ')}.`, `इंद्रधनुष के रंग: ${RAINBOW.join(', ')}।`),
        },
      ],
    },
  ],
};

