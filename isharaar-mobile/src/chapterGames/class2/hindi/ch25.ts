/**
 * Chapter games for Class 2 Hindi, chapter 25: The Biggest Umbrella (सबसे बड़ा छाता). Book: Sarangi, bhsr125.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch25-`. Test: __tests__/chapterGames/class2/hindi/ch25.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { parrot } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, firstLetter, hi } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { GIVER, OPPOSITES, STAGES, WET, crowdInRain } from '@/lineart/lessons/class2/hindi/ch25';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
const byParts = (list: readonly string[]) => list.map(w => ({ text: hi(w), bin: (akshars(w).length === 2 ? 0 : 1) as 0 | 1 }));
const byFirst = (list: readonly string[], letter: string) => list.map(w => ({ text: hi(w), bin: (firstLetter(w) === letter ? 0 : 1) as 0 | 1 }));
const build = (w: string) => ({ prompt: bi(`Make the word ${w}.`, `शब्द बनाओ: ${w}`), items: words(akshars(w)), why: hi(`${akshars(w).join(' + ')} = ${w}`) });
const pairs = (list: ReadonlyArray<readonly [string, string]>) => list.map(([left, right]) => ({ left: hi(left), right: hi(right) }));

export const CHAPTER_25_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 25,
  topicId: 'class2.hindi.25',
  games: [
    {
      id: 'c2-hindi-ch25-quiz',
      kind: 'quiz',
      title: bi('The biggest umbrella', 'सबसे बड़ा छाता'),
      intro: bi('Look and choose.', 'देखो और चुनो।'),
      rounds: [
        {
          question: bi('Why are the two children at the ends getting wet?', 'किनारे के दो बच्चे क्यों भीग रहे हैं?'),
          options: words(['छाता छोटा पड़ गया', 'वे नहा रहे हैं']),
          answer: 0,
          why: bi('Too many friends for one umbrella.', 'एक छाते में बहुत दोस्त।'),
          scene: picture(d => crowdInRain(d, 5, 62, { gap: 34 })),
        },
        { question: bi('Who gave the bigger umbrellas each time?', 'हर बार बड़ा छाता कौन देते थे?'), options: words(['सलीम', GIVER, 'अम्मा']), answer: 1, why: bi('Dayal Chachu gave them.', 'दयाल चाचू देते थे।') },
        {
          question: bi('What got wet in the house?', 'घर में क्या गीला हुआ?'),
          options: words([WET[0], 'छाता', 'घड़ी']),
          answer: 0,
          why: bi('The bed got wet in the rain.', 'बारिश में बिस्तर गीला हो गया।'),
          scene: picture(d => {
            thing(d, 'bed', { at: [160, 160], size: 50 });
            ([[130, 60], [160, 46], [190, 60], [145, 86], [178, 86]] as const).forEach(([x, y]) => thing(d, 'drop', { at: [x, y], size: 7 }));
          }),
        },
        { question: bi('How big an umbrella will I make one day?', 'मैं एक दिन कितना बड़ा छाता बनाऊँगा?'), options: words(['घर जितना', 'आसमान जितना']), answer: 1, why: bi('As big as the sky.', 'आसमान जितना बड़ा।') },
        {
          question: bi('Parrots love it, but it burns our mouth. What is it?', 'तोते को पसंद, पर मुँह में सी-सी। क्या है?'),
          options: words(['घड़ी', 'मिर्च', 'छाता']),
          answer: 1,
          why: bi('A green chilli, मिर्च.', 'हरी मिर्च।'),
          scene: picture(d => glyph(d, parrot, { at: [160, 116], size: 70 })),
        },
        { question: bi('It goes day and night and tells the time. What is it?', 'दिन-रात चलती, समय बताती। क्या है?'), options: words(['छाता', 'मिर्च', 'घड़ी']), answer: 2, why: bi('A clock, घड़ी.', 'घड़ी।') },
      ],
    },
    {
      id: 'c2-hindi-ch25-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The rain stopped very soon.', 'बारिश जल्दी रुक गई।'), isTrue: false, why: bi('It rained on and on.', 'लगातार बारिश होती रही।') },
        { statement: bi('Amma’s sari got wet.', 'अम्मा की साड़ी गीली हो गई।'), isTrue: true, why: bi('So did the bed and Dadi’s blanket.', 'बिस्तर और दादी का कंबल भी।') },
        { statement: bi('When Tillu came in, Salim and I stayed fully dry.', 'टिल्लू के आने पर मैं और सलीम पूरे सूखे रहे।'), isTrue: false, why: bi('We got a little wet.', 'हम थोड़े गीले हो गए।') },
        { statement: bi('Dayal Chachu gave bigger umbrellas.', 'दयाल चाचू ने बड़े छाते दिए।'), isTrue: true, why: bi('Each time a bigger one.', 'हर बार और बड़ा।') },
        { statement: bi('In the end the very big umbrella was big enough.', 'आखिर में बहुत बड़ा छाता काफ़ी बड़ा था।'), isTrue: false, why: bi('It turned out small too.', 'वह भी छोटा पड़ गया।') },
        { statement: bi('An umbrella’s cloth does not let water through.', 'छाते का कपड़ा पानी पार नहीं होने देता।'), isTrue: true, why: bi('So we stay dry under it.', 'इसलिए हम सूखे रहते हैं।') },
      ],
    },
    {
      id: 'c2-hindi-ch25-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('The umbrellas, smallest first', 'छाते: छोटे से बड़ा'), items: words(STAGES.map(s => s.umbrella)), why: bi('Each one bigger than the last.', 'हर बार पहले से बड़ा।') },
        { prompt: bi('Who came under the umbrella, in order', 'छाते में कौन, किस क्रम में आया'), items: words(['सलीम', 'टिल्लू', 'लता और मोनू', 'शलीन और सनत']), why: bi('Salim first, then Tillu, then pairs of friends.', 'पहले सलीम, फिर टिल्लू, फिर दोस्तों की जोड़ियाँ।') },
        {
          prompt: bi('The story in order', 'कहानी के क्रम में'),
          items: [bi('Rain, all wet', 'बारिश, सब गीला'), bi('Salim and I inside', 'छाते में मैं और सलीम'), bi('A bigger umbrella', 'चाचू से बड़ा छाता'), bi('A dream umbrella', 'सबसे बड़े छाते का सपना')],
          why: bi('Rain, sharing, bigger, the dream.', 'बारिश, साथ, बड़ा छाता, सपना।'),
        },
        build('बारिश'),
        build('कंबल'),
        build('आसमान'),
      ],
    },
    {
      id: 'c2-hindi-ch25-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Opposites', 'उल्टे शब्द'), pairs: pairs(OPPOSITES.slice(0, 4)) },
        { prompt: bi('More opposites', 'और उल्टे शब्द'), pairs: pairs(OPPOSITES.slice(4)) },
        {
          prompt: bi('Whose is it, or from whom?', 'किसका, किससे?'),
          pairs: [
            { left: hi('साड़ी'), right: hi('अम्मा की') },
            { left: hi('कंबल'), right: hi('दादी का') },
            { left: hi('बड़ा छाता'), right: hi('दयाल चाचू से') },
          ],
        },
        {
          prompt: bi('Who came with whom?', 'कौन किसके साथ?'),
          pairs: [
            { left: hi('लता'), right: hi('मोनू') },
            { left: hi('शलीन'), right: hi('सनत') },
            { left: hi('मैं'), right: hi('सलीम') },
          ],
        },
        {
          prompt: bi('Clue and answer', 'संकेत और उत्तर'),
          pairs: [
            { left: bi('Parrots love it, mouth burns', 'तोते को पसंद, मुँह में सी-सी'), right: hi('मिर्च') },
            { left: bi('Goes day and night, tells time', 'दिन-रात चलती, समय बताती'), right: hi('घड़ी') },
            { left: bi('Keeps us dry in rain', 'बारिश में सूखा रखता'), right: hi('छाता') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch25-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Child or grown-up?', 'बच्चा या बड़ा?'), bins: [bi('Child', 'बच्चा'), bi('Grown-up', 'बड़ा')], items: sorted([['सलीम', 0], ['अम्मा', 1], ['टिल्लू', 0], [GIVER, 1], ['लता', 0], ['दादी', 1]]) },
        { prompt: bi('A rainy day or a sunny day?', 'बारिश का दिन या धूप का दिन?'), bins: [bi('Rainy', 'बारिश'), bi('Sunny', 'धूप')], items: sorted([['छाता', 0], ['पसीना', 1], ['बादल', 0], ['सूखे कपड़े', 1], ['बूँदें', 0]]) },
        { prompt: bi('Does it start with छ?', 'छ से शुरू होता है?'), bins: [bi('Starts with छ', 'छ से'), bi('Other', 'दूसरा')], items: byFirst(['छाता', 'बारिश', 'छत', 'कंबल', 'छोटा', 'सलीम'], 'छ') },
        { prompt: bi('How many akshar parts?', 'कितने अक्षर?'), bins: [bi('Two', 'दो'), bi('Three', 'तीन')], items: byParts(['छाता', 'कंबल', 'छत', 'बारिश', 'मोनू', 'सलीम']) },
        { prompt: bi('Up above or down below?', 'ऊपर या नीचे?'), bins: [bi('Up', 'ऊपर'), bi('Down', 'नीचे')], items: sorted([['आकाश', 0], ['धरती', 1], ['बादल', 0], ['आँगन', 1], ['तारे', 0], ['घास', 1]]) },
      ],
    },
    {
      id: 'c2-hindi-ch25-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('दिन में सूरज, ___ में तारे।', 'दिन में सूरज, ___ में तारे।'), options: words(['रात', 'दोपहर']), answer: 0, why: bi('Stars show at night.', 'तारे रात में दिखते हैं।') },
        { sentence: bi('___ बोलें, झूठ नहीं।', '___ बोलें, झूठ नहीं।'), options: words(['ज़ोर से', 'सच']), answer: 1, why: bi('सच is the opposite of झूठ.', 'सच का उल्टा झूठ।') },
        { sentence: bi('ऊपर आकाश, ___ धरती।', 'ऊपर आकाश, ___ धरती।'), options: words(['नीचे', 'दूर', 'अंदर']), answer: 0, why: bi('Up and down: ऊपर, नीचे.', 'ऊपर का उल्टा नीचे।') },
        { sentence: bi('हर बार बड़ा छाता ___ पड़ जाता।', 'हर बार बड़ा छाता ___ पड़ जाता।'), options: words(['गीला', 'छोटा']), answer: 1, why: bi('More friends kept coming.', 'और दोस्त आते गए।') },
        { sentence: bi('बड़ा छाता ___ चाचू देते थे।', 'बड़ा छाता ___ चाचू देते थे।'), options: words(['दयाल', 'सलीम']), answer: 0, why: bi('Dayal Chachu.', 'दयाल चाचू।') },
        { sentence: bi('छाते के नीचे हम ___ रहे।', 'छाते के नीचे हम ___ रहे।'), options: words(['गीले', 'सूखे', 'ठंडे']), answer: 1, why: bi('The umbrella kept us dry.', 'छाते ने हमें सूखा रखा।') },
      ],
    },
  ],
};
