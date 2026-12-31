/**
 * Chapter games for Class 4 Arts, chapter 6: Imagine (कल्पना). Book: Bansuri, debu106.pdf / dhbu106.pdf.
 * Game ids start with `c4-arts-ch6-`. Test: __tests__/chapterGames/class4/arts/ch6.test.ts.
 * The games test the story of Arjun's leaf costume, individual skills in a team, object improvisation, what
 * visualisation means, and the points for building a scene.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, glyph, thing } from '@/lineart/gen/figures';
import { leafCostume, stageFrame, tortoise } from '@/lineart/gen/class4/arts/ch1to8-kit';
import { COSTUME_PARTS, IMAGINATION_WAYS, OBJECT_SCENE_STEPS, SCENE_POINTS, THEMES } from '@/lineart/lessons/class4/arts/ch6';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 6,
  topicId: 'class4.arts.6',
  games: [
    {
      id: 'c4-arts-ch6-look-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और उत्तर दो'),
      intro: bi('Look at each picture, then pick the best answer.', 'हर चित्र देखो, फिर सबसे सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is this actor\u2019s new costume made of?', 'इस अभिनेता का नया परिधान किससे बना है?'),
          options: [bi('Leaves', 'पत्तियाँ'), bi('Shiny cloth', 'चमकदार कपड़ा'), bi('Plastic', 'प्लास्टिक')],
          answer: 0,
          why: bi('Arjun tied big leaves together on a vine belt.', 'अर्जुन ने बेल की बेल्ट पर बड़ी पत्तियाँ बाँधीं।'),
          scene: picture(d => {
            stageFrame(d, [40, 20], [280, 220]);
            front(d, { at: [160, 220], pose: 'armsOut', height: 160 });
            leafCostume(d, [160, 220], 160);
          }),
        },
        {
          question: bi('The teacher picks this object. Which is a new way to use it?', 'शिक्षक यह वस्तु चुनते हैं। इसका नया उपयोग कौन-सा है?'),
          options: [bi('Drink water from it', 'उससे पानी पीना'), bi('Use it as a telescope', 'उसे दूरबीन मानना')],
          answer: 1,
          why: bi('In the object game you use it as something it is not.', 'वस्तु वाले खेल में उसे कुछ और मानकर उपयोग करते हो।'),
          scene: picture(d => thing(d, 'bottle', { at: [160, 120], size: 60 })),
        },
        {
          question: bi('This animal has a hard shell. How could it help in the escape plan?', 'इस पशु का कवच कड़ा है। बचने की योजना में यह कैसे मदद करेगा?'),
          options: [bi('Hide safely inside its shell', 'कवच में सुरक्षित छिपना'), bi('Fly over the forest', 'जंगल के ऊपर उड़ना')],
          answer: 0,
          why: bi('Each animal adds its own special skill to the team.', 'हर पशु समूह में अपना खास कौशल जोड़ता है।'),
          scene: picture(d => glyph(d, tortoise, { at: [160, 130], size: 70 })),
        },
        {
          question: bi('This animal is big and strong. Which job suits it in the plan?', 'यह पशु बड़ा और ताकतवर है। योजना में इसके लिए कौन-सा काम ठीक है?'),
          options: [bi('Push a log to block the path', 'लट्ठा धकेलकर रास्ता रोकना'), bi('Squeeze into a tiny hole', 'छोटे से छेद में घुसना')],
          answer: 0,
          why: bi('Use what each animal is good at.', 'हर पशु जिसमें अच्छा है, उसी का उपयोग करो।'),
          scene: picture(d => animal(d, 'elephant', { at: [160, 200], scale: 2.4 })),
        },
        {
          question: bi('A team gets this to build a story on. Which level is this?', 'एक समूह को कहानी के लिए यह मिलता है। यह कौन-सा स्तर है?'),
          options: [bi('Basic', 'प्रारंभिक'), bi('Advanced', 'विकसित')],
          answer: 0,
          why: bi('At the basic level, each team gets an object.', 'प्रारंभिक स्तर पर हर समूह को एक वस्तु मिलती है।'),
          scene: picture(d => {
            thing(d, 'bag', { at: [160, 130], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c4-arts-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: imagine', 'सही या गलत: कल्पना'),
      rounds: [
        {
          statement: bi('Imagination can help you solve problems.', 'कल्पना समस्याएँ सुलझाने में मदद कर सकती है।'),
          isTrue: true,
          why: bi('Arjun solved the torn costume problem by imagining.', 'अर्जुन ने कल्पना से फटे परिधान की समस्या सुलझाई।'),
        },
        {
          statement: bi('Arjun was the main actor in the play.', 'अर्जुन नाटक का मुख्य अभिनेता था।'),
          isTrue: false,
          why: bi('He was a young boy helping backstage.', 'वह मंच के पीछे मदद करने वाला एक छोटा लड़का था।'),
        },
        {
          statement: bi('In a team, everyone must do the same job.', 'समूह में सबको एक ही काम करना चाहिए।'),
          isTrue: false,
          why: bi('Each member gives what they are good at.', 'हर सदस्य वही देता है जिसमें वह अच्छा है।'),
        },
        {
          statement: bi('In the object game, you may repeat a friend\u2019s idea.', 'वस्तु वाले खेल में मित्र का विचार दोहरा सकते हो।'),
          isTrue: false,
          why: bi('No repeats: every child finds a new use.', 'दोहराना मना है: हर बच्चा नया उपयोग ढूँढ़ता है।'),
        },
        {
          statement: bi('Seeing yourself fly over the ocean in your mind is visualisation.', 'मन में ख़ुद को समुद्र पर उड़ते देखना प्रत्यक्षीकरण है।'),
          isTrue: true,
          why: bi('Visualising means seeing the scene and its details.', 'प्रत्यक्षीकरण का अर्थ है दृश्य और उसके विवरण देखना।'),
        },
        {
          statement: bi('At the advanced level, a team gets a broad theme.', 'विकसित स्तर पर समूह को एक व्यापक विषय मिलता है।'),
          isTrue: true,
          why: bi('Themes like fear or travel leave more room to imagine.', 'डर या यात्रा जैसे विषय कल्पना को अधिक जगह देते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch6-order',
      kind: 'order',
      title: bi('In the right order', 'सही क्रम में'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The story of Arjun.', 'अर्जुन की कहानी।'),
          items: [
            bi('The play begins', 'नाटक शुरू होता है'),
            bi('The actor\u2019s costume tears', 'अभिनेता का परिधान फटता है'),
            bi('Arjun pictures a leaf costume', 'अर्जुन पत्तियों का परिधान सोचता है'),
            bi('He makes it from nature', 'वह प्रकृति से उसे बनाता है'),
            bi('The play goes very well', 'नाटक बहुत अच्छा चलता है'),
          ],
          why: bi('A problem, an idea, the making, and a happy end.', 'एक समस्या, एक विचार, बनाना, और सुखद अंत।'),
        },
        {
          prompt: bi('The object scene.', 'वस्तु वाला दृश्य।'),
          items: [...OBJECT_SCENE_STEPS],
          why: bi('Children join one by one and build the scene together.', 'बच्चे एक-एक कर जुड़ते हैं और मिलकर दृश्य बनाते हैं।'),
        },
        {
          prompt: bi('Points for visualising a scene.', 'दृश्य के प्रत्यक्षीकरण के बिंदु।'),
          items: [...SCENE_POINTS],
          why: bi('Start, enter, talk, then end and exit.', 'शुरुआत, प्रवेश, बातचीत, फिर अंत और निकास।'),
        },
        {
          prompt: bi('Building a scene as a team.', 'समूह में दृश्य बनाना।'),
          items: [
            bi('Get an object or a theme', 'एक वस्तु या विषय पाओ'),
            bi('Plan and discuss for 5 minutes', '5 मिनट योजना और चर्चा'),
            bi('Perform the scene', 'दृश्य का अभिनय करो'),
            bi('Others share feedback', 'बाकी प्रतिक्रिया देते हैं'),
          ],
          why: bi('Plan first, then perform, then learn from feedback.', 'पहले योजना, फिर अभिनय, फिर प्रतिक्रिया से सीखो।'),
        },
        {
          prompt: bi('The Panchatantra exercise.', 'पंचतंत्र अभ्यास।'),
          items: [
            bi('Make groups of five', 'पाँच-पाँच के समूह बनाओ'),
            bi('Give each person an animal', 'हर व्यक्ति को एक पशु दो'),
            bi('List each animal\u2019s qualities', 'हर पशु के गुण लिखो'),
            bi('Plan a new escape together', 'मिलकर बचने की नई योजना बनाओ'),
          ],
          why: bi('Know each member\u2019s skill, then plan as a team.', 'हर सदस्य का कौशल जानो, फिर समूह में योजना बनाओ।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch6-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('What did Arjun make from each?', 'अर्जुन ने किससे क्या बनाया?'),
          pairs: COSTUME_PARTS.map(p => ({ left: p.from, right: p.made })),
          why: bi('Nature gave him everything he needed.', 'प्रकृति ने उसे सब कुछ दिया जो चाहिए था।'),
        },
        {
          prompt: bi('Match each animal to a special quality.', 'हर पशु को उसके खास गुण से मिलाओ।'),
          pairs: [
            { left: bi('Elephant', 'हाथी'), right: bi('Strong', 'ताकतवर') },
            { left: bi('Deer', 'हिरन'), right: bi('Runs fast', 'तेज़ दौड़ता') },
            { left: bi('Tortoise', 'कछुआ'), right: bi('Hard shell', 'कड़ा कवच') },
            { left: bi('Bird', 'पक्षी'), right: bi('Sees far from the sky', 'आसमान से दूर तक देखता') },
          ],
          why: bi('Every animal brings a different skill to the plan.', 'हर पशु योजना में अलग कौशल लाता है।'),
        },
        {
          prompt: bi('Match the pencil box game to its new uses.', 'पेंसिल बॉक्स के खेल को नए उपयोगों से मिलाओ।'),
          pairs: [
            { left: bi('Open the lid slowly', 'ढक्कन धीरे से खोलना'), right: bi('Treasure box', 'ख़ज़ाने का डिब्बा') },
            { left: bi('Tap keys on it', 'उस पर बटन दबाना'), right: bi('Laptop', 'लैपटॉप') },
            { left: bi('Hold it up high', 'उसे ऊपर उठाना'), right: bi('Trophy', 'ट्रॉफी') },
          ],
          why: bi('Clear actions show what the object has become.', 'साफ़ क्रियाएँ दिखाती हैं कि वस्तु क्या बन गई।'),
        },
        {
          prompt: bi('Match each level to what the team gets.', 'हर स्तर को उससे मिलाओ जो समूह को मिलता है।'),
          pairs: [
            { left: bi('Basic', 'प्रारंभिक'), right: bi('An object', 'एक वस्तु') },
            { left: bi('Advanced', 'विकसित'), right: bi('A broad theme', 'एक व्यापक विषय') },
            { left: bi('Panchatantra', 'पंचतंत्र'), right: bi('Part of an old story', 'पुरानी कहानी का भाग') },
          ],
          why: bi('Each level gives a different starting point.', 'हर स्तर शुरुआत का अलग आधार देता है।'),
        },
        {
          prompt: bi('Match each way of imagining to its meaning.', 'कल्पना के हर तरीके को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Creative thinking', 'रचनात्मक सोच'), right: IMAGINATION_WAYS[0] },
            { left: bi('Visualising', 'प्रत्यक्षीकरण'), right: IMAGINATION_WAYS[1] },
            { left: bi('Improvising', 'तात्कालिक अभिनय'), right: bi('Act on the spot', 'उसी समय अभिनय करना') },
          ],
          why: bi('Theatre uses all three kinds of imagination.', 'रंगमंच में तीनों तरह की कल्पना काम आती है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Object or theme?', 'वस्तु या विषय?'),
          bins: [bi('Object', 'वस्तु'), bi('Theme', 'विषय')],
          items: [
            { text: bi('Water bottle', 'पानी की बोतल'), bin: 0 },
            { text: bi('Chair', 'कुर्सी'), bin: 0 },
            { text: bi('Bag', 'बैग'), bin: 0 },
            { text: THEMES[0], bin: 1 },
            { text: THEMES[2], bin: 1 },
            { text: THEMES[4], bin: 1 },
          ],
          why: bi('An object is a thing; a theme is a big idea.', 'वस्तु एक चीज़ है; विषय एक बड़ा विचार है।'),
        },
        {
          prompt: bi('Only an idea, or visualising?', 'केवल विचार या प्रत्यक्षीकरण?'),
          bins: [bi('Only an idea', 'केवल विचार'), bi('Visualising', 'प्रत्यक्षीकरण')],
          items: [
            { text: bi('I am a superhero', 'मैं महानायक हूँ'), bin: 0 },
            { text: bi('I am a bird', 'मैं पक्षी हूँ'), bin: 0 },
            { text: bi('I see my red cape flap', 'मुझे अपना लाल लबादा लहराता दिखता है'), bin: 1 },
            { text: bi('I see waves far below me', 'मुझे नीचे दूर लहरें दिखती हैं'), bin: 1 },
            { text: bi('I see a friend waving at me', 'मुझे एक मित्र हाथ हिलाता दिखता है'), bin: 1 },
          ],
          why: bi('Visualising adds details you can see in your mind.', 'प्रत्यक्षीकरण में मन में दिखने वाले विवरण जुड़ते हैं।'),
        },
        {
          prompt: bi('From nature, or not?', 'प्रकृति से या नहीं?'),
          bins: [bi('From nature', 'प्रकृति से'), bi('Not from nature', 'प्रकृति से नहीं')],
          items: [
            { text: bi('Leaves', 'पत्तियाँ'), bin: 0 },
            { text: bi('Bark', 'छाल'), bin: 0 },
            { text: bi('Vines', 'बेलें'), bin: 0 },
            { text: bi('Shiny cloth', 'चमकदार कपड़ा'), bin: 1 },
            { text: bi('Plastic sheet', 'प्लास्टिक की चादर'), bin: 1 },
          ],
          why: bi('Arjun\u2019s costume used only things from nature.', 'अर्जुन के परिधान में केवल प्रकृति की चीज़ें थीं।'),
        },
        {
          prompt: bi('Good team habit or not?', 'समूह की अच्छी आदत या नहीं?'),
          bins: [bi('Good habit', 'अच्छी आदत'), bi('Not helpful', 'मददगार नहीं')],
          items: [
            { text: bi('Use each member\u2019s skill', 'हर सदस्य का कौशल लो'), bin: 0 },
            { text: bi('Build on a friend\u2019s idea', 'मित्र के विचार को आगे बढ़ाओ'), bin: 0 },
            { text: bi('Let everyone take part', 'सबको भाग लेने दो'), bin: 0 },
            { text: bi('Only one person decides', 'केवल एक तय करे'), bin: 1 },
            { text: bi('Copy the same action', 'वही क्रिया दोहराओ'), bin: 1 },
          ],
          why: bi('A scene is built together, not from one person\u2019s idea.', 'दृश्य मिलकर बनता है, एक व्यक्ति के विचार से नहीं।'),
        },
        {
          prompt: bi('Where does it happen: start or end of a scene?', 'कब होता है: दृश्य की शुरुआत या अंत?'),
          bins: [bi('Start', 'शुरुआत'), bi('End', 'अंत')],
          items: [
            { text: bi('A table is already on stage', 'मंच पर पहले से मेज़ है'), bin: 0 },
            { text: bi('Actors enter', 'अभिनेता प्रवेश करते हैं'), bin: 0 },
            { text: bi('The story wraps up', 'कहानी पूरी होती है'), bin: 1 },
            { text: bi('Actors exit', 'अभिनेता बाहर जाते हैं'), bin: 1 },
          ],
          why: bi('Visualise both how a scene opens and how it closes.', 'दृश्य कैसे खुलता है और कैसे बंद होता है, दोनों सोचो।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch6-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Imagination is like a ___.', 'कल्पना एक ___ जैसी है।'),
          options: [bi('superpower', 'महाशक्ति'), bi('punishment', 'सज़ा'), bi('chore', 'झंझट')],
          answer: 0,
          why: bi('It brings new ideas, stories and solutions.', 'इससे नए विचार, कहानियाँ और हल मिलते हैं।'),
        },
        {
          sentence: bi('Arjun used turmeric and ash for war ___.', 'अर्जुन ने युद्ध के ___ के लिए हल्दी और राख ली।'),
          options: [bi('paint', 'रंग'), bi('food', 'भोजन'), bi('music', 'संगीत')],
          answer: 0,
          why: bi('They coloured the actor like a warrior.', 'उनसे अभिनेता योद्धा जैसा रंगा गया।'),
        },
        {
          sentence: bi('In the Panchatantra exercise, groups have ___ members.', 'पंचतंत्र अभ्यास में समूह में ___ सदस्य होते हैं।'),
          options: [bi('two', 'दो'), bi('five', 'पाँच'), bi('ten', 'दस')],
          answer: 1,
          why: bi('Five members, each with a different animal.', 'पाँच सदस्य, हर एक का अलग पशु।'),
        },
        {
          sentence: bi('Making pictures in your mind is called ___.', 'मन में चित्र बनाना ___ कहलाता है।'),
          options: [bi('visualisation', 'प्रत्यक्षीकरण'), bi('decoration', 'सजावट'), bi('repetition', 'दोहराव')],
          answer: 0,
          why: bi('You see a scene before it happens.', 'तुम दृश्य को होने से पहले देख लेते हो।'),
        },
        {
          sentence: bi('Show each action ___ so everyone understands.', 'हर क्रिया ___ दिखाओ ताकि सब समझें।'),
          options: [bi('clearly', 'साफ़'), bi('secretly', 'छिपाकर')],
          answer: 0,
          why: bi('If an action is misunderstood, the scene stops making sense.', 'क्रिया गलत समझी जाए तो दृश्य का अर्थ नहीं बनता।'),
        },
      ],
    },
  ],
};
