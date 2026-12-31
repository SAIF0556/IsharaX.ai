/**
 * Chapter games for Class 2 Hindi, chapter 24: Uncle Moon Fell into the Pond (गिरे ताल में चंदा मामा). Book: Sarangi,
 * bhsr124.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch24-`. Test: __tests__/chapterGames/class2/hindi/ch24.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, person } from '@/lineart/gen/figures';
import { hangingNet } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, firstLetter, handAt, hi } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { ACHAMBHA, POEM_EVENTS } from '@/lineart/lessons/class2/hindi/ch24';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
const byParts = (list: readonly string[]) => list.map(w => ({ text: hi(w), bin: (akshars(w).length === 2 ? 0 : 1) as 0 | 1 }));
const byFirst = (list: readonly string[], letter: string) => list.map(w => ({ text: hi(w), bin: (firstLetter(w) === letter ? 0 : 1) as 0 | 1 }));
const build = (w: string) => ({ prompt: bi(`Make the word ${w}.`, `शब्द बनाओ: ${w}`), items: words(akshars(w)), why: hi(`${akshars(w).join(' + ')} = ${w}`) });

/** Night over a pond: the moon in the sky and its round picture in the water. */
function pondNight(d: Draw) {
  d.rect([0, 0], [320, 196], { role: 'grid', fill: 'grid', fillOpacity: 0.28, noStroke: true });
  d.circle([190, 54], 20, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5 });
  d.line([0, 196], [86, 196], { role: 'grid', stroke: 2 });
  d.line([294, 196], [320, 196], { role: 'grid', stroke: 2 });
  d.poly(arc([190, 208], 104, 0, 360, 36, 24), { role: 'primary', fill: 'primary', fillOpacity: 0.16, stroke: 2.5 });
  d.circle([190, 208], 13, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2 });
}

