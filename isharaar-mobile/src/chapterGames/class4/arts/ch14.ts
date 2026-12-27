/**
 * Chapter games for Class 4 Arts, chapter 14: My Body in Dance (मेरा शरीर और नृत्य). Book: Bansuri, debu114.pdf /
 * dhbu114.pdf. Game ids start with `c4-arts-ch14-`. Test: __tests__/chapterGames/class4/arts/ch14.test.ts.
 * The games test the Navratri dances, beat syllables counted by sight, the planting dance, head and neck
 * movements and the feelings they show, the animal dances of India and the animal hastas.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { face, hasta, HASTA, nth } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { ANIMAL_DANCES, BEATS_EACH, FOUR_BEATS, HASTAS, HEAD_MOVES, NAVRATRI, PLANTING, sylLine, THREE_BEATS, WORKSHEET } from '@/lineart/lessons/class4/arts/ch14';

const H = HEAD_MOVES;
const W = WORKSHEET;

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 14,
  topicId: 'class4.arts.14',
  games: [
    {
      id: 'c4-arts-ch14-quiz',
      kind: 'quiz',
      title: bi('Dance quiz', 'नृत्य प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose.', 'हर चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('This hand has fingers bent like claws. Which hasta is it?', 'इस हाथ की उँगलियाँ पंजों जैसी मुड़ी हैं। यह कौन-सा हस्त है?'),
          options: [nth(HASTAS, 5).name, nth(HASTAS, 2).name, nth(HASTAS, 3).name],
          answer: 0,
          why: bi('Vyaghra is the tiger hasta: claws.', 'व्याघ्र बाघ का हस्त है: पंजे।'),
          scene: picture(d => hasta(d, [160, 110], 36, HASTA.vyaghra.fingers, HASTA.vyaghra.thumb, { at: 0 })),
        },
        {
          question: bi('This hand has three fingers up and one tip touching the thumb. Which hasta?', 'इस हाथ की तीन उँगलियाँ ऊपर हैं, एक अँगूठे को छूती है। कौन-सा हस्त?'),
          options: [nth(HASTAS, 5).name, nth(HASTAS, 2).name, nth(HASTAS, 0).name],
          answer: 1,
          why: bi('Mayura, the peacock: the raised fingers are its crest.', 'मयूर, यानी मोर: उठी उँगलियाँ उसकी कलगी हैं।'),
          scene: picture(d => hasta(d, [160, 110], 36, HASTA.mayura.fingers, HASTA.mayura.thumb, { at: 0 })),
        },
        {
          question: bi('This face looks up in…', 'यह चेहरा ऊपर देख रहा है…'),
          options: [nth(H, 2).means, nth(H, 4).means, nth(H, 3).means],
          answer: 0,
          why: bi('Looking up shows wonder, like gazing at the sky.', 'ऊपर देखना आश्चर्य दिखाता है, जैसे आकाश को निहारना।'),
          scene: picture(d => face(d, [160, 120], 60, 'wonder', { at: 0 })),
        },
        {
          question: bi('Which Navratri dance is from Gujarat?', 'नवरात्रि का कौन-सा नृत्य गुजरात का है?'),
          options: NAVRATRI.map(n => n.name),
          answer: 0,
          why: bi('Garba is danced in a circle in Gujarat.', 'गरबा गुजरात में घेरे में किया जाता है।'),
        },
        {
          question: bi('Mayilattam is the dance of which animal?', 'मयिलाट्टम किस जानवर का नृत्य है?'),
          options: ANIMAL_DANCES.map(a => a.animal),
          answer: 1,
          why: bi('Mayilattam is the peacock dance.', 'मयिलाट्टम मोर नृत्य है।'),
        },
        {
          question: bi('How many beats are in ta ki ta?', 'ता की ता में कितनी मात्राएँ हैं?'),
          options: [same('2'), same('3'), same('4')],
          answer: 1,
          why: bi('Three syllables, one on each beat.', 'तीन वर्ण, हर मात्रा पर एक।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: my body in dance', 'सही या गलत: मेरा शरीर और नृत्य'),
      rounds: [
        {
          statement: bi('Many states dance during Navratri, each in its own way.', 'नवरात्रि में कई राज्य अपने-अपने ढंग से नृत्य करते हैं।'),
          isTrue: true,
          why: bi('Garba, Dhunuchi and Kolata are three examples.', 'गरबा, धुनुची और कोलाट तीन उदाहरण हैं।'),
        },
        {
          statement: bi('Dhunuchi dancers hold pairs of sticks.', 'धुनुची के नर्तक डंडियों के जोड़े पकड़ते हैं।'),
          isTrue: false,
          why: bi('They hold a pot of incense. Kolata uses sticks.', 'वे धूप का पात्र पकड़ते हैं। कोलाट में डंडियाँ होती हैं।'),
        },
        {
          statement: bi('Moving the head side to side says yes.', 'सिर दाएँ-बाएँ हिलाना हाँ कहता है।'),
          isTrue: false,
          why: bi('Side to side says no; a nod up and down says yes.', 'दाएँ-बाएँ नहीं कहता है; ऊपर-नीचे हिलाना हाँ।'),
        },
        {
          statement: bi('Everyday actions like cooking can become a dance.', 'खाना पकाने जैसे रोज़ के काम नृत्य बन सकते हैं।'),
          isTrue: true,
          why: bi('Add counts and gestures to the action and it is a dance.', 'काम में गिनती और मुद्राएँ जोड़ो, तो वह नृत्य है।'),
        },
        {
          statement: bi('Pulikkali dancers paint themselves as tigers.', 'पुलिकली के नर्तक खुद को बाघ की तरह रंगते हैं।'),
          isTrue: true,
          why: bi('Pulikkali is the tiger dance of Kerala.', 'पुलिकली केरल का बाघ नृत्य है।'),
        },
        {
          statement: bi('Hastas can only show people, never animals.', 'हस्त केवल लोग दिखाते हैं, जानवर कभी नहीं।'),
          isTrue: false,
          why: bi('Many hastas show animals: fish, eagle, snake, tiger.', 'कई हस्त जानवर दिखाते हैं: मछली, चील, साँप, बाघ।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch14-match',
      kind: 'match',
      title: bi('Match it up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each Navratri dance to its state.', 'नवरात्रि के हर नृत्य को उसके राज्य से मिलाओ।'),
          pairs: NAVRATRI.map(n => ({ left: n.name, right: n.state })),
        },
        {
          prompt: bi('Match each hasta to its animal.', 'हर हस्त को उसके जानवर से मिलाओ।'),
          pairs: [0, 2, 3, 5].map(i => ({ left: nth(HASTAS, i).name, right: nth(HASTAS, i).animal })),
        },
        {
          prompt: bi('Match each animal dance to its animal.', 'हर पशु नृत्य को उसके जानवर से मिलाओ।'),
          pairs: ANIMAL_DANCES.map(a => ({ left: a.name, right: a.animal })),
        },
        {
          prompt: bi('Match each head movement to what it says.', 'सिर की हर गति को उसके अर्थ से मिलाओ।'),
          pairs: H.map(h => ({ left: h.move, right: h.means })).slice(0, 4),
        },
        {
          prompt: bi('Match each moment of the story to its feeling.', 'कहानी के हर पल को उसके भाव से मिलाओ।'),
          pairs: [0, 2, 4, 5].map(i => ({ left: nth(W, i).moment, right: nth(W, i).feeling })),
        },
      ],
    },
    {
      id: 'c4-arts-ch14-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the planting dance in order.', 'पेड़ लगाने का नृत्य क्रम से लगाओ।'),
          items: PLANTING.map(p => p.action),
        },
        {
          prompt: bi('Put the syllables of ta ka dhi mi in order.', 'ता का धी मी के वर्ण क्रम से लगाओ।'),
          items: nth(FOUR_BEATS, 0).map(t => sylLine([t])),
        },
        {
          prompt: bi('Put the story of The Lion and the Hare in order.', '“शेर और खरगोश” की कहानी क्रम से लगाओ।'),
          items: [nth(W, 2).moment, nth(W, 4).moment, nth(W, 0).moment, nth(W, 5).moment],
        },
        {
          prompt: bi('Put the beat counts in order.', 'मात्राओं की गिनती क्रम से लगाओ।'),
          items: ['1', '2', '3', '4'].map(n => same(n)),
        },
        {
          prompt: bi('Put the steps of making a dance in order.', 'नृत्य बनाने के चरण क्रम से लगाओ।'),
          items: [bi('Pick an everyday action', 'रोज़ का एक काम चुनो'), bi('Act it out with your arms', 'बाँहों से करके दिखाओ'), bi('Add hand gestures', 'हाथ की मुद्राएँ जोड़ो'), bi('Count the beats as you move', 'चलते हुए मात्राएँ गिनो')],
        },
      ],
    },
    {
      id: 'c4-arts-ch14-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Three beats or four beats?', 'तीन मात्राएँ या चार?'),
          bins: [bi('Three beats', 'तीन मात्राएँ'), bi('Four beats', 'चार मात्राएँ')],
          items: [...THREE_BEATS.map(p => ({ text: sylLine(p), bin: 0 })), ...FOUR_BEATS.map(p => ({ text: sylLine(p), bin: 1 }))],
        },
        {
          prompt: bi('A Navratri dance or an animal dance?', 'नवरात्रि नृत्य या पशु नृत्य?'),
          bins: [bi('Navratri', 'नवरात्रि'), bi('Animal dance', 'पशु नृत्य')],
          items: [...NAVRATRI.map(n => ({ text: n.name, bin: 0 })), ...ANIMAL_DANCES.map(a => ({ text: a.name, bin: 1 }))],
        },
        {
          prompt: bi('Happy feeling or unhappy feeling?', 'अच्छा भाव या दुखी भाव?'),
          bins: [bi('Happy', 'अच्छा'), bi('Unhappy', 'दुखी')],
          items: [
            { text: bi('Wonder', 'आश्चर्य'), bin: 0 },
            { text: bi('Happiness', 'खुशी'), bin: 0 },
            { text: bi('Bravery', 'साहस'), bin: 0 },
            { text: bi('Sadness', 'उदासी'), bin: 1 },
            { text: bi('Anger', 'गुस्सा'), bin: 1 },
            { text: bi('Fear', 'डर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Ta or dhi in the planting dance?', 'पेड़ के नृत्य में ता या धी?'),
          bins: [same('ta'), same('dhi')],
          items: PLANTING.map(p => ({ text: p.action, bin: p.syllable === 'ta' ? 0 : 1 })),
        },
        {
          prompt: bi('Hand gesture or head movement?', 'हाथ की मुद्रा या सिर की गति?'),
          bins: [bi('Hand', 'हाथ'), bi('Head', 'सिर')],
          items: [
            { text: nth(HASTAS, 0).name, bin: 0 },
            { text: nth(HASTAS, 4).name, bin: 0 },
            { text: nth(HASTAS, 5).name, bin: 0 },
            { text: nth(H, 1).move, bin: 1 },
            { text: nth(H, 0).move, bin: 1 },
            { text: nth(H, 2).move, bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Kolata dancers hold pairs of ___.', 'कोलाट के नर्तक ___ के जोड़े पकड़ते हैं।'),
          options: [bi('sticks', 'डंडियों'), bi('pots', 'पात्रों'), bi('flowers', 'फूलों')],
          answer: 0,
          why: bi('Kolata is a stick dance of Karnataka.', 'कोलाट कर्नाटक का डंडी नृत्य है।'),
        },
        {
          sentence: bi('Each planting action takes ___ beats.', 'पेड़ लगाने का हर काम ___ मात्राओं का है।'),
          options: [same('2'), same('3'), same(String(BEATS_EACH))],
          answer: 2,
          why: bi('ta ta ta ta or dhi dhi dhi dhi: four beats.', 'ता ता ता ता या धी धी धी धी: चार मात्राएँ।'),
        },
        {
          sentence: bi('Nodding the head up and down says ___.', 'सिर ऊपर-नीचे हिलाना ___ कहता है।'),
          options: [nth(H, 1).means, nth(H, 0).means, nth(H, 2).means],
          answer: 0,
          why: bi('A nod means yes.', 'सिर हिलाने का अर्थ है हाँ।'),
        },
        {
          sentence: bi('Hand gestures in dance are called ___.', 'नृत्य की हाथ-मुद्राओं को ___ कहते हैं।'),
          options: [bi('hastas', 'हस्त'), bi('ragas', 'राग'), bi('talas', 'ताल')],
          answer: 0,
          why: bi('Hastas show animals, things and actions.', 'हस्त जानवर, चीज़ें और काम दिखाते हैं।'),
        },
        {
          sentence: bi('Purulia Chhau is from ___.', 'पुरुलिया छऊ ___ का है।'),
          options: [bi('West Bengal', 'पश्चिम बंगाल'), bi('Kerala', 'केरल'), bi('Gujarat', 'गुजरात')],
          answer: 0,
          why: bi('It comes from Purulia in West Bengal.', 'यह पश्चिम बंगाल के पुरुलिया से है।'),
        },
      ],
    },
  ],
};
