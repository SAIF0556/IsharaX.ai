/**
 * Chapter games for Class 2 Hindi, chapter 2: Home (घर). Book: Sarangi, bhsr102.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch2-`. Test: __tests__/chapterGames/class2/hindi/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, person, thing } from '@/lineart/gen/figures';
import { akshars, hi } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { POEM, relativeOf, RELATIVES } from '@/lineart/lessons/class2/hindi/ch2';

const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');
const bySide = (words: ReadonlyArray<readonly [string, 0 | 1]>) => words.map(([w, bin]) => ({ text: hi(w), bin }));

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 2,
  topicId: 'class2.hindi.2',
  games: [
    {
      id: 'c2-hindi-ch2-poem-quiz',
      kind: 'quiz',
      title: bi('घर: quiz', 'घर: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Whom does the child ask about home?', 'बच्चा घर के बारे में किससे पूछता है?'),
          options: [hi(POEM.asks), hi('दादी'), hi('दोस्त')],
          answer: 0,
          why: bi('The child asks Papa.', 'बच्चा पापा से पूछता है।'),
          scene: picture(d => {
            person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 130 });
            person(d, { at: [190, 196], pose: 'say', look: 'boy', height: 90, facing: 'left' });
          }),
        },
        {
          question: bi('Home is like whose lap, says the poem?', 'कविता में घर किसकी गोदी जैसा है?'),
          options: [hi('माँ'), hi('दादा'), hi('बहन')],
          answer: 0,
          why: bi('Home is like Mother’s lap.', 'घर माँ की गोदी जैसा है।'),
          scene: picture(d => {
            front(d, { at: [160, 196], pose: 'sitCrossed', look: 'woman', height: 130 });
            front(d, { at: [160, 184], pose: 'sitCrossed', look: 'girl', height: 52 });
          }),
        },
        {
          question: bi('What do we do outside, but still not forget home?', 'हम बाहर क्या करते हैं, फिर भी घर नहीं भूलते?'),
          options: [bi('Roam and play', 'घूमना और खेलना'), bi('Sleep', 'सोना')],
          answer: 0,
          why: bi('We roam and play, but never forget home.', 'हम घूमते-खेलते हैं, पर घर नहीं भूलते।'),
        },
        {
          question: bi('When does home “open up” for us?', 'घर हमारे लिए कब बिछ-बिछ जाता है?'),
          options: [bi('When we come back tired', 'जब हम थककर लौटते हैं'), bi('When we go to school', 'जब हम स्कूल जाते हैं')],
          answer: 0,
          why: bi('When we come back tired, home welcomes us.', 'थककर लौटने पर घर हमें अपना लेता है।'),
        },
        {
          question: bi('What does home give us after food and rest?', 'खिला-पिलाकर, आराम देकर घर और क्या देता है?'),
          options: [hi('नई ताज़गी'), hi('नई किताब'), hi('नया खेल')],
          answer: 0,
          why: bi('Home gives us new freshness (नई ताज़गी).', 'घर हमें नई ताज़गी देता है।'),
          scene: picture(d => {
            thing(d, 'bed', { at: [160, 196], size: 70 });
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child asks Papa about home.', 'बच्चा पापा से घर के बारे में पूछता है।'), isTrue: true, why: bi('The poem begins with “पापा”.', 'कविता “पापा” से शुरू होती है।') },
        { statement: bi('We forget home when we play.', 'खेलते समय हम घर भूल जाते हैं।'), isTrue: false, why: bi('We play, but never forget home.', 'हम खेलते हैं, पर घर नहीं भूलते।') },
        { statement: bi('Home is like Mother’s lap.', 'घर माँ की गोदी जैसा है।'), isTrue: true, why: bi('The poem says so.', 'कविता यही कहती है।') },
        { statement: bi('Home makes us more tired.', 'घर हमें और थका देता है।'), isTrue: false, why: bi('Home gives rest and freshness.', 'घर आराम और ताज़गी देता है।') },
        { statement: bi(`Mother’s brother is ${RELATIVES[1].name}.`, `माँ के भाई ${RELATIVES[1].name} हैं।`), isTrue: relativeOf('mother', 'adult') === RELATIVES[1].name, why: bi(`Mother’s brother is ${RELATIVES[1].name}.`, `माँ के भाई ${RELATIVES[1].name} कहलाते हैं।`) },
        { statement: bi(`Father’s sister is ${RELATIVES[0].name}.`, `पिताजी की बहन ${RELATIVES[0].name} हैं।`), isTrue: relativeOf('father', 'woman') === RELATIVES[0].name, why: bi(`Father’s sister is ${RELATIVES[2].name}; ${RELATIVES[0].name} is Mother’s.`, `पिताजी की बहन ${RELATIVES[2].name} हैं; ${RELATIVES[0].name} माँ की बहन।`) },
      ],
    },
    {
      id: 'c2-hindi-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Who is who? Match.', 'कौन क्या कहलाता है? मिलाओ।'), pairs: RELATIVES.map(r => ({ left: bi(r.who.en, r.who.hi), right: hi(r.name) })) },
        {
          prompt: bi('Match the man and the woman.', 'जोड़ी मिलाओ।'),
          pairs: [
            { left: hi('मामा'), right: hi('मामी') },
            { left: hi('चाचा'), right: hi('चाची') },
            { left: hi('नाना'), right: hi('नानी') },
            { left: hi('दादा'), right: hi('दादी') },
          ],
        },
        {
          prompt: bi('Join the two halves of the pair.', 'जोड़ी के दोनों शब्द मिलाओ।'),
          pairs: [
            { left: hi('घूम'), right: hi('घाम') },
            { left: hi('खेल'), right: hi('खाल') },
            { left: hi('खिला'), right: hi('पिला') },
          ],
        },
        {
          prompt: bi('What does it mean?', 'इसका क्या अर्थ है?'),
          pairs: [
            { left: hi('गोदी'), right: bi('A lap', 'बैठने की गोद') },
            { left: hi('थककर'), right: bi('Being tired', 'थक जाने पर') },
            { left: hi('ताज़गी'), right: bi('Feeling fresh', 'तरोताज़ा होना') },
          ],
        },
        {
          prompt: bi('Where in the home do we do this?', 'घर में यह काम कहाँ होता है?'),
          pairs: [
            { left: bi('We sleep', 'हम सोते हैं'), right: hi('बिस्तर') },
            { left: bi('Food is cooked', 'खाना बनता है'), right: hi('रसोई') },
            { left: bi('We bathe', 'हम नहाते हैं'), right: hi('स्नानघर') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch2-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Mother’s side or Father’s side?', 'माँ की ओर से या पिताजी की ओर से?'),
          bins: [bi('Mother’s side', 'माँ की ओर'), bi('Father’s side', 'पिताजी की ओर')],
          items: RELATIVES.map(r => ({ text: hi(r.name), bin: r.side === 'mother' ? 0 : 1 })),
        },
        {
          prompt: bi('Mother’s side or Father’s side?', 'माँ की ओर से या पिताजी की ओर से?'),
          bins: [bi('Mother’s side', 'माँ की ओर'), bi('Father’s side', 'पिताजी की ओर')],
          items: bySide([['नाना', 0], ['नानी', 0], ['मामी', 0], ['दादा', 1], ['दादी', 1], ['चाची', 1]]),
        },
        {
          prompt: bi('A man or a woman?', 'पुरुष या महिला?'),
          bins: [bi('Man', 'पुरुष'), bi('Woman', 'महिला')],
          items: bySide([['मामा', 0], ['चाचा', 0], ['नाना', 0], ['मौसी', 1], ['बुआ', 1], ['नानी', 1]]),
        },
        {
          prompt: bi('Do we do it outside, or does home give it?', 'बाहर करते हैं या घर देता है?'),
          bins: [bi('Outside', 'बाहर'), bi('Home gives it', 'घर देता है')],
          items: [
            { text: bi('Roam', 'घूमना'), bin: 0 },
            { text: bi('Play', 'खेलना'), bin: 0 },
            { text: bi('Food', 'खाना'), bin: 1 },
            { text: bi('Rest', 'आराम'), bin: 1 },
            { text: bi('Freshness', 'ताज़गी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Same word twice, or a changed word?', 'एक जैसे शब्द या बदला हुआ शब्द?'),
          bins: [bi('Same twice', 'एक जैसे'), bi('Changed', 'बदला हुआ')],
          items: bySide([['प्यारा-प्यारा', 0], ['सुंदर-सुंदर', 0], ['बिछ-बिछ', 0], ['घूम-घाम', 1], ['खेल-खाल', 1], ['खिला-पिला', 1]]),
        },
      ],
    },
    {
      id: 'c2-hindi-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Home is like Mother’s ___.', 'है माँ की ___-सा घर।'), options: [hi('गोदी'), hi('रसोई'), hi('चप्पल')], answer: 0, why: bi('Like Mother’s lap (गोदी).', 'माँ की गोदी जैसा।') },
        { sentence: bi('___, when we come back.', '___ जब वापस आते हैं।'), options: [hi('थककर'), hi('हँसकर')], answer: 0, why: bi('We come back tired (थककर).', 'हम थककर वापस आते हैं।') },
        { sentence: hi('घूम-घाम लें, ___-खाल लें।'), options: [hi('खेल'), hi('घर'), hi('माँ')], answer: 0, why: bi('खेल-खाल: play.', 'खेल-खाल, यानी खेलना।') },
        { sentence: bi('Home gives new ___.', 'नई ___ देता घर।'), options: [hi('ताज़गी'), hi('किताब')], answer: 0, why: bi('Home makes us fresh again.', 'घर हमें नई ताज़गी देता है।') },
        { sentence: bi('Mother’s sister is ___.', 'माँ की बहन ___ हैं।'), options: [hi(RELATIVES[0].name), hi(RELATIVES[2].name), hi('चाची')], answer: 0, why: bi(`Mother’s sister is ${RELATIVES[0].name}.`, `माँ की बहन ${RELATIVES[0].name} हैं।`) },
      ],
    },
    {
      id: 'c2-hindi-ch2-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('A day: put it in order.', 'एक दिन: क्रम से लगाओ।'),
          items: [bi('Play outside', 'बाहर खेले'), bi('Feel tired', 'थक गए'), bi('Come home', 'घर लौटे'), bi('Eat and rest', 'खाया, आराम किया')],
        },
        { prompt: bi('From oldest to youngest.', 'सबसे बड़े से सबसे छोटे तक।'), items: [hi('दादा'), hi('पापा'), bi('Me', 'मैं')], why: bi('Dada is Papa’s father. I am Papa’s child.', 'दादा पापा के पिता हैं। मैं पापा का बच्चा हूँ।') },
        { prompt: bi('Put the parts in order to make ताज़गी.', 'ताज़गी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('ताज़गी'), why: bi(`${join('ताज़गी')} = ताज़गी.`, `${join('ताज़गी')} = ताज़गी।`) },
        { prompt: bi('Put the parts in order to make सुंदर.', 'सुंदर बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('सुंदर'), why: bi(`${join('सुंदर')} = सुंदर.`, `${join('सुंदर')} = सुंदर।`) },
        { prompt: bi('Put the parts in order to make आराम.', 'आराम बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('आराम'), why: bi(`${join('आराम')} = आराम.`, `${join('आराम')} = आराम।`) },
      ],
    },
  ],
};
