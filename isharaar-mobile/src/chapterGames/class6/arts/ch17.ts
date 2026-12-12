/**
 * Chapter games for Class 6 Arts, chapter 17: Let's Design (आइए, डिजाइन बनाएँ).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch17-`.
 * Test: __tests__/chapterGames/class6/arts/ch17.test.ts.
 */
import { picture } from '@/chapterGames/build';
import { fill, match, order, quiz, sort, trueFalse } from '@/chapterGames/class6/arts/ch15-18-kit';
import type { ChapterGames } from '@/chapterGames/types';

import { face } from '@/lineart/gen/arts/ch15-18-kit';

export const CHAPTER_17_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 17,
  topicId: 'class6.arts.17',
  games: [
    quiz('arts-ch17-stage-quiz', ['Stage craft quiz', 'मंच तकनीक प्रश्नोत्तरी'], ['Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनें।'], [
      {
        q: ['What is another name for the make-up room?', 'रूप-सज्जा कक्ष का दूसरा नाम क्या है?'],
        o: [['Green room', 'ग्रीन कक्ष'], ['Wing', 'विंग'], ['Apron', 'एप्रन']],
        a: 0,
        why: ['The make-up room is called the green room.', 'रूप-सज्जा कक्ष को ग्रीन कक्ष कहते हैं।'],
      },
      {
        q: ['Which part of the stage comes out towards the audience?', 'मंच का कौन-सा भाग दर्शकों की ओर निकला होता है?'],
        o: [['Apron', 'एप्रन'], ['Cyclorama', 'साइक्लोरामा'], ['Side wing', 'साइड विंग']],
        a: 0,
        why: ['The apron is the curved part in front of the stage.', 'एप्रन मंच के आगे का घुमावदार भाग है।'],
      },
      {
        q: ['Actors go on and off the stage through the ___.', 'कलाकार मंच पर ___ से आते-जाते हैं।'],
        o: [['side wings', 'साइड विंग्स'], ['cyclorama', 'साइक्लोरामा'], ['apron', 'एप्रन']],
        a: 0,
        why: ['Side wings help actors enter and leave.', 'साइड विंग्स कलाकारों को आने-जाने में मदद करते हैं।'],
      },
      {
        q: ['Which make-up shows age, job or nature?', 'कौन-सी रूप-सज्जा आयु, पेशा या स्वभाव दिखाती है?'],
        o: [['Character make-up', 'चरित्र रूप-सज्जा'], ['Mime make-up', 'माइम रूप-सज्जा'], ['Straight make-up', 'साधारण रूप-सज्जा']],
        a: 0,
        why: ['Character make-up shows age, job and personality.', 'चरित्र रूप-सज्जा आयु, पेशा और व्यक्तित्व दिखाती है।'],
        scene: picture(d => {
          face(d, [160, 110], 56, 'smile');
          d.line([120, 70], [200, 70], { stroke: 3 });
          d.line([128, 82], [192, 82], { stroke: 3 });
        }),
      },
      {
        q: ['Look at the stage plan. What is the front edge called?', 'मंच का नक्शा देखें। आगे के किनारे का फ्रेम क्या कहलाता है?'],
        o: [['Proscenium', 'प्रोसीनियम'], ['Cyclorama', 'साइक्लोरामा'], ['Green room', 'ग्रीन कक्ष']],
        a: 0,
        why: ['The proscenium is the frame at the front of the stage.', 'प्रोसीनियम मंच के आगे का फ्रेम है।'],
        scene: picture(d => {
          d.rect([80, 50], [240, 150], { stroke: 3 });
          d.line([80, 150], [240, 150], { stroke: 6 });
          d.text([160, 100], { en: 'stage', hi: 'मंच' }, { size: 16 });
          d.text([160, 185], { en: 'audience', hi: 'दर्शक' }, { size: 14 });
        }),
      },
      {
        q: ['What does the cyclorama show?', 'साइक्लोरामा पर क्या दिखाया जाता है?'],
        o: [['Sky or sunrise', 'आकाश या सूर्योदय'], ['The script', 'आलेख'], ['The actors', 'अभिनेता']],
        a: 0,
        why: ['It makes effects like sky, clouds and sunrise.', 'इससे आकाश, बादल और सूर्योदय जैसे प्रभाव बनते हैं।'],
      },
    ]),
    trueFalse('arts-ch17-true-false', ['True or false: theatre craft', 'सही या गलत: रंगमंच कला'], ['Is the sentence true or false?', 'वाक्य सही है या गलत?'], [
      { s: ['Make-up is only to look pretty.', 'रूप-सज्जा केवल सुंदर दिखने के लिए होती है।'], t: false, why: ['It is also a practical need: visibility, character, light.', 'यह दृश्यता, पात्र और प्रकाश के लिए भी जरूरी है।'] },
      { s: ['Strong stage light can make the face look pale.', 'तेज मंच-प्रकाश चेहरे को फीका दिखा सकता है।'], t: true, why: ['Make-up balances this.', 'रूप-सज्जा इसे संतुलित करती है।'] },
      { s: ['A costume can show the character\'s job.', 'वस्त्र पात्र का व्यवसाय दिखा सकते हैं।'], t: true, why: ['Police, lawyer and doctor dress differently.', 'पुलिस, वकील और डॉक्टर के वस्त्र अलग होते हैं।'] },
      { s: ['Jeans were worn in Shivaji\'s time.', 'शिवाजी के समय जींस पहनी जाती थी।'], t: false, why: ['Jeans did not exist then. Costume must fit the time.', 'तब जींस नहीं थी। वस्त्र समय के अनुकूल हों।'] },
      { s: ['In stage areas, "U" means up, the back.', 'मंच के क्षेत्रों में “U” का अर्थ अप, यानी पीछे है।'], t: true, why: ['Up is far from the audience.', 'अप दर्शकों से दूर का भाग है।'] },
      { s: ['A script is only a story told in sentences.', 'आलेख केवल वाक्यों में कही कहानी है।'], t: false, why: ['A script is written as a conversation.', 'आलेख बातचीत के रूप में लिखा जाता है।'] },
    ]),
    fill('arts-ch17-fill', ['Fill in the blank', 'खाली जगह भरो'], ['Pick the word that fits.', 'सही शब्द चुनें।'], [
      { s: ['A story has a beginning, a middle and an ___.', 'कहानी के आरंभ, मध्य और ___ होते हैं।'], o: [['end', 'अंत'], ['apron', 'एप्रन']], a: 0, why: ['The three parts are beginning, middle and end.', 'तीन भाग हैं: आरंभ, मध्य और अंत।'] },
      { s: ['A problem between characters is called ___.', 'पात्रों के बीच की समस्या ___ कहलाती है।'], o: [['conflict', 'द्वंद्व'], ['costume', 'वस्त्र'], ['wing', 'विंग']], a: 0, why: ['Conflict moves the story on.', 'द्वंद्व कहानी को आगे बढ़ाता है।'] },
      { s: ['Jewellery, crown and belt are part of ___.', 'आभूषण, मुकुट और बेल्ट ___ का भाग हैं।'], o: [['styling', 'स्टाइलिंग'], ['cloth', 'वस्त्र'], ['colour', 'रंग']], a: 0, why: ['Styling means the extra things.', 'स्टाइलिंग यानी अतिरिक्त सामग्री।'] },
      { s: ['DR on the stage means down ___.', 'मंच पर DR का अर्थ डाउन ___ है।'], o: [['right', 'राइट'], ['left', 'लेफ्ट']], a: 0, why: ['R stands for right.', 'R का अर्थ राइट है।'] },
      { s: ['Before electricity, plays used sunlight or oil ___.', 'बिजली से पहले नाटक धूप या तेल के ___ में होते थे।'], o: [['lamps', 'दीयों'], ['bulbs', 'बल्बों']], a: 0, why: ['Bulbs came later with electricity.', 'बल्ब बिजली के बाद आए।'] },
    ]),
    match(
      'arts-ch17-match-parts',
      ['Match the stage word and its meaning', 'मंच शब्द और अर्थ मिलाओ'],
      ['Join each word to what it means.', 'हर शब्द को उसके अर्थ से मिलाओ।'],
      [
        { pairs: [[['Side wings', 'साइड विंग्स'], ['Actors enter and leave', 'कलाकार आते-जाते हैं']], [['Apron', 'एप्रन'], ['Curved front part', 'आगे का घुमावदार भाग']], [['Cyclorama', 'साइक्लोरामा'], ['Back cloth for sky', 'आकाश वाला पिछला कपड़ा']]] },
        { p: ['Match the area and its name.', 'क्षेत्र और उसका नाम मिलाओ।'], pairs: [[['C', 'C'], ['Centre', 'सेंटर']], [['UL', 'UL'], ['Up left', 'अप लेफ्ट']], [['DR', 'DR'], ['Down right', 'डाउन राइट']]] },
        { p: ['Match the make-up and its use.', 'रूप-सज्जा और उसका उपयोग मिलाओ।'], pairs: [[['Character', 'चरित्र'], ['Age, job, nature', 'आयु, पेशा, स्वभाव']], [['Special effects', 'विशेष प्रभाव'], ['Scars or horns', 'घाव या सींग']], [['Fantasy', 'काल्पनिक'], ['New strange beings', 'अनोखे नए पात्र']]] },
        { p: ['Match the costume factor and an example.', 'वस्त्र का कारक और उदाहरण मिलाओ।'], pairs: [[['Job', 'व्यवसाय'], ['Doctor', 'डॉक्टर']], [['Place', 'स्थान'], ['Karnataka or Bengal', 'कर्नाटक या बंगाल']], [['Time', 'समय'], ['Shivaji\'s era', 'शिवाजी का काल']]] },
        { p: ['Match the part of a story and its question.', 'कहानी का भाग और उसका प्रश्न मिलाओ।'], pairs: [[['Beginning', 'आरंभ'], ['Who are the characters?', 'पात्र कौन हैं?']], [['Middle', 'मध्य'], ['What is the problem?', 'समस्या क्या है?']], [['End', 'अंत'], ['Is it solved?', 'क्या हल होती है?']]] },
      ],
    ),
    sort('arts-ch17-sort', ['Sort the ideas', 'विचारों को बाँटो'], ['Put each item in the right group.', 'हर चीज़ को सही समूह में रखो।'], [
      { p: ['Make-up or costume?', 'रूप-सज्जा या वस्त्र-विन्यास?'], bins: [['Make-up', 'रूप-सज्जा'], ['Costume', 'वस्त्र-विन्यास']], items: [[['Green room', 'ग्रीन कक्ष'], 0], [['Face colours', 'चेहरे के रंग'], 0], [['Dupatta', 'दुपट्टा'], 1], [['Crown and belt', 'मुकुट और बेल्ट'], 1]] },
      { p: ['Stage part or stage area?', 'मंच का भाग या क्षेत्र?'], bins: [['Part of the stage', 'मंच का भाग'], ['Area of the stage', 'मंच का क्षेत्र']], items: [[['Apron', 'एप्रन'], 0], [['Cyclorama', 'साइक्लोरामा'], 0], [['DC', 'DC'], 1], [['UL', 'UL'], 1]] },
      { p: ['Which part of the story?', 'कहानी का कौन-सा भाग?'], bins: [['Beginning', 'आरंभ'], ['Middle', 'मध्य'], ['End', 'अंत']], items: [[['Who and where', 'कौन और कहाँ'], 0], [['The problem grows', 'समस्या बढ़ती है'], 1], [['The problem is solved', 'समस्या सुलझती है'], 2], [['Characters are met', 'पात्रों का परिचय'], 0]] },
      { p: ['Old or modern lighting?', 'पुरानी या आधुनिक रोशनी?'], bins: [['Long ago', 'पहले'], ['Now', 'अब']], items: [[['Oil lamps', 'तेल के दीये'], 0], [['Daylight on stage', 'मंच पर धूप'], 0], [['Electric bulbs', 'बिजली के बल्ब'], 1], [['Indoor hall', 'भवन के भीतर'], 1]] },
      { p: ['Story or conversation?', 'कहानी या वार्तालाप?'], bins: [['Story', 'कहानी'], ['Conversation', 'वार्तालाप']], items: [[['A telling of events', 'घटनाओं का वर्णन'], 0], [['Speaking in turns', 'बारी-बारी से बोलना'], 1], [['Shopkeeper and customer', 'दुकानदार और ग्राहक'], 1]] },
    ]),
    order('arts-ch17-order', ['Put the steps in order', 'क्रम में लगाओ'], ['Arrange the steps.', 'चरण क्रम में लगाओ।'], [
      { p: ['Designing a character.', 'पात्र का अभिकल्पन।'], items: [['Choose a real person', 'एक वास्तविक व्यक्ति चुनें'], ['Draw the make-up plan', 'रूप-सज्जा योजना बनाएँ'], ['Plan the costume', 'वस्त्र-विन्यास की योजना बनाएँ'], ['Decide where to stage it', 'तय करें कि मंचन कहाँ होगा']] },
      { p: ['Parts of a story.', 'कहानी के भाग।'], items: [['Beginning', 'आरंभ'], ['Middle', 'मध्य'], ['End', 'अंत']] },
      { p: ['Light on the stage through time.', 'मंच की रोशनी का समय।'], items: [['Plays in daylight or by oil lamps', 'नाटक धूप या तेल के दीयों में'], ['Electricity and bulbs arrive', 'बिजली और बल्ब आए'], ['Light can be controlled', 'प्रकाश को नियंत्रित किया जा सका'], ['Plays move inside a hall', 'नाटक भवन के भीतर होने लगे']] },
      { p: ['The story circle game.', 'कहानी घेरे का खेल।'], items: [['Sit in a circle', 'घेरा बनाकर बैठें'], ['Teacher says the first line', 'शिक्षक पहला वाक्य बोलते हैं'], ['Each child adds a line', 'हर बच्चा एक पंक्ति जोड़ता है'], ['The last children finish it', 'अंतिम बच्चे कहानी पूरी करते हैं']] },
      { p: ['Writing a shop talk.', 'दुकान की बातचीत लिखना।'], items: [['Customer asks', 'ग्राहक पूछता है'], ['Shopkeeper answers', 'दुकानदार उत्तर देता है'], ['Customer replies', 'ग्राहक जवाब देता है'], ['Shopkeeper ends the talk', 'दुकानदार बात पूरी करता है']] },
    ]),
  ],
};
