/**
 * Chapter games for Class 4 Arts, chapter 9: Sing and Play (गाओ और बजाओ). Book: Bansuri, debu109.pdf / dhbu109.pdf.
 * Game ids start with `c4-arts-ch9-`. Test: __tests__/chapterGames/class4/arts/ch9.test.ts.
 * The games test the warm-ups (what the lips do and feel), the swaras as a staircase, Janti Varisai, sargam
 * pattern groups, pitch shown as fast or slow shaking, range, and the meaning of the song. Nothing asks the
 * learner to listen or to sing.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { label, nth, stairs, wave } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { BLANKS, groups, JANTI, LETTERS, PITCH_INSTRUMENTS, SAPTAK_SIZE, SINGERS, SONG, SWARAS, WARMUPS } from '@/lineart/lessons/class4/arts/ch9';
import type { Bi } from '@/lineart/scene';

const sw = (i: number): Bi => nth(SWARAS, i);
const higherSa = bi('Higher Sa', 'ऊँचा सां');
const UP3 = groups(3, 'up');
const DOWN3 = groups(3, 'down');
const g3 = (i: number): Bi => nth(UP3, i);
const d3 = (i: number): Bi => nth(DOWN3, i);

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 9,
  topicId: 'class4.arts.9',
  games: [
    {
      id: 'c4-arts-ch9-swara-quiz',
      kind: 'quiz',
      title: bi('Swara staircase quiz', 'स्वर-सीढ़ी प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which swara is hidden behind the question mark?', 'प्रश्न चिह्न के पीछे कौन-सा स्वर छिपा है?'),
          options: [sw(1), sw(2), sw(3)],
          answer: 1,
          why: bi('Count up from Sa: Sa, Ri, Ga. The third block is Ga.', 'सा से ऊपर गिनो: सा, रे, ग। तीसरा खंड ग है।'),
          scene: picture(d => stairs(d, SWARAS.map((s, i) => (i === 2 ? bi('?', '?') : s)), { shade: [2], base: 205, rise: 20, start: 0, every: 0.1 })),
        },
        {
          question: bi('Which swara comes just after Pa, going up?', 'ऊपर जाते समय प के ठीक बाद कौन-सा स्वर आता है?'),
          options: [sw(3), sw(5), sw(6)],
          answer: 1,
          why: bi('Going up: Ma, Pa, Dha. Dha comes after Pa.', 'ऊपर जाते समय: म, प, ध। प के बाद ध आता है।'),
        },
        {
          question: bi('How many blocks make one saptak, from the lower Sa to the higher Sa?', 'नीचे के सा से ऊपर के सां तक सप्तक में कितने खंड हैं?'),
          options: [same('7'), same(String(SAPTAK_SIZE)), same('5')],
          answer: 1,
          why: bi('Seven swaras and the higher Sa make 8 blocks.', 'सात स्वर और ऊँचा सां मिलकर 8 खंड बनाते हैं।'),
          scene: picture(d => stairs(d, SWARAS, { base: 205, rise: 20, start: 0, every: 0.1 })),
        },
        {
          question: bi('Which wave shows a high note?', 'कौन-सी लहर ऊँचा स्वर दिखाती है?'),
          options: [bi('Wave A: many small humps', 'लहर A: कई छोटी लहरें'), bi('Wave B: a few big humps', 'लहर B: कुछ बड़ी लहरें')],
          answer: 0,
          why: bi('A high note shakes the air fast, so its wave has many small humps.', 'ऊँचा स्वर हवा को तेज़ी से कंपाता है, इसलिए उसमें कई छोटी लहरें होती हैं।'),
          scene: picture(d => {
            label(d, [30, 74], 'A', { size: 18 });
            wave(d, 50, 290, 70, 10, 14, { at: 0 });
            label(d, [30, 170], 'B', { size: 18 });
            wave(d, 50, 290, 166, 3, 24, { at: 0.4, role: 'primary' });
          }),
        },
        {
          question: bi('In which warm-up do you blow air through loose lips?', 'किस अभ्यास में ढीले होंठों से हवा फूँकते हैं?'),
          options: [WARMUPS[0].name, WARMUPS[1].name, WARMUPS[2].name],
          answer: 1,
          why: bi('In a lip trill the loose lips flutter as the air goes through.', 'होंठ हिलाने में हवा निकलते समय ढीले होंठ काँपते हैं।'),
        },
        {
          question: bi('Which is the highest block of the staircase?', 'सीढ़ी का सबसे ऊँचा खंड कौन-सा है?'),
          options: [sw(1), higherSa, sw(4)],
          answer: 1,
          why: bi('The staircase ends with the higher Sa, after Ni.', 'सीढ़ी नि के बाद ऊँचे सां पर खत्म होती है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: sing and play', 'सही या गलत: गाओ और बजाओ'),
      rounds: [
        {
          statement: bi('When you hum, your closed lips buzz.', 'गुनगुनाते समय बंद होंठों में झनझनाहट होती है।'),
          isTrue: true,
          why: bi('Touch your lips while humming and you can feel the buzz.', 'गुनगुनाते समय होंठ छूओ, झनझनाहट महसूस होगी।'),
        },
        {
          statement: bi('A lip trill is done with the lips pressed tight and no air.', 'होंठ हिलाना होंठ कसकर दबाकर, बिना हवा के होता है।'),
          isTrue: false,
          why: bi('The lips stay loose and air is blown through them.', 'होंठ ढीले रहते हैं और उनमें से हवा फूँकी जाती है।'),
        },
        {
          statement: bi('In Janti Varisai, each swara comes two times.', 'जन्ति वरिसई में हर स्वर दो बार आता है।'),
          isTrue: true,
          why: bi('SS RR GG MM: every swara is doubled.', 'सासा रेरे गग मम: हर स्वर दोहराया जाता है।'),
        },
        {
          statement: bi('A high note shakes the air more slowly than a low note.', 'ऊँचा स्वर नीचे स्वर से धीरे हवा को कंपाता है।'),
          isTrue: false,
          why: bi('It is the other way: a high note shakes fast, a low note slowly.', 'उलटा है: ऊँचा स्वर तेज़ कंपता है, नीचा स्वर धीरे।'),
        },
        {
          statement: bi('Your range is the set of notes you can sing easily.', 'तुम जो स्वर आराम से गा सकते हो, वे तुम्हारी स्वर-सीमा हैं।'),
          isTrue: true,
          why: bi('It runs from your lowest easy note to your highest one.', 'यह तुम्हारे सबसे नीचे स्वर से सबसे ऊँचे स्वर तक होती है।'),
        },
        {
          statement: bi('Aadona Banni is a folk song in Tamil.', 'आदोना बन्नी तमिल भाषा का लोकगीत है।'),
          isTrue: false,
          why: bi('Aadona Banni is a folk song in Kannada.', 'आदोना बन्नी कन्नड़ भाषा का लोकगीत है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch9-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each warm-up to what the lips do.', 'हर अभ्यास को होंठों के काम से मिलाओ।'),
          pairs: WARMUPS.map(w => ({ left: w.name, right: w.how })),
          why: bi('Humming closes the lips, a lip trill loosens them, whistling makes them round.', 'गुनगुनाने में होंठ बंद, होंठ हिलाने में ढीले, सीटी में गोल होते हैं।'),
        },
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Saptak', 'सप्तक'), right: bi('Lower Sa to higher Sa', 'नीचे के सा से ऊपर के सां तक') },
            { left: bi('Range', 'स्वर-सीमा'), right: bi('Notes you sing easily', 'जो स्वर आराम से गा सको') },
            { left: bi('Janti Varisai', 'जन्ति वरिसई'), right: bi('Each swara twice', 'हर स्वर दो बार') },
            { left: bi('Tanpura', 'तानपूरा'), right: bi('Helps you match a note', 'स्वर मिलाने में मदद करता है') },
          ],
          why: bi('These are the words of the chapter.', 'ये इस अध्याय के शब्द हैं।'),
        },
        {
          prompt: bi('Match each swara to the next one going up.', 'हर स्वर को ऊपर जाते समय अगले स्वर से मिलाओ।'),
          pairs: [
            { left: sw(0), right: sw(1) },
            { left: sw(2), right: sw(3) },
            { left: sw(4), right: sw(5) },
            { left: sw(6), right: higherSa },
          ],
          why: bi('Going up: Sa Ri Ga Ma Pa Dha Ni, then the higher Sa.', 'ऊपर जाते समय: सा रे ग म प ध नि, फिर ऊँचा सां।'),
        },
        {
          prompt: bi('Match each swara to the next one coming down.', 'हर स्वर को नीचे आते समय अगले स्वर से मिलाओ।'),
          pairs: [
            { left: sw(6), right: sw(5) },
            { left: sw(3), right: sw(2) },
            { left: sw(1), right: bi('Lower Sa', 'नीचे का सा') },
            { left: sw(4), right: sw(3) },
          ],
          why: bi('Coming down: Ni Dha Pa Ma Ga Ri Sa.', 'नीचे आते समय: नि ध प म ग रे सा।'),
        },
        {
          prompt: bi('Match each group to the group that comes next.', 'हर समूह को उसके बाद आने वाले समूह से मिलाओ।'),
          pairs: [
            { left: g3(0), right: g3(1) },
            { left: g3(2), right: g3(3) },
            { left: g3(4), right: g3(5) },
          ],
          why: bi('Each group starts one swara higher than the one before.', 'हर समूह पिछले से एक स्वर ऊपर से शुरू होता है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch9-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the swaras in order, going up.', 'स्वरों को ऊपर जाने के क्रम में लगाओ।'),
          items: [sw(0), sw(1), sw(2), sw(3), sw(4)],
          why: bi('Sa Ri Ga Ma Pa: each one is a step higher.', 'सा रे ग म प: हर स्वर एक सीढ़ी ऊँचा है।'),
        },
        {
          prompt: bi('Put the swaras in order, coming down from Ni.', 'नि से नीचे आने के क्रम में स्वर लगाओ।'),
          items: [sw(6), sw(5), sw(4), sw(3), sw(2)],
          why: bi('Coming down: Ni Dha Pa Ma Ga.', 'नीचे आते समय: नि ध प म ग।'),
        },
        {
          prompt: bi('Put the groups of three in order, going up.', 'तीन स्वरों के समूहों को ऊपर जाने के क्रम में लगाओ।'),
          items: [g3(0), g3(1), g3(2), g3(3), g3(4)],
          why: bi('Each group moves up by one swara.', 'हर समूह एक स्वर ऊपर बढ़ता है।'),
        },
        {
          prompt: bi('Put the Janti Varisai blocks in order.', 'जन्ति वरिसई के खंडों को क्रम से लगाओ।'),
          items: JANTI.slice(0, 5),
          why: bi('SS RR GG MM PP: the swaras in order, each twice.', 'सासा रेरे गग मम पप: क्रम से स्वर, हर एक दो बार।'),
        },
        {
          prompt: bi('Put the steps for a singer in order.', 'गायक के काम क्रम से लगाओ।'),
          items: [bi('Warm up the voice', 'आवाज़ का अभ्यास करो'), bi('Match the note to the tanpura', 'तानपूरे से स्वर मिलाओ'), bi('Sing the song', 'गीत गाओ')],
          why: bi('First the warm-up, then matching the note, then the song.', 'पहले अभ्यास, फिर स्वर मिलाना, फिर गीत।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch9-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is the swara below Ma or above Ma?', 'स्वर म से नीचे है या म से ऊपर?'),
          bins: [bi('Below Ma', 'म से नीचे'), bi('Above Ma', 'म से ऊपर')],
          items: [
            { text: bi('Sa (lower)', 'सा (नीचे का)'), bin: 0 },
            { text: sw(1), bin: 0 },
            { text: sw(2), bin: 0 },
            { text: sw(4), bin: 1 },
            { text: sw(5), bin: 1 },
            { text: sw(6), bin: 1 },
          ],
          why: bi('Sa Ri Ga come before Ma; Pa Dha Ni come after it.', 'सा रे ग म से पहले आते हैं; प ध नि उसके बाद।'),
        },
        {
          prompt: bi('Is it a swara or an instrument?', 'यह स्वर है या वाद्ययंत्र?'),
          bins: [bi('Swara', 'स्वर'), bi('Instrument', 'वाद्ययंत्र')],
          items: [
            { text: sw(2), bin: 0 },
            { text: sw(4), bin: 0 },
            { text: sw(5), bin: 0 },
            ...PITCH_INSTRUMENTS.map(text => ({ text, bin: 1 })),
          ],
          why: bi('Ga, Pa and Dha are swaras; the others are instruments.', 'ग, प और ध स्वर हैं; बाकी वाद्ययंत्र हैं।'),
        },
        {
          prompt: bi('Is it a singer or an instrument that helps match a note?', 'यह गायक है या स्वर मिलाने वाला वाद्य?'),
          bins: [bi('Singer', 'गायक'), bi('Instrument', 'वाद्ययंत्र')],
          items: [...SINGERS.map(text => ({ text, bin: 0 })), ...PITCH_INSTRUMENTS.map(text => ({ text, bin: 1 }))],
          why: bi('The three singers are known for a wide range.', 'तीनों गायक बड़ी स्वर-सीमा के लिए जाने जाते हैं।'),
        },
        {
          prompt: bi('Is the group going up or coming down?', 'समूह ऊपर जा रहा है या नीचे आ रहा है?'),
          bins: [bi('Going up', 'ऊपर जाना'), bi('Coming down', 'नीचे आना')],
          items: [
            { text: g3(0), bin: 0 },
            { text: g3(2), bin: 0 },
            { text: g3(4), bin: 0 },
            { text: d3(1), bin: 1 },
            { text: d3(3), bin: 1 },
            { text: d3(5), bin: 1 },
          ],
          why: bi('Going up the letters rise (S R G); coming down they fall (N D P).', 'ऊपर जाते समय स्वर बढ़ते हैं (सा रे ग); नीचे आते समय घटते हैं (नि ध प)।'),
        },
        {
          prompt: bi('Is it Janti Varisai (each swara twice) or a plain row?', 'यह जन्ति वरिसई (हर स्वर दो बार) है या सादी पंक्ति?'),
          bins: [bi('Janti Varisai', 'जन्ति वरिसई'), bi('Plain row', 'सादी पंक्ति')],
          items: [
            { text: bi(`${nth(JANTI, 0).en} ${nth(JANTI, 1).en}`, `${nth(JANTI, 0).hi} ${nth(JANTI, 1).hi}`), bin: 0 },
            { text: bi(`${nth(JANTI, 2).en} ${nth(JANTI, 3).en}`, `${nth(JANTI, 2).hi} ${nth(JANTI, 3).hi}`), bin: 0 },
            { text: bi(`${nth(JANTI, 4).en} ${nth(JANTI, 5).en}`, `${nth(JANTI, 4).hi} ${nth(JANTI, 5).hi}`), bin: 0 },
            { text: bi(LETTERS.slice(0, 3).map(l => l.en).join(' '), LETTERS.slice(0, 3).map(l => l.hi).join(' ')), bin: 1 },
            { text: bi(LETTERS.slice(3, 6).map(l => l.en).join(' '), LETTERS.slice(3, 6).map(l => l.hi).join(' ')), bin: 1 },
          ],
          why: bi('In Janti Varisai each letter is doubled.', 'जन्ति वरिसई में हर अक्षर दो बार आता है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        ...BLANKS.slice(0, 3).map(b => ({
          sentence: bi(`Coming down, the missing swara in ${b.shown.en.replace(' _ ', ' ? ')} is ___.`, `नीचे आते समय ${b.shown.hi.replace(' _ ', ' ? ')} में छूटा स्वर ___ है।`),
          options: [b.missing, nth(LETTERS, (LETTERS.indexOf(b.missing) + 2) % 7), nth(LETTERS, (LETTERS.indexOf(b.missing) + 4) % 7)],
          answer: 0,
          why: bi(`Count down one step at a time: the middle one is ${b.missing.en}.`, `एक-एक सीढ़ी नीचे गिनो: बीच वाला स्वर ${b.missing.hi} है।`),
        })),
        {
          sentence: bi(`${g3(0).en}, ${g3(1).en}, ___, ${g3(3).en}`, `${g3(0).hi}, ${g3(1).hi}, ___, ${g3(3).hi}`),
          options: [g3(2), g3(4), d3(2)],
          answer: 0,
          why: bi('The groups climb one swara at a time: after RGM comes GMP.', 'समूह एक-एक स्वर चढ़ते हैं: रेगम के बाद गमप आता है।'),
        },
        {
          sentence: bi('Practice every day can make your ___ wider.', 'रोज़ अभ्यास से तुम्हारी ___ बढ़ सकती है।'),
          options: [bi('range', 'स्वर-सीमा'), bi('drum', 'ढोलक'), bi('song book', 'गीत की किताब')],
          answer: 0,
          why: bi('Warm-ups and practice help you sing more notes over time.', 'अभ्यास से समय के साथ तुम ज़्यादा स्वर गा पाते हो।'),
        },
        {
          sentence: bi(`${SONG.name.en} is a folk song in ___.`, `${SONG.name.hi} ___ भाषा का लोकगीत है।`),
          options: [SONG.language, bi('Tamil', 'तमिल'), bi('Punjabi', 'पंजाबी')],
          answer: 0,
          why: bi('Aadona Banni comes from Karnataka, where people speak Kannada.', 'आदोना बन्नी कर्नाटक का गीत है, जहाँ कन्नड़ बोली जाती है।'),
        },
      ],
    },
  ],
};
