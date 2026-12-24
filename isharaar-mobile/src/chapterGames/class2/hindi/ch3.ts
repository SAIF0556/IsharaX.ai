/**
 * Chapter games for Class 2 Hindi, chapter 3: Mala’s Silver Anklet (माला की चाँदी की पायल). Book: Sarangi,
 * bhsr103.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains. No round depends on
 * hearing: the anklet’s bells are a fact of the story, asked about in words. Game ids start with `c2-hindi-ch3-`.
 * Test: __tests__/chapterGames/class2/hindi/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, person } from '@/lineart/gen/figures';
import { anklet, openBox } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, hi, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { GIFT, markFor, SCARED, WHY_OFF, WHY_OFF_ANSWER } from '@/lineart/lessons/class2/hindi/ch3';

const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');
const why = (i: number) => bi(nth(WHY_OFF, i).en, nth(WHY_OFF, i).hi);
/** A sentence with the end mark it needs, worked out from how it starts. */
const ended = (words: string) => hi(`${words}${markFor(words)}`);

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 3,
  topicId: 'class2.hindi.3',
  games: [
    {
      id: 'c2-hindi-ch3-story-quiz',
      kind: 'quiz',
      title: bi('माला की पायल: quiz', 'माला की पायल: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Whom does Mala scare first in the story?', 'कहानी में माला सबसे पहले किसे डराती है?'),
          options: [hi(SCARED[0].who), hi(SCARED[3].who), hi('गाय')],
          answer: 0,
          why: bi('First the cat, then Nani, her brother and the postman.', 'पहले बिल्ली, फिर नानी, छोटा भाई और डाकिया।'),
          scene: picture(d => {
            animal(d, 'cat', { at: [160, 196], scale: 1.4 });
          }),
        },
        {
          question: bi('What did Mother give Mala?', 'माँ ने माला को क्या दिया?'),
          options: [bi('A small box', 'एक छोटी-सी डिब्बी'), bi('A ball', 'एक गेंद')],
          answer: 0,
          why: bi('A small box with anklets inside.', 'एक छोटी-सी डिब्बी, जिसमें पायल थी।'),
          scene: picture(d => {
            glyph(d, openBox, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What were the anklets wrapped in?', 'पायल किसमें लिपटी थी?'),
          options: [hi(GIFT.paper), hi('लाल कपड़े'), hi('अखबार')],
          answer: 0,
          why: bi('In blue paper (नीला कागज़).', 'नीले कागज़ में।'),
        },
        {
          question: bi('What were the anklets made of?', 'पायल किसकी बनी थी?'),
          options: [hi(GIFT.metal), hi('सोना'), hi('लकड़ी')],
          answer: 0,
          why: bi('They were silver (चाँदी) anklets.', 'वह चाँदी की पायल थी।'),
          scene: picture(d => {
            glyph(d, anklet, { at: [160, 110], size: 80 });
          }),
        },
        {
          question: bi('Who ran outside when Mala came?', 'माला के आने पर कौन बाहर भाग गया?'),
          options: [hi(SCARED[2].who), hi(SCARED[1].who), hi(SCARED[3].who)],
          answer: 0,
          why: bi('Her little brother ran outside.', 'छोटा भाई बाहर भाग गया।'),
          scene: picture(d => {
            person(d, { at: [150, 196], pose: 'run', look: 'boy', height: 110 });
          }),
        },
        {
          question: bi('Why did Mala take off her anklets?', 'माला ने पायल क्यों उतार दी?'),
          options: [why(WHY_OFF_ANSWER), why(0), why(3)],
          answer: 0,
          why: bi('The bells told everyone she was coming.', 'घुँघरू से सबको उसके आने का पता चल जाता था।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Mala used to scare the postman.', 'माला डाकिए को डराती थी।'), isTrue: true, why: bi('She scared the postman too.', 'वह डाकिए को भी डराती थी।') },
        { statement: bi('Father gave Mala the anklets.', 'पिताजी ने माला को पायल दी।'), isTrue: false, why: bi('Mother gave them to her.', 'माँ ने पायल दी थी।') },
        { statement: bi('The anklets had tiny bells.', 'पायल में छोटे-छोटे घुँघरू थे।'), isTrue: true, why: bi('The bells moved at every step.', 'हर कदम पर घुँघरू हिलते थे।') },
        { statement: bi('With the anklets on, Mala scared everyone more.', 'पायल पहनकर माला सबको और ज़्यादा डराने लगी।'), isTrue: false, why: bi('Now she could not scare anyone.', 'अब वह किसी को डरा नहीं पाती थी।') },
        { statement: bi('At the end, Mala took the anklets off.', 'अंत में माला ने पायल उतार दी।'), isTrue: true, why: bi('So nobody would know she was coming.', 'ताकि किसी को उसके आने का पता न चले।') },
        { statement: bi('A question ends with ।', 'प्रश्न के अंत में । लगता है।'), isTrue: markFor('क्या यह प्रश्न है') === '।', why: bi('A question ends with ?.', 'प्रश्न के अंत में ? लगता है।') },
      ],
    },
    {
      id: 'c2-hindi-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('What did each one do when Mala came?', 'माला के आने पर किसने क्या किया?'), pairs: SCARED.map(s => ({ left: hi(s.who), right: bi(s.then.en, s.then.hi) })) },
        { prompt: bi('What did Mala say to whom?', 'माला ने किसे क्या कहकर डराया?'), pairs: SCARED.map(s => ({ left: hi(s.says), right: hi(s.who) })) },
        {
          prompt: bi('Match the word with what it is.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('डिब्बी'), right: bi('A small box', 'छोटा डिब्बा') },
            { left: hi('पायल'), right: bi('Worn on the ankle', 'पैर में पहनते हैं') },
            { left: hi('घुँघरू'), right: bi('Tiny bells', 'छोटी-छोटी घंटियाँ') },
            { left: hi('डाकिया'), right: bi('Brings letters', 'चिट्ठी लाता है') },
          ],
        },
        { prompt: bi('Join the akshar.', 'अक्षर जोड़ो।'), pairs: ['माला', 'चाँदी', 'पायल'].map(w => ({ left: hi(join(w)), right: hi(w) })) },
        {
          prompt: bi('Join the two halves of the sentence.', 'वाक्य के दोनों भाग मिलाओ।'),
          pairs: [
            { left: hi('माँ ने माला को'), right: hi('डिब्बी दी।') },
            { left: hi('माला पायल पहनकर'), right: hi('घर में घूमी।') },
            { left: hi('अब माला किसी को'), right: hi('डरा नहीं पाती।') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Whom did Mala scare? Put them in story order.', 'माला ने किसे डराया? कहानी के क्रम में लगाओ।'), items: SCARED.map(s => hi(s.who)) },
        {
          prompt: bi('What happened? Put it in order.', 'क्या हुआ? क्रम से लगाओ।'),
          items: [bi('Mala scares everyone', 'माला सबको डराती'), bi('Mother gives a box', 'माँ डिब्बी देती है'), bi('Mala wears anklets', 'माला पायल पहनती है'), bi('She takes them off', 'वह पायल उतारती है')],
        },
        { prompt: bi('Put the parts in order to make डाकिया.', 'डाकिया बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('डाकिया'), why: bi(`${join('डाकिया')} = डाकिया.`, `${join('डाकिया')} = डाकिया।`) },
        { prompt: bi('Put the parts in order to make घुँघरू.', 'घुँघरू बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('घुँघरू'), why: bi(`${join('घुँघरू')} = घुँघरू.`, `${join('घुँघरू')} = घुँघरू।`) },
        { prompt: bi('Put the parts in order to make पायल.', 'पायल बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('पायल'), why: bi(`${join('पायल')} = पायल.`, `${join('पायल')} = पायल।`) },
      ],
    },
    {
      id: 'c2-hindi-ch3-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Does it tell or ask?', 'वाक्य बताता है या पूछता है?'),
          bins: [bi('Tells (।)', 'बताता है (।)'), bi('Asks (?)', 'पूछता है (?)')],
          items: ['माला पायल पहनती है', 'क्या माला डराती है', 'नानी पलट गईं', 'क्या बिल्ली कूद गई'].map(w => ({ text: ended(w), bin: markFor(w) === '।' ? 0 : 1 })),
        },
        {
          prompt: bi('Does it tell or ask?', 'वाक्य बताता है या पूछता है?'),
          bins: [bi('Tells (।)', 'बताता है (।)'), bi('Asks (?)', 'पूछता है (?)')],
          items: ['माँ ने डिब्बी दी', 'क्या पायल चाँदी की है', 'डाकिया निकल गया', 'क्या भाई भाग गया', 'क्या माँ घर पर है'].map(w => ({ text: ended(w), bin: markFor(w) === '।' ? 0 : 1 })),
        },
        {
          prompt: bi('Before the anklets, or after?', 'पायल से पहले या पायल के बाद?'),
          bins: [bi('Before', 'पहले'), bi('After', 'बाद में')],
          items: [
            { text: bi('The cat gets scared', 'बिल्ली डर जाती'), bin: 0 },
            { text: bi('Nani gets scared', 'नानी डर जातीं'), bin: 0 },
            { text: bi('The cat jumps away', 'बिल्ली कूद जाती'), bin: 1 },
            { text: bi('Nobody gets scared', 'कोई नहीं डरता'), bin: 1 },
          ],
        },
        {
          prompt: bi('In the story or not?', 'कहानी में है या नहीं?'),
          bins: [bi('In the story', 'कहानी में'), bi('Not in it', 'कहानी में नहीं')],
          items: [
            { text: hi('डाकिया'), bin: 0 },
            { text: hi('नानी'), bin: 0 },
            { text: hi('पायल'), bin: 0 },
            { text: hi('बिल्ली'), bin: 0 },
            { text: hi('बंदर'), bin: 1 },
            { text: hi('दादा'), bin: 1 },
          ],
        },
        {
          prompt: bi('A person, or a thing?', 'व्यक्ति या वस्तु?'),
          bins: [bi('Person', 'व्यक्ति'), bi('Thing', 'वस्तु')],
          items: [
            { text: hi('नानी'), bin: 0 },
            { text: hi('डाकिया'), bin: 0 },
            { text: hi('माँ'), bin: 0 },
            { text: hi('डिब्बी'), bin: 1 },
            { text: hi('पायल'), bin: 1 },
            { text: hi('कागज़'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('क्या माला को नई पायल मिली ___'), options: [hi('?'), hi('।')], answer: 0, why: bi('It asks something, so it ends with ?.', 'यह प्रश्न है, इसलिए ? लगेगा।') },
        { sentence: hi('माला ने पायल उतार दी ___'), options: [hi('।'), hi('?')], answer: 0, why: bi('It tells something, so it ends with ।.', 'यह कुछ बताता है, इसलिए । लगेगा।') },
        { sentence: bi('Mother gave Mala a small ___.', 'माँ ने माला को एक छोटी-सी ___ दी।'), options: [hi(GIFT.box), hi('गेंद')], answer: 0, why: bi('A small box (डिब्बी).', 'एक छोटी-सी डिब्बी।') },
        { sentence: bi('The anklets were made of ___.', 'पायल ___ की थी।'), options: [hi(GIFT.metal), hi('सोने'), hi('काँच')], answer: 0, why: bi('Silver anklets.', 'चाँदी की पायल।') },
        { sentence: bi(`When Mala came, ${SCARED[0].en} ___.`, `माला के आने से पहले बिल्ली ___।`), options: [hi(SCARED[0].then.hi), hi('सो गई')], answer: 0, why: bi('The cat jumped away first.', 'बिल्ली पहले ही कूद गई।') },
      ],
    },
  ],
};
