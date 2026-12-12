/**
 * Chapter games for Class 6 Arts, chapter 21: Integration of Art Forms (कला रूपों का एकीकरण).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch21-`.
 * Test: __tests__/chapterGames/class6/arts/ch21.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';

export const CHAPTER_21_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 21,
  topicId: 'class6.arts.21',
  games: [
    {
      id: 'arts-ch21-art-quiz',
      kind: 'quiz',
      title: bi('Joining art forms quiz', 'कला रूपों का एकीकरण प्रश्नोत्तरी'),
      intro: bi('Choose one answer for each question.', 'हर प्रश्न का एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which is an element of visual art?', 'इनमें से कौन-सा दृश्य कला का तत्व है?'),
          options: [bi('Texture', 'बनावट'), bi('Sound', 'ध्वनि'), bi('Action', 'क्रिया')],
          answer: 0,
          why: bi('Visual art uses line, shape, colour and texture.', 'दृश्य कला में रेखा, आकार, रंग और बनावट होते हैं।'),
        },
        {
          question: bi('How many basic elements of nature does the book name?', 'पुस्तक प्रकृति के कितने मूल तत्व बताती है?'),
          options: [bi('5', '5'), bi('3', '3'), bi('9', '9')],
          answer: 0,
          why: bi('Earth, water, fire, air and sky are the five.', 'पृथ्वी, जल, अग्नि, वायु और आकाश पाँच हैं।'),
          scene: picture(d => {
            const n = ['globe', 'water', 'sun', 'cloud', 'star'] as const;
            n.forEach((t, i) => {
              thing(d, t, { at: [52 + i * 54, 110], size: 18, start: i * 0.3 });
            });
          }),
        },
        {
          question: bi('What did the two friends find at the edge of the forest?', 'दो मित्रों को जंगल के किनारे क्या मिला?'),
          options: [bi('A mysterious seal', 'एक रहस्यमयी मुहर'), bi('A drum', 'एक ढोल'), bi('A kite', 'एक पतंग')],
          answer: 0,
          why: bi('They found a seal with a secret puzzle.', 'उन्हें गुप्त पहेली वाली मुहर मिली।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'tree', { at: [70, 196], size: 30 });
            thing(d, 'seal', { at: [190, 120], size: 30 });
          }),
        },
        {
          question: bi('What did the village huts look like?', 'गाँव की झोपड़ियाँ किसके जैसी थीं?'),
          options: [bi('Like the seal', 'मुहर जैसी'), bi('Like a drum', 'ढोल जैसी'), bi('Like a mask', 'मुखौटे जैसी')],
          answer: 0,
          why: bi('The huts matched the seal the friends held.', 'झोपड़ियाँ मित्रों की मुहर जैसी थीं।'),
        },
        {
          question: bi('What do the villagers worship as God?', 'गाँव वाले किसे ईश्वर के रूप में पूजते हैं?'),
          options: [bi('The earth', 'धरती'), bi('A mountain', 'पर्वत'), bi('A kite', 'पतंग')],
          answer: 0,
          why: bi('They worship the earth as God.', 'वे धरती को ईश्वर के रूप में पूजते हैं।'),
        },
        {
          question: bi('Which two elements does the activity suggest?', 'गतिविधि में कौन-से दो तत्व सुझाए गए हैं?'),
          options: [bi('Earth and water', 'पृथ्वी और जल'), bi('Fire and air', 'अग्नि और वायु'), bi('Sky and fire', 'आकाश और अग्नि')],
          answer: 0,
          why: bi('The book suggests earth and water.', 'पुस्तक पृथ्वी और जल सुझाती है।'),
          scene: picture(d => {
            thing(d, 'globe', { at: [100, 110], size: 34 });
            thing(d, 'water', { at: [220, 110], size: 34 });
          }),
        },
      ],
    },
    {
      id: 'arts-ch21-true-false',
      kind: 'true_false',
      title: bi('True or false: art forms', 'सही या गलत: कला रूप'),
      rounds: [
        {
          statement: bi('Visual art uses line, shape, colour and texture.', 'दृश्य कला में रेखा, आकार, रंग और बनावट होते हैं।'),
          isTrue: true,
          why: bi('These are the elements of visual art in the book.', 'पुस्तक में ये दृश्य कला के तत्व हैं।'),
        },
        {
          statement: bi('Sound is an element of dance.', 'ध्वनि नृत्य का तत्व है।'),
          isTrue: false,
          why: bi('Dance has rhythm, movement and emotion. Sound belongs to music.', 'नृत्य में लय, संचलन और भाव हैं। ध्वनि संगीत का तत्व है।'),
        },
        {
          statement: bi('The five elements are earth, water, fire, air and sky.', 'पाँच तत्व पृथ्वी, जल, अग्नि, वायु और आकाश हैं।'),
          isTrue: true,
          why: bi('These five are called the panchatattva.', 'इन पाँचों को पंचतत्व कहते हैं।'),
        },
        {
          statement: bi('Each group in the activity has 2 or 3 students.', 'गतिविधि में हर समूह में 2 या 3 विद्यार्थी होते हैं।'),
          isTrue: false,
          why: bi('The class is divided into 2 or 3 groups of 10 to 12 students.', 'कक्षा 10 से 12 विद्यार्थियों के 2 या 3 समूहों में बँटती है।'),
        },
        {
          statement: bi('A song with inspiring words can show worry about the earth.', 'प्रेरणादायक बोल वाला गीत धरती की चिंता दिखा सकता है।'),
          isTrue: true,
          why: bi('The book suggests a song with inspiring words and an energetic tune.', 'पुस्तक प्रेरणादायक बोल और ऊर्जावान धुन का गीत सुझाती है।'),
        },
        {
          statement: bi('Art can help bring positive change in society.', 'कला समाज में सकारात्मक परिवर्तन ला सकती है।'),
          isTrue: true,
          why: bi('The book says art is a carrier of social change and reform.', 'पुस्तक कहती है कि कला सामाजिक परिवर्तन और सुधार का वाहक है।'),
        },
      ],
    },
    {
      id: 'arts-ch21-match',
      kind: 'match',
      title: bi('Match the art forms', 'कला रूप मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the art form to one of its elements.', 'कला रूप को उसके एक तत्व से मिलाओ।'),
          pairs: [
            { left: bi('Theatre', 'रंगमंच'), right: bi('Action', 'क्रिया') },
            { left: bi('Music', 'संगीत'), right: bi('Sound', 'ध्वनि') },
            { left: bi('Dance', 'नृत्य'), right: bi('Movement', 'संचलन') },
            { left: bi('Visual art', 'दृश्य कला'), right: bi('Texture', 'बनावट') },
          ],
          why: bi('Each art form has its own elements.', 'हर कला रूप के अपने तत्व हैं।'),
        },
        {
          prompt: bi('Match the idea about earth and water to its art form.', 'धरती और जल के विचार को उसके कला रूप से मिलाओ।'),
          pairs: [
            { left: bi('A poster', 'एक पोस्टर'), right: bi('Visual art', 'दृश्य कला') },
            { left: bi('A song with strong words', 'प्रेरक बोल का गीत'), right: bi('Music', 'संगीत') },
            { left: bi('A dance to a song', 'गीत पर नृत्य'), right: bi('Dance', 'नृत्य') },
            { left: bi('A short play', 'एक छोटा नाटक'), right: bi('Theatre', 'रंगमंच') },
          ],
          why: bi('The book gives an idea for each art form.', 'पुस्तक हर कला रूप के लिए विचार देती है।'),
        },
        {
          prompt: bi('Match the part of the seal story to its art form.', 'मुहर की कहानी के भाग को कला रूप से मिलाओ।'),
          pairs: [
            { left: bi('The seal', 'मुहर'), right: bi('Visual art', 'दृश्य कला') },
            { left: bi('Tribal people dancing', 'नाचते जनजाति के लोग'), right: bi('Dance', 'नृत्य') },
            { left: bi('Joy, surprise and fear', 'आनंद, आश्चर्य और भय'), right: bi('Theatre', 'रंगमंच') },
          ],
          why: bi('One small story can join all the art forms.', 'एक छोटी कहानी सब कला रूपों को जोड़ सकती है।'),
        },
        {
          prompt: bi('Match the activity idea to its art form.', 'गतिविधि के विचार को कला रूप से मिलाओ।'),
          pairs: [
            { left: bi('Mask making', 'मुखौटा निर्माण'), right: bi('Theatre', 'रंगमंच') },
            { left: bi('Song writing', 'गीत लेखन'), right: bi('Music', 'संगीत') },
            { left: bi('Natural colours', 'प्राकृतिक रंग'), right: bi('Visual art', 'दृश्य कला') },
            { left: bi('Folk dance of earth or water', 'धरती या जल का लोक नृत्य'), right: bi('Dance', 'नृत्य') },
          ],
          why: bi('These ideas come from the activity table.', 'ये विचार गतिविधि तालिका से हैं।'),
        },
        {
          prompt: bi('Match the group step to what happens.', 'समूह के चरण को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Make slips', 'पर्चे बनाओ'), right: bi('5 categories', '5 श्रेणियाँ') },
            { left: bi('Divide the class', 'कक्षा बाँटो'), right: bi('2 or 3 groups', '2 या 3 समूह') },
            { left: bi('A representative comes', 'प्रतिनिधि आता है'), right: bi('Picks one slip per category', 'हर श्रेणी से एक पर्ची चुनता है') },
            { left: bi('The group sits together', 'समूह साथ बैठता है'), right: bi('Makes one joined project', 'एक एकीकृत परियोजना बनाता है') },
          ],
          why: bi('These are the steps of the group activity.', 'ये समूह गतिविधि के चरण हैं।'),
        },
      ],
    },
    {
      id: 'arts-ch21-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में रखो'),
      rounds: [
        {
          prompt: bi('The story of the seal.', 'मुहर की कहानी।'),
          items: [bi('Friends find a seal', 'मित्रों को मुहर मिलती है'), bi('They get lost in the forest', 'वे जंगल में खो जाते हैं'), bi('They are taken to the village', 'उन्हें गाँव ले जाया जाता है'), bi('They see huts like the seal', 'उन्हें मुहर जैसी झोपड़ियाँ दिखती हैं'), bi('They show the seal and become friends', 'मुहर दिखाकर मित्र बन जाते हैं')],
          why: bi('The seal leads them from the forest to the village.', 'मुहर उन्हें जंगल से गाँव तक ले जाती है।'),
        },
        {
          prompt: bi('The group activity.', 'समूह गतिविधि।'),
          items: [bi('Make slips in 5 categories', '5 श्रेणियों के पर्चे बनाओ'), bi('Divide the class into groups', 'कक्षा को समूहों में बाँटो'), bi('Choose Earth or Water', 'पृथ्वी या जल चुनो'), bi('Pick one slip from each category', 'हर श्रेणी से एक पर्ची चुनो'), bi('Make and show the project', 'परियोजना बनाओ और दिखाओ')],
          why: bi('Slips first, groups next, then the project.', 'पहले पर्चे, फिर समूह, फिर परियोजना।'),
        },
        {
          prompt: bi('Plan your own art about earth or water.', 'धरती या जल पर अपनी कला की योजना बनाओ।'),
          items: [bi('Choose a place, problem or theme', 'स्थान, समस्या या विषय चुनो'), bi('Think about your surroundings', 'अपने परिवेश के बारे में सोचो'), bi('Pick an art form', 'कला रूप चुनो'), bi('Make and show it', 'बनाओ और दिखाओ')],
          why: bi('Choose a theme first, then make the art.', 'पहले विषय चुनो, फिर कला बनाओ।'),
        },
        {
          prompt: bi('The five elements, in the book\'s order.', 'पुस्तक के क्रम में पाँच तत्व।'),
          items: [bi('Earth', 'पृथ्वी'), bi('Water', 'जल'), bi('Fire', 'अग्नि'), bi('Air', 'वायु'), bi('Sky', 'आकाश')],
          why: bi('The book lists earth, water, fire, air and sky.', 'पुस्तक में पृथ्वी, जल, अग्नि, वायु और आकाश का क्रम है।'),
        },
        {
          prompt: bi('Join the art forms.', 'कला रूपों को जोड़ो।'),
          items: [bi('Pick a theme', 'विषय चुनो'), bi('Pick slips for each art form', 'हर कला रूप की पर्ची चुनो'), bi('Combine the ideas', 'विचारों को जोड़ो'), bi('Show it to the class', 'कक्षा के सामने दिखाओ')],
          why: bi('A theme guides which ideas you combine.', 'विषय तय करता है कि कौन-से विचार जुड़ेंगे।'),
        },
      ],
    },
    {
      id: 'arts-ch21-sort',
      kind: 'sort',
      title: bi('Sort the elements', 'तत्वों को बाँटो'),
      rounds: [
        {
          prompt: bi('Which art form does each element belong to?', 'कौन-सा तत्व किस कला रूप का है?'),
          bins: [bi('Theatre', 'रंगमंच'), bi('Dance', 'नृत्य'), bi('Visual art', 'दृश्य कला')],
          items: [
            { text: bi('Action', 'क्रिया'), bin: 0 },
            { text: bi('Movement', 'संचलन'), bin: 1 },
            { text: bi('Colour', 'रंग'), bin: 2 },
            { text: bi('Texture', 'बनावट'), bin: 2 },
            { text: bi('Line', 'रेखा'), bin: 2 },
          ],
        },
        {
          prompt: bi('Earth or water?', 'पृथ्वी या जल?'),
          bins: [bi('Earth', 'पृथ्वी'), bi('Water', 'जल')],
          items: [
            { text: bi('Soil quality', 'मिट्टी की गुणवत्ता'), bin: 0 },
            { text: bi('A mountain range', 'पर्वत शृंखला'), bin: 0 },
            { text: bi('A pond or lake', 'तालाब या झील'), bin: 1 },
            { text: bi('A river', 'नदी'), bin: 1 },
            { text: bi('Drinking water', 'पीने का पानी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Visual art or music?', 'दृश्य कला या संगीत?'),
          bins: [bi('Visual art', 'दृश्य कला'), bi('Music', 'संगीत')],
          items: [
            { text: bi('A poster', 'पोस्टर'), bin: 0 },
            { text: bi('A photograph', 'फोटोग्राफी'), bin: 0 },
            { text: bi('Natural colours', 'प्राकृतिक रंग'), bin: 0 },
            { text: bi('Inspiring words of a song', 'गीत के प्रेरक बोल'), bin: 1 },
            { text: bi('An energetic tune', 'ऊर्जावान धुन'), bin: 1 },
          ],
        },
        {
          prompt: bi('Nature elements or art forms?', 'प्रकृति के तत्व या कला रूप?'),
          bins: [bi('Nature elements', 'प्रकृति के तत्व'), bi('Art forms', 'कला रूप')],
          items: [
            { text: bi('Earth', 'पृथ्वी'), bin: 0 },
            { text: bi('Fire', 'अग्नि'), bin: 0 },
            { text: bi('Air', 'वायु'), bin: 0 },
            { text: bi('Theatre', 'रंगमंच'), bin: 1 },
            { text: bi('Dance', 'नृत्य'), bin: 1 },
          ],
        },
        {
          prompt: bi('Values or art forms?', 'मूल्य या कला रूप?'),
          bins: [bi('Values', 'मूल्य'), bi('Art forms', 'कला रूप')],
          items: [
            { text: bi('Sustainability', 'वहनीयता'), bin: 0 },
            { text: bi('Cleanliness', 'स्वच्छता'), bin: 0 },
            { text: bi('Cultural sensitivity', 'सांस्कृतिक संवेदना'), bin: 0 },
            { text: bi('Music', 'संगीत'), bin: 1 },
            { text: bi('Visual art', 'दृश्य कला'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'arts-ch21-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('There are ___ basic elements in nature.', 'प्रकृति में ___ मूल तत्व हैं।'),
          options: [bi('five', 'पाँच'), bi('three', 'तीन'), bi('ten', 'दस')],
          answer: 0,
          why: bi('Earth, water, fire, air and sky.', 'पृथ्वी, जल, अग्नि, वायु और आकाश।'),
        },
        {
          sentence: bi('Visual art uses line, shape, colour and ___.', 'दृश्य कला में रेखा, आकार, रंग और ___ होते हैं।'),
          options: [bi('texture', 'बनावट'), bi('rhythm', 'लय'), bi('action', 'क्रिया')],
          answer: 0,
          why: bi('Texture is the fourth element of visual art.', 'बनावट दृश्य कला का चौथा तत्व है।'),
        },
        {
          sentence: bi('The friends found a mysterious ___ in the story.', 'कहानी में मित्रों को एक रहस्यमयी ___ मिली।'),
          options: [bi('seal', 'मुहर'), bi('mask', 'मुखौटा'), bi('drum', 'ढोल')],
          answer: 0,
          why: bi('The seal had a secret puzzle.', 'मुहर में एक गुप्त पहेली थी।'),
        },
        {
          sentence: bi('The villagers worship the ___ as God.', 'गाँव वाले ___ को ईश्वर के रूप में पूजते हैं।'),
          options: [bi('earth', 'धरती'), bi('sun', 'सूर्य')],
          answer: 0,
          why: bi('They worship the earth.', 'वे धरती को पूजते हैं।'),
        },
        {
          sentence: bi('Art is a carrier of social ___ and reform.', 'कला सामाजिक ___ और सुधार का वाहक है।'),
          options: [bi('change', 'परिवर्तन'), bi('silence', 'मौन')],
          answer: 0,
          why: bi('Art can bring positive change.', 'कला सकारात्मक परिवर्तन ला सकती है।'),
        },
      ],
    },
  ],
};
