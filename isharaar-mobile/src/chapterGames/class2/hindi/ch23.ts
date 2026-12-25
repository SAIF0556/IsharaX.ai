/**
 * Chapter games for Class 2 Hindi, chapter 23: Uncle Moon (चंदा मामा). Book: Sarangi, bhsr123.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch23-`. Test: __tests__/chapterGames/class2/hindi/ch23.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { arc, person, thing } from '@/lineart/gen/figures';
import { akshars, face, firstLetter, hi, moonPhase, nth } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { JUMBLED, STORY_EVENTS } from '@/lineart/lessons/class2/hindi/ch23';
import type { Pt } from '@/lineart/scene';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
const byParts = (list: readonly string[]) => list.map(w => ({ text: hi(w), bin: (akshars(w).length === 2 ? 0 : 1) as 0 | 1 }));
const byFirst = (list: readonly string[], letter: string) => list.map(w => ({ text: hi(w), bin: (firstLetter(w) === letter ? 0 : 1) as 0 | 1 }));
const jumble = (k: number) => nth(JUMBLED, k);

/** A night roof scene: a house with a flat roof, a girl on it, the moon (with a face, or hidden by a cloud). */
const roofScene = (cloud: boolean) =>
  picture(d => {
    d.rect([0, 0], [320, 196], { role: 'grid', fill: 'grid', fillOpacity: 0.28, noStroke: true });
    d.circle([250, 60], 24, { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5, dash: cloud });
    if (cloud) {
      const unit: Pt[] = [...arc([-0.45, 0.1], 0.45, 90, 270, 8), ...arc([0.05, -0.2], 0.55, 190, 340, 8), ...arc([0.55, 0.1], 0.42, 270, 450, 8)];
      d.poly(unit.map(p => [250 + p[0] * 46, 62 + p[1] * 46] as Pt), { role: 'ink', fill: 'tint', fillOpacity: 1, stroke: 3 });
    } else {
      face(d, [250, 60], 24, 1, { role: 'ink', stroke: 2.5 });
      [-1, 0, 1].forEach(k => d.line([230, 74 + k * 6], [150 + k * 30, 118], { role: 'accent', stroke: 2, dash: true }));
    }
    d.rect([50, 124], [170, 196], { role: 'ink', stroke: 2.5 });
    d.line([44, 124], [176, 124], { role: cloud ? 'ink' : 'accent', stroke: cloud ? 3 : 5 });
    d.rect([98, 156], [122, 196], { role: 'ink', stroke: 2 });
    person(d, { at: [104, 124], pose: 'stand', look: 'girl', height: 66 });
    ([[30, 30], [176, 22], [300, 110]] as Pt[]).forEach(s => thing(d, 'star', { at: s, size: 5 }));
    d.line([0, 196], [320, 196], { role: 'grid', stroke: 2 });
  });

/** One big moon of phase `f` (see moonPhase). */
const moonScene = (f: number) => picture(d => moonPhase(d, [160, 110], 60, f));

