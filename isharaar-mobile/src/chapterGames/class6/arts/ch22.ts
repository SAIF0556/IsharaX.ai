/**
 * Chapter games for Class 6 Arts, chapter 22: Assessment (मूल्यांकन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch22-`.
 * Test: __tests__/chapterGames/class6/arts/ch22.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { lbl } from '@/lineart/gen/arts/ch19-22-kit';

export const CHAPTER_22_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 22,
  topicId: 'class6.arts.22',
  games: [
    {
      id: 'arts-ch22-assessment-quiz',
      kind: 'quiz',
      title: bi('Assessment quiz', 'मूल्यांकन प्रश्नोत्तरी'),
      intro: bi('Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is assessment in art mainly based on?', 'कला का मूल्यांकन मुख्य रूप से किस पर आधारित है?'),
          options: [bi('Skills', 'कौशल'), bi('A written test', 'लिखित परीक्षा'), bi('Right or wrong answers', 'सही या गलत उत्तर')],
          answer: 0,
          why: bi('It is skill-based and not a paper of right or wrong answers.', 'यह कौशल-आधारित है, सही-गलत उत्तरों का पर्चा नहीं।'),
        },
        {
          question: bi('How many learning levels are there?', 'सीखने के कितने स्तर हैं?'),
          options: [bi('5', '5'), bi('3', '3'), bi('10', '10')],
          answer: 0,
          why: bi('The levels run from 1 to 5.', 'स्तर 1 से 5 तक हैं।'),
          scene: picture(d => {
            [1, 2, 3, 4, 5].forEach((n, i) => {
              const h = 30 + i * 22;
              d.rect([36 + i * 52, 190 - h], [82 + i * 52, 190], { at: i * 0.3 });
              lbl(d, [59 + i * 52, 190 - h + 18], String(n), String(n), { at: i * 0.3 + 0.2, size: 16 });
            });
          }),
        },
        {
          question: bi('Which grade letter goes with level 5?', 'स्तर 5 के साथ कौन-सा श्रेणी अक्षर है?'),
          options: [bi('A', 'ए'), bi('E', 'ई'), bi('C', 'सी')],
          answer: 0,
          why: bi('Level 5 is excellent, grade A.', 'स्तर 5 उत्कृष्ट है, श्रेणी ए।'),
        },
        {
          question: bi('Which method is a collection of your work over time?', 'कौन-सा तरीका समय के साथ आपके काम का संग्रह है?'),
          options: [bi('Portfolio', 'पोर्टफोलियो'), bi('Performance review', 'प्रदर्शन समीक्षा'), bi('Self-assessment', 'आत्म-मूल्यांकन')],
          answer: 0,
          why: bi('A portfolio keeps your art work together.', 'पोर्टफोलियो में आपकी कलाकृतियाँ साथ रखी जाती हैं।'),
          scene: picture(d => {
            d.rect([80, 60], [240, 170]);
            d.rect([100, 80], [140, 120], { role: 'accent' });
            d.rect([150, 80], [190, 120], { role: 'primary' });
            d.rect([200, 80], [230, 120]);
          }),
        },
        {
          question: bi('How long is kept for summative assessment?', 'संकलनात्मक मूल्यांकन के लिए कितना समय रखा जाता है?'),
          options: [bi('A whole day', 'पूरा दिन'), bi('One minute', 'एक मिनट'), bi('One week', 'एक सप्ताह')],
          answer: 0,
          why: bi('A whole day is set aside.', 'इसके लिए पूरा दिन रखा जाता है।'),
        },
        {
          question: bi('How many points are suggested for each area\'s criteria?', 'हर क्षेत्र के मापदंड के लिए कितने बिंदु सुझाए गए हैं?'),
          options: [bi('5', '5'), bi('2', '2'), bi('8', '8')],
          answer: 0,
          why: bi('The book suggests five points for each area.', 'पुस्तक हर क्षेत्र के लिए पाँच बिंदु सुझाती है।'),
        },
      ],
    },
    {
      id: 'arts-ch22-true-false',
      kind: 'true_false',
      title: bi('True or false: assessment', 'सही या गलत: मूल्यांकन'),
      rounds: [
        {
          statement: bi('Art assessment depends on a right or wrong answer.', 'कला का मूल्यांकन सही या गलत उत्तर पर निर्भर है।'),
          isTrue: false,
          why: bi('It is skill-based, not right-or-wrong based.', 'यह कौशल-आधारित है, सही-गलत पर नहीं।'),
        },
        {
          statement: bi('Formative assessment is based on watching in every class.', 'रचनात्मक मूल्यांकन हर कक्षा में अवलोकन पर आधारित है।'),
          isTrue: true,
          why: bi('The teacher observes in each class.', 'शिक्षक हर कक्षा में अवलोकन करता है।'),
        },
        {
          statement: bi('Level 1 is called excellent.', 'स्तर 1 को उत्कृष्ट कहते हैं।'),
          isTrue: false,
          why: bi('Level 1 is beginning. Excellent is level 5.', 'स्तर 1 प्रारंभिक है। उत्कृष्ट स्तर 5 है।'),
        },
        {
          statement: bi('Both marks or grades and teacher notes are useful.', 'अंक या श्रेणी और शिक्षक की टिप्पणी, दोनों उपयोगी हैं।'),
          isTrue: true,
          why: bi('The book combines quantitative and qualitative assessment.', 'पुस्तक मात्रात्मक और गुणात्मक मूल्यांकन को जोड़ती है।'),
        },
        {
          statement: bi('The test should be a question paper with written answers.', 'परीक्षण प्रश्न पत्र और लिखित उत्तरों पर आधारित होना चाहिए।'),
          isTrue: false,
          why: bi('The book says not to base the test on question papers.', 'पुस्तक कहती है कि परीक्षण प्रश्न पत्र पर आधारित न हो।'),
        },
        {
          statement: bi('The assessment tables have a Teacher column and a Self column.', 'मूल्यांकन तालिकाओं में शिक्षक और स्वयं के स्तंभ हैं।'),
          isTrue: true,
          why: bi('Both the teacher and you can mark progress.', 'शिक्षक और आप दोनों प्रगति देख सकते हो।'),
        },
      ],
    },
    {
      id: 'arts-ch22-match',
      kind: 'match',
      title: bi('Match the ideas', 'विचार मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the level number to its name.', 'स्तर की संख्या को उसके नाम से मिलाओ।'),
          pairs: [
            { left: bi('1', '1'), right: bi('Beginning', 'प्रारंभिक') },
            { left: bi('2', '2'), right: bi('Developing', 'विकासशील') },
            { left: bi('3', '3'), right: bi('Promising', 'आशाजनक') },
            { left: bi('4', '4'), right: bi('Skilled', 'कुशल') },
            { left: bi('5', '5'), right: bi('Excellent', 'उत्कृष्ट') },
          ],
          why: bi('These are the five levels of the book.', 'ये पुस्तक के पाँच स्तर हैं।'),
        },
        {
          prompt: bi('Match the level number to its grade.', 'स्तर की संख्या को श्रेणी से मिलाओ।'),
          pairs: [
            { left: bi('1', '1'), right: bi('E', 'ई') },
            { left: bi('2', '2'), right: bi('D', 'डी') },
            { left: bi('3', '3'), right: bi('C', 'सी') },
            { left: bi('4', '4'), right: bi('B', 'बी') },
            { left: bi('5', '5'), right: bi('A', 'ए') },
          ],
          why: bi('Level 1 is E and level 5 is A.', 'स्तर 1 ई और स्तर 5 ए है।'),
        },
        {
          prompt: bi('Match the method to its meaning.', 'तरीके को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Portfolio', 'पोर्टफोलियो'), right: bi('A collection of work', 'कार्यों का संग्रह') },
            { left: bi('Performance review', 'प्रदर्शन समीक्षा'), right: bi('The teacher watches your show', 'शिक्षक आपका प्रदर्शन देखता है') },
            { left: bi('Project-based', 'परियोजना आधारित'), right: bi('You make a project', 'आप परियोजना बनाते हो') },
            { left: bi('Self-assessment', 'आत्म-मूल्यांकन'), right: bi('You judge your own work', 'आप अपना काम खुद परखते हो') },
          ],
          why: bi('These are four ways to assess art.', 'ये कला के मूल्यांकन के चार तरीके हैं।'),
        },
        {
          prompt: bi('Match the kind of assessment to what it means.', 'मूल्यांकन के प्रकार को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Formative', 'रचनात्मक'), right: bi('Watching in every class', 'हर कक्षा में अवलोकन') },
            { left: bi('Summative', 'संकलनात्मक'), right: bi('A whole day to create', 'सृजन के लिए पूरा दिन') },
            { left: bi('Quantitative', 'मात्रात्मक'), right: bi('Marks or grades from a rubric', 'रूब्रिक के अंक या श्रेणी') },
            { left: bi('Qualitative', 'गुणात्मक'), right: bi('Teacher notes on progress', 'प्रगति पर शिक्षक की टिप्पणी') },
          ],
          why: bi('The book uses both kinds together.', 'पुस्तक दोनों प्रकारों को साथ लेती है।'),
        },
        {
          prompt: bi('Match the art form to an example task.', 'कला रूप को उदाहरण कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Visual art', 'दृश्य कला'), right: bi('Design a kite', 'पतंग बनाओ') },
            { left: bi('Music', 'संगीत'), right: bi('Find the main feeling of a song', 'गीत का मुख्य भाव पहचानो') },
            { left: bi('Dance', 'नृत्य'), right: bi('Show a feeling and name its rasa', 'भाव दिखाओ और उसका रस बताओ') },
            { left: bi('Theatre', 'रंगमंच'), right: bi('Make a character with a name', 'नाम वाला पात्र बनाओ') },
          ],
          why: bi('These examples come from the summative tables.', 'ये उदाहरण संकलनात्मक तालिकाओं से हैं।'),
        },
      ],
    },
    {
      id: 'arts-ch22-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में रखो'),
      rounds: [
        {
          prompt: bi('The levels, lowest to highest.', 'स्तर, सबसे नीचे से ऊपर।'),
          items: [bi('Beginning', 'प्रारंभिक'), bi('Developing', 'विकासशील'), bi('Promising', 'आशाजनक'), bi('Skilled', 'कुशल'), bi('Excellent', 'उत्कृष्ट')],
          why: bi('Level 1 is the lowest and level 5 the highest.', 'स्तर 1 सबसे नीचे और स्तर 5 सबसे ऊपर है।'),
        },
        {
          prompt: bi('The grade letters, lowest to highest.', 'श्रेणी अक्षर, सबसे नीचे से ऊपर।'),
          items: [bi('E', 'ई'), bi('D', 'डी'), bi('C', 'सी'), bi('B', 'बी'), bi('A', 'ए')],
          why: bi('E is level 1 and A is level 5.', 'ई स्तर 1 और ए स्तर 5 है।'),
        },
        {
          prompt: bi('Make your own kite.', 'अपनी पतंग बनाओ।'),
          items: [bi('Design a kite in any shape', 'अपनी पसंद के आकार की पतंग बनाओ'), bi('Use things around you', 'आस-पास की सामग्री लो'), bi('Decorate it', 'उसे सजाओ'), bi('Tie a string to it', 'धागा बाँधो')],
          why: bi('Make the shape, add materials, decorate, then tie the string.', 'आकार, सामग्री, सजावट, फिर धागा।'),
        },
        {
          prompt: bi('A group kite display.', 'पतंगों का समूह प्रदर्शन।'),
          items: [bi('Choose a good place', 'उचित जगह चुनो'), bi('Display all the kites', 'सब पतंगें दिखाओ'), bi('Friends guess which is yours', 'मित्र आपकी पतंग पहचानें'), bi('Talk about it', 'उस पर चर्चा करो')],
          why: bi('Show the kites first, then guess and discuss.', 'पहले प्रदर्शन, फिर पहचान और चर्चा।'),
        },
        {
          prompt: bi('The summative assessment day.', 'संकलनात्मक मूल्यांकन का दिन।'),
          items: [bi('Arrange the place and collect materials', 'स्थान और सामग्री तैयार करो'), bi('Students get instructions', 'विद्यार्थियों को निर्देश मिलते हैं'), bi('Students create on the spot', 'विद्यार्थी उसी समय सृजन करते हैं'), bi('The teacher assesses', 'शिक्षक मूल्यांकन करता है')],
          why: bi('The book says preparation comes first.', 'पुस्तक में पहले तैयारी बताई गई है।'),
        },
      ],
    },
    {
      id: 'arts-ch22-sort',
      kind: 'sort',
      title: bi('Sort the ideas', 'विचारों को बाँटो'),
      rounds: [
        {
          prompt: bi('Formative or summative?', 'रचनात्मक या संकलनात्मक?'),
          bins: [bi('Formative', 'रचनात्मक'), bi('Summative', 'संकलनात्मक')],
          items: [
            { text: bi('Watching in every class', 'हर कक्षा में अवलोकन'), bin: 0 },
            { text: bi('Daily observation', 'प्रतिदिन का निरीक्षण'), bin: 0 },
            { text: bi('A whole day is set aside', 'पूरा दिन अलग रखा जाता है'), bin: 1 },
            { text: bi('Create on the spot', 'उसी समय सृजन'), bin: 1 },
          ],
        },
        {
          prompt: bi('Numbers and grades, or teacher notes?', 'अंक और श्रेणी, या शिक्षक की टिप्पणी?'),
          bins: [bi('Marks and grades', 'अंक और श्रेणी'), bi('Teacher notes', 'शिक्षक टिप्पणी')],
          items: [
            { text: bi('A score of 1 to 5', '1 से 5 का अंक'), bin: 0 },
            { text: bi('Grade letter A to E', 'श्रेणी अक्षर ए से ई'), bin: 0 },
            { text: bi('Notes on behaviour', 'आचरण पर टिप्पणी'), bin: 1 },
            { text: bi('Notes on progress', 'प्रगति पर टिप्पणी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it the basis of art assessment?', 'क्या यह कला मूल्यांकन का आधार है?'),
          bins: [bi('Assessed in art', 'कला में परखा जाता है'), bi('Not the basis', 'आधार नहीं')],
          items: [
            { text: bi('Creative thinking', 'रचनात्मक सोच'), bin: 0 },
            { text: bi('Technical skill', 'तकनीकी दक्षता'), bin: 0 },
            { text: bi('Expression', 'अभिव्यक्ति'), bin: 0 },
            { text: bi('A written question paper', 'लिखित प्रश्न पत्र'), bin: 1 },
            { text: bi('Right or wrong answers', 'सही या गलत उत्तर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Visual art or theatre task?', 'दृश्य कला या रंगमंच का कार्य?'),
          bins: [bi('Visual art', 'दृश्य कला'), bi('Theatre', 'रंगमंच')],
          items: [
            { text: bi('Design a kite', 'पतंग बनाओ'), bin: 0 },
            { text: bi('Decorate with a collage', 'कोलाज से सजाओ'), bin: 0 },
            { text: bi('Make a named character', 'नाम वाला पात्र बनाओ'), bin: 1 },
            { text: bi('Describe two situations with a feeling', 'भाव की दो परिस्थितियाँ बताओ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Alone or in a group of 3 to 4?', 'अकेले या 3 से 4 के समूह में?'),
          bins: [bi('Alone', 'अकेले'), bi('Group of 3 to 4', '3 से 4 का समूह')],
          items: [
            { text: bi('Design your own kite', 'अपनी पतंग बनाओ'), bin: 0 },
            { text: bi('Show a feeling and name its rasa', 'भाव दिखाओ और रस बताओ'), bin: 0 },
            { text: bi('Display all kites together', 'सब पतंगें साथ दिखाओ'), bin: 1 },
            { text: bi('Friends guess your kite', 'मित्र आपकी पतंग पहचानें'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'arts-ch22-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Art assessment is mainly ___-based.', 'कला का मूल्यांकन मुख्य रूप से ___-आधारित है।'),
          options: [bi('skill', 'कौशल'), bi('paper', 'पर्चा')],
          answer: 0,
          why: bi('It looks at skills, not right or wrong answers.', 'यह कौशल देखता है, सही-गलत उत्तर नहीं।'),
        },
        {
          sentence: bi('The book gives ___ levels of learning.', 'पुस्तक सीखने के ___ स्तर देती है।'),
          options: [bi('five', 'पाँच'), bi('two', 'दो'), bi('seven', 'सात')],
          answer: 0,
          why: bi('Levels 1 to 5.', 'स्तर 1 से 5।'),
        },
        {
          sentence: bi('Level 5 is called ___.', 'स्तर 5 को ___ कहते हैं।'),
          options: [bi('excellent', 'उत्कृष्ट'), bi('beginning', 'प्रारंभिक'), bi('developing', 'विकासशील')],
          answer: 0,
          why: bi('Level 5 is excellent, grade A.', 'स्तर 5 उत्कृष्ट है, श्रेणी ए।'),
        },
        {
          sentence: bi('___ assessment sets aside a whole day.', '___ मूल्यांकन में पूरा दिन रखा जाता है।'),
          options: [bi('Summative', 'संकलनात्मक'), bi('Formative', 'रचनात्मक')],
          answer: 0,
          why: bi('Summative assessment uses a whole day.', 'संकलनात्मक मूल्यांकन में पूरा दिन लगता है।'),
        },
        {
          sentence: bi('A ___ is a collection of your art work.', '___ आपकी कलाकृतियों का संग्रह है।'),
          options: [bi('portfolio', 'पोर्टफोलियो'), bi('rubric', 'रूब्रिक')],
          answer: 0,
          why: bi('A portfolio keeps your work over time.', 'पोर्टफोलियो में समय के साथ आपका काम रहता है।'),
        },
      ],
    },
  ],
};
