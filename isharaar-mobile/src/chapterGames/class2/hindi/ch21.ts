/**
 * Chapter games for Class 2 Hindi, chapter 21: The Elephant Was Riding a Bicycle (हाथी साइकिल चला रहा था).
 * Book: Sarangi, bhsr121.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids
 * start with `c2-hindi-ch21-`. Test: __tests__/chapterGames/class2/hindi/ch21.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph } from '@/lineart/gen/figures';
import { bicycle, rabbit, tortoise } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { akshars, hi } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { PICTURE_STORY, POEM_EVENTS, SAME_ENDING } from '@/lineart/lessons/class2/hindi/ch21';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_21_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 21,
  topicId: 'class2.hindi.21',
  games: [
    {
      id: 'c2-hindi-ch21-quiz',
      kind: 'quiz',
      title: bi('The elephant’s ride', 'हाथी की सवारी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: words(['बस', 'साइकिल', 'नाव']),
          answer: 1,
          why: bi('Two wheels, pedals and a seat: a bicycle.', 'दो पहिये, पैडल और सीट: साइकिल।'),
          scene: picture(d => glyph(d, bicycle, { at: [160, 200], size: 80, standing: true })),
        },
        {
          question: bi('Who is the tiny one in the poem?', 'कविता में सबसे छोटा कौन है?'),
          options: words(['चींटी', 'हाथी', 'घोड़ा']),
          answer: 0,
          why: bi('The ant is tiny, yet she helps the elephant.', 'चींटी नन्ही है, फिर भी मदद करती है।'),
          scene: picture(d => animal(d, 'ant', { at: [160, 170], scale: 2 })),
        },
        { question: bi('What came in the way?', 'रास्ते में क्या आया?'), options: [bi('A steep climb', 'सीधी चढ़ाई'), bi('A river', 'नदी'), bi('A wall', 'दीवार')], answer: 0, why: bi('A steep road going up.', 'ऊपर जाती सीधी चढ़ाई।') },
        { question: bi('Who pushed the cycle?', 'साइकिल को धक्का किसने दिया?'), options: words(['हाथी ने', 'किसी ने नहीं', 'चींटी ने']), answer: 2, why: bi('The ant jumped off and pushed.', 'चींटी ने कूदकर धक्का दिया।') },
        {
          question: bi('Who carried whom over the river?', 'नदी किसने पार कराई?'),
          options: words(['कछुए ने', 'खरगोश ने', 'भेड़िये ने']),
          answer: 0,
          why: bi('The rabbit sat on the tortoise’s back.', 'खरगोश कछुए की पीठ पर बैठा।'),
          scene: picture(d => {
            glyph(d, tortoise, { at: [160, 190], size: 50, standing: true });
            glyph(d, rabbit, { at: [155, 138], size: 30, standing: true });
          }),
        },
        { question: bi('Narendra grew up to be…', 'नरेंद्र बड़े होकर कौन बने?'), options: [bi('Swami Vivekananda', 'स्वामी विवेकानंद'), bi('A farmer', 'किसान'), bi('A doctor', 'डॉक्टर')], answer: 0, why: bi('The story ends by telling us so.', 'कहानी के अंत में यही बताया है।') },
      ],
    },
    {
      id: 'c2-hindi-ch21-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The ant was riding the bicycle.', 'चींटी साइकिल चला रही थी।'), isTrue: false, why: bi('The elephant rode; the ant sat behind.', 'हाथी चला रहा था, चींटी पीछे बैठी थी।') },
        { statement: bi('The elephant panted on the climb.', 'चढ़ाई पर हाथी हाँफने लगा।'), isTrue: true, why: bi('The road went steeply up.', 'रास्ता सीधा ऊपर जाता था।') },
        { statement: bi('The ant was scared and ran away.', 'चींटी डरकर भाग गई।'), isTrue: false, why: bi('She stayed and pushed.', 'वह रुकी और धक्का दिया।') },
        { statement: bi('The rabbit and the tortoise are friends.', 'खरगोश और कछुआ दोस्त हैं।'), isTrue: true, why: bi('They help each other in the pictures.', 'चित्रों में वे एक-दूसरे की मदद करते हैं।') },
        { statement: bi('Narendra believed the monster story.', 'नरेंद्र ने दैत्य की बात मान ली।'), isTrue: false, why: bi('He thought for himself and climbed again.', 'उन्होंने खुद सोचा और फिर चढ़ गए।') },
      ],
    },
    {
      id: 'c2-hindi-ch21-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('The poem, in order', 'कविता, क्रम से'), items: words(POEM_EVENTS), why: bi('Ride, climb, stop, push.', 'सवारी, चढ़ाई, रुकना, धक्का।') },
        { prompt: bi('The picture story, in order', 'चित्र-कहानी, क्रम से'), items: words(PICTURE_STORY), why: bi('Walk, wolf, river, carrots.', 'सैर, भेड़िया, नदी, गाजर।') },
        {
          prompt: bi('Narendra’s story, in order', 'नरेंद्र की कहानी, क्रम से'),
          items: [bi('Swinging on the tree', 'पेड़ पर झूले'), bi('Grandpa stops him', 'दादाजी ने रोका'), bi('The monster story', 'दैत्य की बात'), bi('Climbs again', 'फिर चढ़ गए')],
          why: bi('He swung, was told a scary tale, then climbed again.', 'झूले, डरावनी बात सुनी, फिर चढ़ गए।'),
        },
        { prompt: bi('Make the word साइकिल.', 'शब्द बनाओ: साइकिल'), items: words(akshars('साइकिल')), why: bi('सा + इ + कि + ल = साइकिल.', 'सा + इ + कि + ल = साइकिल।') },
        { prompt: bi('Make the word चढ़ाई.', 'शब्द बनाओ: चढ़ाई'), items: words(akshars('चढ़ाई')), why: bi('च + ढ़ा + ई = चढ़ाई.', 'च + ढ़ा + ई = चढ़ाई।') },
      ],
    },
    {
      id: 'c2-hindi-ch21-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('चक्का'), right: bi('wheel', 'पहिया') },
            { left: hi('चढ़ाई'), right: bi('a road going up', 'ऊपर का रास्ता') },
            { left: hi('धक्का'), right: bi('a push', 'ढकेलना') },
            { left: hi('दद्दा'), right: bi('an elder', 'बड़े-बुज़ुर्ग') },
          ],
        },
        {
          prompt: bi('Who did what in the poem?', 'कविता में किसने क्या किया?'),
          pairs: [
            { left: hi('हाथी'), right: bi('pedalled', 'पैडल मारे') },
            { left: hi('चींटी'), right: bi('pushed', 'धक्का दिया') },
            { left: hi('साइकिल'), right: bi('slipped back', 'पीछे सरकी') },
          ],
        },
        {
          prompt: bi('Who did what in the pictures?', 'चित्रों में किसने क्या किया?'),
          pairs: [
            { left: hi('खरगोश'), right: bi('carried the tortoise', 'कछुए को उठाया') },
            { left: hi('कछुआ'), right: bi('swam across', 'नदी में तैरा') },
            { left: hi('भेड़िया'), right: bi('came to catch', 'पकड़ने आया') },
          ],
        },
        {
          prompt: bi('Same ending in writing', 'एक जैसा अंत'),
          pairs: [...SAME_ENDING, ['हाथी', 'साथी'] as const].map(([a, z]) => ({ left: hi(a), right: hi(z) })),
          why: bi('Look at the last akshar of each word.', 'हर शब्द का आखिरी अक्षर देखो।'),
        },
        {
          prompt: bi('Who in डरो मत?', 'डरो मत! में कौन?'),
          pairs: [
            { left: hi('दादाजी'), right: bi('told of a monster', 'दैत्य की बात कही') },
            { left: hi('नरेंद्र'), right: bi('was not afraid', 'नहीं डरे') },
            { left: hi('मित्र'), right: bi('got scared', 'डर गया') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch21-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('In the poem or in the pictures?', 'कविता में या चित्रों में?'), bins: [bi('Poem', 'कविता'), bi('Pictures', 'चित्र')], items: sorted([['हाथी', 0], ['खरगोश', 1], ['साइकिल', 0], ['कछुआ', 1], ['चींटी', 0], ['भेड़िया', 1]]) },
        { prompt: bi('Does it end in क्का?', 'क्या इसके अंत में क्का है?'), bins: [bi('Ends in क्का', 'क्का वाला'), bi('No', 'नहीं')], items: sorted([['चक्का', 0], ['दद्दा', 1], ['धक्का', 0], ['चींटी', 1], ['पक्का', 0]]) },
        { prompt: bi('Has wheels?', 'क्या इसमें पहिये हैं?'), bins: [bi('Wheels', 'पहिये हैं'), bi('No wheels', 'नहीं')], items: sorted([['साइकिल', 0], ['हाथी', 1], ['बस', 0], ['पेड़', 1], ['रेलगाड़ी', 0]]) },
        { prompt: bi('A person or an animal?', 'व्यक्ति या जानवर?'), bins: [bi('Person', 'व्यक्ति'), bi('Animal', 'जानवर')], items: sorted([['नरेंद्र', 0], ['चींटी', 1], ['दादाजी', 0], ['कछुआ', 1], ['खरगोश', 1]]) },
        { prompt: bi('In the story डरो मत?', 'क्या यह डरो मत! में है?'), bins: [bi('In डरो मत', 'डरो मत! में'), bi('Not there', 'नहीं')], items: sorted([['नरेंद्र', 0], ['हाथी', 1], ['चंपक का पेड़', 0], ['साइकिल', 1], ['दादाजी', 0]]) },
      ],
    },
    {
      id: 'c2-hindi-ch21-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the gap', 'खाली जगह भरो'),
      intro: bi('Choose what fits.', 'सही चुनो।'),
      rounds: [
        { sentence: bi('हाथी ___ चला रहा था।', 'हाथी ___ चला रहा था।'), options: words(['नाव', 'साइकिल', 'पतंग']), answer: 1, why: bi('He was riding a bicycle.', 'वह साइकिल चला रहा था।') },
        { sentence: bi('हाथी के पीछे ___ बैठी थी।', 'हाथी के पीछे ___ बैठी थी।'), options: words(['चींटी', 'बिल्ली', 'गाय']), answer: 0, why: bi('The ant sat behind.', 'पीछे चींटी बैठी थी।') },
        { sentence: bi('रास्ते में सीधी ___ आई।', 'रास्ते में सीधी ___ आई।'), options: words(['बारिश', 'नदी', 'चढ़ाई']), answer: 2, why: bi('The road went steeply up.', 'रास्ता ऊपर जाता था: चढ़ाई।') },
        { sentence: bi('चींटी ने साइकिल को ___ दिया।', 'चींटी ने साइकिल को ___ दिया।'), options: words(['धक्का', 'खाना']), answer: 0, why: bi('She pushed it.', 'उसने धक्का दिया।') },
        { sentence: bi('नरेंद्र को ___ का पेड़ पसंद था।', 'नरेंद्र को ___ का पेड़ पसंद था।'), options: words(['नीम', 'चंपक', 'आम']), answer: 1, why: bi('He loved the champak tree.', 'उन्हें चंपक का पेड़ भाता था।') },
      ],
    },
  ],
};
