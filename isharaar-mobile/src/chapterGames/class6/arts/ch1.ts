/**
 * Chapter games for Class 6 Arts, chapter 1: Drawing Objects (वस्तु-चित्रण).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch1-`.
 * Test: __tests__/chapterGames/class6/arts/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { slideRounds } from '@/chapterGames/class6/arts/ch1-5-helpers';
import { cube, ellipse } from '@/lineart/gen/arts/ch1-5-kit';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 1,
  topicId: 'class6.arts.1',
  games: [
    {
      id: 'arts-ch1-quiz',
      kind: 'quiz',
      title: bi('Drawing objects quiz', 'वस्तु-चित्रण प्रश्नोत्तरी'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('A picture of objects that do not move is called...', 'न हिलने वाली वस्तुओं के चित्र को क्या कहते हैं?'),
          options: [bi('Still life', 'वस्तु-चित्रण (स्टिल लाइफ)'), bi('Flip-book', 'फ्लिप-बुक'), bi('Portrait', 'व्यक्ति-चित्र')],
          answer: 0,
          why: bi('Still life shows still objects.', 'वस्तु-चित्रण में स्थिर वस्तुएँ दिखाई जाती हैं।'),
          scene: picture(d => {
            d.line([60, 190], [260, 190], { stroke: 3 });
            thing(d, 'bottle', { at: [120, 160], size: 30 });
            thing(d, 'apple', { at: [180, 172], size: 18, start: 0.5 });
            thing(d, 'bowl', { at: [230, 172], size: 22, start: 1 });
          }),
        },
        {
          question: bi('What gives a drawing depth, like a real 3D object?', 'किससे चित्र में गहराई और त्रि-आयामी आभास आता है?'),
          options: [bi('Perspective', 'परिप्रेक्ष्य'), bi('Staples', 'स्टेपल'), bi('A riddle', 'पहेली')],
          answer: 0,
          why: bi('Perspective gives a 3D feeling.', 'परिप्रेक्ष्य से त्रि-आयामी आभास बनता है।'),
          scene: picture(d => {
            cube(d, 110, 140, 70, { stroke: 3 });
          }),
        },
        {
          question: bi('Where does the shadow fall?', 'छाया कहाँ पड़ती है?'),
          options: [bi('Away from the light', 'प्रकाश से दूर'), bi('Towards the light', 'प्रकाश की ओर'), bi('Nowhere', 'कहीं नहीं')],
          answer: 0,
          why: bi('The object blocks the light, so the shadow is on the far side.', 'वस्तु प्रकाश रोकती है, इसलिए छाया दूर वाली ओर पड़ती है।'),
        },
        {
          question: bi('How do you get a dark line with a pencil?', 'पेंसिल से गहरी रेखा कैसे बनती है?'),
          options: [bi('Press harder', 'ज़ोर से दबाकर'), bi('Press lightly', 'हल्के दबाकर'), bi('Use an eraser', 'रबड़ से')],
          answer: 0,
          why: bi('More pressure gives a darker line.', 'अधिक दबाव से रेखा गहरी होती है।'),
        },
        {
          question: bi('In a one-line drawing you must not...', 'एक रेखा वाले चित्र में क्या नहीं करना है?'),
          options: [bi('Lift the pencil', 'पेंसिल उठाना'), bi('Draw the outline', 'रूपरेखा बनाना'), bi('Look at the object', 'वस्तु को देखना')],
          answer: 0,
          why: bi('The whole object is drawn without lifting the pencil.', 'पूरी वस्तु बिना पेंसिल उठाए बनती है।'),
        },
        {
          question: bi('Who was Amrita Sher-Gil?', 'अमृता शेरगिल कौन थीं?'),
          options: [bi('An Indian woman artist', 'एक भारतीय महिला कलाकार'), bi('A farmer', 'एक किसान'), bi('A teacher of maths', 'गणित की शिक्षिका')],
          answer: 0,
          why: bi('She was a famous modern Indian artist.', 'वे प्रसिद्ध आधुनिक भारतीय कलाकार थीं।'),
        },
      ],
    },
    {
      id: 'arts-ch1-look-quiz',
      kind: 'quiz',
      title: bi('Look and choose', 'देखो और चुनो'),
      rounds: [
        {
          question: bi('The sun is on the left. Where is the shadow?', 'सूरज बाईं ओर है। छाया कहाँ है?'),
          options: [bi('On the right', 'दाईं ओर'), bi('On the left', 'बाईं ओर')],
          answer: 0,
          why: bi('The shadow is away from the light.', 'छाया प्रकाश से दूर होती है।'),
          scene: picture(d => {
            d.line([30, 190], [290, 190], { stroke: 2 });
            thing(d, 'sun', { at: [50, 50], size: 16 });
            thing(d, 'bottle', { at: [130, 160], size: 30 });
            d.poly(ellipse(200, 190, 45, 5), { dash: true, role: 'accent', stroke: 3, at: 1 });
          }),
        },
        {
          question: bi('Which drawing shows depth?', 'किस चित्र में गहराई दिखती है?'),
          options: [bi('The box (right)', 'डिब्बा (दाएँ)'), bi('The square (left)', 'वर्ग (बाएँ)')],
          answer: 0,
          why: bi('Lines going back make a box look 3D.', 'पीछे जाती रेखाएँ डिब्बे को त्रि-आयामी बनाती हैं।'),
          scene: picture(d => {
            d.rect([40, 100], [110, 170], { stroke: 3 });
            cube(d, 190, 110, 60, { stroke: 3, at: 0.8 });
          }),
        },
        {
          question: bi('Which line is the darkest?', 'सबसे गहरी रेखा कौन-सी है?'),
          options: [bi('Line 1', 'रेखा 1'), bi('Line 3', 'रेखा 3'), bi('Line 4', 'रेखा 4')],
          answer: 2,
          why: bi('The thickest, darkest line used the hardest pressure.', 'सबसे मोटी, गहरी रेखा सबसे ज़ोर से बनी है।'),
          scene: picture(d => {
            [1, 2, 3, 5].forEach((w, i) => d.line([60, 50 + i * 38], [260, 50 + i * 38], { stroke: w, at: i * 0.5 }));
          }),
        },
        {
          question: bi('This object is seen from...', 'यह वस्तु किस ओर से दिखाई गई है?'),
          options: [bi('Above', 'ऊपर से'), bi('The front', 'सामने से')],
          answer: 0,
          why: bi('A bottle seen from above is a circle.', 'ऊपर से बोतल गोल दिखती है।'),
          scene: picture(d => {
            d.circle([160, 115], 45, { stroke: 3 });
            d.circle([160, 115], 18, { stroke: 3, at: 0.6 });
          }),
        },
        {
          question: bi('What is a flip-book for?', 'फ्लिप-बुक किसलिए है?'),
          options: [bi('To make a picture move', 'चित्र को चलाने के लिए'), bi('To store colours', 'रंग रखने के लिए'), bi('To cut paper', 'कागज काटने के लिए')],
          answer: 0,
          why: bi('Flipping shows small changes as motion.', 'पलटने से छोटे बदलाव गति जैसे दिखते हैं।'),
          scene: picture(d => {
            [0, 1, 2, 3, 4].forEach(i => d.circle([60 + i * 50, 120 - i * 6], 10, { stroke: 2.5, at: i * 0.4 }));
          }),
        },
      ],
    },
    {
      id: 'arts-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: objects and light', 'सही या गलत: वस्तु और प्रकाश'),
      rounds: [
        { statement: bi('A flip-book makes a picture look as if it moves.', 'फ्लिप-बुक में चित्र हिलता हुआ दिखता है।'), isTrue: true, why: bi('Quickly flipping pages shows small changes one by one.', 'पन्ने जल्दी पलटने से छोटे बदलाव एक के बाद एक दिखते हैं।') },
        { statement: bi('You can draw an object from only one side.', 'वस्तु को केवल एक ही ओर से बनाया जा सकता है।'), isTrue: false, why: bi('You can draw the same object from three different sides.', 'एक ही वस्तु को तीन अलग-अलग कोणों से बना सकते हैं।') },
        { statement: bi('Still life can have fruits and vegetables.', 'वस्तु-चित्रण में फल और सब्जियाँ हो सकती हैं।'), isTrue: true, why: bi('Flowers, fruits, cloth and household things are all used.', 'फूल, फल, कपड़े और घरेलू वस्तुएँ सभी होती हैं।') },
        { statement: bi('A shadow can be touched like a stone.', 'छाया को पत्थर की तरह छू सकते हैं।'), isTrue: false, why: bi('You can see a shadow but you cannot touch it.', 'छाया देख सकते हैं, छू नहीं सकते।') },
        { statement: bi('Objects in a still life must touch each other.', 'वस्तु-चित्र में वस्तुओं का एक-दूसरे को छूना ज़रूरी है।'), isTrue: false, why: bi('They may touch or stay apart.', 'वे छू सकती हैं या अलग रह सकती हैं।') },
        { statement: bi('The flip-book is stapled on the short side.', 'फ्लिप-बुक छोटी ओर से स्टेपल की जाती है।'), isTrue: true, why: bi('The 8 parts are joined on the short side.', '8 भाग छोटी ओर से जोड़े जाते हैं।') },
      ],
    },
    {
      id: 'arts-ch1-match',
      kind: 'match',
      title: bi('Match the word', 'शब्द और अर्थ मिलाओ'),
      rounds: slideRounds(
        [
          { left: bi('Perspective', 'परिप्रेक्ष्य'), right: bi('Feeling of depth', 'गहराई का आभास') },
          { left: bi('Still life', 'वस्तु-चित्रण'), right: bi('Drawing of still objects', 'स्थिर वस्तुओं का चित्र') },
          { left: bi('Flip-book', 'फ्लिप-बुक'), right: bi('Pages that make a picture move', 'पन्ने जो चित्र को चलाते हैं') },
          { left: bi('Shadow', 'छाया'), right: bi('Dark area away from light', 'प्रकाश से दूर काला भाग') },
          { left: bi('Dark line', 'गहरी रेखा'), right: bi('Press the pencil hard', 'पेंसिल को ज़ोर से दबाओ') },
          { left: bi('One-line drawing', 'एक रेखा का चित्र'), right: bi('Pencil never leaves paper', 'पेंसिल कागज से नहीं उठती') },
          { left: bi('Furniture', 'फर्नीचर'), right: bi('Table, bed, chair', 'मेज, पलंग, कुर्सी') },
        ],
        5,
        3,
        bi('These words are from the chapter.', 'ये शब्द इस अध्याय के हैं।'),
      ),
    },
    {
      id: 'arts-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('Pressing harder gives a ___ line.', 'ज़ोर से दबाने पर ___ रेखा बनती है।'),
          options: [bi('dark', 'गहरी'), bi('light', 'हल्की')],
          answer: 0,
          why: bi('More pressure gives a dark line.', 'अधिक दबाव से गहरी रेखा बनती है।'),
        },
        {
          sentence: bi('A flip-book is made from ___ equal parts of A4.', 'फ्लिप-बुक A4 के ___ समान भागों से बनती है।'),
          options: [bi('8', '8'), bi('4', '4'), bi('2', '2')],
          answer: 0,
          why: bi('The book divides A4 into 8 parts.', 'पुस्तक में A4 को 8 भागों में बाँटते हैं।'),
        },
        {
          sentence: bi('Objects in still life are ___.', 'वस्तु-चित्रण में वस्तुएँ ___ होती हैं।'),
          options: [bi('still', 'स्थिर'), bi('running', 'दौड़ती')],
          answer: 0,
          why: bi('Still life shows objects that do not move.', 'वस्तु-चित्रण में न हिलने वाली वस्तुएँ होती हैं।'),
        },
        {
          sentence: bi('The shadow is on the side ___ from the light.', 'छाया प्रकाश से ___ वाली ओर होती है।'),
          options: [bi('away', 'दूर'), bi('near', 'पास')],
          answer: 0,
          why: bi('The shadow falls on the far side.', 'छाया दूर वाली ओर पड़ती है।'),
        },
        {
          sentence: bi('Perspective gives a ___ feeling.', 'परिप्रेक्ष्य से ___ आभास होता है।'),
          options: [bi('3D', 'त्रि-आयामी'), bi('flat', 'सपाट')],
          answer: 0,
          why: bi('Perspective makes objects look 3D.', 'परिप्रेक्ष्य से वस्तु त्रि-आयामी दिखती है।'),
        },
      ],
    },
  ],
};
