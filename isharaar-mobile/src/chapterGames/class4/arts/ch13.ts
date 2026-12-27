/**
 * Chapter games for Class 4 Arts, chapter 13: Sounds and Instruments (ध्वनियाँ और वाद्ययंत्र). Book: Bansuri,
 * debu113.pdf / dhbu113.pdf. Game ids start with `c4-arts-ch13-`. Test: __tests__/chapterGames/class4/arts/ch13.test.ts.
 * The games test body percussion, the action song (with hands-up waving for "hurray"), the Superheroes song's
 * deeds and rhythm, sound as vibration, the four families of instruments and the stick harmonica. Instruments
 * are known by look and by the part that vibrates; nothing asks the learner to listen.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { DHOL, KHARTAL, SHEHNAI, VIOLIN } from '@/lineart/gen/arts/ch6to10-music';
import { glyph, thing } from '@/lineart/gen/figures';
import { nth, shake } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { ACTIONS, BODY, DEEDS, FAMILIES, HARMONICA_KIT, MORE, NATYA_SHASTRA, PERCUSSION, SOLID, STRING, SUPER_RHYTHM, WIND } from '@/lineart/lessons/class4/arts/ch13';
import type { Bi } from '@/lineart/scene';

const fam = (i: number): Bi => nth(FAMILIES, i).name;
const ALL4 = [fam(STRING), fam(WIND), fam(PERCUSSION), fam(SOLID)];

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 13,
  topicId: 'class4.arts.13',
  games: [
    {
      id: 'c4-arts-ch13-quiz',
      kind: 'quiz',
      title: bi('Instrument family quiz', 'वाद्य परिवार प्रश्नोत्तरी'),
      intro: bi('Look at each instrument and choose its family.', 'हर वाद्य देखो और उसका परिवार चुनो।'),
      rounds: [
        {
          question: bi('Which family is this violin in?', 'यह वायलिन किस परिवार का है?'),
          options: ALL4,
          answer: STRING,
          why: bi('Its strings vibrate.', 'इसके तार काँपते हैं।'),
          scene: picture(d => glyph(d, VIOLIN, { at: [160, 120], size: 80, start: 0 })),
        },
        {
          question: bi('Which family is this shehnai in?', 'यह शहनाई किस परिवार की है?'),
          options: ALL4,
          answer: WIND,
          why: bi('You blow into it; the air inside vibrates.', 'इसमें फूँकते हैं; अंदर की हवा काँपती है।'),
          scene: picture(d => glyph(d, SHEHNAI, { at: [160, 120], size: 80, start: 0 })),
        },
        {
          question: bi('Which family is this dhol in?', 'यह ढोल किस परिवार का है?'),
          options: ALL4,
          answer: PERCUSSION,
          why: bi('Its stretched skin vibrates when struck.', 'पीटने पर इसकी तनी खाल काँपती है।'),
          scene: picture(d => glyph(d, DHOL, { at: [160, 120], size: 80, start: 0 })),
        },
        {
          question: bi('Which family is this khartal in?', 'यह खड़ताल किस परिवार का है?'),
          options: ALL4,
          answer: SOLID,
          why: bi('The wooden pieces themselves vibrate.', 'लकड़ी के टुकड़े खुद काँपते हैं।'),
          scene: picture(d => glyph(d, KHARTAL, { at: [160, 120], size: 80, start: 0 })),
        },
        {
          question: bi('What makes every sound?', 'हर ध्वनि किससे बनती है?'),
          options: [bi('Vibration', 'कंपन'), bi('Light', 'रोशनी'), bi('Colour', 'रंग')],
          answer: 0,
          why: bi('A vibrating object makes sound waves.', 'काँपती वस्तु ध्वनि की लहरें बनाती है।'),
          scene: picture(d => {
            thing(d, 'tabla', { at: [160, 120], size: 50, start: 0 });
            shake(d, [160, 120], 64, { at: 0.3 });
          }),
        },
        {
          question: bi('Who first wrote about the four families of instruments?', 'वाद्यों के चार परिवारों के बारे में सबसे पहले किसने लिखा?'),
          options: [NATYA_SHASTRA.author, bi('Purandara Dasa', 'पुरंदर दास'), bi('Bankim Chandra', 'बंकिम चंद्र')],
          answer: 0,
          why: bi('Bharata Muni, in the Natya Shastra, about 2500 years ago.', 'भरत मुनि ने, नाट्यशास्त्र में, लगभग 2500 वर्ष पहले।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: sounds and instruments', 'सही या गलत: ध्वनियाँ और वाद्य'),
      rounds: [
        {
          statement: bi('All sound comes from vibration.', 'हर ध्वनि कंपन से आती है।'),
          isTrue: true,
          why: bi('Something must shake to make a sound.', 'ध्वनि बनाने के लिए कुछ काँपना चाहिए।'),
        },
        {
          statement: bi('In a tabla, the air inside a tube vibrates.', 'तबले में नली के अंदर की हवा काँपती है।'),
          isTrue: false,
          why: bi('In a tabla, the stretched skin vibrates. Air in a tube is a wind instrument.', 'तबले में तनी खाल काँपती है। नली की हवा सुषिर वाद्य में।'),
        },
        {
          statement: bi('The four families of instruments were first written about in India.', 'वाद्यों के चार परिवार पहली बार भारत में लिखे गए।'),
          isTrue: true,
          why: bi('Bharata Muni described them in the Natya Shastra.', 'भरत मुनि ने नाट्यशास्त्र में इनका वर्णन किया।'),
        },
        {
          statement: bi('The manjira is a string instrument.', 'मंजीरा तार वाद्य है।'),
          isTrue: false,
          why: bi('The manjira is a solid (ghana) instrument.', 'मंजीरा घन वाद्य है।'),
        },
        {
          statement: bi('In the stick harmonica, the paper strip vibrates.', 'डंडी के हारमोनिका में कागज़ की पट्टी काँपती है।'),
          isTrue: true,
          why: bi('Air through the gap makes the strip buzz.', 'बीच से जाती हवा पट्टी को कँपाती है।'),
        },
        {
          statement: bi('You need a cape to be a superhero, says the song.', 'गीत कहता है कि सुपरहीरो बनने के लिए केप ज़रूरी है।'),
          isTrue: false,
          why: bi('The song says everyday good deeds make you a hero, no cape needed.', 'गीत कहता है कि रोज़ के अच्छे काम तुम्हें हीरो बनाते हैं, केप नहीं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch13-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each family to the part that vibrates.', 'हर परिवार को काँपने वाले हिस्से से मिलाओ।'),
          pairs: FAMILIES.map(f => ({ left: f.name, right: f.part })),
        },
        {
          prompt: bi('Match each family to its Sanskrit name.', 'हर परिवार को उसके संस्कृत नाम से मिलाओ।'),
          pairs: [
            { left: bi('String', 'तार'), right: nth(FAMILIES, STRING).sanskrit },
            { left: bi('Wind', 'हवा'), right: nth(FAMILIES, WIND).sanskrit },
            { left: bi('Percussion', 'खाल'), right: nth(FAMILIES, PERCUSSION).sanskrit },
            { left: bi('Solid', 'ठोस'), right: nth(FAMILIES, SOLID).sanskrit },
          ],
        },
        {
          prompt: bi('Match each family to an example.', 'हर परिवार को एक उदाहरण से मिलाओ।'),
          pairs: FAMILIES.map(f => ({ left: f.name, right: f.example })),
        },
        {
          prompt: bi('Match each instrument to its family.', 'हर वाद्य को उसके परिवार से मिलाओ।'),
          pairs: MORE.filter(m => m.name.en !== 'Sitar').map(m => ({ left: m.name, right: fam(m.family) })),
        },
        {
          prompt: bi('Match each action to the body part.', 'हर क्रिया को शरीर के अंग से मिलाओ।'),
          pairs: [
            { left: nth(BODY, 0), right: bi('Both palms', 'दोनों हथेलियाँ') },
            { left: nth(BODY, 1), right: bi('Thumb and finger', 'अँगूठा और उँगली') },
            { left: nth(BODY, 2), right: bi('A foot', 'एक पैर') },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch13-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the action song’s verses in order.', 'क्रिया-गीत की पंक्तियाँ क्रम से लगाओ।'),
          items: [...ACTIONS],
        },
        {
          prompt: bi('Put the rhythm syllables in order.', 'लय के वर्ण क्रम से लगाओ।'),
          items: SUPER_RHYTHM.map(s => same(s)),
        },
        {
          prompt: bi('Put the harmonica steps in order.', 'हारमोनिका बनाने के चरण क्रम से लगाओ।'),
          items: [bi('Paper strip between the sticks', 'डंडियों के बीच कागज़'), bi('Band one end', 'एक सिरे पर बैंड'), bi('Add the toothpick halves', 'टूथपिक के आधे टुकड़े लगाओ'), bi('Band the other end', 'दूसरे सिरे पर बैंड'), bi('Blow and feel it buzz', 'फूँको और झनझनाहट महसूस करो')],
        },
        {
          prompt: bi('Put the path of a sound in order.', 'ध्वनि का रास्ता क्रम से लगाओ।'),
          items: [bi('Something vibrates', 'कुछ काँपता है'), bi('It makes waves', 'लहरें बनती हैं'), bi('The waves travel through air', 'लहरें हवा में चलती हैं')],
        },
        {
          prompt: bi('Put the families in the book’s order.', 'परिवारों को किताब के क्रम में लगाओ।'),
          items: ALL4,
        },
      ],
    },
    {
      id: 'c4-arts-ch13-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('String or wind?', 'तार वाद्य या फूँक वाद्य?'),
          bins: [fam(STRING), fam(WIND)],
          items: [
            { text: bi('Veena', 'वीणा'), bin: 0 },
            { text: bi('Violin', 'वायलिन'), bin: 0 },
            { text: bi('Sitar', 'सितार'), bin: 0 },
            { text: bi('Bansuri', 'बाँसुरी'), bin: 1 },
            { text: bi('Shehnai', 'शहनाई'), bin: 1 },
          ],
        },
        {
          prompt: bi('Percussion or solid?', 'खाल वाद्य या ठोस वाद्य?'),
          bins: [fam(PERCUSSION), fam(SOLID)],
          items: [
            { text: bi('Tabla', 'तबला'), bin: 0 },
            { text: bi('Dhol', 'ढोल'), bin: 0 },
            { text: bi('Manjira', 'मंजीरा'), bin: 1 },
            { text: bi('Khartal', 'खड़ताल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a hero deed from the song?', 'क्या यह गीत का हीरो वाला काम है?'),
          bins: [bi('Hero deed', 'हीरो का काम'), bi('Not in the song', 'गीत में नहीं')],
          items: [
            ...DEEDS.map(dd => ({ text: dd, bin: 0 })),
            { text: bi('Wearing a cape', 'केप पहनना'), bin: 1 },
            { text: bi('Flying away', 'उड़ जाना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Do you need it for the stick harmonica?', 'क्या डंडी के हारमोनिका के लिए यह चाहिए?'),
          bins: [bi('Needed', 'चाहिए'), bi('Not needed', 'नहीं चाहिए')],
          items: [
            ...HARMONICA_KIT.map(h => ({ text: h.what, bin: 0 })),
            { text: bi('Glue', 'गोंद'), bin: 1 },
            { text: bi('Scissors only', 'केवल कैंची'), bin: 1 },
          ],
        },
        {
          prompt: bi('Hands or feet?', 'हाथ या पैर?'),
          bins: [bi('Hands', 'हाथ'), bi('Feet', 'पैर')],
          items: [
            { text: nth(BODY, 0), bin: 0 },
            { text: nth(BODY, 1), bin: 0 },
            { text: nth(ACTIONS, 2), bin: 0 },
            { text: nth(BODY, 2), bin: 1 },
            { text: bi('Tap a toe', 'पंजा ठोको'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('All sound is made by ___.', 'हर ध्वनि ___ से बनती है।'),
          options: [bi('vibration', 'कंपन'), bi('light', 'रोशनी'), bi('heat', 'गर्मी')],
          answer: 0,
          why: bi('A vibrating object makes sound waves.', 'काँपती वस्तु ध्वनि की लहरें बनाती है।'),
        },
        {
          sentence: bi('In a wind instrument, the ___ inside a tube vibrates.', 'सुषिर वाद्य में नली के अंदर की ___ काँपती है।'),
          options: [bi('string', 'तार'), bi('air', 'हवा'), bi('skin', 'खाल')],
          answer: 1,
          why: bi('Wind (sushira) instruments make the air vibrate.', 'सुषिर वाद्य हवा को कँपाते हैं।'),
        },
        {
          sentence: bi('The tabla is a ___ instrument.', 'तबला ___ है।'),
          options: [fam(STRING), fam(PERCUSSION), fam(SOLID)],
          answer: 1,
          why: bi('Its stretched skin vibrates when struck.', 'पीटने पर इसकी तनी खाल काँपती है।'),
        },
        {
          sentence: bi('The Natya Shastra was written about ___ years ago.', 'नाट्यशास्त्र लगभग ___ वर्ष पहले लिखा गया।'),
          options: [same('250'), same(String(NATYA_SHASTRA.yearsAgo)), same('25')],
          answer: 1,
          why: bi('Bharata Muni wrote it about 2500 years ago.', 'भरत मुनि ने इसे लगभग 2500 वर्ष पहले लिखा।'),
        },
        {
          sentence: bi('ta ka dhi mi tam has ___ syllables.', 'ता का धी मी तम् में ___ वर्ण हैं।'),
          options: [same('4'), same(String(SUPER_RHYTHM.length)), same('6')],
          answer: 1,
          why: bi('ta, ka, dhi, mi, tam: five.', 'ता, का, धी, मी, तम्: पाँच।'),
        },
        {
          sentence: bi('To cheer without sound, raise both hands and ___ them.', 'बिना आवाज़ खुशी जताने के लिए दोनों हाथ उठाकर ___।'),
          options: [bi('wave', 'हिलाओ'), bi('hide', 'छिपाओ'), bi('fold', 'मोड़ो')],
          answer: 0,
          why: bi('Waving raised hands is Deaf applause.', 'उठे हाथ हिलाना बधिर तालियाँ हैं।'),
        },
      ],
    },
  ],
};
