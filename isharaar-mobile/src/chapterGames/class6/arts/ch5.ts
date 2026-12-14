/**
 * Chapter games for Class 6 Arts, chapter 5: From Seals to Printing (मुहर से छपाई तक).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch5-`.
 * Test: __tests__/chapterGames/class6/arts/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 5,
  topicId: 'class6.arts.5',
  games: [
    {
      id: 'arts-ch5-seal-quiz',
      kind: 'quiz',
      title: bi('Seals and printing quiz', 'मुहर और छपाई प्रश्नोत्तरी'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does a stamp pad hold?', 'स्टैंप पैड में क्या होता है?'),
          options: [bi('Ink', 'स्याही'), bi('Water', 'पानी'), bi('Clay', 'मिट्टी')],
          answer: 0,
          why: bi('A stamp pad holds ink for the seal.', 'स्टैंप पैड में मुहर के लिए स्याही होती है।'),
          scene: picture(d => {
            d.rect([110, 130], [210, 170], { stroke: 3 });
            d.rect([150, 80], [170, 110], { stroke: 3, at: 0.5 });
            d.rect([138, 110], [182, 124], { stroke: 3, at: 0.5 });
          }),
        },
        {
          question: bi('Which cloth is printed with wooden blocks in Kutch?', 'कच्छ में लकड़ी के ठप्पों से कौन-सा वस्त्र छापा जाता है?'),
          options: [bi('Ajrakh', 'अजरख'), bi('Sanjhi', 'सांझी'), bi('Origami', 'ओरिगामी')],
          answer: 0,
          why: bi('Ajrakh is popular in Kutch, Gujarat.', 'अजरख गुजरात के कच्छ में प्रचलित है।'),
        },
        {
          question: bi('Why must the raised parts of a seal be flat?', 'मुहर के उभरे भाग समतल क्यों होने चाहिए?'),
          options: [bi('For a clear mark', 'साफ निशान के लिए'), bi('To look big', 'बड़ा दिखने के लिए'), bi('To be heavy', 'भारी होने के लिए')],
          answer: 0,
          why: bi('Flat parts leave a clear mark.', 'समतल भाग साफ निशान छोड़ते हैं।'),
        },
        {
          question: bi('You rub a pencil on paper over a coin. What shows?', 'सिक्के पर रखे कागज पर पेंसिल रगड़ने से क्या दिखता है?'),
          options: [bi('The coin picture', 'सिक्के की छवि'), bi('A blank page', 'खाली कागज'), bi('A new coin', 'नया सिक्का')],
          answer: 0,
          why: bi('The raised picture shows on the paper.', 'उभरी छवि कागज पर दिखती है।'),
          scene: picture(d => {
            d.circle([110, 120], 32, { stroke: 3 });
            d.circle([110, 120], 22, { stroke: 2, at: 0.3 });
            d.rect([190, 90], [270, 150], { stroke: 3, at: 0.6 });
            thing(d, 'pencil', { at: [230, 75], size: 16, start: 0.9 });
          }),
        },
        {
          question: bi('Which is a safe, easy material for a seal?', 'मुहर के लिए कौन-सी सामग्री आसानी से मिल जाती है?'),
          options: [bi('Clay or sponge', 'मिट्टी या स्पंज'), bi('Glass', 'काँच'), bi('Iron rod', 'लोहे की छड़')],
          answer: 0,
          why: bi('The book suggests clay, cardboard, jute rope, sponge or rubber.', 'पुस्तक में मिट्टी, कार्डबोर्ड, जूट की रस्सी, स्पंज, रबर सुझाए हैं।'),
        },
      ],
    },
    {
      id: 'arts-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: seals', 'सही या गलत: मुहरें'),
      rounds: [
        { statement: bi('A seal can have a picture and writing.', 'मुहर पर चित्र और लिखावट हो सकती है।'), isTrue: true, why: bi('Seals carry pictures, signs and writing.', 'मुहर पर चित्र, चिह्न और लिखावट होते हैं।') },
        { statement: bi('A seal can be used only once.', 'मुहर केवल एक बार काम आती है।'), isTrue: false, why: bi('A seal can be used again and again.', 'मुहर बार-बार काम आती है।') },
        { statement: bi('Hand block printing uses a carved wooden block.', 'हाथ की ठप्पा छपाई में नक्काशीदार लकड़ी का ठप्पा लगता है।'), isTrue: true, why: bi('The pattern is raised on the carved block.', 'तराशे ठप्पे पर समानाकृति उभरी होती है।') },
        { statement: bi('A round seal can be pressed on wet clay or dough.', 'गोल मुहर को गीली मिट्टी या आटे पर दबा सकते हैं।'), isTrue: true, why: bi('A round seal is not flat, so press it on clay.', 'गोल मुहर सपाट नहीं होती, इसलिए उसे मिट्टी पर दबाते हैं।') },
        { statement: bi('Ajrakh comes from Kerala.', 'अजरख केरल का वस्त्र है।'), isTrue: false, why: bi('Ajrakh is popular in Kutch, Gujarat.', 'अजरख गुजरात के कच्छ में प्रचलित है।') },
        { statement: bi('Keep the seal design simple.', 'मुहर का डिजाइन सरल रखना चाहिए।'), isTrue: true, why: bi('A simple design is easier to carve.', 'सरल डिजाइन तराशना आसान होता है।') },
      ],
    },
    {
      id: 'arts-ch5-order',
      kind: 'order',
      title: bi('Make a seal in order', 'मुहर बनाने का क्रम'),
      rounds: [
        {
          prompt: bi('Put the steps of making a seal in order.', 'मुहर बनाने के चरण क्रम से लगाओ।'),
          items: [bi('Experiment with objects', 'वस्तुओं के साथ प्रयोग'), bi('Plan the design', 'डिजाइन तैयार करना'), bi('Make the seal', 'मुहर बनाना'), bi('Test the seal', 'मुहर का परीक्षण')],
          why: bi('The book gives these four steps.', 'पुस्तक में ये चार चरण दिए हैं।'),
        },
        {
          prompt: bi('Put the printing steps in order.', 'छपाई के चरण क्रम से लगाओ।'),
          items: [bi('Press the seal on the ink pad', 'मुहर को स्टैंप पैड पर दबाओ'), bi('Press it on paper', 'उसे कागज पर दबाओ'), bi('See the mark', 'निशान देखो')],
          why: bi('Ink first, then the paper.', 'पहले स्याही, फिर कागज।'),
        },
        {
          prompt: bi('Put the coin rubbing steps in order.', 'सिक्के की रगड़ाई के चरण क्रम से लगाओ।'),
          items: [bi('Take a coin', 'सिक्का लो'), bi('Put paper on it', 'उस पर कागज रखो'), bi('Rub with a pencil', 'पेंसिल से रगड़ो'), bi('The coin picture shows', 'सिक्के की छवि दिखती है')],
          why: bi('The picture shows after rubbing.', 'रगड़ने के बाद छवि दिखती है।'),
        },
        {
          prompt: bi('Put the block printing steps in order.', 'ठप्पा छपाई के चरण क्रम से लगाओ।'),
          items: [bi('Carve the block', 'ठप्पा तराशो'), bi('Put ink on it', 'उस पर स्याही लगाओ'), bi('Place it on cloth', 'कपड़े पर रखो'), bi('Repeat for a pattern', 'पैटर्न के लिए दोहराओ')],
          why: bi('Carve, ink, print, repeat.', 'तराशो, स्याही लगाओ, छापो, दोहराओ।'),
        },
        {
          prompt: bi('Put the seal making in order.', 'मुहर बनाना क्रम से लगाओ।'),
          items: [bi('Draw a sketch', 'रेखाचित्र बनाओ'), bi('Choose a simple design', 'सरल डिजाइन चुनो'), bi('Cut or carve it', 'काटो या तराशो'), bi('Improve after testing', 'परीक्षण के बाद सुधारो')],
          why: bi('Plan first, make next, improve last.', 'पहले योजना, फिर निर्माण, अंत में सुधार।'),
        },
      ],
    },
    {
      id: 'arts-ch5-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      rounds: [
        {
          pairs: [
            { left: bi('Stamp pad', 'स्टैंप पैड'), right: bi('Holds ink', 'स्याही रखता है') },
            { left: bi('Block', 'ठप्पा'), right: bi('Carved wood', 'तराशी लकड़ी') },
            { left: bi('Ajrakh', 'अजरख'), right: bi('Kutch', 'कच्छ') },
          ],
        },
        {
          pairs: [
            { left: bi('Seal', 'मुहर'), right: bi('Leaves a mark', 'निशान छोड़ती है') },
            { left: bi('Coin rubbing', 'सिक्के की रगड़ाई'), right: bi('Pencil and paper', 'पेंसिल और कागज') },
            { left: bi('Pattern', 'समानाकृति'), right: bi('Repeated mark', 'दोहराया निशान') },
          ],
        },
        {
          pairs: [
            { left: bi('Post office', 'डाकघर'), right: bi('Stamps and seals', 'टिकट और मुहरें') },
            { left: bi('Wet clay', 'गीली मिट्टी'), right: bi('Press a round seal', 'गोल मुहर दबाओ') },
            { left: bi('Carpenter', 'बढ़ई'), right: bi('Wood carving', 'लकड़ी की नक्काशी') },
          ],
        },
        {
          pairs: [
            { left: bi('Flat seal', 'सपाट मुहर'), right: bi('Ink on paper', 'कागज पर स्याही') },
            { left: bi('Leaf design', 'पत्ती का डिजाइन'), right: bi('Simple motif', 'सरल रूपांकन') },
            { left: bi('Hand block printing', 'हाथ की ठप्पा छपाई'), right: bi('Cloth', 'कपड़ा') },
          ],
        },
        {
          pairs: [
            { left: bi('Step 1', 'चरण 1'), right: bi('Experiment', 'प्रयोग') },
            { left: bi('Step 2', 'चरण 2'), right: bi('Design', 'डिजाइन') },
            { left: bi('Step 4', 'चरण 4'), right: bi('Test', 'परीक्षण') },
          ],
        },
      ],
    },
    {
      id: 'arts-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('A seal is pressed on the ___ to get ink.', 'स्याही के लिए मुहर को ___ पर दबाते हैं।'), options: [bi('stamp pad', 'स्टैंप पैड'), bi('cloth', 'कपड़े'), bi('wood', 'लकड़ी')], answer: 0, why: bi('The stamp pad holds ink.', 'स्टैंप पैड में स्याही होती है।') },
        { sentence: bi('Ajrakh is a ___ made with blocks.', 'अजरख ठप्पों से बना ___ है।'), options: [bi('cloth', 'वस्त्र'), bi('coin', 'सिक्का'), bi('toy', 'खिलौना')], answer: 0, why: bi('Ajrakh is a printed cloth.', 'अजरख छपा हुआ वस्त्र है।') },
        { sentence: bi('The parts of the seal that touch the surface must be ___.', 'मुहर के सतह को छूने वाले भाग ___ होने चाहिए।'), options: [bi('flat', 'समतल'), bi('rough', 'खुरदरे'), bi('wet', 'गीले')], answer: 0, why: bi('Flat parts give a clear mark.', 'समतल भाग साफ निशान देते हैं।') },
        { sentence: bi('A repeated mark makes a ___.', 'दोहराए निशान से ___ बनती है।'), options: [bi('pattern', 'समानाकृति'), bi('coin', 'सिक्का'), bi('crane', 'सारस')], answer: 0, why: bi('Repeating a seal makes a pattern.', 'मुहर दोहराने से पैटर्न बनता है।') },
        { sentence: bi('Print blocks are carved from ___.', 'छपाई के ठप्पे ___ से तराशे जाते हैं।'), options: [bi('wood', 'लकड़ी'), bi('water', 'पानी'), bi('air', 'हवा')], answer: 0, why: bi('A carved wooden block is used for printing.', 'छपाई में नक्काशीदार लकड़ी का ठप्पा काम आता है।') },
      ],
    },
  ],
};
