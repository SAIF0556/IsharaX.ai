/**
 * Chapter games for Class 6 Arts, chapter 10: Song Writing (गीत लेखन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch10-`.
 * Test: __tests__/chapterGames/class6/arts/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { fill, matchRounds, orderRound, quiz, sortRounds, tf } from '@/chapterGames/class6/arts/ch6to10-games';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 10,
  topicId: 'class6.arts.10',
  games: [
    {
      id: 'arts-ch10-writing-quiz',
      kind: 'quiz',
      title: bi('Song writing quiz', 'गीत लेखन प्रश्नोत्तरी'),
      intro: bi('Choose the best answer.', 'सबसे सही उत्तर चुनो।'),
      rounds: [
        quiz(['Writing in detail so the reader sees a picture is...', 'विस्तार से ऐसा लिखना कि पाठक को चित्र दिखे, क्या कहलाता है?'], [['Descriptive writing', 'वर्णनात्मक लेखन'], ['Counting', 'गिनती'], ['Copying', 'नकल']], 0, ['Descriptive writing paints a picture in words.', 'वर्णनात्मक लेखन शब्दों से चित्र बनाता है।'], picture(d => { thing(d, 'tree', { at: [160, 120], size: 35 }); })),
        quiz(['Which is NOT a way to describe a tree?', 'पेड़ के वर्णन का कौन-सा तरीका नहीं है?'], [['Hide it', 'उसे छिपाना'], ['Say how it looks', 'कैसा दिखता है बताना'], ['Say how it smells', 'कैसी महक है बताना']], 0, ['We use sight, smell and touch to describe.', 'वर्णन में दृश्य, सुगंध और स्पर्श का प्रयोग होता है।']),
        quiz(['Twinkle Twinkle has the same tune as...', 'ट्विंकल ट्विंकल की धुन किससे मिलती है?'], [['Baa Baa Black Sheep', 'बा बा ब्लैक शीप'], ['Vanchippattu', 'वंचिपट्टु'], ['Garba', 'गरबा']], 0, ['Baa Baa Black Sheep and the A B C D song share it.', 'बा बा ब्लैक शीप और A B C D की धुन वही है।']),
        quiz(['Who wrote 39 nottuswarams?', '39 नोट्टूस्वरम किसने लिखे?'], [['Muthuswami Dikshitar', 'मुत्थुस्वामी दीक्षितर'], ['Ravi Shankar', 'रविशंकर'], ['Bhupen Hazarika', 'भूपेन हजारिका']], 0, ['Dikshitar wrote 39 nottuswarams.', 'दीक्षितर ने 39 नोट्टूस्वरम लिखे।']),
        quiz(['Which planet is nearest the sun in the song?', 'गीत में सूर्य के सबसे पास कौन-सा ग्रह है?'], [['Mercury', 'बुध'], ['Neptune', 'वरुण'], ['Saturn', 'शनि']], 0, ['Mercury is the smallest and nearest.', 'बुध सबसे छोटा और सबसे पास है।'], picture(d => { thing(d, 'sun', { at: [60, 110], size: 22 }); d.circle([140, 110], 4, { role: 'ink', stroke: 2.5 }); d.circle([220, 110], 12, { role: 'ink', stroke: 2.5 }); })),
        quiz(['What should you do with others\' feedback?', 'दूसरों की राय का क्या करें?'], [['Take it as help', 'सहयोग मानें'], ['Treat it as a contest', 'प्रतिस्पर्धा मानें'], ['Ignore it', 'अनसुना करें']], 0, ['Feedback is cooperation, not competition.', 'राय सहयोग है, प्रतिस्पर्धा नहीं।']),
      ],
    },
    {
      id: 'arts-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: song writing', 'सही या गलत: गीत लेखन'),
      rounds: [
        tf(['Use all your senses when you describe.', 'वर्णन करते समय सभी इंद्रियों का प्रयोग करो।'], true, ['Sight, smell and touch make a full picture.', 'दृश्य, सुगंध, स्पर्श से पूरा चित्र बनता है।']),
        tf(['You may not describe a place you have never seen.', 'जो जगह नहीं देखी, उसका वर्णन नहीं कर सकते।'], false, ['You can use imagination to describe it.', 'कल्पना से उसका वर्णन कर सकते हैं।']),
        tf(['Nottuswaram joins an English word and a Tamil word.', 'नोट्टूस्वरम अंग्रेजी और तमिल शब्दों से बना है।'], true, ['It joins "note" and "swaram".', 'यह "नोट" और "स्वरम" से बना है।']),
        tf(['Cat and mat do not rhyme.', 'cat और mat की तुक नहीं मिलती।'], false, ['Cat, bat and mat end alike.', 'cat, bat, mat का अंत एक-सा है।']),
        tf(['In the song, Jupiter is the largest planet.', 'गीत में बृहस्पति सबसे बड़ा ग्रह है।'], true, ['The song says Jupiter is the largest.', 'गीत में बृहस्पति सबसे बड़ा है।']),
        tf(['Pluto is called a big planet in the song.', 'गीत में प्लूटो को बड़ा ग्रह कहा है।'], false, ['Pluto is a dwarf in the song.', 'गीत में प्लूटो बौना है।']),
      ],
    },
    {
      id: 'arts-ch10-match',
      kind: 'match',
      title: bi('Match the planet', 'ग्रह मिलाओ'),
      rounds: matchRounds(['Match each planet with how the song describes it.', 'ग्रह को गीत के वर्णन से मिलाओ।'], [
        [['Jupiter', 'बृहस्पति'], ['Largest', 'सबसे बड़ा']],
        [['Mars', 'मंगल'], ['Red', 'लाल']],
        [['Saturn', 'शनि'], ['Rings of ice', 'बर्फ के छल्ले']],
        [['Neptune', 'वरुण'], ['Blue', 'नीला']],
        [['Mercury', 'बुध'], ['Smallest', 'सबसे छोटा']],
        [['Pluto', 'प्लूटो'], ['Dwarf', 'बौना']],
      ], ['These facts are from the solar system song.', 'ये बातें सौर मंडल गीत की हैं।']),
    },
    {
      id: 'arts-ch10-rhyme-match',
      kind: 'match',
      title: bi('Match the rhymes', 'तुक मिलाओ'),
      rounds: matchRounds(['Match the words that rhyme.', 'तुक वाले शब्द मिलाओ।'], [
        [['cat', 'cat'], ['bat', 'bat']],
        [['love', 'love'], ['above', 'above']],
        [['hand', 'hand'], ['understand', 'understand']],
        [['mat', 'mat'], ['hat', 'hat']],
        [['star', 'star'], ['far', 'far']],
      ], ['Words that end alike rhyme.', 'समान अंत वाले शब्द तुक में होते हैं।'], 5, 3),
    },
    {
      id: 'arts-ch10-sort',
      kind: 'sort',
      title: bi('Sort the senses', 'इंद्रियाँ बाँटो'),
      rounds: sortRounds(['Sort what you write about a tree.', 'पेड़ के बारे में जो लिखोगे, उसे बाँटो।'], [['Sight', 'दृश्य'], ['Smell', 'सुगंध'], ['Touch', 'स्पर्श']], [
        [['Green leaves', 'हरी पत्तियाँ'], 0], [['Sweet flowers', 'मीठे फूल'], 1], [['Rough bark', 'खुरदरी छाल'], 2], [['Tall trunk', 'ऊँचा तना'], 0], [['Fresh air', 'ताज़ी हवा'], 1], [['Smooth leaf', 'चिकना पत्ता'], 2],
        [['Red fruit', 'लाल फल'], 0], [['Fruit scent', 'फल की महक'], 1], [['Soft moss', 'मुलायम काई'], 2],
      ], 5, 5),
    },
    {
      id: 'arts-ch10-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        orderRound(['Order the planets from the sun.', 'ग्रहों को सूर्य से क्रम में लगाओ।'], [['Mercury', 'बुध'], ['Venus', 'शुक्र'], ['Earth', 'पृथ्वी'], ['Mars', 'मंगल']], ['The song starts Mercury, Venus, Earth, Mars.', 'गीत बुध, शुक्र, पृथ्वी, मंगल से शुरू होता है।']),
        orderRound(['Order the outer planets.', 'बाहरी ग्रहों को क्रम में लगाओ।'], [['Jupiter', 'बृहस्पति'], ['Saturn', 'शनि'], ['Uranus', 'अरुण'], ['Neptune', 'वरुण']], ['After Mars come Jupiter, Saturn, Uranus, Neptune.', 'मंगल के बाद बृहस्पति, शनि, अरुण, वरुण।']),
        orderRound(['Order the steps to write a song on a known tune.', 'जानी धुन पर गीत लिखने के चरण लगाओ।'], [['Pick a known tune', 'जानी धुन चुनो'], ['Sing it', 'उसे गाओ'], ['Write your own words', 'अपने बोल लिखो'], ['Share your song', 'गीत सुनाओ']], ['Tune first, then words, then share.', 'पहले धुन, फिर बोल, फिर सुनाना।']),
        orderRound(['Order the steps of a rhyme scheme.', 'तुक योजना के चरण क्रम में लगाओ।'], [['Line 1: क', 'पंक्ति 1: क'], ['Line 2: ख', 'पंक्ति 2: ख'], ['Line 3: क', 'पंक्ति 3: क'], ['Line 4: ख', 'पंक्ति 4: ख']], ['The pattern is क ख क ख.', 'क्रम क ख क ख है।']),
        orderRound(['Order how to describe a tree.', 'पेड़ का वर्णन करने के चरण लगाओ।'], [['Look at the tree', 'पेड़ को देखो'], ['Smell and touch it', 'सूँघो और छुओ'], ['Write what you sense', 'जो अनुभव हो लिखो'], ['Share it', 'दूसरों को सुनाओ']], ['First observe, then write, then share.', 'पहले देखो, फिर लिखो, फिर सुनाओ।']),
      ],
    },
    {
      id: 'arts-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fill(['The planets ___ around the sun.', 'ग्रह सूर्य के चारों ओर ___ हैं।'], [['revolve', 'घूमते'], ['sleep', 'सोते'], ['sing', 'गाते']], 0, ['Planets revolve around the sun.', 'ग्रह सूर्य के चारों ओर घूमते हैं।']),
        fill(['Rhyming lines 1 and 3 get the ___ letter.', 'तुक वाली पंक्ति 1 और 3 को ___ अक्षर मिलता है।'], [['same', 'एक ही'], ['different', 'अलग'], ['last', 'अंतिम']], 0, ['Rhyming lines share a letter.', 'तुक वाली पंक्तियों का अक्षर एक है।']),
        fill(['Dikshitar wrote ___ nottuswarams.', 'दीक्षितर ने ___ नोट्टूस्वरम लिखे।'], [['39', '39'], ['19', '19'], ['93', '93']], 0, ['He wrote 39.', 'उन्होंने 39 लिखे।']),
        fill(['Do not treat your writing as a ___.', 'अपने लेखन को ___ न समझो।'], [['contest', 'प्रतिस्पर्धा'], ['gift', 'उपहार'], ['song', 'गीत']], 0, ['Take feedback as cooperation, not competition.', 'राय को सहयोग समझो, प्रतिस्पर्धा नहीं।']),
        fill(['The red planet in the song is ___.', 'गीत में लाल ग्रह ___ है।'], [['Mars', 'मंगल'], ['Neptune', 'वरुण'], ['Venus', 'शुक्र']], 0, ['The song says Mars is red.', 'गीत में मंगल लाल है।']),
      ],
    },
  ],
};
