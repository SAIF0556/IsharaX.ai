/**
 * Chapter games for Class 6 Arts, chapter 20: The Grand Finale (भव्य समापन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch20-`.
 * Test: __tests__/chapterGames/class6/arts/ch20.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { badge, cutout, face, rodPuppet } from '@/lineart/gen/arts/ch19-22-kit';

export const CHAPTER_20_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 20,
  topicId: 'class6.arts.20',
  games: [
    {
      id: 'arts-ch20-finale-quiz',
      kind: 'quiz',
      title: bi('Grand finale quiz', 'भव्य समापन प्रश्नोत्तरी'),
      intro: bi('Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How many parts does the project have?', 'परियोजना के कितने भाग हैं?'),
          options: [bi('4', '4'), bi('2', '2'), bi('6', '6')],
          answer: 0,
          why: bi('Script, make-up and costume, stage design, and switching to puppets.', 'कथानक, श्रृंगार व वेशभूषा, मंच-अभिकल्पन और कठपुतली को बदलना।'),
          scene: picture(d => {
            [0, 1, 2, 3].forEach(i => {
              d.rect([60 + (i % 2) * 110, 60 + Math.floor(i / 2) * 70], [150 + (i % 2) * 110, 110 + Math.floor(i / 2) * 70], { at: i * 0.3 });
              badge(d, [75 + (i % 2) * 110, 75 + Math.floor(i / 2) * 70], i + 1, { at: i * 0.3 });
            });
          }),
        },
        {
          question: bi('Which feeling does the book use as its example?', 'पुस्तक उदाहरण के लिए कौन-सा भाव लेती है?'),
          options: [bi('Anger', 'क्रोध'), bi('Fear', 'भय'), bi('Wonder', 'आश्चर्य')],
          answer: 0,
          why: bi('The book chooses anger as the example feeling.', 'पुस्तक उदाहरण के लिए क्रोध भाव चुनती है।'),
          scene: picture(d => {
            face(d, [160, 110], 55, 'angry');
          }),
        },
        {
          question: bi('A script has a beginning, a middle and an ...', 'कथानक में आरंभ, मध्य और ... होता है।'),
          options: [bi('end', 'अंत'), bi('echo', 'प्रतिध्वनि'), bi('edge', 'किनारा')],
          answer: 0,
          why: bi('A story has a beginning, a middle and an end.', 'कहानी में आरंभ, मध्य और अंत होता है।'),
        },
        {
          question: bi('What do you use to plan the set and props?', 'मंच सामग्री और अभिनय सामग्री की योजना के लिए क्या लेते हैं?'),
          options: [bi('A cardboard stage model', 'गत्ते का मंच नमूना'), bi('A real theatre', 'असली नाट्यशाला'), bi('A song', 'एक गीत')],
          answer: 0,
          why: bi('A cardboard stage model helps you plan the stage.', 'गत्ते का मंच नमूना मंच की योजना में मदद करता है।'),
        },
        {
          question: bi('What do you stick on one end of the cut-out costume drawing?', 'कटे हुए वेशभूषा चित्र के एक छोर पर क्या चिपकाते हैं?'),
          options: [bi('A stick', 'एक छड़ी'), bi('A stone', 'एक पत्थर'), bi('A coin', 'एक सिक्का')],
          answer: 0,
          why: bi('The stick turns the cut-out into a rod puppet.', 'छड़ी से कटा चित्र छड़ पुतली बन जाता है।'),
          scene: picture(d => {
            cutout(d, [110, 130], 1.4, { role: 'accent', fill: 'tint' });
            rodPuppet(d, [220, 130], 1.4, { role: 'primary' });
          }),
        },
        {
          question: bi('What does the stage model become for puppets?', 'कठपुतलियों के लिए मंच नमूना क्या बन जाता है?'),
          options: [bi('The puppet frame', 'पुतली चौखट'), bi('The costume', 'वेशभूषा'), bi('The script', 'कथानक')],
          answer: 0,
          why: bi('The same stage model is used as the puppet frame.', 'वही मंच नमूना पुतली चौखट के रूप में काम आता है।'),
        },
      ],
    },
    {
      id: 'arts-ch20-true-false',
      kind: 'true_false',
      title: bi('True or false: the finale', 'सही या गलत: भव्य समापन'),
      rounds: [
        {
          statement: bi('The talk in your script should show the feeling you chose.', 'कथानक के संवाद में चुना हुआ भाव दिखना चाहिए।'),
          isTrue: true,
          why: bi('The talk must mainly show the chosen feeling.', 'संवाद में मुख्य रूप से चुना हुआ भाव होना चाहिए।'),
        },
        {
          statement: bi('You can do the project alone or in a group.', 'यह परियोजना अकेले या समूह में की जा सकती है।'),
          isTrue: true,
          why: bi('The book says alone or with friends in a group.', 'पुस्तक कहती है कि अकेले या मित्रों के समूह में करो।'),
        },
        {
          statement: bi('You should listen only to good feedback.', 'केवल अच्छी प्रतिक्रिया सुननी चाहिए।'),
          isTrue: false,
          why: bi('Take good and bad feedback the same way.', 'अच्छी और बुरी दोनों प्रतिक्रियाएँ एक ही नज़र से लो।'),
        },
        {
          statement: bi('If you do not want to act, you can switch to puppets.', 'यदि आप अभिनय नहीं करना चाहते, तो कठपुतली में बदल सकते हो।'),
          isTrue: true,
          why: bi('The last part lets you switch to puppet art.', 'अंतिम भाग कठपुतली कला में बदलने देता है।'),
        },
        {
          statement: bi('Costume drawings are thrown away before the puppet part.', 'कठपुतली वाले भाग से पहले वेशभूषा के चित्र फेंक दिए जाते हैं।'),
          isTrue: false,
          why: bi('The costume drawing is cut out and used for the rod puppet.', 'वेशभूषा चित्र काटकर छड़ पुतली के लिए उपयोग होता है।'),
        },
        {
          statement: bi('For new scripts and shows there is only one right answer.', 'नए कथानक और प्रस्तुतियों में केवल एक सही उत्तर होता है।'),
          isTrue: false,
          why: bi('The book says there is no wrong answer here.', 'पुस्तक कहती है कि यहाँ कोई गलत उत्तर नहीं है।'),
        },
      ],
    },
    {
      id: 'arts-ch20-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में रखो'),
      rounds: [
        {
          prompt: bi('The four parts of the project.', 'परियोजना के चार भाग।'),
          items: [bi('Script', 'कथानक'), bi('Make-up and costume', 'श्रृंगार एवं वेशभूषा'), bi('Stage design', 'मंच-अभिकल्पन'), bi('Switching to puppets', 'कठपुतली को बदलना')],
          why: bi('This is the order of the book.', 'पुस्तक का क्रम यही है।'),
        },
        {
          prompt: bi('Write the script.', 'कथानक लिखो।'),
          items: [bi('Choose a feeling', 'भाव चुनो'), bi('Choose the characters', 'पात्र चुनो'), bi('Write the talk', 'संवाद लिखो'), bi('Build the story', 'कहानी बनाओ')],
          why: bi('The feeling comes first, then the characters and the talk.', 'पहले भाव, फिर पात्र और संवाद।'),
        },
        {
          prompt: bi('Switch to rod puppets.', 'छड़ पुतलियों में बदलो।'),
          items: [bi('Cut the costume outline', 'वेशभूषा की रूपरेखा काटो'), bi('Stick a rod on one end', 'एक छोर पर छड़ी चिपकाओ'), bi('Do it for all characters', 'सभी पात्रों के लिए करो'), bi('Use the stage model as the frame', 'मंच नमूने को चौखट बनाओ')],
          why: bi('Cut, stick, repeat, then use the frame.', 'काटो, चिपकाओ, दोहराओ, फिर चौखट लो।'),
        },
        {
          prompt: bi('The story parts.', 'कहानी के भाग।'),
          items: [bi('Beginning', 'आरंभ'), bi('Middle', 'मध्य'), bi('End', 'अंत')],
          why: bi('A story goes from beginning to middle to end.', 'कहानी आरंभ से मध्य और फिर अंत तक जाती है।'),
        },
        {
          prompt: bi('After you show your work.', 'काम दिखाने के बाद।'),
          items: [bi('Show it in class', 'कक्षा में दिखाओ'), bi('Talk about each part', 'हर पहलू पर चर्चा करो'), bi('Take the feedback', 'प्रतिक्रिया लो'), bi('Do better next time', 'अगली बार बेहतर करो')],
          why: bi('Show, discuss, take feedback and improve.', 'दिखाओ, चर्चा करो, प्रतिक्रिया लो और सुधारो।'),
        },
      ],
    },
    {
      id: 'arts-ch20-match',
      kind: 'match',
      title: bi('Match the parts', 'भाग मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each part to what you do.', 'हर भाग को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Script', 'कथानक'), right: bi('Write a talk on a feeling', 'भाव पर संवाद लिखो') },
            { left: bi('Costume', 'वेशभूषा'), right: bi('Plan clothes and make-up', 'वस्त्र और श्रृंगार तैयार करो') },
            { left: bi('Stage design', 'मंच-अभिकल्पन'), right: bi('Plan set and props', 'मंच और अभिनय सामग्री की योजना') },
            { left: bi('Switch', 'बदलना'), right: bi('Stick a rod on the cut-out', 'कटे चित्र पर छड़ी चिपकाओ') },
          ],
          why: bi('Each part has its own job.', 'हर भाग का अपना काम है।'),
        },
        {
          prompt: bi('Match each feedback question to its topic.', 'हर प्रतिक्रिया प्रश्न को उसके विषय से मिलाओ।'),
          pairs: [
            { left: bi('Was the conflict clear?', 'क्या द्वंद्व स्पष्ट था?'), right: bi('Script', 'कथानक') },
            { left: bi('Was it neat?', 'क्या साफ-सुथरा था?'), right: bi('Costume and make-up', 'पोशाक और श्रृंगार') },
            { left: bi('Were they used well?', 'क्या अच्छी तरह उपयोग हुए?'), right: bi('Set and props', 'मंच और अभिनय सामग्री') },
          ],
          why: bi('The four feedback questions cover these topics.', 'प्रतिक्रिया के प्रश्न इन्हीं विषयों के हैं।'),
        },
        {
          prompt: bi('Match the thing to its use.', 'वस्तु को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Cardboard stage model', 'गत्ते का मंच नमूना'), right: bi('Plan the stage', 'मंच की योजना') },
            { left: bi('Stick', 'छड़ी'), right: bi('Hold the puppet', 'पुतली को पकड़ना') },
            { left: bi('Costume drawing', 'वेशभूषा चित्र'), right: bi('Becomes the puppet', 'पुतली बन जाता है') },
          ],
          why: bi('Each thing has a use in the project.', 'परियोजना में हर वस्तु का एक उपयोग है।'),
        },
        {
          prompt: bi('Match the story part to what happens.', 'कहानी के भाग को उसमें होने वाली बात से मिलाओ।'),
          pairs: [
            { left: bi('Beginning', 'आरंभ'), right: bi('Characters and feeling appear', 'पात्र और भाव दिखते हैं') },
            { left: bi('Middle', 'मध्य'), right: bi('The conflict grows', 'द्वंद्व बढ़ता है') },
            { left: bi('End', 'अंत'), right: bi('The conflict is solved', 'द्वंद्व का समाधान होता है') },
          ],
          why: bi('The book asks for a clear conflict and solution.', 'पुस्तक स्पष्ट द्वंद्व और समाधान माँगती है।'),
        },
        {
          prompt: bi('Match the feeling to its face.', 'भाव को उसके चेहरे से मिलाओ।'),
          pairs: [
            { left: bi('Anger', 'क्रोध'), right: bi('Eyebrows pulled down', 'भौंहें नीचे झुकी') },
            { left: bi('Sadness', 'दुख'), right: bi('Mouth turned down', 'मुँह नीचे की ओर') },
            { left: bi('Joy', 'आनंद'), right: bi('A wide smile', 'चौड़ी मुस्कान') },
          ],
          why: bi('A face shows the feeling.', 'चेहरे से भाव दिखता है।'),
        },
      ],
    },
    {
      id: 'arts-ch20-sort',
      kind: 'sort',
      title: bi('Sort the work', 'काम को बाँटो'),
      rounds: [
        {
          prompt: bi('Script or stage design?', 'कथानक या मंच-अभिकल्पन?'),
          bins: [bi('Script', 'कथानक'), bi('Stage design', 'मंच-अभिकल्पन')],
          items: [
            { text: bi('Dialogue', 'संवाद'), bin: 0 },
            { text: bi('Conflict and solution', 'द्वंद्व और समाधान'), bin: 0 },
            { text: bi('Props', 'अभिनय सामग्री'), bin: 1 },
            { text: bi('Cardboard stage model', 'गत्ते का मंच नमूना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Before the show or after the show?', 'प्रदर्शन से पहले या बाद में?'),
          bins: [bi('Before the show', 'प्रदर्शन से पहले'), bi('After the show', 'प्रदर्शन के बाद')],
          items: [
            { text: bi('Write the script', 'कथानक लिखना'), bin: 0 },
            { text: bi('Plan the costume', 'वेशभूषा तैयार करना'), bin: 0 },
            { text: bi('Discuss each part', 'हर पहलू पर चर्चा'), bin: 1 },
            { text: bi('Take feedback', 'प्रतिक्रिया लेना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Script or costume?', 'कथानक या वेशभूषा?'),
          bins: [bi('Script', 'कथानक'), bi('Costume', 'वेशभूषा')],
          items: [
            { text: bi('Beginning, middle, end', 'आरंभ, मध्य, अंत'), bin: 0 },
            { text: bi('The chosen feeling', 'चुना हुआ भाव'), bin: 0 },
            { text: bi('Make-up', 'श्रृंगार'), bin: 1 },
            { text: bi('Clothes design drawing', 'पोशाक का चित्र'), bin: 1 },
          ],
        },
        {
          prompt: bi('Rod puppets or stage model?', 'छड़ पुतलियाँ या मंच नमूना?'),
          bins: [bi('Rod puppets', 'छड़ पुतलियाँ'), bi('Stage model', 'मंच नमूना')],
          items: [
            { text: bi('A stick on one end', 'एक छोर पर छड़ी'), bin: 0 },
            { text: bi('Cut-out costume outline', 'कटी वेशभूषा रूपरेखा'), bin: 0 },
            { text: bi('Cardboard', 'गत्ता'), bin: 1 },
            { text: bi('Set and props plan', 'मंच सामग्री की योजना'), bin: 1 },
          ],
        },
        {
          prompt: bi('What should you do with feedback?', 'प्रतिक्रिया के साथ क्या करना चाहिए?'),
          bins: [bi('Do', 'करो'), bi('Do not', 'मत करो')],
          items: [
            { text: bi('Take good feedback', 'अच्छी प्रतिक्रिया लो'), bin: 0 },
            { text: bi('Take bad feedback too', 'बुरी प्रतिक्रिया भी लो'), bin: 0 },
            { text: bi('Discuss every part', 'हर पहलू पर चर्चा करो'), bin: 0 },
            { text: bi('Ignore it', 'उसे अनदेखा करो'), bin: 1 },
            { text: bi('Repeat the same mistakes', 'वही गलतियाँ दोहराओ'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'arts-ch20-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The grand finale project has ___ parts.', 'भव्य समापन परियोजना में ___ भाग हैं।'),
          options: [bi('4', '4'), bi('3', '3'), bi('5', '5')],
          answer: 0,
          why: bi('There are four parts.', 'इसमें चार भाग हैं।'),
        },
        {
          sentence: bi('A script has a beginning, a middle and an ___.', 'कथानक में आरंभ, मध्य और ___ होता है।'),
          options: [bi('end', 'अंत'), bi('exit', 'निकास')],
          answer: 0,
          why: bi('A story ends with an end.', 'कहानी का अंत होता है।'),
        },
        {
          sentence: bi('Cut the costume outline and stick a ___ on one end.', 'वेशभूषा की रूपरेखा काटकर एक छोर पर ___ चिपकाओ।'),
          options: [bi('rod', 'छड़ी'), bi('shell', 'सीप'), bi('thread', 'धागा')],
          answer: 0,
          why: bi('A rod makes it a rod puppet.', 'छड़ी से वह छड़ पुतली बनती है।'),
        },
        {
          sentence: bi('Use the cardboard stage ___ to plan the set and props.', 'मंच सामग्री की योजना के लिए गत्ते का मंच ___ लो।'),
          options: [bi('model', 'नमूना'), bi('song', 'गीत'), bi('mask', 'मुखौटा')],
          answer: 0,
          why: bi('A cardboard stage model is used for planning.', 'योजना के लिए गत्ते का मंच नमूना लिया जाता है।'),
        },
        {
          sentence: bi('Take good and bad feedback in the ___ way.', 'अच्छी और बुरी प्रतिक्रिया को ___ दृष्टिकोण से लो।'),
          options: [bi('same', 'एक ही'), bi('different', 'अलग-अलग')],
          answer: 0,
          why: bi('Both help you do better next time.', 'दोनों से अगली बार बेहतर करने में मदद मिलती है।'),
        },
      ],
    },
  ],
};
