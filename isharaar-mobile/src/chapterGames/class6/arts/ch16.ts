/**
 * Chapter games for Class 6 Arts, chapter 16: Unveiling Feelings! (भावों का अनावरण!).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch16-`.
 * Test: __tests__/chapterGames/class6/arts/ch16.test.ts.
 */
import { picture } from '@/chapterGames/build';
import { fill, match, order, quiz, sort, trueFalse } from '@/chapterGames/class6/arts/ch15-18-kit';
import type { ChapterGames } from '@/chapterGames/types';
import { face, mask } from '@/lineart/gen/arts/ch15-18-kit';

export const CHAPTER_16_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 16,
  topicId: 'class6.arts.16',
  games: [
    quiz('arts-ch16-rasa-quiz', ['Feelings and rasas quiz', 'भाव और रस प्रश्नोत्तरी'], ['Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनें।'], [
      {
        q: ['How many rasas are in the Navras?', 'नवरस में कितने रस हैं?'],
        o: [['9', '9'], ['50', '50'], ['100', '100']],
        a: 0,
        why: ['Navras means nine rasas.', 'नवरस का अर्थ है नौ रस।'],
      },
      {
        q: ['Look at the face. Which ras is it?', 'चेहरा देखें। यह कौन-सा रस है?'],
        o: [['Raudra (anger)', 'रौद्र (क्रोध)'], ['Shant (peace)', 'शांत (शांति)'], ['Hasya (joy)', 'हास्य (खुशी)']],
        a: 0,
        why: ['Eyebrows pulled down show anger, the Raudra ras.', 'नीचे खिंची भौंहें क्रोध दिखाती हैं, यह रौद्र रस है।'],
        scene: picture(d => face(d, [160, 110], 56, 'angry')),
      },
      {
        q: ['Look at the face. Which ras is it?', 'चेहरा देखें। यह कौन-सा रस है?'],
        o: [['Shant (peace)', 'शांत (शांति)'], ['Bhayanak (fear)', 'भयानक (डर)'], ['Raudra (anger)', 'रौद्र (क्रोध)']],
        a: 0,
        why: ['A calm face with closed eyes shows peace, the Shant ras.', 'बंद आँखों वाला शांत चेहरा शांत रस है।'],
        scene: picture(d => face(d, [160, 110], 56, 'calm')),
      },
      {
        q: ['What is "bhav"?', '“भाव” क्या है?'],
        o: [['The steady state of the mind', 'मन का स्थायी भाव'], ['A kind of mask', 'एक प्रकार का मुखौटा'], ['A Greek god', 'एक ग्रीक देवता']],
        a: 0,
        why: ['Bhav is the lasting idea or attitude of the mind.', 'भाव मन का स्थायी विचार या दृष्टिकोण है।'],
      },
      {
        q: ['Who wrote the Natyashastra?', 'नाट्यशास्त्र किसने लिखा?'],
        o: [['Bharat Muni', 'भरत मुनि'], ['Brahma', 'ब्रह्मा'], ['Dionysus', 'डायनोसिस']],
        a: 0,
        why: ['Bharat Muni wrote it to make the Natya Veda simple.', 'भरत मुनि ने नाट्य वेद को सरल करने के लिए इसे लिखा।'],
      },
      {
        q: ['Which three help us show a feeling?', 'भाव दिखाने में कौन-से तीन साधन मदद करते हैं?'],
        o: [['Face, voice, body language', 'चेहरा, स्वर, देहभाषा'], ['Costume, stage, light', 'वेशभूषा, मंच, रोशनी'], ['Paper, glue, paint', 'कागज, गोंद, रंग']],
        a: 0,
        why: ['In the hot seat we used face, voice and body.', 'हॉट सीट में हमने चेहरा, स्वर और शरीर का प्रयोग किया।'],
      },
    ]),
    trueFalse('arts-ch16-true-false', ['True or false: theatre', 'सही या गलत: रंगमंच'], ['Is the sentence true or false?', 'वाक्य सही है या गलत?'], [
      { s: ['In a theatre class, a wrong answer is laughed at.', 'रंगमंच कक्षा में गलत उत्तर पर हँसा जाता है।'], t: false, why: ['Nobody laughs. All ideas are welcome.', 'कोई नहीं हँसता। सभी विचारों का स्वागत है।'] },
      { s: ['The Natyashastra is called the fifth Veda.', 'नाट्यशास्त्र को पाँचवाँ वेद भी कहा जाता है।'], t: true, why: ['It holds the four Vedas and more.', 'इसमें चारों वेद और बहुत कुछ शामिल है।'] },
      { s: ['We can feel two feelings at the same time.', 'हम एक ही समय में दो भाव महसूस कर सकते हैं।'], t: true, why: ['Losing a game and being cheated gives sadness and anger.', 'खेल हारने और धोखे से दुख और गुस्सा दोनों होते हैं।'] },
      { s: ['Greek theatre is from the 5th century BC.', 'ग्रीक रंगमंच ईसा पूर्व पाँचवीं शताब्दी का है।'], t: true, why: ['It is the oldest known performing art outside India.', 'भारत के बाहर यह सबसे पुराना ज्ञात रंगमंच है।'] },
      { s: ['Greek tragedies had happy endings.', 'ग्रीक त्रासदियों का अंत सुखद होता था।'], t: false, why: ['Tragedies were serious with sad endings.', 'त्रासदी गंभीर और दुखद अंत वाली होती थी।'] },
      { s: ['A balloon mask dries in one minute.', 'गुब्बारे का मुखौटा एक मिनट में सूख जाता है।'], t: false, why: ['It can take about three days.', 'इसमें लगभग तीन दिन लग सकते हैं।'] },
    ]),
    fill('arts-ch16-fill', ['Fill in the blank', 'खाली जगह भरो'], ['Pick the word that fits.', 'सही शब्द चुनें।'], [
      { s: ['The nine rasas are called ___.', 'नौ रसों को ___ कहते हैं।'], o: [['Navras', 'नवरस'], ['Natya', 'नाट्य']], a: 0, why: ['Nav means nine, ras means feeling.', 'नव का अर्थ नौ और रस का अर्थ अनुभव।'] },
      { s: ['Raudra is the ras of ___.', 'रौद्र ___ का रस है।'], o: [['anger', 'क्रोध'], ['fear', 'डर'], ['love', 'प्यार']], a: 0, why: ['Raudra means anger.', 'रौद्र का अर्थ क्रोध है।'] },
      { s: ['In hot seat we react when we hear ___.', 'हॉट सीट में ___ सुनकर हम प्रतिक्रिया देते हैं।'], o: [['Dekho', 'देखो'], ['Ruko', 'रुको']], a: 0, why: ['The story stops and we hear "Dekho".', 'कहानी रुकती है और “देखो” सुनाई देता है।'] },
      { s: ['A Greek mask shows the ___, not the actor.', 'यूनानी मुखौटा ___ को दिखाता है, कलाकार को नहीं।'], o: [['character', 'पात्र'], ['audience', 'दर्शक']], a: 0, why: ['The mask helps portray the character.', 'मुखौटा पात्र को चित्रित करने में मदद करता है।'] },
      { s: ['A paper mask is made on a ___.', 'कागज का मुखौटा ___ पर बनता है।'], o: [['balloon', 'गुब्बारे'], ['drum', 'ढोल'], ['pot', 'घड़े']], a: 0, why: ['Wet paper goes on half of a balloon.', 'गीला कागज गुब्बारे के आधे हिस्से पर लगता है।'] },
    ]),
    match(
      'arts-ch16-match-rasa',
      ['Match the ras and its meaning', 'रस और उसका अर्थ मिलाओ'],
      ['Join each ras to its feeling.', 'हर रस को उसके भाव से मिलाओ।'],
      [
        { pairs: [[['Veer', 'वीर'], ['Bravery', 'वीरता']], [['Karun', 'करुण'], ['Sadness', 'दुख']], [['Hasya', 'हास्य'], ['Joy', 'खुशी']]] },
        { pairs: [[['Bhayanak', 'भयानक'], ['Fear', 'डर']], [['Raudra', 'रौद्र'], ['Anger', 'क्रोध']], [['Shant', 'शांत'], ['Peace', 'शांति']]] },
        { pairs: [[['Shringar', 'शृंगार'], ['Love and beauty', 'प्यार, सुंदरता']], [['Adbhut', 'अद्भुत'], ['Wonder', 'आश्चर्य']], [['Vibhatsa', 'वीभत्स'], ['Disgust', 'घृणा']]] },
        { p: ['Match the Veda and what Brahma took.', 'वेद और ब्रह्मा ने जो लिया, मिलाओ।'], pairs: [[['Rigveda', 'ऋग्वेद'], ['Text', 'पाठ']], [['Yajurveda', 'यजुर्वेद'], ['Acting', 'अभिनय']], [['Samaveda', 'सामवेद'], ['Music', 'संगीत']], [['Atharvaveda', 'अथर्ववेद'], ['Ras', 'रस']]] },
        { p: ['Match the Greek word and its meaning.', 'ग्रीक शब्द और अर्थ मिलाओ।'], pairs: [[['Tragodia', 'ट्रैगोडीया'], ['Goat song', 'बकरों का गीत']], [['Komos', 'कोमोस'], ['Joy', 'आनंद']], [['Tragedy', 'त्रासदी'], ['Sad ending', 'दुखद अंत']]] },
      ],
    ),
    sort('arts-ch16-sort', ['Sort the ideas', 'विचारों को बाँटो'], ['Put each item in the right group.', 'हर चीज़ को सही समूह में रखो।'], [
      { p: ['Sort the rasas.', 'रसों को बाँटो।'], bins: [['Happy feelings', 'सुखद भाव'], ['Hard feelings', 'कठिन भाव']], items: [[['Hasya', 'हास्य'], 0], [['Shant', 'शांत'], 0], [['Karun', 'करुण'], 1], [['Bhayanak', 'भयानक'], 1], [['Raudra', 'रौद्र'], 1]] },
      { p: ['Greek or Indian?', 'ग्रीक या भारतीय?'], bins: [['Greek', 'ग्रीक'], ['Indian', 'भारतीय']], items: [[['Tragedy', 'त्रासदी'], 0], [['Comedy', 'हास्य नाटक'], 0], [['Navras', 'नवरस'], 1], [['Natyashastra', 'नाट्यशास्त्र'], 1]] },
      { p: ['Where does it go?', 'यह कहाँ जाता है?'], bins: [['Half mask', 'आधा मुखौटा'], ['Balloon mask', 'गुब्बारे का मुखौटा']], items: [[['Card', 'गत्ता'], 0], [['Ribbon holes', 'रिबन के छेद'], 0], [['Balloon', 'गुब्बारा'], 1], [['Wet newspaper', 'गीला अखबार'], 1]] },
      { p: ['Face, voice or body?', 'चेहरा, स्वर या देहभाषा?'], bins: [['Face', 'चेहरा'], ['Voice and body', 'स्वर और देह']], items: [[['Eyebrows', 'भौंहें'], 0], [['Shouting', 'चिल्लाना'], 1], [['Stamping feet', 'पैर पटकना'], 1], [['Smile', 'मुस्कान'], 0]] },
      { p: ['Which game step?', 'खेल का कौन-सा चरण?'], bins: [['Music plays', 'संगीत बजता है'], ['Music stops', 'संगीत रुकता है']], items: [[['Walk around the circle', 'घेरे में घूमना'], 0], [['Show the ras', 'रस दिखाना'], 1], [['Out if you cannot', 'न दिखा सके तो बाहर'], 1]] },
    ]),
    order('arts-ch16-order', ['Put the steps in order', 'क्रम में लगाओ'], ['Arrange the steps.', 'चरण क्रम में लगाओ।'], [
      { p: ['The story of Natyashastra.', 'नाट्यशास्त्र की कहानी।'], items: [['Brahma sees lazy gods', 'ब्रह्मा आलसी देवताओं को देखते हैं'], ['Brahma makes the Natya Veda', 'ब्रह्मा नाट्य वेद रचते हैं'], ['Gods cannot understand it', 'देवता उसे समझ नहीं पाते'], ['Bharat Muni writes it simply', 'भरत मुनि उसे सरल लिखते हैं'], ['Gods enjoy the show', 'देवता प्रस्तुति का आनंद लेते हैं']] },
      { p: ['The balloon mask.', 'गुब्बारे का मुखौटा।'], items: [['Tear and wet paper', 'कागज फाड़कर गीला करें'], ['Cover half the balloon', 'गुब्बारे का आधा भाग ढकें'], ['Add 5 to 6 layers and dry', '5-6 परतें लगाकर सुखाएँ'], ['Pop the balloon and cut', 'गुब्बारा फोड़कर काटें'], ['Paint the mask', 'मुखौटे में रंग भरें']] },
      { p: ['The half mask.', 'आधा मुखौटा।'], items: [['Fold the paper in half', 'कागज को आधा मोड़ें'], ['Draw eyes and nose', 'आँख और नाक बनाएँ'], ['Cut and make ear holes', 'काटें और कान के पास छेद करें'], ['Decorate it', 'सजाएँ']] },
      { p: ['The hot seat game.', 'हॉट सीट का खेल।'], items: [['Head down, eyes closed', 'सिर नीचे, आँखें बंद'], ['Listen to the story', 'कहानी सुनें'], ['Story stops, hear "Dekho"', 'कहानी रुके, “देखो” सुनें'], ['Look up and react', 'ऊपर देखें और प्रतिक्रिया दें']] },
      { p: ['Greek theatre through time.', 'ग्रीक रंगमंच का समय।'], items: [['Hymns for Dionysus', 'डायनोसिस के भजन'], ['Goat song: tragedy', 'बकरों का गीत: त्रासदी'], ['Sad plays with masks', 'मुखौटों वाले दुखद नाटक'], ['Happy plays: comedy', 'सुखद नाटक: हास्य']] },
    ]),
    quiz('arts-ch16-mask-quiz', ['Mask picture quiz', 'मुखौटा चित्र प्रश्नोत्तरी'], ['Look at the mask and answer.', 'मुखौटा देखकर उत्तर दें।'], [
      {
        q: ['Which kind of Greek play has this mask?', 'यह मुखौटा किस प्रकार के ग्रीक नाटक का है?'],
        o: [['Tragedy', 'त्रासदी'], ['Comedy', 'हास्य नाटक']],
        a: 0,
        why: ['The sad mask belongs to a tragedy.', 'उदास मुखौटा त्रासदी का है।'],
        scene: picture(d => mask(d, [160, 100], 60, 'sad')),
      },
      {
        q: ['Which kind of Greek play has this mask?', 'यह मुखौटा किस प्रकार के ग्रीक नाटक का है?'],
        o: [['Comedy', 'हास्य नाटक'], ['Tragedy', 'त्रासदी']],
        a: 0,
        why: ['The smiling mask belongs to a comedy.', 'मुस्कुराता मुखौटा हास्य नाटक का है।'],
        scene: picture(d => mask(d, [160, 100], 60, 'happy')),
      },
      {
        q: ['Look at the face. Which ras is it?', 'चेहरा देखें। यह कौन-सा रस है?'],
        o: [['Bhayanak (fear)', 'भयानक (डर)'], ['Karun (sadness)', 'करुण (दुख)'], ['Veer (bravery)', 'वीर (साहस)']],
        a: 0,
        why: ['Wide eyes and a shaky mouth show fear.', 'फैली आँखें और काँपता मुँह डर दिखाते हैं।'],
        scene: picture(d => face(d, [160, 110], 56, 'scared')),
      },
      {
        q: ['Look at the face. Which ras is it?', 'चेहरा देखें। यह कौन-सा रस है?'],
        o: [['Adbhut (wonder)', 'अद्भुत (आश्चर्य)'], ['Hasya (joy)', 'हास्य (खुशी)'], ['Shant (peace)', 'शांत (शांति)']],
        a: 0,
        why: ['Round eyes and an open mouth show wonder.', 'गोल आँखें और खुला मुँह आश्चर्य दिखाते हैं।'],
        scene: picture(d => face(d, [160, 110], 56, 'wonder')),
      },
      {
        q: ['Look at the face. Which ras is it?', 'चेहरा देखें। यह कौन-सा रस है?'],
        o: [['Karun (sadness)', 'करुण (दुख)'], ['Raudra (anger)', 'रौद्र (क्रोध)'], ['Hasya (joy)', 'हास्य (खुशी)']],
        a: 0,
        why: ['Eyebrows raised inside and a down mouth show sadness.', 'अंदर उठी भौंहें और झुका मुँह दुख दिखाते हैं।'],
        scene: picture(d => face(d, [160, 110], 56, 'sad')),
      },
    ]),
  ],
};
