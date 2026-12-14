/**
 * Chapter games for Class 6 Arts, chapter 7: Musical Instruments (वाद्ययंत्र).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch7-`.
 * Test: __tests__/chapterGames/class6/arts/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { fill, matchRounds, orderRound, quiz, sortRounds, tf } from '@/chapterGames/class6/arts/ch6to10-games';
import type { ChapterGames } from '@/chapterGames/types';
import { DHOL, HARMONIUM, SHEHNAI, VEENA, VIOLIN, gl } from '@/lineart/gen/arts/ch6to10-music';
import { thing } from '@/lineart/gen/figures';

const FAMILY_BINS: Array<[string, string]> = [['Tat (strings)', 'तत् (तार)'], ['Avanaddh (skin)', 'अवनद्ध (चमड़ा)'], ['Sushir (wind)', 'सुषिर (फूँक)']];

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 7,
  topicId: 'class6.arts.7',
  games: [
    {
      id: 'arts-ch7-instruments-quiz',
      kind: 'quiz',
      title: bi('Instruments quiz', 'वाद्ययंत्र प्रश्नोत्तरी'),
      intro: bi('Look at the instrument and choose.', 'वाद्य को देखो और चुनो।'),
      rounds: [
        quiz(['Which instrument is this?', 'यह कौन-सा वाद्य है?'], [['Violin', 'वायलिन'], ['Veena', 'वीणा'], ['Santoor', 'संतूर']], 0, ['The violin is played with a bow.', 'वायलिन धनुष से बजता है।'], picture(d => { gl(d, VIOLIN, [160, 110], 50); })),
        quiz(['How is the veena played?', 'वीणा कैसे बजती है?'], [['With nails', 'नाखूनों से'], ['With a bow', 'धनुष से'], ['By blowing', 'फूँक से']], 0, ['Veena strings are plucked with nails.', 'वीणा के तार नाखूनों से छेड़े जाते हैं।'], picture(d => { gl(d, VEENA, [160, 110], 50); })),
        quiz(['Which instrument is played with a stick?', 'कौन-सा वाद्य डंडी से बजता है?'], [['Dhol', 'ढोल'], ['Harmonium', 'हारमोनियम'], ['Flute', 'बाँसुरी']], 0, ['The dhol is struck with a stick.', 'ढोल डंडी से बजाया जाता है।'], picture(d => { gl(d, DHOL, [160, 110], 50); })),
        quiz(['Which instrument has a reed?', 'किस वाद्य में रीड होती है?'], [['Shehnai', 'शहनाई'], ['Flute', 'बाँसुरी'], ['Tabla', 'तबला']], 0, ['The shehnai has a reed. The flute has none.', 'शहनाई में रीड होती है। बाँसुरी में नहीं।'], picture(d => { gl(d, SHEHNAI, [160, 110], 50); })),
        quiz(['What gives air to the harmonium?', 'हारमोनियम को हवा कौन देता है?'], [['Bellows', 'बेलो (धौंकनी)'], ['A bow', 'धनुष'], ['A stick', 'डंडी']], 0, ['Bellows push air through the harmonium.', 'बेलो हारमोनियम में हवा पहुँचाता है।'], picture(d => { gl(d, HARMONIUM, [160, 110], 55); })),
        quiz(['What is a ghatam made of?', 'घटम किससे बनता है?'], [['Clay', 'मिट्टी'], ['Metal', 'धातु'], ['Wood', 'लकड़ी']], 0, ['The ghatam is a clay pot.', 'घटम मिट्टी का घड़ा है।'], picture(d => { thing(d, 'pot', { at: [160, 110], size: 45 }); })),
      ],
    },
    {
      id: 'arts-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: instruments', 'सही या गलत: वाद्य'),
      rounds: [
        tf(['The tabla is an avanaddh instrument.', 'तबला अवनद्ध वाद्य है।'], true, ['It has a skin and is played with hands.', 'उस पर चमड़ा मढ़ा है, हाथ से बजता है।']),
        tf(['The flute has a reed.', 'बाँसुरी में रीड होती है।'], false, ['The flute has no reed. The shehnai does.', 'बाँसुरी में रीड नहीं होती। शहनाई में होती है।']),
        tf(['Bismillah Khan played the shehnai.', 'बिस्मिल्लाह खाँ शहनाई बजाते थे।'], true, ['He played it at the Red Fort in 1947.', 'उन्होंने 1947 में लाल किले पर बजाई।']),
        tf(['Khartal is made of clay.', 'खरताल मिट्टी का बना होता है।'], false, ['Khartal is made of wood.', 'खरताल लकड़ी का होता है।']),
        tf(['Jaltarang is a ghan instrument.', 'जलतरंग घन वाद्य है।'], true, ['It is solid cups struck at the rim.', 'ठोस प्यालों के किनारे पर आघात किया जाता है।']),
        tf(['Pandit Ravi Shankar played the violin.', 'पंडित रविशंकर वायलिन बजाते थे।'], false, ['He was a sitar player.', 'वे सितार वादक थे।']),
      ],
    },
    {
      id: 'arts-ch7-match',
      kind: 'match',
      title: bi('Match instrument and way of playing', 'वाद्य और बजाने का ढंग मिलाओ'),
      rounds: matchRounds(['Match each instrument with how it is played.', 'वाद्य को बजाने के ढंग से मिलाओ।'], [
        [['Veena', 'वीणा'], ['Nails', 'नाखून']],
        [['Violin', 'वायलिन'], ['Bow', 'धनुष']],
        [['Santoor', 'संतूर'], ['Sticks', 'डंडियाँ']],
        [['Tabla', 'तबला'], ['Fingers and palms', 'अँगुलियाँ, हथेली']],
        [['Harmonium', 'हारमोनियम'], ['Bellows air', 'बेलो की हवा']],
        [['Flute', 'बाँसुरी'], ['Blow, no reed', 'फूँक, बिना रीड']],
      ], ['Each instrument is played in its own way.', 'हर वाद्य अपने ढंग से बजता है।']),
    },
    {
      id: 'arts-ch7-sort',
      kind: 'sort',
      title: bi('Sort the instruments', 'वाद्यों को बाँटो'),
      rounds: sortRounds(['Put each instrument in its family.', 'हर वाद्य को उसके परिवार में रखो।'], FAMILY_BINS, [
        [['Veena', 'वीणा'], 0], [['Tabla', 'तबला'], 1], [['Flute', 'बाँसुरी'], 2], [['Violin', 'वायलिन'], 0], [['Dhol', 'ढोल'], 1],
        [['Shehnai', 'शहनाई'], 2], [['Santoor', 'संतूर'], 0], [['Shankh', 'शंख'], 2], [['Harmonium', 'हारमोनियम'], 2], [['Sitar', 'सितार'], 0],
      ], 5, 6),
    },
    {
      id: 'arts-ch7-ghan-sort',
      kind: 'sort',
      title: bi('What is it made of?', 'यह किससे बना है?'),
      rounds: sortRounds(['Sort the ghan instruments by material.', 'घन वाद्यों को सामग्री से बाँटो।'], [['Metal', 'धातु'], ['Clay', 'मिट्टी'], ['Wood', 'लकड़ी']], [
        [['Morsing', 'मोरसिंग'], 0], [['Ghatam', 'घटम'], 1], [['Khartal', 'खरताल'], 2], [['Metal cup', 'धातु का प्याला'], 0], [['Clay cup', 'मिट्टी का प्याला'], 1], [['Wooden clappers', 'लकड़ी की खटकनी'], 2],
      ], 5, 4),
    },
    {
      id: 'arts-ch7-jaltarang-order',
      kind: 'order',
      title: bi('Make a jaltarang', 'जलतरंग बनाओ'),
      rounds: [
        orderRound(['Put the steps in order.', 'चरणों को क्रम में लगाओ।'], [['Take the cups', 'प्याले लो'], ['Put them in a row on a table', 'मेज़ पर एक पंक्ति में रखो'], ['Fill different amounts of water', 'अलग-अलग पानी भरो'], ['Tap the rims with a pencil', 'पेंसिल से किनारों पर आघात करो']], ['The steps follow the book.', 'चरण पुस्तक के क्रम में हैं।']),
        orderRound(['Put the water levels from most to least.', 'पानी को अधिक से कम के क्रम में लगाओ।'], [['1 cup', '1 कप'], ['3/4 cup', '3/4 कप'], ['1/2 cup', '1/2 कप'], ['1/4 cup', '1/4 कप']], ['1 is more than 3/4, then 1/2, then 1/4.', '1, फिर 3/4, फिर 1/2, फिर 1/4 पानी।']),
        orderRound(['Put the water levels from least to most.', 'पानी को कम से अधिक के क्रम में लगाओ।'], [['1/4 cup', '1/4 कप'], ['1/2 cup', '1/2 कप'], ['3/4 cup', '3/4 कप'], ['1 cup', '1 कप']], ['1/4 is the least, 1 is the most.', '1/4 सबसे कम, 1 सबसे अधिक।']),
        orderRound(['Order the parts of making a song fuller.', 'गीत को पूरा बनाने के चरण क्रम में लगाओ।'], [['Sing the song', 'गीत गाओ'], ['Add one instrument', 'एक वाद्य जोड़ो'], ['Add a second instrument', 'दूसरा वाद्य जोड़ो'], ['Hear the layers', 'परतें सुनो']], ['Each instrument adds a layer of sound.', 'हर वाद्य ध्वनि की एक परत जोड़ता है।']),
        orderRound(['Which comes first in the jaltarang steps?', 'जलतरंग के चरणों में पहले क्या आता है?'], [['Set up the cups', 'प्याले सजाओ'], ['Pour water', 'पानी डालो'], ['Strike a cup', 'प्याले पर आघात करो']], ['First set up, then fill, then play.', 'पहले सजाओ, फिर भरो, फिर बजाओ।']),
      ],
    },
    {
      id: 'arts-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fill(['Instruments sorted by how they are played: tat, avanaddh, sushir and ___.', 'बजाने के ढंग से वाद्य: तत्, अवनद्ध, सुषिर और ___।'], [['ghan', 'घन'], ['taal', 'ताल'], ['raag', 'राग']], 0, ['Ghan means solid.', 'घन का अर्थ ठोस है।']),
        fill(['The tabla is played with fingers and ___.', 'तबला अँगुलियों और ___ से बजता है।'], [['palms', 'हथेलियों'], ['a bow', 'धनुष'], ['air', 'हवा']], 0, ['The tabla is played with hands.', 'तबला हाथों से बजता है।']),
        fill(['A shehnai is a ___ instrument.', 'शहनाई ___ वाद्य है।'], [['sushir', 'सुषिर'], ['tat', 'तत्'], ['ghan', 'घन']], 0, ['It is a wind instrument.', 'यह फूँक से बजता है।']),
        fill(['Jaltarang cups hold different amounts of ___.', 'जलतरंग के प्यालों में अलग-अलग ___ होता है।'], [['water', 'पानी'], ['sand', 'रेत'], ['oil', 'तेल']], 0, ['Different water gives different sounds.', 'अलग पानी से अलग ध्वनि निकलती है।']),
        fill(['Ravi Shankar played the ___.', 'रविशंकर ___ बजाते थे।'], [['sitar', 'सितार'], ['shehnai', 'शहनाई'], ['dhol', 'ढोल']], 0, ['He was a famous sitar player.', 'वे प्रसिद्ध सितार वादक थे।']),
      ],
    },
  ],
};
