/**
 * Chapter games for Class 6 Arts, chapter 9: Diversity in Indian Music (भारतीय संगीत में विविधता).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch9-`.
 * Test: __tests__/chapterGames/class6/arts/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { fill, matchRounds, orderRound, quiz, sortRounds, tf } from '@/chapterGames/class6/arts/ch6to10-games';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, ground, thing } from '@/lineart/gen/figures';

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 9,
  topicId: 'class6.arts.9',
  games: [
    {
      id: 'arts-ch9-songs-quiz',
      kind: 'quiz',
      title: bi('Songs of India quiz', 'भारत के गीत: प्रश्नोत्तरी'),
      intro: bi('Look and choose.', 'देखो और चुनो।'),
      rounds: [
        quiz(['Which bird is called in the Manipuri song?', 'मणिपुरी गीत में किस पक्षी को बुलाते हैं?'], [['Ureet', 'उरीत'], ['Parrot', 'तोता'], ['Crow', 'कौआ']], 0, ['We clap and call the Ureet bird.', 'हम ताली बजाकर उरीत पक्षी को बुलाते हैं।'], picture(d => { animal(d, 'bird', { at: [160, 110], scale: 2 }); })),
        quiz(['Vanchippattu is a song of a...', 'वंचिपट्टु किसका गीत है?'], [['Boat race', 'नौका दौड़'], ['Harvest', 'फसल कटाई'], ['Festival of kites', 'पतंग उत्सव']], 0, ['It is sung during the boat race in Kerala.', 'यह केरल की नौका दौड़ में गाया जाता है।']),
        quiz(['Where was Bhupen Hazarika born?', 'भूपेन हजारिका का जन्म कहाँ हुआ?'], [['Sadiya, Assam', 'सदिया, असम'], ['Pune', 'पुणे'], ['Kochi', 'कोच्चि']], 0, ['He was born in Sadiya, Assam, in 1926.', 'उनका जन्म 1926 में असम के सदिया में हुआ।']),
        quiz(['Which dance is done at Navratri in Gujarat?', 'गुजरात में नवरात्रि पर कौन-सा नृत्य होता है?'], [['Garba', 'गरबा'], ['Bhangra', 'भांगड़ा'], ['Kathak', 'कथक']], 0, ['Garba is the folk dance of Navratri.', 'गरबा नवरात्रि का लोक नृत्य है।'], picture(d => { ground(d); front(d, { at: [160, 196], pose: 'armsOut', look: 'girl', height: 115 }); })),
        quiz(['Where is a shabad sung?', 'शबद कहाँ गाया जाता है?'], [['Gurdwara', 'गुरुद्वारा'], ['Fort', 'किला'], ['Boat', 'नाव']], 0, ['Shabads are songs of the gurdwara.', 'शबद गुरुद्वारे के गीत हैं।']),
        quiz(['Whom does the Marathi song praise?', 'मराठी गीत किसकी प्रशंसा करता है?'], [['Shivaji Maharaj', 'शिवाजी महाराज'], ['A sailor', 'नाविक'], ['A bird', 'पक्षी']], 0, ['It praises Chhatrapati Shivaji Maharaj.', 'यह छत्रपति शिवाजी महाराज की प्रशंसा करता है।'], picture(d => { thing(d, 'star', { at: [160, 110], size: 45 }); })),
      ],
    },
    {
      id: 'arts-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: Indian music', 'सही या गलत: भारतीय संगीत'),
      rounds: [
        tf(['Each region of India has songs in its own language.', 'भारत के हर क्षेत्र के गीत अपनी भाषा में हैं।'], true, ['This is the diversity of Indian music.', 'यही भारतीय संगीत की विविधता है।']),
        tf(['Garba is a boat race song.', 'गरबा नौका दौड़ का गीत है।'], false, ['Garba is a dance of Gujarat.', 'गरबा गुजरात का नृत्य है।']),
        tf(['Bhupen Hazarika received the Bharat Ratna.', 'भूपेन हजारिका को भारत रत्न मिला।'], true, ['He was also a singer and composer.', 'वे गायक और संगीतकार भी थे।']),
        tf(['A shabad is a Christian hymn.', 'शबद एक ईसाई भजन है।'], false, ['A shabad is sung in the gurdwara.', 'शबद गुरुद्वारे में गाया जाता है।']),
        tf(['Sant Tukaram wrote an abhang.', 'संत तुकाराम ने अभंग लिखा।'], true, ['An abhang kirtan is Marathi devotional music.', 'अभंग कीर्तन मराठी भक्ति संगीत है।']),
        tf(['The Sufi song says only a few people have God in them.', 'सूफी गीत कहता है कि केवल कुछ में ईश्वर है।'], false, ['It says the same divine spirit is in everyone.', 'वह कहता है कि सबके भीतर एक ही दिव्यता है।']),
      ],
    },
    {
      id: 'arts-ch9-match',
      kind: 'match',
      title: bi('Match region and song', 'क्षेत्र और गीत मिलाओ'),
      rounds: matchRounds(['Match each region with its song.', 'क्षेत्र को उसके गीत से मिलाओ।'], [
        [['Manipur', 'मणिपुर'], ['Ureet bird song', 'उरीत पक्षी गीत']],
        [['Kerala', 'केरल'], ['Vanchippattu', 'वंचिपट्टु']],
        [['Assam', 'असम'], ['Love for the earth', 'धरती से प्रेम']],
        [['Gujarat', 'गुजरात'], ['Garba', 'गरबा']],
        [['Karnataka', 'कर्नाटक'], ['Chitradurga fort song', 'चित्रदुर्ग किला गीत']],
        [['Maharashtra', 'महाराष्ट्र'], ['Shivaji praise', 'शिवाजी की प्रशंसा']],
      ], ['Each song is from its own region.', 'हर गीत अपने क्षेत्र का है।']),
    },
    {
      id: 'arts-ch9-sort',
      kind: 'sort',
      title: bi('Sort the languages', 'भाषाएँ बाँटो'),
      rounds: sortRounds(['Put each language in its state.', 'हर भाषा को उसके राज्य में रखो।'], [['Kerala', 'केरल'], ['Gujarat', 'गुजरात'], ['Assam', 'असम']], [
        [['Malayalam', 'मलयालम'], 0], [['Gujarati', 'गुजराती'], 1], [['Assamese', 'असमिया'], 2], [['Vanchippattu', 'वंचिपट्टु'], 0], [['Garba', 'गरबा'], 1], [['Bhupen Hazarika', 'भूपेन हजारिका'], 2],
        [['Boat race', 'नौका दौड़'], 0], [['Navratri', 'नवरात्रि'], 1], [['Sadiya', 'सदिया'], 2],
      ], 5, 5),
    },
    {
      id: 'arts-ch9-styles-sort',
      kind: 'sort',
      title: bi('What kind of music?', 'कौन-सा संगीत?'),
      rounds: sortRounds(['Sort the songs by style.', 'गीतों को शैली से बाँटो।'], [['Devotional', 'भक्ति'], ['Folk', 'लोक']], [
        [['Shabad', 'शबद'], 0], [['Garba', 'गरबा'], 1], [['Abhang kirtan', 'अभंग कीर्तन'], 0], [['Vanchippattu', 'वंचिपट्टु'], 1], [['Church hymn', 'चर्च भजन'], 0], [['Chitradurga folk song', 'चित्रदुर्ग लोकगीत'], 1],
      ], 5, 5),
    },
    {
      id: 'arts-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        orderRound(['Order the steps to learn a song.', 'गीत सीखने के चरण क्रम में लगाओ।'], [['Listen to the song', 'गीत सुनो'], ['Learn the words', 'बोल सीखो'], ['Sing with the group', 'समूह में गाओ'], ['Perform for friends', 'मित्रों के सामने गाओ']], ['First listen, then learn, then perform.', 'पहले सुनो, फिर सीखो, फिर प्रस्तुत करो।']),
        orderRound(['Order from the north-east to the west.', 'पूर्वोत्तर से पश्चिम की ओर क्रम लगाओ।'], [['Manipur', 'मणिपुर'], ['Assam', 'असम'], ['Maharashtra', 'महाराष्ट्र'], ['Gujarat', 'गुजरात']], ['Going west: Manipur, Assam, Maharashtra, Gujarat.', 'पश्चिम की ओर: मणिपुर, असम, महाराष्ट्र, गुजरात।']),
        orderRound(['Order the years of Bhupen Hazarika.', 'भूपेन हजारिका के वर्ष क्रम में लगाओ।'], [['1926: born', '1926: जन्म'], ['Songs and films', 'गीत और फिल्में'], ['Bharat Ratna', 'भारत रत्न'], ['2011: passed away', '2011: निधन']], ['He was born in 1926 and died in 2011.', 'उनका जन्म 1926 में और निधन 2011 में हुआ।']),
        orderRound(['Order the rowing song steps.', 'नाव गीत के चरण क्रम में लगाओ।'], [['Get in the boat', 'नाव में बैठो'], ['Start rowing', 'चप्पू चलाओ'], ['Sing in rhythm', 'लय में गाओ']], ['Rowers sing in rhythm as they row.', 'नाविक चप्पू चलाते हुए लय में गाते हैं।']),
        orderRound(['Order the number of years 1926 to 2011.', 'वर्ष कम से अधिक क्रम में लगाओ।'], [['1926', '1926'], ['1947', '1947'], ['2011', '2011']], ['1926 comes first, then 1947, then 2011.', '1926, फिर 1947, फिर 2011।']),
      ],
    },
    {
      id: 'arts-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fill(['Garba is a folk dance of ___.', 'गरबा ___ का लोक नृत्य है।'], [['Gujarat', 'गुजरात'], ['Kerala', 'केरल'], ['Assam', 'असम']], 0, ['Garba comes from Gujarat.', 'गरबा गुजरात का है।']),
        fill(['The Manipuri song calls the ___ bird.', 'मणिपुरी गीत ___ पक्षी को बुलाता है।'], [['Ureet', 'उरीत'], ['Peacock', 'मोर'], ['Owl', 'उल्लू']], 0, ['The Ureet bird is called by clapping.', 'उरीत पक्षी को ताली से बुलाते हैं।']),
        fill(['Bhupen Hazarika was awarded the ___.', 'भूपेन हजारिका को ___ मिला।'], [['Bharat Ratna', 'भारत रत्न'], ['Olympic medal', 'ओलंपिक पदक'], ['Nobel Prize', 'नोबेल पुरस्कार']], 0, ['He received the Bharat Ratna.', 'उन्हें भारत रत्न मिला।']),
        fill(['Garba uses dandiya ___ and claps.', 'गरबा में डांडिया ___ और ताली होती है।'], [['sticks', 'छड़ियाँ'], ['flutes', 'बाँसुरियाँ'], ['bells', 'घंटियाँ']], 0, ['Dandiya sticks keep the laya.', 'डांडिया की छड़ियाँ लय बनाती हैं।']),
        fill(['Learning songs of many styles shows local ___.', 'कई शैलियाँ सीखने से स्थानीय ___ समझ आती है।'], [['culture', 'संस्कृति'], ['weather', 'मौसम'], ['maps', 'नक्शे']], 0, ['Songs teach us local culture and tradition.', 'गीत स्थानीय संस्कृति और परंपरा सिखाते हैं।']),
      ],
    },
  ],
};
