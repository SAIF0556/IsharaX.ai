/**
 * Chapter games for Class 6 Arts, chapter 3: Portraits (व्यक्ति-चित्रण).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch3-`.
 * Test: __tests__/chapterGames/class6/arts/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { slideRounds } from '@/chapterGames/class6/arts/ch1-5-helpers';
import type { ChapterGames } from '@/chapterGames/types';
import { face } from '@/lineart/gen/arts/ch1-5-kit';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 3,
  topicId: 'class6.arts.3',
  games: [
    {
      id: 'arts-ch3-portrait-quiz',
      kind: 'quiz',
      title: bi('Portrait quiz', 'व्यक्ति-चित्र प्रश्नोत्तरी'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do you draw first in a portrait?', 'व्यक्ति-चित्र में सबसे पहले क्या बनाते हैं?'),
          options: [bi('The shape of the face', 'मुख का आकार'), bi('The shoes', 'जूते'), bi('The background', 'पृष्ठभूमि')],
          answer: 0,
          why: bi('Step 1 is the face shape.', 'चरण 1 में मुख का आकार बनता है।'),
          scene: picture(d => {
            d.poly(Array.from({ length: 28 }, (_, i) => [160 + 40 * Math.cos((i / 28) * 6.283), 115 + 50 * Math.sin((i / 28) * 6.283)] as [number, number]), { stroke: 3 });
          }),
        },
        {
          question: bi('A portrait mainly shows a person\'s...', 'व्यक्ति-चित्र में मुख्य रूप से क्या दिखता है?'),
          options: [bi('Face, neck and shoulders', 'चेहरा, गर्दन और कंधे'), bi('Only the feet', 'केवल पैर'), bi('A mountain', 'पर्वत')],
          answer: 0,
          why: bi('A portrait focuses on the face, neck and shoulders.', 'व्यक्ति-चित्र में चेहरा, गर्दन और कंधों पर ध्यान होता है।'),
        },
        {
          question: bi('What is on the drawn face?', 'बने चेहरे पर क्या लगा है?'),
          options: [bi('Glasses', 'चश्मा'), bi('A hat', 'टोपी'), bi('A mask', 'मुखौटा')],
          answer: 0,
          why: bi('The face has round glasses over the eyes.', 'चेहरे की आँखों पर गोल चश्मा है।'),
          scene: picture(d => {
            face(d, 160, 115, 55, { glasses: true, eye: 6 });
          }),
        },
        {
          question: bi('Why do faces look different?', 'चेहरे अलग क्यों दिखते हैं?'),
          options: [bi('The size and shape of the parts differ', 'अंगों का माप और आकार अलग होता है'), bi('Faces have different parts', 'चेहरों में अलग अंग होते हैं')],
          answer: 0,
          why: bi('Everyone has eyes, nose and ears, but they are not alike.', 'सबके आँखें, नाक, कान होते हैं, पर एक जैसे नहीं।'),
        },
        {
          question: bi('How are the pictures of the class put together?', 'कक्षा के चित्र कैसे जोड़े जाते हैं?'),
          options: [bi('Cut and pasted on one big sheet', 'काटकर एक बड़ी सतह पर चिपकाते हैं'), bi('Burned', 'जलाते हैं'), bi('Thrown away', 'फेंक देते हैं')],
          answer: 0,
          why: bi('This makes the group portrait.', 'इससे समूह चित्र बनता है।'),
        },
      ],
    },
    {
      id: 'arts-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: roles and faces', 'सही या गलत: भूमिकाएँ और चेहरे'),
      rounds: [
        { statement: bi('Your portrait must be perfect.', 'तुम्हारा चित्र उत्कृष्ट होना आवश्यक है।'), isTrue: false, why: bi('The book says it need not be perfect. Show features in your own way.', 'पुस्तक कहती है उत्कृष्ट होना आवश्यक नहीं। अपने ढंग से विशेषताएँ दिखाओ।') },
        { statement: bi('You draw your classmate in pairs.', 'जोड़े में अपने सहपाठी का चित्र बनाते हैं।'), isTrue: true, why: bi('The activity is done in pairs on A4 paper.', 'यह गतिविधि जोड़े में A4 कागज पर होती है।') },
        { statement: bi('All farmers look the same.', 'सभी किसान एक जैसे दिखते हैं।'), isTrue: false, why: bi('Farmers can be of any gender, build and clothes.', 'किसान किसी भी जेंडर, कद-काठी और वस्त्र के हो सकते हैं।') },
        { statement: bi('A person can play many roles in life.', 'व्यक्ति जीवन में अनेक भूमिकाएँ निभा सकता है।'), isTrue: true, why: bi('You can imagine yourself in many roles.', 'तुम स्वयं की अनेक भूमिकाओं की कल्पना कर सकते हो।') },
        { statement: bi('Artists drew Buddha in one style only.', 'कलाकारों ने बुद्ध को केवल एक ही शैली में बनाया।'), isTrue: false, why: bi('Different times and styles made different images.', 'अलग काल और शैलियों में अलग छवियाँ बनीं।') },
        { statement: bi('Clothes can give a clue about a person\'s role.', 'वस्त्र व्यक्ति की भूमिका का संकेत दे सकते हैं।'), isTrue: true, why: bi('People choose clothes for reasons linked to their role.', 'लोग अपनी भूमिका से जुड़े कारणों से वस्त्र चुनते हैं।') },
      ],
    },
    {
      id: 'arts-ch3-match',
      kind: 'match',
      title: bi('Match the face part', 'अंग और शब्द मिलाओ'),
      rounds: slideRounds(
        [
          { left: bi('Eyes', 'आँखें'), right: bi('We see with them', 'इनसे देखते हैं') },
          { left: bi('Eyebrows', 'भौंहें'), right: bi('Above the eyes', 'आँखों के ऊपर') },
          { left: bi('Ears', 'कान'), right: bi('On the sides of the head', 'सिर के दोनों ओर') },
          { left: bi('Hair', 'बाल'), right: bi('On top of the head', 'सिर के ऊपर') },
          { left: bi('Group portrait', 'समूह चित्र'), right: bi('Many portraits joined', 'कई चित्र जुड़े हुए') },
          { left: bi('Role', 'भूमिका'), right: bi('What a person does', 'व्यक्ति का काम') },
          { left: bi('Portrait', 'व्यक्ति-चित्र'), right: bi('Picture of a person', 'व्यक्ति का चित्र') },
        ],
        5,
        3,
        bi('These words are from the chapter.', 'ये शब्द अध्याय के हैं।'),
      ),
    },
    {
      id: 'arts-ch3-order',
      kind: 'order',
      title: bi('Steps of a portrait', 'व्यक्ति-चित्र के चरण'),
      rounds: [
        {
          prompt: bi('Put the portrait steps in order.', 'व्यक्ति-चित्र के चरण क्रम में लगाओ।'),
          items: [bi('Draw the face shape', 'मुख का आकार बनाओ'), bi('Draw eyes, nose and ears', 'आँखें, नाक, कान बनाओ'), bi('Think about colours', 'रंगों के बारे में सोचो'), bi('Finish and share', 'पूरा करो और साझा करो')],
          why: bi('This is the book\'s order.', 'यह पुस्तक का क्रम है।'),
        },
        {
          prompt: bi('Put the class portrait steps in order.', 'कक्षा-चित्र के चरण क्रम में लगाओ।'),
          items: [bi('Cut each portrait', 'हर चित्र काटो'), bi('Join sheets into a big surface', 'पन्ने जोड़कर बड़ी सतह बनाओ'), bi('Plan the arrangement', 'व्यवस्था तय करो'), bi('Paste each portrait', 'हर चित्र चिपकाओ')],
          why: bi('Cut, join, plan and paste.', 'काटो, जोड़ो, तय करो, चिपकाओ।'),
        },
        {
          prompt: bi('Order the faces\' size: face, eye, pupil.', 'आकार के क्रम में लगाओ: चेहरा, आँख, पुतली।'),
          items: [bi('Face', 'चेहरा'), bi('Eye', 'आँख'), bi('Pupil', 'पुतली')],
          why: bi('The face is biggest and the pupil smallest.', 'चेहरा सबसे बड़ा और पुतली सबसे छोटी होती है।'),
        },
        {
          prompt: bi('Order the activity steps.', 'गतिविधि के चरण क्रम में लगाओ।'),
          items: [bi('Look at your classmate', 'सहपाठी को देखो'), bi('Draw the outline', 'रेखाचित्र बनाओ'), bi('Colour it', 'रंग भरो')],
          why: bi('Look, draw, then colour.', 'देखो, बनाओ, फिर रंग भरो।'),
        },
        {
          prompt: bi('Order the farmer activity.', 'किसान गतिविधि के चरण क्रम में लगाओ।'),
          items: [bi('Draw a farmer', 'किसान बनाओ'), bi('Look at all the drawings', 'सब चित्र देखो'), bi('Talk about the differences', 'अंतर पर चर्चा करो')],
          why: bi('Draw, look, then discuss.', 'बनाओ, देखो, फिर चर्चा करो।'),
        },
      ],
    },
    {
      id: 'arts-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('The first step is to draw the ___ of the face.', 'पहला चरण मुख का ___ बनाना है।'), options: [bi('shape', 'आकार'), bi('colour', 'रंग')], answer: 0, why: bi('Draw the face shape first.', 'पहले मुख का आकार बनाओ।') },
        { sentence: bi('A group of portraits is a ___ portrait.', 'कई चित्रों का ___ चित्र बनता है।'), options: [bi('group', 'समूह'), bi('single', 'एकल')], answer: 0, why: bi('Many portraits make a group portrait.', 'कई चित्र मिलकर समूह चित्र बनाते हैं।') },
        { sentence: bi('I want to be... shows my ___.', '"मैं बनना चाहता हूँ" मेरी ___ दिखाता है।'), options: [bi('role', 'भूमिका'), bi('height', 'ऊँचाई')], answer: 0, why: bi('You draw yourself in different roles.', 'तुम अलग भूमिकाओं में स्वयं को बनाते हो।') },
        { sentence: bi('We draw people in pairs on ___ paper.', 'हम जोड़े में ___ कागज पर चित्र बनाते हैं।'), options: [bi('A4', 'A4'), bi('A1', 'A1')], answer: 0, why: bi('The book uses A4 paper.', 'पुस्तक में A4 कागज है।') },
        { sentence: bi('Clothes help show a person\'s ___.', 'वस्त्र व्यक्ति की ___ दिखाने में मदद करते हैं।'), options: [bi('role', 'भूमिका'), bi('age only', 'केवल आयु')], answer: 0, why: bi('Clothes link to a person\'s role.', 'वस्त्र व्यक्ति की भूमिका से जुड़े होते हैं।') },
      ],
    },
  ],
};
