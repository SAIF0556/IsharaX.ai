/**
 * Chapter games for Class 6 Vocational Education, chapter 4: Animation and Games (एनिमेशन और खेल).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `vocational-ch4-`.
 * Test: __tests__/chapterGames/class6/vocational/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { SPRITE, blocks, monitor } from '@/lineart/gen/vocational/kit456';

const orderPrompt = bi('Put the steps in order.', 'चरणों को क्रम में लगाओ।');

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'vocational',
  chapter: 4,
  topicId: 'class6.vocational.4',
  games: [
    {
      id: 'vocational-ch4-quiz',
      kind: 'quiz',
      title: bi('Animation and games quiz', 'एनिमेशन और खेल प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do we call people who make games with code?', 'कोड से खेल बनाने वालों को क्या कहते हैं?'),
          options: [bi('Programmers', 'प्रोग्रामर'), bi('Chefs', 'रसोइया'), bi('Curators', 'क्यूरेटर')],
          answer: 0,
          why: bi('Programmers write code to make games.', 'प्रोग्रामर कोड लिखकर खेल बनाते हैं।'),
        },
        {
          question: bi('Which tool is used to make animations and games in this project?', 'इस परियोजना में एनिमेशन और खेल बनाने के लिए कौन-सा साधन है?'),
          options: [bi('Scratch', 'स्क्रैच'), bi('A stove', 'चूल्हा'), bi('A museum label', 'संग्रहालय का लेबल')],
          answer: 0,
          why: bi('Scratch is a visual programming language.', 'स्क्रैच एक विजुअल प्रोग्रामिंग भाषा है।'),
        },
        {
          question: bi('What is the character in a Scratch project called?', 'स्क्रैच परियोजना के पात्र को क्या कहते हैं?'),
          options: [bi('Sprite', 'स्प्राइट'), bi('Backdrop', 'बैकड्रॉप'), bi('Storyboard', 'स्टोरीबोर्ड')],
          answer: 0,
          why: bi('A sprite is the character you animate.', 'स्प्राइट वह पात्र है जिसे हम चलाते हैं।'),
          scene: picture(d => {
            monitor(d, 80, 40, 160, 120);
            glyph(d, SPRITE, { at: [160, 100], size: 24 });
            d.text([160, 205], bi('Which part is this?', 'यह कौन-सा भाग है?'), { size: 14 });
          }),
        },
        {
          question: bi('In this code, what happens when start is pressed?', 'इस कोड में स्टार्ट दबाने पर क्या होता है?'),
          options: [bi('Moves 10 steps and says Hello', '10 कदम चलता है और "हैलो" कहता है'), bi('Plays a song', 'गीत बजता है'), bi('Changes the backdrop', 'बैकड्रॉप बदलता है')],
          answer: 0,
          why: bi('The blocks move 10 steps, then say Hello.', 'ब्लॉक 10 कदम चलते हैं, फिर "हैलो" कहते हैं।'),
          scene: picture(d => {
            blocks(d, 60, 50, 200, [bi('When start is pressed', 'स्टार्ट दबाने पर'), bi('Move 10 steps', '10 कदम चलो'), bi('Say "Hello"', '"हैलो" कहो')], { roles: ['accent', 'primary', 'primary'], every: 0.6, size: 13 });
          }),
        },
        {
          question: bi('What is a storyboard?', 'स्टोरीबोर्ड क्या है?'),
          options: [bi('A plan of what shows on screen', 'स्क्रीन पर क्या दिखेगा, इसकी योजना'), bi('A kind of sprite', 'एक प्रकार का स्प्राइट'), bi('A music block', 'एक संगीत ब्लॉक')],
          answer: 0,
          why: bi('It is like a road map for the game.', 'यह खेल के लिए रोडमैप जैसा है।'),
        },
        {
          question: bi('Which blocks start an action when something happens?', 'कोई घटना होने पर कार्य कौन-से ब्लॉक शुरू करते हैं?'),
          options: [bi('Event blocks', 'घटना ब्लॉक'), bi('Looks blocks', 'रूप ब्लॉक'), bi('Sensing blocks', 'संवेदन ब्लॉक')],
          answer: 0,
          why: bi('Event blocks begin an action on an event.', 'घटना ब्लॉक किसी घटना पर कार्य आरंभ करते हैं।'),
        },
        {
          question: bi('What do you type into an AI image maker?', 'ए.आई. इमेज जनरेटर में क्या लिखते हैं?'),
          options: [bi('A text prompt', 'लिखित संकेत'), bi('Your home address', 'अपना घर का पता'), bi('Your password', 'अपना पासवर्ड')],
          answer: 0,
          why: bi('The tool makes a picture from your words.', 'टूल तुम्हारे शब्दों से चित्र बनाता है।'),
        },
      ],
    },
    {
      id: 'vocational-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: coding', 'सही या गलत: कोडिंग'),
      rounds: [
        { statement: bi('A program is a series of instructions.', 'प्रोग्राम निर्देशों की एक श्रृंखला है।'), isTrue: true, why: bi('The computer follows them in order.', 'संगणक उन्हें क्रम से मानता है।') },
        { statement: bi('In Scratch you must type long lines of code.', 'स्क्रैच में लंबे कोड टाइप करने पड़ते हैं।'), isTrue: false, why: bi('Scratch uses blocks that you join.', 'स्क्रैच में जोड़े जाने वाले ब्लॉक होते हैं।') },
        { statement: bi('Chess and ludo are indoor games.', 'शतरंज और लूडो इनडोर खेल हैं।'), isTrue: true, why: bi('Indoor games are played inside.', 'इनडोर खेल घर के अंदर खेले जाते हैं।') },
        { statement: bi('You can spend as much time on screens as you like.', 'तुम जितना चाहो उतना स्क्रीन समय बिता सकते हो।'), isTrue: false, why: bi('Limit screen time and play outside too.', 'स्क्रीन समय सीमित रखो और बाहर भी खेलो।') },
        { statement: bi('A backdrop is the background of the stage.', 'बैकड्रॉप मंच की पृष्ठभूमि है।'), isTrue: true, why: bi('The sprite stands on the backdrop.', 'स्प्राइट बैकड्रॉप पर होता है।') },
        { statement: bi('Take permission before using a friend\'s picture.', 'मित्र का चित्र लेने से पहले अनुमति लेनी चाहिए।'), isTrue: true, why: bi('Always ask before taking pictures.', 'चित्र लेने से पहले हमेशा पूछो।') },
        { statement: bi('You test the game before you share it.', 'खेल साझा करने से पहले उसकी जाँच नहीं करनी चाहिए।'), isTrue: false, why: bi('You share it, others play it, then you improve it.', 'तुम साझा करते हो, दूसरे खेलते हैं, फिर तुम सुधार करते हो।') },
      ],
    },
    {
      id: 'vocational-ch4-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: orderPrompt,
          items: [bi('Share the game', 'खेल साझा करो'), bi('Group plays it', 'समूह उसे खेले'), bi('Take advice', 'सुझाव लो'), bi('Improve the game', 'खेल में सुधार करो')],
          why: bi('First share, then others play, then you improve.', 'पहले साझा करो, फिर दूसरे खेलें, फिर सुधार करो।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Make a storyboard', 'स्टोरीबोर्ड बनाओ'), bi('Set the stage and sprites', 'मंच और स्प्राइट बनाओ'), bi('Code the sprites', 'स्प्राइट की कोडिंग करो'), bi('Test the game', 'खेल की जाँच करो')],
          why: bi('Plan first, then make, then test.', 'पहले योजना, फिर निर्माण, फिर जाँच।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Choose an AI image tool', 'ए.आई. इमेज टूल चुनो'), bi('Type your idea', 'अपना विचार लिखो'), bi('Try different styles', 'विभिन्न शैलियाँ देखो'), bi('Change what you want', 'जो बदलना हो बदलो'), bi('Save the picture', 'चित्र सहेजो')],
          why: bi('You choose the tool before you type.', 'लिखने से पहले टूल चुना जाता है।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Open the Scratch website', 'स्क्रैच वेबसाइट खोलो'), bi('Use an email id', 'ईमेल आईडी का उपयोग करो'), bi('Click the Create button', '"क्रिएट" बटन पर क्लिक करो')],
          why: bi('You open the site, give an email, then click Create.', 'वेबसाइट खोलो, ईमेल दो, फिर क्रिएट दबाओ।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Take permission', 'अनुमति लो'), bi('Use the friend as a sprite', 'मित्र को स्प्राइट बनाओ'), bi('Join the blocks', 'ब्लॉक जोड़ो'), bi('Add background music', 'पृष्ठभूमि संगीत जोड़ो'), bi('Save and share the card', 'कार्ड सहेजो और भेजो')],
          why: bi('Permission always comes first.', 'अनुमति सबसे पहले ली जाती है।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('When start is pressed', 'स्टार्ट दबाने पर'), bi('Move 10 steps', '10 कदम चलो'), bi('Say "Hello"', '"हैलो" कहो')],
          why: bi('An event block starts the code first.', 'सबसे पहले घटना ब्लॉक कोड शुरू करता है।'),
        },
      ],
    },
    {
      id: 'vocational-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Sprite', 'स्प्राइट'), right: bi('A character', 'पात्र') },
            { left: bi('Backdrop', 'बैकड्रॉप'), right: bi('The background', 'पृष्ठभूमि') },
            { left: bi('Program', 'प्रोग्राम'), right: bi('A series of instructions', 'निर्देशों की श्रृंखला') },
            { left: bi('Storyboard', 'स्टोरीबोर्ड'), right: bi('A plan of the game', 'खेल की योजना') },
          ],
        },
        {
          prompt: bi('Match each block group with its job.', 'हर ब्लॉक समूह को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Motion', 'गति'), right: bi('Moves the sprite', 'स्प्राइट को चलाता है') },
            { left: bi('Sound', 'ध्वनि'), right: bi('Plays music', 'संगीत बजाता है') },
            { left: bi('Events', 'घटना'), right: bi('Starts the action', 'कार्य शुरू करता है') },
            { left: bi('Control', 'नियंत्रण'), right: bi('Sets the game rules', 'खेल के नियम बनाता है') },
          ],
        },
        {
          prompt: bi('Match each person with their work.', 'हर व्यक्ति को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Designer', 'डिजाइनर'), right: bi('Grows the idea', 'विचार को विकसित करता है') },
            { left: bi('Artist', 'कलाकार'), right: bi('Makes the pictures', 'चित्र बनाता है') },
            { left: bi('Programmer', 'प्रोग्रामर'), right: bi('Writes the code', 'कोड लिखता है') },
          ],
        },
        {
          prompt: bi('Match the storyboard parts of the Sonu story.', 'सोनू कहानी के स्टोरीबोर्ड के भाग मिलाओ।'),
          pairs: [
            { left: bi('Background', 'पृष्ठभूमि'), right: bi('Home', 'घर') },
            { left: bi('Character', 'पात्र'), right: bi('Sonu the dog', 'कुत्ता सोनू') },
            { left: bi('Sound', 'ध्वनि'), right: bi('Sonu barks', 'सोनू का भौंकना') },
            { left: bi('Action', 'एक्शन'), right: bi('Sonu jumps', 'सोनू का कूदना') },
          ],
        },
        {
          prompt: bi('Match each button or tool with its use.', 'हर बटन या साधन को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Create button', 'क्रिएट बटन'), right: bi('Makes an account', 'खाता बनाता है') },
            { left: bi('Share button', 'शेयर बटन'), right: bi('Publishes the game', 'खेल प्रकाशित करता है') },
            { left: bi('AI image maker', 'ए.आई. इमेज जनरेटर'), right: bi('Makes a picture from words', 'शब्दों से चित्र बनाता है') },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch4-sort',
      kind: 'sort',
      title: bi('Sort them', 'बाँटो'),
      rounds: [
        {
          prompt: bi('Sort the games.', 'खेलों को बाँटो।'),
          bins: [bi('Outdoor game', 'आउटडोर खेल'), bi('Indoor game', 'इनडोर खेल')],
          items: [
            { text: bi('Cricket', 'क्रिकेट'), bin: 0 },
            { text: bi('Blind man\'s buff', 'ब्लाइंड मैन्स बफ'), bin: 0 },
            { text: bi('Chess', 'शतरंज'), bin: 1 },
            { text: bi('Ludo', 'लूडो'), bin: 1 },
            { text: bi('Card games', 'कार्ड गेम'), bin: 1 },
          ],
          why: bi('Outdoor games are played outside.', 'आउटडोर खेल बाहर खेले जाते हैं।'),
        },
        {
          prompt: bi('Who does this work?', 'यह कार्य कौन करता है?'),
          bins: [bi('Artist', 'कलाकार'), bi('Programmer', 'प्रोग्रामर')],
          items: [
            { text: bi('Draws the characters', 'पात्रों के चित्र बनाता है'), bin: 0 },
            { text: bi('Makes the visual parts', 'दृश्य तत्व बनाता है'), bin: 0 },
            { text: bi('Writes the code', 'कोड लिखता है'), bin: 1 },
            { text: bi('Makes the sprite move', 'स्प्राइट को चलाता है'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the habits.', 'आदतों को बाँटो।'),
          bins: [bi('Good for me', 'मेरे लिए अच्छा'), bi('Not good for me', 'मेरे लिए अच्छा नहीं')],
          items: [
            { text: bi('Short breaks', 'अल्पविराम लेना'), bin: 0 },
            { text: bi('Playing outside', 'बाहर खेलना'), bin: 0 },
            { text: bi('Good sleep', 'अच्छी नींद'), bin: 0 },
            { text: bi('Too much screen time', 'बहुत अधिक स्क्रीन समय'), bin: 1 },
            { text: bi('Never taking a break', 'कभी विराम न लेना'), bin: 1 },
          ],
          why: bi('Rest and play keep body and mind healthy.', 'विश्राम और खेल शरीर और मन को स्वस्थ रखते हैं।'),
        },
        {
          prompt: bi('Sort the parts of a Scratch stage.', 'स्क्रैच मंच के भाग बाँटो।'),
          bins: [bi('Character', 'पात्र'), bi('Background', 'पृष्ठभूमि')],
          items: [
            { text: bi('Sonu the dog', 'कुत्ता सोनू'), bin: 0 },
            { text: bi('Rakesh', 'राकेश'), bin: 0 },
            { text: bi('A house', 'घर'), bin: 1 },
            { text: bi('A playground', 'खेल का मैदान'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the online rules.', 'अंतर्जाल के नियम बाँटो।'),
          bins: [bi('Do', 'करें'), bi('Do not', 'ना करें')],
          items: [
            { text: bi('Ask your teacher', 'शिक्षक से पूछो'), bin: 0 },
            { text: bi('Follow your list', 'अपनी सूची का पालन करो'), bin: 0 },
            { text: bi('Share personal details', 'निजी जानकारी साझा करो'), bin: 1 },
            { text: bi('Upload or download without asking', 'बिना पूछे अपलोड या डाउनलोड करो'), bin: 1 },
          ],
          why: bi('Be careful online and ask a grown-up.', 'अंतर्जाल पर सावधान रहो और बड़ों से पूछो।'),
        },
      ],
    },
    {
      id: 'vocational-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Coding means writing ___ for a computer.', 'कोडिंग का अर्थ संगणक के लिए ___ लिखना है।'),
          options: [bi('instructions', 'निर्देश'), bi('stories only', 'केवल कहानियाँ'), bi('recipes', 'व्यंजन विधियाँ')],
          answer: 0,
          why: bi('A program is a series of instructions.', 'प्रोग्राम निर्देशों की श्रृंखला है।'),
        },
        {
          sentence: bi('Scratch is a ___ programming language.', 'स्क्रैच एक ___ प्रोग्रामिंग भाषा है।'),
          options: [bi('visual', 'विजुअल'), bi('spoken', 'बोली जाने वाली')],
          answer: 0,
          why: bi('You work with blocks you can see.', 'इसमें दिखने वाले ब्लॉक से काम होता है।'),
        },
        {
          sentence: bi('A plan of the game on paper is a ___.', 'कागज पर खेल की योजना ___ है।'),
          options: [bi('storyboard', 'स्टोरीबोर्ड'), bi('backdrop', 'बैकड्रॉप'), bi('sprite', 'स्प्राइट')],
          answer: 0,
          why: bi('A storyboard plans what shows on screen.', 'स्टोरीबोर्ड में स्क्रीन की योजना होती है।'),
        },
        {
          sentence: bi('Motion blocks make the sprite ___.', 'गति ब्लॉक स्प्राइट को ___ हैं।'),
          options: [bi('move', 'चलाते'), bi('sleep', 'सुलाते')],
          answer: 0,
          why: bi('Motion is about moving.', 'गति का अर्थ चलना है।'),
        },
        {
          sentence: bi('Take ___ before using a friend\'s picture.', 'मित्र का चित्र लेने से पहले ___ लो।'),
          options: [bi('permission', 'अनुमति'), bi('a break', 'विराम'), bi('a score', 'अंक')],
          answer: 0,
          why: bi('Always ask first.', 'हमेशा पहले पूछो।'),
        },
        {
          sentence: bi('Sound blocks add ___ to the game.', 'ध्वनि ब्लॉक खेल में ___ जोड़ते हैं।'),
          options: [bi('music and effects', 'संगीत और प्रभाव'), bi('a new backdrop', 'नया बैकड्रॉप')],
          answer: 0,
          why: bi('Sound blocks give background music and effects.', 'ध्वनि ब्लॉक पृष्ठभूमि संगीत और प्रभाव देते हैं।'),
        },
      ],
    },
  ],
};