export const CHAPTER_23_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 23,
  topicId: 'class2.hindi.23',
  games: [
    {
      id: 'c2-hindi-ch23-quiz',
      kind: 'quiz',
      title: bi('Uncle Moon', 'चंदा मामा'),
      intro: bi('Look and choose.', 'देखो और चुनो।'),
      rounds: [
        { question: bi('What made the light on the roof?', 'छत पर रोशनी किसकी है?'), options: words(['सूरज', 'चंदा मामा', 'दीया']), answer: 1, why: bi('Uncle Moon shone on the roof.', 'चंदा मामा छत पर चमक रहे थे।'), scene: roofScene(false) },
        { question: bi('Why can the child not see the moon?', 'बच्चा चाँद को क्यों नहीं देख पा रहा?'), options: words(['बादल आगे आ गया', 'दिन हो गया', 'बच्चा सो गया']), answer: 0, why: bi('The moon is behind the cloud.', 'चाँद बादल के पीछे है।'), scene: roofScene(true) },
        { question: bi('What was the cloud doing with the moon?', 'बादल चाँद के साथ क्या कर रहा था?'), options: words(['लड़ाई', 'खेल', 'गपशप']), answer: 2, why: bi('It was having a chat, गपशप.', 'बादल चाँद से गपशप कर रहा था।') },
        { question: bi('What did the cloud say as it left?', 'जाते समय बादल ने क्या कहा?'), options: words(['चुप रहो!', 'नमस्ते, फिर मिलेंगे!']), answer: 1, why: bi('It said goodbye politely.', 'बादल ने प्यार से नमस्ते कहा।') },
        { question: bi('What shape is this moon?', 'यह चाँद कैसा है?'), options: words(['आधा', 'पूरा गोल', 'पतला']), answer: 1, why: bi('The whole round shows: a full moon.', 'पूरा गोल दिख रहा है: पूरा चाँद।'), scene: moonScene(1) },
        { question: bi('What shape is this moon?', 'यह चाँद कैसा है?'), options: words(['पतला', 'पूरा गोल', 'आधा']), answer: 2, why: bi('Only half of the round shows.', 'गोले का आधा भाग दिख रहा है।'), scene: moonScene(0) },
      ],
    },
    {
      id: 'c2-hindi-ch23-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('At night the sky was dark all around.', 'रात को आकाश में चारों ओर अँधेरा था।'), isTrue: true, why: bi('Night had come.', 'रात हो गई थी।') },
        { statement: bi('The child wanted the cloud to stay.', 'बच्चा चाहता था कि बादल रुका रहे।'), isTrue: false, why: bi('The child asked the cloud to go.', 'बच्चे ने बादल से जाने को कहा।') },
        { statement: bi('The cloud said sorry, माफ़ करना.', 'बादल ने कहा: माफ़ करना।'), isTrue: true, why: bi('It had hidden the moon.', 'उसने चाँद को ढक दिया था।') },
        { statement: bi('The cloud was angry with the moon.', 'बादल चाँद से नाराज़ था।'), isTrue: false, why: bi('It was only chatting with the moon.', 'वह तो चाँद से गपशप कर रहा था।') },
        { statement: bi('At the end, Uncle Moon smiled.', 'अंत में चंदा मामा मुस्कराए।'), isTrue: true, why: bi('The cloud had gone.', 'बादल चला गया था।') },
        { statement: bi('The moon looks the same every night.', 'चाँद हर रात एक-सा दिखता है।'), isTrue: false, why: bi('It grows and then shrinks.', 'चाँद बढ़ता है, फिर घटता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch23-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('The story in order', 'कहानी के क्रम में'), items: words([0, 2, 4, 5].map(i => nth(STORY_EVENTS, i))), why: bi('Dark night, a cloud comes, it goes, the moon smiles.', 'अँधेरा, बादल आया, बादल गया, चाँद मुस्कराए।') },
        ...[1, 2, 3, 4, 5].map(k => ({
          prompt: bi(`Mixed up: ${jumble(k).mixed.join(', ')}. Make the word.`, `उलट-पुलट: ${jumble(k).mixed.join(', ')}। शब्द बनाओ।`),
          items: words(jumble(k).parts),
          why: hi(`${jumble(k).parts.join(' + ')} = ${jumble(k).word}`),
        })),
      ],
    },
    {
      id: 'c2-hindi-ch23-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('गपशप'), right: bi('a friendly chat', 'मज़े से बातें') },
            { left: hi('माफ़ करना'), right: bi('sorry', 'गलती माफ़ करो') },
            { left: hi('प्रकाश'), right: bi('light', 'रोशनी') },
            { left: hi('रूठना'), right: bi('to sulk, be upset', 'नाराज़ होना') },
          ],
        },
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: hi('बादल'), right: bi('hid the moon', 'चाँद को ढक लिया') },
            { left: hi('बच्चा'), right: bi('asked the cloud to go', 'बादल से जाने को कहा') },
            { left: hi('चंदा मामा'), right: bi('smiled', 'मुस्कराए') },
          ],
        },
        {
          prompt: bi('Opposites', 'उल्टे शब्द'),
          pairs: [
            { left: hi('रात'), right: hi('दिन') },
            { left: hi('अँधेरा'), right: hi('उजाला') },
            { left: hi('आइए'), right: hi('जाइए') },
          ],
        },
        {
          prompt: bi('Mixed-up parts and the word', 'उलट-पुलट अक्षर और शब्द'),
          pairs: [0, 1, 3, 4].map(k => ({ left: hi(jumble(k).mixed.join(' ')), right: hi(jumble(k).word) })),
        },
        {
          prompt: bi('Family words: who is it?', 'रिश्ते: कौन है?'),
          pairs: [
            { left: hi('मामा'), right: bi('mother’s brother', 'माँ के भाई') },
            { left: hi('चाचा'), right: bi('father’s brother', 'पिता के भाई') },
            { left: hi('नानी'), right: bi('mother’s mother', 'माँ की माँ') },
          ],
          why: bi('We call the moon मामा with love.', 'चाँद को प्यार से मामा कहते हैं।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch23-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Night or day?', 'रात या दिन?'), bins: [bi('Night', 'रात'), bi('Day', 'दिन')], items: sorted([['चाँद', 0], ['सूरज', 1], ['तारे', 0], ['धूप', 1], ['अँधेरा', 0], ['उजाला', 1]]) },
        { prompt: bi('How many akshar parts?', 'कितने अक्षर?'), bins: [bi('Two', 'दो'), bi('Three', 'तीन')], items: byParts(['रात', 'बादल', 'छत', 'नमस्ते', 'चाँद', 'चेहरा']) },
        { prompt: bi('Does it start with च?', 'च से शुरू होता है?'), bins: [bi('Starts with च', 'च से'), bi('Other', 'दूसरा')], items: byFirst(['चंदा', 'बादल', 'चेहरा', 'मामा', 'चाँद', 'रात'], 'च') },
        { prompt: bi('Shines in the sky or not?', 'आकाश में चमकता है या नहीं?'), bins: [bi('Shines', 'चमकता है'), bi('Does not', 'नहीं चमकता')], items: sorted([['चाँद', 0], ['बादल', 1], ['तारा', 0], ['छत', 1], ['सूरज', 0]]) },
        { prompt: bi('Kind words or names of things?', 'अच्छे बोल या चीज़ों के नाम?'), bins: [bi('Kind words', 'अच्छे बोल'), bi('Things', 'चीज़ें')], items: sorted([['नमस्ते', 0], ['छत', 1], ['माफ़ करना', 0], ['बादल', 1], ['धन्यवाद', 0]]) },
      ],
    },
    {
      id: 'c2-hindi-ch23-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('रात को आकाश में ___ था।', 'रात को आकाश में ___ था।'), options: words(['अँधेरा', 'उजाला']), answer: 0, why: bi('Night is dark.', 'रात को अँधेरा होता है।') },
        { sentence: bi('छत पर ___ की रोशनी थी।', 'छत पर ___ की रोशनी थी।'), options: words(['सूरज', 'चाँद', 'दीये']), answer: 1, why: bi('The moon lit the roof.', 'चाँद की रोशनी थी।') },
        { sentence: bi('___ चाँद के आगे आ गया।', '___ चाँद के आगे आ गया।'), options: words(['पेड़', 'बादल']), answer: 1, why: bi('A cloud came in front.', 'बादल आगे आ गया।') },
        { sentence: bi('बादल बोला: ___ करना!', 'बादल बोला: ___ करना!'), options: words(['माफ़', 'गपशप', 'नमस्ते']), answer: 0, why: bi('माफ़ करना means sorry.', 'माफ़ करना यानी गलती माफ़ करो।') },
        { sentence: bi('चंदा मामा का चेहरा ___ है।', 'चंदा मामा का चेहरा ___ है।'), options: words(['चौकोर', 'लंबा', 'गोल']), answer: 2, why: bi('A round, round face.', 'गोल-गोल चेहरा।') },
      ],
    },
  ],
};
