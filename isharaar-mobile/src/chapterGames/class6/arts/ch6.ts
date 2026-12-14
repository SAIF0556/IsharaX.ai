/**
 * Chapter games for Class 6 Arts, chapter 6: Music and Feelings (संगीत एवं भाव).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch6-`.
 * Test: __tests__/chapterGames/class6/arts/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { fill, matchRounds, orderRound, quiz, sortRounds, tf, type T } from '@/chapterGames/class6/arts/ch6to10-games';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { NOTE, VIOLIN, face, gl } from '@/lineart/gen/arts/ch6to10-music';

const SW = ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि'];
const swarWindow = (k: number, n = 4): T[] => SW.slice(k, k + n).map(s => [s, s] as T);

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 6,
  topicId: 'class6.arts.6',
  games: [
    {
      id: 'arts-ch6-feelings-quiz',
      kind: 'quiz',
      title: bi('Music and feelings quiz', 'संगीत और भाव: प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        quiz(['Sangeet is made of singing, playing and...', 'संगीत गायन, वादन और किससे बनता है?'], [['Dance', 'नृत्य'], ['Drawing', 'चित्रकला'], ['Cooking', 'पाककला']], 0, ['Singing, playing and dance together are Sangeet.', 'गायन, वादन और नृत्य मिलकर संगीत हैं।'], picture(d => {
          ground(d);
          front(d, { at: [160, 196], pose: 'armsOut', look: 'girl', height: 110 });
        })),
        quiz(['A song brings back old days. What is this called?', 'कोई गीत पुरानी बातें याद दिलाए। इसे क्या कहते हैं?'], [['Music-inspired memory', 'संगीत-प्रेरित स्मृति'], ['Medley', 'मेडले'], ['Alankar', 'अलंकार']], 0, ['Music brings back memories of people and events.', 'संगीत लोगों और घटनाओं की याद लौटाता है।']),
        quiz(['One instrument played all the pieces. Which one?', 'सभी अंश एक ही वाद्य से बजे। कौन-सा?'], [['Violin', 'वायलिन'], ['Tabla', 'तबला'], ['Flute', 'बाँसुरी']], 0, ['The book plays happy, sad and calm pieces on a violin.', 'पुस्तक में खुशी, उदासी और शांति के अंश वायलिन पर बजे हैं।'], picture(d => {
          gl(d, VIOLIN, [160, 110], 50);
        })),
        quiz(['The Ganga dolphin talks with...', 'गंगा की सूंस किससे बात करती है?'], [['Whistles and clicks', 'सीटी और चुटकी जैसी ध्वनियों से'], ['Words', 'शब्दों से'], ['Writing', 'लिखकर']], 0, ['It is blind and uses sounds to talk.', 'वह अंधी होती है और ध्वनियों से बात करती है।'], picture(d => {
          animal(d, 'fish', { at: [160, 110], scale: 1.8 });
        })),
        quiz(['Which sound is strong (teevra)?', 'कौन-सी ध्वनि तीव्र होती है?'], [['Nakkara', 'नक्कारा'], ['Ghumat', 'घुमट']], 0, ['The nakkara is strong; the ghumat is soft.', 'नक्कारा तीव्र है; घुमट मंद है।'], picture(d => {
          thing(d, 'drum', { at: [110, 110], size: 40 });
          thing(d, 'pot', { at: [220, 115], size: 28 });
        })),
        quiz(['Music can show a feeling even if we...', 'संगीत भाव दिखा सकता है, भले ही हम...'], [['Do not know the words', 'शब्द न समझें'], ['Cannot hear the swar', 'स्वर न सुनें']], 0, ['Sweet swar and laya carry the feeling.', 'मधुर स्वर और लय भाव पहुँचाते हैं।'], picture(d => {
          gl(d, NOTE, [90, 110], 22);
          face(d, [220, 110], 36, 'happy');
        })),
      ],
    },
    {
      id: 'arts-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: music', 'सही या गलत: संगीत'),
      rounds: [
        tf(['Our body can be a rhythm instrument.', 'हमारा शरीर भी ताल वाद्य हो सकता है।'], true, ['We can clap, stamp and snap.', 'हम ताली, थाप और चुटकी बजा सकते हैं।']),
        tf(['Animals do not have feelings.', 'पशुओं में भावनाएँ नहीं होतीं।'], false, ['Animals feel like us and use sound to talk.', 'पशुओं में भी हमारी तरह भावनाएँ होती हैं।']),
        tf(['Sa and Pa are achal swars.', 'सा और प अचल स्वर हैं।'], true, ['They have only one form.', 'इनका एक ही रूप होता है।']),
        tf(['There are 7 swars in all, with no other forms.', 'स्वर केवल 7 हैं, उनके और रूप नहीं होते।'], false, ['Five swars have two forms, so there are 12.', 'पाँच स्वरों के दो रूप हैं, इसलिए कुल 12 स्वर हैं।']),
        tf(['Alankar means decoration or jewel.', 'अलंकार का अर्थ सजावट या आभूषण है।'], true, ['Swars are woven into sweet patterns.', 'स्वरों को बुनकर मधुर रचनाएँ बनती हैं।']),
        tf(['A group of 7 children is called Khand.', '7 बच्चों के समूह को खंड कहते हैं।'], false, ['7 is Mishra. Khand is 5.', '7 मिश्र है। खंड 5 है।']),
      ],
    },
    {
      id: 'arts-ch6-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द और अर्थ मिलाओ'),
      rounds: matchRounds(['Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'], [
        [['Medley', 'मेडले'], ['Many songs joined as one', 'कई गीत जोड़कर एक गीत']],
        [['Alankar', 'अलंकार'], ['Decoration, swar pattern', 'सजावट, स्वरों का प्रतिमान']],
        [['Laya', 'लय'], ['Speed of the beat', 'ताल की गति']],
        [['Achal swar', 'अचल स्वर'], ['Sa and Pa', 'सा और प']],
        [['Teevra', 'तीव्र'], ['Strong sound', 'तेज़ ध्वनि']],
        [['Mand', 'मंद'], ['Soft sound', 'धीमी ध्वनि']],
      ], ['Each word is from the chapter.', 'हर शब्द इसी अध्याय का है।']),
    },
    {
      id: 'arts-ch6-order',
      kind: 'order',
      title: bi('Put the swars in order', 'स्वरों को क्रम में लगाओ'),
      rounds: [0, 1, 2, 3, 3].map((k, i) => orderRound(['Put the swars in order, low to high.', 'स्वरों को नीचे से ऊपर क्रम में लगाओ।'], i === 4 ? swarWindow(1, 5) : swarWindow(k), ['The order is Sa Re Ga Ma Pa Dha Ni.', 'क्रम सा रे ग म प ध नि है।'])),
    },
    {
      id: 'arts-ch6-sort',
      kind: 'sort',
      title: bi('Strong or soft, one form or two', 'तीव्र-मंद, एक रूप या दो'),
      rounds: [
        ...sortRounds(['Sort the swars.', 'स्वरों को बाँटो।'], [['One form (achal)', 'एक रूप (अचल)'], ['Two forms (chal)', 'दो रूप (चल)']], [
          [['Sa', 'सा'], 0], [['Re', 'रे'], 1], [['Pa', 'प'], 0], [['Ga', 'ग'], 1], [['Ma', 'म'], 1], [['Dha', 'ध'], 1], [['Ni', 'नि'], 1],
        ], 5, 4),
      ],
    },
    {
      id: 'arts-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fill(['A group of 5 children is called ___.', '5 बच्चों के समूह को ___ कहते हैं।'], [['Khand', 'खंड'], ['Mishra', 'मिश्र'], ['Tryastra', 'त्र्यस्र']], 0, ['Khand has 5; Mishra 7; Tryastra 3.', 'खंड में 5, मिश्र में 7, त्र्यस्र में 3।']),
        fill(['There are ___ swars in all.', 'कुल ___ स्वर होते हैं।'], [['12', '12'], ['7', '7'], ['5', '5']], 0, ['2 achal and 5 swars with two forms make 12.', '2 अचल और 5 के दो-दो रूप मिलकर 12 हैं।']),
        fill(['Alankar is practised with the ___.', 'अलंकार का अभ्यास ___ से किया जाता है।'], [['voice', 'कंठ'], ['pencil', 'पेंसिल']], 0, ['It is a voice practice, called kanth abhyas.', 'यह कंठ अभ्यास है।']),
        fill(['Laya gives speed to the ___.', 'लय ___ को गति देती है।'], [['taal', 'ताल'], ['colour', 'रंग'], ['paper', 'कागज़']], 0, ['Laya sets how fast the taal moves.', 'लय तय करती है कि ताल कितनी तेज़ चले।']),
        fill(['Sa Re Ga Ma Pa Dha Ni are the seven ___.', 'सा रे ग म प ध नि सात ___ हैं।'], [['swars', 'स्वर'], ['taals', 'ताल'], ['instruments', 'वाद्य']], 0, ['They are the swars of music.', 'ये संगीत के स्वर हैं।']),
      ],
    },
  ],
};