export const CHAPTER_24_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 24,
  topicId: 'class2.hindi.24',
  games: [
    {
      id: 'c2-hindi-ch24-quiz',
      kind: 'quiz',
      title: bi('The moon in the pond', 'ताल में चंदा मामा'),
      intro: bi('Look and choose.', 'देखो और चुनो।'),
      rounds: [
        {
          question: bi('Where did everyone see the moon fall?', 'सबने चाँद को कहाँ गिरते देखा?'),
          options: words(['पेड़ पर', 'ताल में', 'छत पर']),
          answer: 1,
          why: bi('A round moon showed in the pond.', 'ताल में गोल चाँद दिखा।'),
          scene: picture(d => {
            pondNight(d);
            person(d, { at: [44, 196], pose: 'point', look: 'boy', height: 80 });
          }),
        },
        { question: bi('Who threw the net?', 'जाल किसने डाला?'), options: words(['मछुआरे ने', 'बच्चे ने', 'मछली ने']), answer: 0, why: bi('A fisherman catches fish with a net.', 'मछुआरा जाल से मछली पकड़ता है।') },
        {
          question: bi('Was the moon in the net?', 'क्या जाल में चाँद था?'),
          options: words(['हाँ', 'नहीं']),
          answer: 1,
          why: bi('The net came up without the moon.', 'जाल में चाँद नहीं था।'),
          scene: picture(d => {
            pondNight(d);
            person(d, { at: [56, 196], pose: 'hold', look: 'adult', height: 92 });
            const h = handAt({ at: [56, 196], pose: 'hold', height: 92, look: 'adult' });
            glyph(d, hangingNet, { at: [h[0], h[1] + 26], size: 26 });
          }),
        },
        { question: bi('What does अचंभा mean?', 'अचंभा का मतलब क्या है?'), options: words(['गुस्सा', 'नींद', 'हैरानी']), answer: 2, why: bi('A big surprise.', 'अचंभा यानी हैरानी।') },
        { question: bi('In the tiny poem, what is called a roti?', 'छोटी कविता में रोटी किसे कहा है?'), options: words(['चाँद को', 'सूरज को', 'मछली को']), answer: 0, why: bi('The round moon looks like a roti.', 'गोल चाँद रोटी जैसा दिखता है।') },
        {
          question: bi('Why could the fish not eat it?', 'मछली उसे क्यों न खा पाई?'),
          options: words(['रोटी बड़ी थी', 'वह परछाईं थी']),
          answer: 1,
          why: bi('It was only the moon’s picture in the water.', 'पानी में चाँद की परछाईं ही थी।'),
          scene: picture(d => {
            pondNight(d);
            animal(d, 'fish', { at: [150, 212], scale: 0.7 });
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch24-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Everyone saw the moon in the pond.', 'सबने ताल में चाँद देखा।'), isTrue: true, why: bi('Its picture showed in the water.', 'पानी में उसकी परछाईं दिखी।') },
        { statement: bi('The real moon fell into the pond.', 'असली चाँद ताल में गिर गया।'), isTrue: false, why: bi('The real moon stayed in the sky.', 'असली चाँद आकाश में ही था।') },
        { statement: bi('The fisherman found the moon in his net.', 'मछुआरे को जाल में चाँद मिला।'), isTrue: false, why: bi('The moon was not in the net.', 'जाल में चाँद नहीं था।') },
        { statement: bi('The moon in the water was its picture (परछाईं).', 'पानी में चाँद की परछाईं थी।'), isTrue: true, why: bi('Like your face in a mirror.', 'जैसे शीशे में चेहरा।') },
        { statement: bi('Rain on half a field, the other half dry, is an अचंभा.', 'आधे मैदान में बारिश, आधा सूखा: यह अचंभा है।'), isTrue: ACHAMBHA.some(s => s.wonder), why: bi('It does not happen every day.', 'ऐसा रोज़ नहीं होता।') },
        { statement: bi('The fish ate the moon’s roti.', 'मछली ने चाँद की रोटी खा ली।'), isTrue: false, why: bi('It could not: there was no real roti.', 'नहीं खा पाई: असली रोटी थी ही नहीं।') },
      ],
    },
    {
      id: 'c2-hindi-ch24-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('The poem in order', 'कविता के क्रम में'), items: words(POEM_EVENTS), why: bi('Seen, caught, pulled up, gone.', 'दिखा, जाल डाला, समेटा, चाँद नहीं।') },
        { prompt: bi('The tiny poem in order', 'छोटी कविता के क्रम में'), items: [bi('The moon shows in the water', 'चाँद पानी में दिखा'), bi('A fish comes near', 'मछली पास आई'), bi('The fish cannot eat it', 'मछली खा न सकी')], why: bi('It was only a picture.', 'वह तो परछाईं थी।') },
        build('अचंभा'),
        build('मछुआरा'),
        build('मछली'),
        build('परछाईं'),
      ],
    },
    {
      id: 'c2-hindi-ch24-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('ताल'), right: bi('a pond', 'तालाब') },
            { left: hi('जाल'), right: bi('a net for fish', 'मछली पकड़ने का') },
            { left: hi('मछुआरा'), right: bi('a fisherman', 'मछली पकड़ने वाला') },
            { left: hi('अचंभा'), right: bi('a surprise', 'हैरानी') },
          ],
        },
        {
          prompt: bi('Opposites', 'उल्टे शब्द'),
          pairs: [
            { left: hi('ऊपर'), right: hi('नीचे') },
            { left: hi('भरा'), right: hi('खाली') },
            { left: hi('गीला'), right: hi('सूखा') },
            { left: hi('रात'), right: hi('दिन') },
          ],
        },
        {
          prompt: bi('Where is it?', 'कहाँ है?'),
          pairs: [
            { left: hi('मछली'), right: bi('in the water', 'पानी में') },
            { left: hi('असली चाँद'), right: bi('in the sky', 'आकाश में') },
            { left: hi('मछुआरा'), right: bi('at the edge', 'किनारे पर') },
          ],
        },
        {
          prompt: bi('What we call them, with love', 'प्यार से क्या कहते हैं?'),
          pairs: [
            { left: hi('चंदा'), right: hi('मामा') },
            { left: hi('सूरज'), right: hi('दादा') },
            { left: hi('धरती'), right: hi('माँ') },
          ],
        },
        {
          prompt: bi('Question and answer', 'प्रश्न और उत्तर'),
          pairs: [
            { left: bi('What is the moon’s roti?', 'चाँद की रोटी क्या है?'), right: bi('the moon', 'चाँद') },
            { left: bi('Why could the fish not eat?', 'मछली क्यों न खा पाई?'), right: bi('it was a picture', 'वह परछाईं थी') },
            { left: bi('Who pulled the net?', 'जाल किसने समेटा?'), right: bi('the fisherman', 'मछुआरे ने') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch24-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Every day, or an अचंभा?', 'रोज़ की बात या अचंभा?'),
          bins: [bi('Every day', 'रोज़ की बात'), bi('Surprise', 'अचंभा')],
          items: [
            ...ACHAMBHA.map(s => ({ text: hi(s.short), bin: (s.wonder ? 1 : 0) as 0 | 1 })),
            { text: hi('मछली पानी में रहती है'), bin: 0 as const },
            { text: hi('मछली ने गाना गाया'), bin: 1 as const },
          ],
        },
        { prompt: bi('In the sky or in the water?', 'आकाश में या पानी में?'), bins: [bi('Sky', 'आकाश'), bi('Water', 'पानी')], items: sorted([['चाँद', 0], ['मछली', 1], ['तारे', 0], ['चाँद की परछाईं', 1], ['बादल', 0], ['कमल', 1]]) },
        { prompt: bi('Does it start with म?', 'म से शुरू होता है?'), bins: [bi('Starts with म', 'म से'), bi('Other', 'दूसरा')], items: byFirst(['मछली', 'जाल', 'मामा', 'ताल', 'मैदान', 'चाँद'], 'म') },
        { prompt: bi('Round or not?', 'गोल है या नहीं?'), bins: [bi('Round', 'गोल'), bi('Not round', 'गोल नहीं')], items: sorted([['रोटी', 0], ['मछली', 1], ['पूरा चाँद', 0], ['पेंसिल', 1], ['गेंद', 0]]) },
        { prompt: bi('How many akshar parts?', 'कितने अक्षर?'), bins: [bi('Two', 'दो'), bi('Three', 'तीन')], items: byParts(['ताल', 'मछली', 'जाल', 'अचंभा', 'रोटी', 'मैदान']) },
      ],
    },
    {
      id: 'c2-hindi-ch24-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('चाँद ___ में दिखा।', 'चाँद ___ में दिखा।'), options: words(['ताल', 'जाल']), answer: 0, why: bi('Its picture showed in the pond.', 'ताल में उसकी परछाईं दिखी।') },
        { sentence: bi('मछुआरे ने ___ समेटा।', 'मछुआरे ने ___ समेटा।'), options: words(['कपड़ा', 'जाल']), answer: 1, why: bi('He pulled up his net.', 'मछुआरे ने जाल समेटा।') },
        { sentence: bi('पानी में चाँद की ___ थी।', 'पानी में चाँद की ___ थी।'), options: words(['परछाईं', 'रोटी', 'मछली']), answer: 0, why: bi('A picture, like in a mirror.', 'शीशे जैसी परछाईं।') },
        { sentence: bi('अचंभा यानी ___।', 'अचंभा यानी ___।'), options: words(['थकान', 'हैरानी']), answer: 1, why: bi('A big surprise.', 'अचंभा यानी हैरानी।') },
        { sentence: bi('असली चाँद ___ में था।', 'असली चाँद ___ में था।'), options: words(['आकाश', 'पानी', 'जाल']), answer: 0, why: bi('It never left the sky.', 'चाँद आकाश में ही था।') },
      ],
    },
  ],
};
