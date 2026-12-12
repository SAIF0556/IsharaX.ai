/**
 * Chapter games for Class 6 Science, chapter 5: Measurement of Length and Motion (लंबाई एवं गति का मापन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch5-`.
 * Test: __tests__/chapterGames/class6/science/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { bob, flip, hand, merryGoRound, ruler, span } from '@/lineart/gen/science/ch5-measure';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 5,
  topicId: 'class6.science.5',
  games: [
    {
      id: 'science-ch5-measure-quiz',
      kind: 'quiz',
      title: bi('Measuring quiz', 'मापन प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is the SI unit of length?', 'लंबाई का SI मात्रक क्या है?'),
          options: [bi('Metre', 'मीटर'), bi('Handspan', 'बालिश्त'), bi('Centimetre', 'सेंटीमीटर')],
          answer: 0,
          why: bi('The SI unit of length is the metre (m).', 'लंबाई का SI मात्रक मीटर (m) है।'),
        },
        {
          question: bi('How many centimetres are in 1 metre?', '1 मीटर में कितने सेंटीमीटर होते हैं?'),
          options: [bi('10', '10'), bi('100', '100'), bi('1000', '1000')],
          answer: 1,
          why: bi('1 m = 100 cm.', '1 m = 100 cm होता है।'),
        },
        {
          question: bi('Which is NOT a standard unit of length?', 'इनमें से लंबाई का मानक मात्रक कौन-सा नहीं है?'),
          options: [bi('Kilometre', 'किलोमीटर'), bi('Millimetre', 'मिलीमीटर'), bi('Handspan', 'बालिश्त')],
          answer: 2,
          why: bi('A handspan is different for different people.', 'बालिश्त हर व्यक्ति का अलग होता है।'),
        },
        {
          question: bi('The scale shows the end of the pencil at 7. How long is the pencil?', 'पैमाने पर पेंसिल का सिरा 7 पर है। पेंसिल कितनी लंबी है?'),
          options: [bi('7 cm', '7 cm'), bi('7 m', '7 m'), bi('7 mm', '7 mm')],
          answer: 0,
          why: bi('The scale is marked in cm, and it starts at 0.', 'पैमाना cm में है और 0 से शुरू होता है।'),
          scene: picture(d => {
            const x = ruler(d, 40, 100, 10, 24, { labelEvery: 1, h: 28, pad: 3 });
            d.rect([x(0), 70], [x(7), 90], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 0.4 });
            span(d, x(0), x(7), 168, '?', { at: 1, size: 18 });
          }),
        },
        {
          question: bi('A broken scale reads 1.0 cm at one end and 10.4 cm at the other. The length is...', 'टूटे पैमाने पर एक सिरा 1.0 cm और दूसरा 10.4 cm है। लंबाई है...'),
          options: [bi('9.4 cm', '9.4 cm'), bi('10.4 cm', '10.4 cm'), bi('11.4 cm', '11.4 cm')],
          answer: 0,
          why: bi('10.4 cm - 1.0 cm = 9.4 cm.', '10.4 cm - 1.0 cm = 9.4 cm।'),
        },
        {
          question: bi('How do you measure a curved line?', 'वक्र रेखा की लंबाई कैसे मापते हैं?'),
          options: [bi('Lay a thread on it, straighten, measure', 'धागा रखकर सीधा करो और मापो'), bi('Put a straight scale on the curve', 'वक्र पर सीधा पैमाना रखो'), bi('Guess by looking', 'देखकर अनुमान लगाओ')],
          answer: 0,
          why: bi('A thread bends along the curve.', 'धागा वक्र के साथ मुड़ जाता है।'),
        },
      ],
    },
    {
      id: 'science-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: length and motion', 'सही या गलत: लंबाई और गति'),
      rounds: [
        { statement: bi('1 km = 100 cm.', '1 km = 100 cm।'), isTrue: false, why: bi('1 km = 1000 m.', '1 km = 1000 m होता है।') },
        { statement: bi('A car on a straight road has rectilinear motion.', 'सीधी सड़क पर चलती कार की गति सरल रेखीय है।'), isTrue: true, why: bi('It moves along a straight line.', 'वह सीधी रेखा में चलती है।') },
        { statement: bi('A thing is moving if its position changes with time from a reference point.', 'संदर्भ बिंदु के सापेक्ष समय के साथ स्थिति बदले तो वस्तु गतिशील है।'), isTrue: true, why: bi('That is how the book defines motion.', 'पुस्तक में गति की यही परिभाषा है।') },
        { statement: bi('1 mm is bigger than 1 cm.', '1 mm, 1 cm से बड़ा होता है।'), isTrue: false, why: bi('1 cm = 10 mm, so 1 mm is smaller.', '1 cm = 10 mm, इसलिए 1 mm छोटा है।') },
        { statement: bi('Read a scale with your eye straight above the mark.', 'पैमाना पढ़ते समय आँख निशान के ठीक ऊपर रखो।'), isTrue: true, why: bi('A side view gives a wrong reading.', 'एक ओर से देखने पर पाठ्यांक गलत आता है।') },
        { statement: bi('A swing shows circular motion.', 'झूले की गति वृत्तीय है।'), isTrue: false, why: bi('A swing goes to and fro: oscillatory motion.', 'झूला इधर-उधर चलता है: दोलन-गति।') },
      ],
    },
    {
      id: 'science-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the motion with its example.', 'गति को उसके उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Rectilinear', 'सरल रेखीय'), right: bi('Car on a straight road', 'सीधी सड़क पर कार') },
            { left: bi('Circular', 'वृत्तीय'), right: bi('Merry-go-round', 'हिंडोला') },
            { left: bi('Oscillatory', 'दोलन-गति'), right: bi('Swing', 'झूला') },
          ],
          why: bi('Straight line, circle, to and fro.', 'सीधी रेखा, गोल, इधर-उधर।'),
        },
        {
          prompt: bi('Match the length with the best unit.', 'लंबाई को सबसे ठीक मात्रक से मिलाओ।'),
          pairs: [
            { left: bi('Delhi to Lucknow', 'दिल्ली से लखनऊ'), right: bi('Kilometre', 'किलोमीटर') },
            { left: bi('Thickness of a coin', 'सिक्के की मोटाई'), right: bi('Millimetre', 'मिलीमीटर') },
            { left: bi('Length of an eraser', 'रबड़ की लंबाई'), right: bi('Centimetre', 'सेंटीमीटर') },
            { left: bi('School ground', 'विद्यालय का मैदान'), right: bi('Metre', 'मीटर') },
          ],
          why: bi('Choose a unit that fits the size.', 'लंबाई के हिसाब से मात्रक चुनो।'),
        },
        {
          prompt: bi('Match the unit with its relation.', 'मात्रक को उसके संबंध से मिलाओ।'),
          pairs: [
            { left: bi('1 km', '1 km'), right: bi('1000 m', '1000 m') },
            { left: bi('1 m', '1 m'), right: bi('100 cm', '100 cm') },
            { left: bi('1 cm', '1 cm'), right: bi('10 mm', '10 mm') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Reference point', 'संदर्भ बिंदु'), right: bi('Fixed place to tell a distance from', 'दूरी बताने का स्थिर स्थान') },
            { left: bi('Unit', 'मात्रक'), right: bi('What we measure with', 'जिससे हम मापते हैं') },
            { left: bi('Periodic motion', 'आवर्ती गति'), right: bi('Motion that repeats', 'दोहराई जाने वाली गति') },
          ],
        },
        {
          prompt: bi('Match the tool with its use.', 'साधन को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('15 cm scale', '15 cm पैमाना'), right: bi('Length of a pencil', 'पेंसिल की लंबाई') },
            { left: bi('Flexible tape', 'लचीला फीता'), right: bi('Chest size', 'छाती का माप') },
            { left: bi('Thread', 'धागा'), right: bi('Curved line', 'वक्र रेखा') },
          ],
        },
      ],
    },
    {
      id: 'science-ch5-sort',
      kind: 'sort',
      title: bi('Which motion?', 'कौन-सी गति?'),
      rounds: [
        {
          prompt: bi('Sort the things by their motion.', 'वस्तुओं को उनकी गति से बाँटो।'),
          bins: [bi('Straight line', 'सीधी रेखा'), bi('Circular', 'वृत्तीय'), bi('To and fro', 'इधर-उधर')],
          items: [
            { text: bi('Car on a straight road', 'सीधी सड़क पर कार'), bin: 0 },
            { text: bi('Merry-go-round', 'हिंडोला'), bin: 1 },
            { text: bi('Swing', 'झूला'), bin: 2 },
            { text: bi('Pushed box', 'धकेला गया बक्सा'), bin: 0 },
            { text: bi('Eraser whirled on a thread', 'धागे पर घूमता रबड़'), bin: 1 },
            { text: bi('Hanging eraser pulled aside', 'खींचकर छोड़ा लटकता रबड़'), bin: 2 },
          ],
          why: bi('Look at the path the thing takes.', 'देखो वस्तु किस पथ पर चलती है।'),
        },
        {
          prompt: bi('Sort: moving or still?', 'बाँटो: गतिशील या स्थिर?'),
          bins: [bi('Moving', 'गतिशील'), bi('Still', 'स्थिर')],
          items: [
            { text: bi('Cow grazing in a field', 'खेत में चरती गाय'), bin: 0 },
            { text: bi('Tree', 'पेड़'), bin: 1 },
            { text: bi('Running bus', 'चलती बस'), bin: 0 },
            { text: bi('School building', 'विद्यालय की इमारत'), bin: 1 },
            { text: bi('Falling orange', 'गिरता संतरा'), bin: 0 },
          ],
          why: bi('Moving: position changes with time.', 'गतिशील: स्थिति समय के साथ बदलती है।'),
        },
        {
          prompt: bi('Which unit for which length?', 'कौन-सी लंबाई किस मात्रक में?'),
          bins: [bi('km', 'km'), bi('cm', 'cm'), bi('mm', 'mm')],
          items: [
            { text: bi('Road between two cities', 'दो शहरों के बीच सड़क'), bin: 0 },
            { text: bi('Pencil', 'पेंसिल'), bin: 1 },
            { text: bi('Thickness of a page', 'पन्ने की मोटाई'), bin: 2 },
            { text: bi('Train journey', 'रेल की यात्रा'), bin: 0 },
            { text: bi('Comb', 'कंघा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the motions in the park.', 'पार्क की गतियाँ बाँटो।'),
          bins: [bi('Straight line', 'सीधी रेखा'), bi('Circular', 'वृत्तीय'), bi('To and fro', 'इधर-उधर')],
          items: [
            { text: bi('Child on a slide', 'फिसल-पट्टी पर बच्चा'), bin: 0 },
            { text: bi('Roundabout', 'घूमता हिंडोला'), bin: 1 },
            { text: bi('Swing seat', 'झूले की सीट'), bin: 2 },
            { text: bi('Child running straight', 'सीधा दौड़ता बच्चा'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: repeats or does not repeat.', 'बाँटो: दोहराती है या नहीं।'),
          bins: [bi('Periodic', 'आवर्ती'), bi('Not periodic', 'आवर्ती नहीं')],
          items: [
            { text: bi('Swing', 'झूला'), bin: 0 },
            { text: bi('Merry-go-round', 'हिंडोला'), bin: 0 },
            { text: bi('Falling orange', 'गिरता संतरा'), bin: 1 },
            { text: bi('Metal strip vibrating', 'काँपती धातु की पट्टी'), bin: 0 },
            { text: bi('Box pushed once', 'एक बार धकेला बक्सा'), bin: 1 },
          ],
          why: bi('Circular and oscillatory motion repeat.', 'वृत्तीय और दोलन-गति दोहराई जाती हैं।'),
        },
      ],
    },
    {
      id: 'science-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('1 m = ___ cm.', '1 m = ___ cm।'), options: [bi('100', '100'), bi('10', '10'), bi('1000', '1000')], answer: 0, why: bi('A metre has 100 centimetres.', 'एक मीटर में 100 सेंटीमीटर होते हैं।') },
        { sentence: bi('A fixed point to tell a distance from is the ___ point.', 'दूरी बताने के स्थिर बिंदु को ___ बिंदु कहते हैं।'), options: [bi('reference', 'संदर्भ'), bi('moving', 'गतिशील')], answer: 0, why: bi('Distance is told from a reference point.', 'दूरी संदर्भ बिंदु से बताई जाती है।') },
        { sentence: bi('Motion along a circular path is ___ motion.', 'गोल पथ पर गति ___ गति कहलाती है।'), options: [bi('circular', 'वृत्तीय'), bi('rectilinear', 'सरल रेखीय'), bi('oscillatory', 'दोलन')], answer: 0, why: bi('The path is a circle.', 'पथ गोल है।') },
        { sentence: bi('Length has a number and a ___.', 'लंबाई में संख्या और ___ होता है।'), options: [bi('unit', 'मात्रक'), bi('colour', 'रंग')], answer: 0, why: bi('13 handspans: 13 is the number, handspan is the unit.', '13 बालिश्त में 13 संख्या और बालिश्त मात्रक है।') },
        { sentence: bi('Motion to and fro about a fixed place is ___ motion.', 'नियत स्थान के इधर-उधर गति ___ गति है।'), options: [bi('oscillatory', 'दोलन'), bi('circular', 'वृत्तीय'), bi('rectilinear', 'सरल रेखीय')], answer: 0, why: bi('A swing and a pendulum oscillate.', 'झूला और लोलक दोलन करते हैं।') },
      ],
    },
    {
      id: 'science-ch5-order',
      kind: 'order',
      title: bi('Measure a curved line', 'वक्र रेखा मापो'),
      rounds: [
        {
          prompt: bi('Put the steps in order.', 'चरणों को क्रम में लगाओ।'),
          items: [bi('Lay a thread along the curve', 'धागा वक्र के साथ रखो'), bi('Mark where the curve ends', 'वक्र का अंत चिह्नित करो'), bi('Straighten the thread', 'धागे को सीधा करो'), bi('Measure it with a scale', 'पैमाने से मापो')],
          why: bi('The thread copies the curve first.', 'पहले धागा वक्र की नकल करता है।'),
        },
        {
          prompt: bi('Order the units from smallest to largest.', 'मात्रकों को छोटे से बड़े क्रम में लगाओ।'),
          items: [bi('Millimetre', 'मिलीमीटर'), bi('Centimetre', 'सेंटीमीटर'), bi('Metre', 'मीटर'), bi('Kilometre', 'किलोमीटर')],
          why: bi('1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m.', '1 cm = 10 mm, 1 m = 100 cm, 1 km = 1000 m।'),
        },
        {
          prompt: bi('Order the milestones on the way to Delhi.', 'दिल्ली के रास्ते के पत्थर क्रम में लगाओ।'),
          items: [bi('Delhi 70 km', 'दिल्ली 70 km'), bi('Delhi 60 km', 'दिल्ली 60 km'), bi('Delhi 50 km', 'दिल्ली 50 km'), bi('Delhi 40 km', 'दिल्ली 40 km')],
          why: bi('Going towards Delhi, the distance shrinks.', 'दिल्ली की ओर जाने पर दूरी घटती है।'),
        },
        {
          prompt: bi('Order the steps to read a scale.', 'पैमाना पढ़ने के चरण क्रम में लगाओ।'),
          items: [bi('Put the scale along the object', 'पैमाना वस्तु के साथ रखो'), bi('Line up one end with 0', 'एक सिरा 0 से मिलाओ'), bi('Look straight above the other end', 'दूसरे सिरे के ठीक ऊपर देखो'), bi('Write the number and the unit', 'संख्या और मात्रक लिखो')],
        },
        {
          prompt: bi('Order from short to long.', 'छोटे से लंबे के क्रम में लगाओ।'),
          items: [bi('1 mm', '1 mm'), bi('1 cm', '1 cm'), bi('1 m', '1 m'), bi('1 km', '1 km')],
        },
      ],
    },
    {
      id: 'science-ch5-swing-quiz',
      kind: 'quiz',
      title: bi('Motion pictures', 'गति के चित्र'),
      rounds: [
        {
          question: bi('What motion does the eraser on the thread show?', 'धागे पर बँधा रबड़ कौन-सी गति दिखाता है?'),
          options: [bi('Oscillatory', 'दोलन-गति'), bi('Circular', 'वृत्तीय गति'), bi('Rectilinear', 'सरल रेखीय गति')],
          answer: 0,
          why: bi('It swings to and fro about the middle.', 'वह बीच की स्थिति के इधर-उधर झूलता है।'),
          scene: picture(d => {
            const pivot: [number, number] = [160, 40];
            d.line([130, 40], [190, 40], { stroke: 4 });
            flip(d, [-30, 0, 30, 0, -30, 0, 30], 0.5, 0.4, (a, at, hideAt) => bob(d, pivot, 100, a, { at, hideAt }));
          }),
        },
        {
          question: bi('What motion does the roundabout show?', 'हिंडोला कौन-सी गति दिखाता है?'),
          options: [bi('Circular', 'वृत्तीय गति'), bi('Oscillatory', 'दोलन-गति'), bi('Rectilinear', 'सरल रेखीय गति')],
          answer: 0,
          why: bi('It goes round a circle.', 'वह गोल घूमता है।'),
          scene: picture(d => merryGoRound(d, [160, 110], 60, { turns: 1.5, turnAt: 0.6 })),
        },
        {
          question: bi('What does 1 mm look like on this scale?', 'इस पैमाने पर 1 mm कैसा दिखता है?'),
          options: [bi('The smallest division', 'सबसे छोटा भाग'), bi('A big numbered mark', 'अंक वाला बड़ा निशान')],
          answer: 0,
          why: bi('1 mm is the smallest division of a scale.', '1 mm पैमाने का सबसे छोटा भाग है।'),
          scene: picture(d => {
            ruler(d, 40, 90, 15, 16, { mm: true, h: 40, size: 11, labelEvery: 5 });
          }),
        },
        {
          question: bi('The milestone says "Delhi 60 km" after "Delhi 70 km". The bus is...', 'पत्थर पर "दिल्ली 70 km" के बाद "दिल्ली 60 km" है। बस...'),
          options: [bi('Closer to Delhi', 'दिल्ली के पास आ रही है'), bi('Away from Delhi', 'दिल्ली से दूर जा रही है')],
          answer: 0,
          why: bi('The distance from Delhi gets smaller.', 'दिल्ली से दूरी घट रही है।'),
        },
        {
          question: bi('What is a handspan?', 'बालिश्त किससे नापा जाता है?'),
          options: [bi('The width of the spread hand', 'फैले हाथ की चौड़ाई'), bi('A finger width', 'अँगुली की चौड़ाई'), bi('A footstep', 'एक कदम')],
          answer: 0,
          why: bi('A handspan is the spread width of the hand.', 'बालिश्त फैले हाथ के पंजे की चौड़ाई है।'),
          scene: picture(d => {
            glyph(d, hand, { at: [160, 110], size: 60 });
          }),
        },
      ],
    },
  ],
};
