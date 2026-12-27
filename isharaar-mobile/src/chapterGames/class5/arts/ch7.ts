/**
 * Chapter games for Class 5 Arts, chapter 7: Stitch it for a Story (इसे एक कहानी का रूप दें). Book: Bansuri,
 * eebu107.pdf / ehbu107.pdf. Game ids start with `c5-arts-ch7-`. Test: __tests__/chapterGames/class5/arts/ch7.test.ts.
 * The games test what stitching is, joining situations into a story, flow, Raju's storyboard and the activity levels.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { clock, cloth, faceOn, laptop, panel, scooter, stitches } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { CHIT_SOURCES, FLOW, RAJU_STORYBOARD, STITCH_USES, STORYBOARD } from '@/lineart/lessons/class5/arts/ch7';

const added = RAJU_STORYBOARD.filter(m => m.added).map(m => m.scene);
const main = RAJU_STORYBOARD.filter(m => !m.added).map(m => m.scene);

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 7,
  topicId: 'class5.arts.7',
  games: [
    {
      id: 'c5-arts-ch7-story-quiz',
      kind: 'quiz',
      title: bi('Read the story pictures', 'कहानी के चित्र पढ़ो'),
      intro: bi('Look at each picture. Choose the right answer.', 'हर चित्र देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does the dashed line of thread do here?', 'यहाँ धागे की बिंदुदार रेखा क्या करती है?'),
          options: [bi('Joins two pieces of cloth', 'कपड़े के दो टुकड़े जोड़ती है'), bi('Cuts the cloth', 'कपड़ा काटती है'), bi('Colours the cloth', 'कपड़े को रँगती है')],
          answer: 0,
          why: bi('Stitches are loops of thread that join things.', 'टाँके धागे के फंदे हैं जो चीज़ों को जोड़ते हैं।'),
          scene: picture(d => {
            cloth(d, [40, 50], [154, 180], { at: 0 });
            cloth(d, [166, 50], [280, 180], { at: 0.3 });
            stitches(d, Array.from({ length: 11 }, (_, i) => [i % 2 ? 172 : 148, 58 + i * 11.5] as [number, number]), { at: 0.8 });
          }),
        },
        {
          question: bi('Why is Raju worried in this picture?', 'इस चित्र में राजू चिंतित क्यों है?'),
          options: [bi('He lost his shoe', 'उसका जूता खो गया'), bi('He is getting late', 'उसे देर हो रही है'), bi('It is raining', 'बारिश हो रही है')],
          answer: 1,
          why: bi('The clock shows he will be late, and he still needs vegetables.', 'घड़ी बताती है कि देर होगी, और उसे अभी सब्ज़ियाँ चाहिए।'),
          scene: picture(d => {
            ground(d, 210);
            person(d, { at: [110, 210], pose: 'eat', look: 'boy', height: 130, start: 0 });
            clock(d, [230, 80], 40, 8, 45, { at: 0.4 });
          }),
        },
        {
          question: bi('Who is ordering the missing vegetables online?', 'बची सब्ज़ियाँ ऑनलाइन कौन मँगा रहा है?'),
          options: [bi('The teacher', 'शिक्षक'), bi('Raju’s friend', 'राजू का मित्र'), bi('Raju’s mother', 'राजू की माँ')],
          answer: 2,
          why: bi('His mother learnt two more were needed and ordered them.', 'माँ को पता चला कि दो और चाहिए, तो उन्होंने मँगाईं।'),
          scene: picture(d => {
            ground(d, 200);
            d.line([60, 150], [170, 150], { stroke: 3, at: 0 });
            laptop(d, [110, 150], 20, { at: 0.2 });
            front(d, { at: [210, 200], pose: 'stand', look: 'woman', height: 140, start: 0.5 });
          }),
        },
        {
          question: bi('How do the vegetables reach the school?', 'सब्ज़ियाँ विद्यालय कैसे पहुँचती हैं?'),
          options: [bi('By delivery', 'डिलीवरी से'), bi('By train', 'रेल से'), bi('By boat', 'नाव से')],
          answer: 0,
          why: bi('The online order was delivered straight to the school.', 'ऑनलाइन ऑर्डर सीधे विद्यालय पहुँचाया गया।'),
          scene: picture(d => {
            ground(d, 200);
            scooter(d, [110, 200], 60, { at: 0 });
            thing(d, 'school', { at: [250, 200], size: 50, start: 0.5 });
          }),
        },
        {
          question: bi('How is Raju feeling in this picture?', 'इस चित्र में राजू कैसा महसूस कर रहा है?'),
          options: [bi('Happy', 'खुश'), bi('Sad', 'उदास'), bi('Sleepy', 'नींद में')],
          answer: 1,
          why: bi('He found only two vegetables, so he walks to school sadly.', 'उसे केवल दो सब्ज़ियाँ मिलीं, इसलिए वह उदास होकर विद्यालय जाता है।'),
          scene: picture(d => {
            ground(d, 210);
            front(d, { at: [160, 210], pose: 'stand', look: 'boy', height: 170, start: 0 });
            faceOn(d, [160, 210], 170, 'sad', { at: 0.4 });
          }),
        },
        {
          question: bi('What do these pictures in boxes, in order, make?', 'क्रम से खानों में बने ये चित्र क्या बनाते हैं?'),
          options: [bi('A map', 'नक्शा'), bi('A poster', 'पोस्टर'), STORYBOARD],
          answer: 2,
          why: bi('A storyboard joins pictures in order to plan a story.', 'कथापट्ट कहानी की योजना के लिए चित्रों को क्रम से जोड़ता है।'),
          scene: picture(d => {
            [0, 1, 2, 3].forEach(i => panel(d, [14 + i * 76, 70], [80 + i * 76, 160], i + 1, { at: i * 0.3 }));
            [0, 1, 2].forEach(i => stitches(d, [[80 + i * 76, 115], [90 + i * 76, 115]], { at: 1.3 + i * 0.1 }));
            (['house', 'basket', 'school', 'flower'] as const).forEach((n, i) => thing(d, n, { at: [47 + i * 76, 140], size: 18, start: 0.2 + i * 0.3 }));
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: stitching stories', 'सही या गलत: कहानी की सिलाई'),
      rounds: [
        {
          statement: bi('You can stitch with your hands or use a sewing machine.', 'सिलाई हाथों से या सिलाई मशीन से हो सकती है।'),
          isTrue: true,
          why: bi('Both work: hand stitching and machine stitching.', 'दोनों होती हैं: हाथ की सिलाई और मशीन की सिलाई।'),
        },
        {
          statement: bi('Unconnected scenes can be acted one after another with no link.', 'असंबद्ध दृश्य बिना जोड़ के एक के बाद एक खेले जा सकते हैं।'),
          isTrue: false,
          why: bi('They need connecting points so the story makes sense.', 'उन्हें जोड़ने वाले बिंदु चाहिए ताकि कहानी समझ आए।'),
        },
        {
          statement: bi('Changing the order of scenes can help them make sense.', 'दृश्यों का क्रम बदलने से उनका अर्थ बन सकता है।'),
          isTrue: true,
          why: bi('Breakfast, then the market, then the mother made a story.', 'नाश्ता, फिर बाज़ार, फिर माँ से एक कहानी बनी।'),
        },
        {
          statement: bi('Raju found all four vegetables at the market.', 'राजू को बाज़ार में चारों सब्ज़ियाँ मिल गईं।'),
          isTrue: false,
          why: bi('He found only two, so two more were ordered online.', 'उसे केवल दो मिलीं, इसलिए दो और ऑनलाइन मँगाई गईं।'),
        },
        {
          statement: bi('Film makers use storyboards too.', 'फ़िल्म निर्माता भी कथापट्ट का उपयोग करते हैं।'),
          isTrue: true,
          why: bi('Professionals plan their scenes with storyboards.', 'पेशेवर लोग कथापट्ट से अपने दृश्यों की योजना बनाते हैं।'),
        },
        {
          statement: bi('In the embroidery storyboard, each flower is the flow.', 'कढ़ाई कथापट्ट में हर फूल प्रवाह है।'),
          isTrue: false,
          why: bi('Each flower is a situation. The thread between them is the flow.', 'हर फूल एक परिस्थिति है। उनके बीच का धागा प्रवाह है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch7-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match the embroidery to the story.', 'कढ़ाई को कहानी से मिलाओ।'),
          pairs: [
            { left: bi('A flower on the cloth', 'कपड़े पर एक फूल'), right: bi('A situation', 'एक परिस्थिति') },
            { left: bi('The thread', 'धागा'), right: FLOW },
            { left: bi('The whole cloth', 'पूरा कपड़ा'), right: STORYBOARD },
          ],
          why: bi('Flowers are situations, and the thread joining them is the flow.', 'फूल परिस्थितियाँ हैं, और उन्हें जोड़ने वाला धागा प्रवाह।'),
        },
        {
          prompt: bi('Match each stitching use to an example.', 'सिलाई के हर उपयोग को उदाहरण से मिलाओ।'),
          pairs: [
            { left: STITCH_USES[0], right: bi('Making a new shirt', 'नई कमीज़ बनाना') },
            { left: STITCH_USES[1], right: bi('Fixing a torn pocket', 'फटी जेब ठीक करना') },
            { left: STITCH_USES[2], right: bi('A flower on a cushion', 'गद्दी पर फूल') },
          ],
          why: bi('Stitching sews, mends and decorates.', 'सिलाई सिलती, मरम्मत करती और सजाती है।'),
        },
        {
          prompt: bi('Match each tool to what it joins.', 'हर साधन को उससे मिलाओ जिसे वह जोड़ता है।'),
          pairs: [
            { left: bi('A needle', 'सुई'), right: bi('Points', 'बिंदु') },
            { left: bi('A tailor', 'दर्ज़ी'), right: bi('Pieces of cloth', 'कपड़े के टुकड़े') },
            { left: bi('A story', 'कहानी'), right: bi('Situations', 'परिस्थितियाँ') },
          ],
          why: bi('A story joins situations just as a tailor joins cloth.', 'जैसे दर्ज़ी कपड़ा जोड़ता है, वैसे कहानी परिस्थितियाँ जोड़ती है।'),
        },
        {
          prompt: bi('Match each part of Raju’s story to what happens.', 'राजू की कहानी के हर भाग को घटना से मिलाओ।'),
          pairs: [
            { left: bi('Home', 'घर'), right: bi('Eats breakfast and sees the clock', 'नाश्ता करते घड़ी देखता है') },
            { left: bi('Market', 'बाज़ार'), right: bi('Finds only 2 vegetables', 'केवल 2 सब्ज़ियाँ मिलती हैं') },
            { left: bi('Mother’s laptop', 'माँ का लैपटॉप'), right: bi('Orders 2 more online', '2 और ऑनलाइन मँगाती है') },
            { left: bi('School', 'विद्यालय'), right: bi('Vegetables arrive in time', 'सब्ज़ियाँ समय पर पहुँचती हैं') },
          ],
          why: bi('Each place in the story has its own situation.', 'कहानी की हर जगह की अपनी परिस्थिति है।'),
        },
        {
          prompt: bi('Match the activity level to its task.', 'गतिविधि के स्तर को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Basic', 'आधारभूत'), right: bi('Make up and join situations', 'परिस्थितियाँ सोचकर जोड़ो') },
            { left: bi('Advanced', 'विकसित'), right: bi('Join chits from a bowl', 'कटोरे की पर्चियाँ जोड़ो') },
            { left: bi('Storyboard', 'कथापट्ट'), right: bi('Draw simple pictures', 'सरल चित्र बनाओ') },
          ],
          why: bi('Each level stitches situations into a story in its own way.', 'हर स्तर अपने ढंग से परिस्थितियों को कहानी में सिलता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch7-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the first half of Raju’s story in order.', 'राजू की कहानी का पहला आधा भाग क्रम में लगाओ।'),
          items: RAJU_STORYBOARD.slice(0, 3).map(m => m.scene),
          why: bi('Breakfast, then running to the market, then finding only two.', 'नाश्ता, फिर बाज़ार दौड़ना, फिर केवल दो मिलना।'),
        },
        {
          prompt: bi('Put the second half of Raju’s story in order.', 'राजू की कहानी का दूसरा आधा भाग क्रम में लगाओ।'),
          items: RAJU_STORYBOARD.slice(3).map(m => m.scene),
          why: bi('He walks to school, his mother orders, and the vegetables arrive.', 'वह विद्यालय जाता है, माँ मँगाती है, और सब्ज़ियाँ पहुँचती हैं।'),
        },
        {
          prompt: bi('Put the main scenes in story order.', 'मुख्य दृश्यों को कहानी के क्रम में लगाओ।'),
          items: main,
          why: bi('The three main scenes, reordered, make the story.', 'तीनों मुख्य दृश्य, क्रम बदलकर, कहानी बनाते हैं।'),
        },
        {
          prompt: bi('Put the basic-level activity in order.', 'आधारभूत स्तर की गतिविधि को क्रम में लगाओ।'),
          items: [
            bi('Make up situations', 'परिस्थितियाँ सोचो'),
            bi('Join them with flow', 'प्रवाह से जोड़ो'),
            bi('Draw a storyboard', 'कथापट्ट बनाओ'),
            bi('Give out roles', 'भूमिकाएँ बाँटो'),
            bi('Act it out', 'अभिनय करो'),
          ],
          why: bi('Plan and draw the story before you act it.', 'अभिनय से पहले कहानी की योजना बनाओ और चित्र बनाओ।'),
        },
        {
          prompt: bi('Put the stitching steps in order.', 'सिलाई के चरण क्रम में लगाओ।'),
          items: [
            bi('Thread the needle', 'सुई में धागा डालो'),
            bi('Hold two pieces of cloth', 'कपड़े के दो टुकड़े पकड़ो'),
            bi('Stitch along the edge', 'किनारे पर टाँके लगाओ'),
            bi('Tie a knot at the end', 'अंत में गाँठ बाँधो'),
          ],
          why: bi('Thread first, stitch next, and finish with a knot.', 'पहले धागा, फिर टाँके, और अंत में गाँठ।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch7-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it a main scene or an added scene in Raju’s storyboard?', 'राजू के कथापट्ट में यह मुख्य दृश्य है या जोड़ा गया?'),
          bins: [bi('Main scene', 'मुख्य दृश्य'), bi('Added for flow', 'प्रवाह के लिए जोड़ा')],
          items: [...main.map(t => ({ text: t, bin: 0 })), ...added.map(t => ({ text: t, bin: 1 }))],
          why: bi('The added scenes link the main ones so the story flows.', 'जोड़े गए दृश्य मुख्य दृश्यों को जोड़ते हैं ताकि कहानी बहे।'),
        },
        {
          prompt: bi('Storyboard or comic?', 'कथापट्ट या कॉमिक?'),
          bins: [STORYBOARD, bi('Comic', 'कॉमिक')],
          items: [
            { text: bi('A plan for a play', 'नाटक की योजना'), bin: 0 },
            { text: bi('Rough quick sketches', 'जल्दी बने कच्चे चित्र'), bin: 0 },
            { text: bi('Used by film makers', 'फ़िल्म निर्माता उपयोग करते हैं'), bin: 0 },
            { text: bi('A finished story to read', 'पढ़ने की पूरी कहानी'), bin: 1 },
            { text: bi('Sold in a shop', 'दुकान में बिकता है'), bin: 1 },
          ],
          why: bi('A storyboard plans the acting; a comic is made for reading.', 'कथापट्ट अभिनय की योजना है; कॉमिक पढ़ने के लिए बनता है।'),
        },
        {
          prompt: bi('Can it be a source for an advanced-level chit?', 'क्या यह विकसित स्तर की पर्ची का स्रोत हो सकता है?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            ...CHIT_SOURCES.map(t => ({ text: t, bin: 0 })),
            { text: bi('An empty page', 'खाली पन्ना'), bin: 1 },
            { text: bi('Nothing at all', 'कुछ भी नहीं'), bin: 1 },
          ],
          why: bi('Chits hold situations from history, daily life, imagination or stories.', 'पर्चियों पर इतिहास, दैनिक जीवन, कल्पना या कहानियों की परिस्थितियाँ होती हैं।'),
        },
        {
          prompt: bi('Is it used for stitching cloth or stitching a story?', 'यह कपड़े की सिलाई में काम आता है या कहानी की?'),
          bins: [bi('Cloth', 'कपड़ा'), bi('Story', 'कहानी')],
          items: [
            { text: bi('Needle', 'सुई'), bin: 0 },
            { text: bi('Thread', 'धागा'), bin: 0 },
            { text: bi('Sewing machine', 'सिलाई मशीन'), bin: 0 },
            { text: bi('Situations', 'परिस्थितियाँ'), bin: 1 },
            { text: bi('Storyboard', 'कथापट्ट'), bin: 1 },
            { text: FLOW, bin: 1 },
          ],
          why: bi('A tailor uses needle and thread; a storyteller uses situations and flow.', 'दर्ज़ी सुई-धागा लेता है; कहानीकार परिस्थितियाँ और प्रवाह।'),
        },
        {
          prompt: bi('Did it help Raju, or make his morning harder?', 'इससे राजू की मदद हुई, या सुबह कठिन हुई?'),
          bins: [bi('Helped', 'मदद हुई'), bi('Made it harder', 'कठिन हुई')],
          items: [
            { text: bi('Getting late', 'देर होना'), bin: 1 },
            { text: bi('Only 2 vegetables found', 'केवल 2 सब्ज़ियाँ मिलना'), bin: 1 },
            { text: bi('Mother messaging the teacher', 'माँ का शिक्षक को संदेश'), bin: 0 },
            { text: bi('The online order', 'ऑनलाइन ऑर्डर'), bin: 0 },
          ],
          why: bi('Problems build the story, and help resolves it.', 'समस्याएँ कहानी बनाती हैं, और मदद उसे सुलझाती है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch7-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Stitches are small loops or turns of ___.', 'टाँके ___ के छोटे फंदे या मोड़ होते हैं।'),
          options: [bi('paper', 'काग़ज़'), bi('thread', 'धागे'), bi('paint', 'रंग')],
          answer: 1,
          why: bi('A needle pulls thread through cloth to make stitches.', 'सुई कपड़े में धागा खींचकर टाँके बनाती है।'),
        },
        {
          sentence: bi('The added parts bring ___ to the story.', 'जोड़े गए भाग कहानी में ___ लाते हैं।'),
          options: [bi('flow', 'प्रवाह'), bi('noise', 'शोर'), bi('rain', 'वर्षा')],
          answer: 0,
          why: bi('Flow makes situations carry on smoothly.', 'प्रवाह परिस्थितियों को सहज आगे बढ़ाता है।'),
        },
        {
          sentence: bi('Raju needed ___ vegetables for his project.', 'राजू को परियोजना के लिए ___ सब्ज़ियाँ चाहिए थीं।'),
          options: [bi('two', 'दो'), bi('six', 'छह'), bi('four', 'चार')],
          answer: 2,
          why: bi('He needed four but found only two at the market.', 'उसे चार चाहिए थीं पर बाज़ार में दो ही मिलीं।'),
        },
        {
          sentence: bi('Stitching stories with pictures is called a ___.', 'चित्रों से कहानियाँ सिलना ___ कहलाता है।'),
          options: [bi('storyboard', 'कथापट्ट'), bi('timetable', 'समय-सारणी'), bi('map', 'नक्शा')],
          answer: 0,
          why: bi('A storyboard joins many pictures in order.', 'कथापट्ट कई चित्रों को क्रम से जोड़ता है।'),
        },
        {
          sentence: bi('At the advanced level, groups pick ___ from a bowl.', 'विकसित स्तर पर समूह कटोरे से ___ चुनते हैं।'),
          options: [bi('sweets', 'मिठाइयाँ'), bi('chits', 'पर्चियाँ'), bi('flowers', 'फूल')],
          answer: 1,
          why: bi('Each chit has a situation to join into the story.', 'हर पर्ची पर कहानी में जोड़ने को एक परिस्थिति होती है।'),
        },
      ],
    },
  ],
};
