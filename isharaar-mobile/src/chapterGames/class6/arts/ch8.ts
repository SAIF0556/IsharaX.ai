/**
 * Chapter games for Class 6 Arts, chapter 8: Taal or Taalam and Raag or Raagam (ताल या तालम और राग या रागम).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch8-`.
 * Test: __tests__/chapterGames/class6/arts/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { fill, matchRounds, orderRound, quiz, sortRounds, tf } from '@/chapterGames/class6/arts/ch6to10-games';
import type { ChapterGames } from '@/chapterGames/types';
import { matraRow } from '@/lineart/gen/arts/ch6to10-music';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 8,
  topicId: 'class6.arts.8',
  games: [
    {
      id: 'arts-ch8-taal-quiz',
      kind: 'quiz',
      title: bi('Taal quiz', 'ताल प्रश्नोत्तरी'),
      intro: bi('Count the matras and choose.', 'मात्राएँ गिनो और चुनो।'),
      rounds: [
        quiz(['How many matras does Kaharva have?', 'कहरवा में कितनी मात्राएँ होती हैं?'], [['8', '8'], ['6', '6'], ['16', '16']], 0, ['Kaharva has 8 matras and 2 vibhags.', 'कहरवा में 8 मात्राएँ और 2 विभाग हैं।'], picture(d => { matraRow(d, { n: 8, y: 80, marks: { 1: 'X', 5: '0' }, cuts: [5], every: 0.1 }); })),
        quiz(['Dadra has khali on which matra?', 'दादरा में खाली किस मात्रा पर है?'], [['4th', 'चौथी'], ['5th', 'पाँचवीं'], ['9th', 'नौवीं']], 0, ['Dadra has 6 matras. Khali is on the 4th.', 'दादरा में 6 मात्राएँ हैं। खाली चौथी पर है।'], picture(d => { matraRow(d, { n: 6, y: 80, marks: { 1: 'X', 4: '0' }, cuts: [4], every: 0.1 }); })),
        quiz(['Which taal has 16 matras?', 'किस ताल में 16 मात्राएँ हैं?'], [['Teentaal', 'तीनताल'], ['Kaharva', 'कहरवा'], ['Dadra', 'दादरा']], 0, ['Teentaal has 16 matras in 4 vibhags.', 'तीनताल में 4 विभागों में 16 मात्राएँ हैं।']),
        quiz(['In Teentaal khali is on matra...', 'तीनताल में खाली किस मात्रा पर है?'], [['9', '9'], ['5', '5'], ['13', '13']], 0, ['The claps are on 1, 5, 13. Khali is on 9.', 'ताली 1, 5, 13 पर है। खाली 9 पर है।']),
        quiz(['What is the first matra called?', 'पहली मात्रा को क्या कहते हैं?'], [['Sam', 'सम'], ['Khali', 'खाली'], ['Antara', 'अंतरा']], 0, ['The first matra is sam.', 'पहली मात्रा सम है।']),
        quiz(['Which sign shows khali?', 'खाली को किस चिह्न से दिखाते हैं?'], [['0', '0'], ['X', 'X'], ['3', '3']], 0, ['Khali is shown by 0. Sam is shown by X.', 'खाली 0 से और सम X से दिखता है।']),
      ],
    },
    {
      id: 'arts-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: taal and raag', 'सही या गलत: ताल और राग'),
      rounds: [
        tf(['In Carnatic music taal is called talam.', 'कर्नाटक संगीत में ताल को तालम कहते हैं।'], true, ['Talam is the Carnatic word for taal.', 'तालम कर्नाटक संगीत का ताल शब्द है।']),
        tf(['Anudrutam has 2 matras.', 'अनुद्रुतम में 2 मात्राएँ होती हैं।'], false, ['Anudrutam has 1 matra. Drutam has 2.', 'अनुद्रुतम में 1 मात्रा होती है। द्रुतम में 2।']),
        tf(['Raag Bhoop has 5 swars.', 'राग भूप में 5 स्वर होते हैं।'], true, ['Sa Re Ga Pa Dha: it is audav.', 'सा रे ग प ध: यह औड़व है।']),
        tf(['A raag with 7 swars is audav.', '7 स्वर वाला राग औड़व कहलाता है।'], false, ['7 swars is sampoorna. Audav has 5.', '7 स्वर संपूर्ण है। औड़व में 5 होते हैं।']),
        tf(['The sitar is used in Hindustani music.', 'सितार हिंदुस्तानी संगीत में बजता है।'], true, ['Sitar, sarod and tabla are Hindustani.', 'सितार, सरोद, तबला हिंदुस्तानी हैं।']),
        tf(['Raag Yaman shows the feeling of anger.', 'राग यमन में क्रोध का भाव है।'], false, ['Yaman shows shringar, love.', 'यमन का भाव शृंगार, प्रेम है।']),
      ],
    },
    {
      id: 'arts-ch8-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      rounds: matchRounds(['Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'], [
        [['Aroh', 'आरोह'], ['Going up', 'ऊपर चढ़ना']],
        [['Avaroh', 'अवरोह'], ['Coming down', 'नीचे उतरना']],
        [['Bandish', 'बंदिश'], ['Hindustani composition', 'हिंदुस्तानी रचना']],
        [['Kriti', 'कृति'], ['Carnatic composition', 'कर्नाटक रचना']],
        [['Rasa', 'रस'], ['Feeling a raag brings', 'राग से जागा भाव']],
        [['Sam', 'सम'], ['First matra', 'पहली मात्रा']],
      ], ['Each word is from the chapter.', 'हर शब्द इसी अध्याय का है।']),
    },
    {
      id: 'arts-ch8-sort',
      kind: 'sort',
      title: bi('Sort the taals and talams', 'ताल और तालम बाँटो'),
      rounds: sortRounds(['Sort by the number of matras.', 'मात्राओं की संख्या से बाँटो।'], [['6 matras', '6 मात्राएँ'], ['8 matras', '8 मात्राएँ'], ['16 matras', '16 मात्राएँ']], [
        [['Dadra', 'दादरा'], 0], [['Kaharva', 'कहरवा'], 1], [['Teentaal', 'तीनताल'], 2], [['Rupaka talam', 'रूपक तालम'], 0], [['Adi talam', 'आदि ताल'], 1], [['Teentaal cycle', 'तीनताल का चक्र'], 2],
      ], 5, 5),
    },
    {
      id: 'arts-ch8-jaati-sort',
      kind: 'sort',
      title: bi('Sort the jaatis', 'जातियाँ बाँटो'),
      rounds: sortRounds(['Sort by how many swars.', 'स्वरों की संख्या से बाँटो।'], [['5 swars', '5 स्वर'], ['6 swars', '6 स्वर'], ['7 swars', '7 स्वर']], [
        [['Audav', 'औड़व'], 0], [['Shadav', 'षाड़व'], 1], [['Sampoorna', 'संपूर्ण'], 2], [['Raag Bhoop', 'राग भूप'], 0], [['Sa Re Ga Ma Pa Dha', 'सा रे ग म प ध'], 1], [['Raag Bilawal', 'राग बिलावल'], 2], [['Raag Hansadhwani', 'राग हंसध्वनि'], 0], [['Sa to Ni, all 7', 'सा से नि तक, सातों']  , 2],
      ], 5, 5),
    },
    {
      id: 'arts-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        orderRound(['Order Teentaal claps (matra 1 to 13).', 'तीनताल की ताली का क्रम लगाओ (मात्रा 1 से 13)।'], [['X on 1', '1 पर X'], ['2 on 5', '5 पर 2'], ['0 on 9', '9 पर 0'], ['3 on 13', '13 पर 3']], ['The claps come on matras 1, 5, 9, 13.', 'ताली 1, 5, 9, 13 पर आती है।']),
        orderRound(['Order the raag Bhoop aroh.', 'राग भूप का आरोह क्रम में लगाओ।'], [['Sa', 'सा'], ['Re', 'रे'], ['Ga', 'ग'], ['Pa', 'प'], ['Dha', 'ध']], ['Aroh goes up: Sa Re Ga Pa Dha.', 'आरोह ऊपर जाता है: सा रे ग प ध।']),
        orderRound(['Order the raag Bhoop avaroh.', 'राग भूप का अवरोह क्रम में लगाओ।'], [['Dha', 'ध'], ['Pa', 'प'], ['Ga', 'ग'], ['Re', 'रे'], ['Sa', 'सा']], ['Avaroh comes down: Dha Pa Ga Re Sa.', 'अवरोह नीचे आता है: ध प ग रे सा।']),
        orderRound(['Order laghu from fewest to most matras.', 'लघु की मात्राएँ कम से अधिक क्रम में लगाओ।'], [['Tisra 3', 'त्रिस्त्र 3'], ['Chaturasra 4', 'चतुरस्त्र 4'], ['Khanda 5', 'खण्ड 5'], ['Mishra 7', 'मिश्र 7'], ['Sankeerna 9', 'संकीर्ण 9']], ['The jaatis are 3, 4, 5, 7, 9.', 'जातियाँ 3, 4, 5, 7, 9 मात्राओं की हैं।']),
        orderRound(['Order the vibhags of Teentaal by matras.', 'तीनताल के विभाग मात्राओं के क्रम में लगाओ।'], [['Matras 1 to 4', 'मात्रा 1 से 4'], ['Matras 5 to 8', 'मात्रा 5 से 8'], ['Matras 9 to 12', 'मात्रा 9 से 12'], ['Matras 13 to 16', 'मात्रा 13 से 16']], ['Four vibhags of 4 matras each.', 'चार विभाग, हर एक में 4 मात्राएँ।']),
      ],
    },
    {
      id: 'arts-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fill(['Teentaal has ___ vibhags.', 'तीनताल में ___ विभाग होते हैं।'], [['4', '4'], ['2', '2'], ['6', '6']], 0, ['16 matras make 4 vibhags.', '16 मात्राओं के 4 विभाग हैं।']),
        fill(['A raag is based on a ___.', 'राग ___ पर आधारित होता है।'], [['saptak', 'सप्तक'], ['taali', 'ताली'], ['talam', 'तालम']], 0, ['A raag uses one saptak of swars.', 'राग स्वरों के एक सप्तक पर बनता है।']),
        fill(['Drutam has ___ matras.', 'द्रुतम में ___ मात्राएँ होती हैं।'], [['2', '2'], ['1', '1'], ['4', '4']], 0, ['Drutam is 2 matras.', 'द्रुतम 2 मात्राओं का होता है।']),
        fill(['The feeling a raag brings is called ___.', 'राग से जो भाव जागता है उसे ___ कहते हैं।'], [['rasa', 'रस'], ['sam', 'सम'], ['bol', 'बोल']], 0, ['The feeling is called rasa.', 'इस भाव को रस कहते हैं।']),
        fill(['A swaramalika has swars and a ___.', 'स्वरमालिका में स्वर और ___ होते हैं।'], [['sthayi', 'स्थायी'], ['dhol', 'ढोल'], ['khali', 'खाली']], 0, ['It has a sthayi and an antara.', 'इसमें स्थायी और अंतरा होते हैं।']),
      ],
    },
  ],
};
