/**
 * Chapter games for Class 6 Science, chapter 4: Exploring Magnets (चुंबकों को जानें).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch4-`.
 * Test: __tests__/chapterGames/class6/science/ch4.test.ts.
 *
 * Every round follows the Hindi book's words (चुंबकीय पदार्थ, अचुंबकीय, ध्रुव, लोहरेतन, दिक्सूचक, आकर्षण,
 * प्रतिकर्षण). Quiz pictures are drawn with the chapter's own helpers (`lineart/gen/science/ch4-magnets.ts`).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { arrow, barMagnet, clip, compass, filings, ironBar, label, nail } from '@/lineart/gen/science/ch4-magnets';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 4,
  topicId: 'class6.science.4',
  games: [
    {
      id: 'science-ch4-look-quiz',
      kind: 'quiz',
      title: bi('Look and answer: magnets', 'देखो और बताओ: चुंबक'),
      intro: bi('Watch each picture, then choose one answer.', 'हर चित्र देखो, फिर एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The filings stick most at the ends of the magnet. What are these ends called?', 'लोहरेतन चुंबक के सिरों पर सबसे अधिक चिपकता है। इन सिरों को क्या कहते हैं?'),
          options: [bi('Poles', 'ध्रुव'), bi('Middle', 'मध्य भाग'), bi('Needles', 'सुइयाँ')],
          answer: 0,
          why: bi('The two ends where most filings stick are the poles of the magnet.', 'जिन दो सिरों पर सबसे अधिक लोहरेतन चिपकता है, वे चुंबक के ध्रुव हैं।'),
          scene: picture(d => {
            barMagnet(d, [160, 120], 150, 34);
            filings(d, [86, 120], 18, 26, 26, { at: 0.6, seed: 4 });
            filings(d, [234, 120], 18, 26, 26, { at: 0.8, seed: 6 });
            filings(d, [160, 150], 16, 4, 3, { at: 1, seed: 8 });
          }),
        },
        {
          question: bi('The S pole comes near the N pole of a magnet on pencils. What happens?', 'पेंसिलों पर रखे चुंबक के N ध्रुव के पास S ध्रुव लाया गया। क्या होगा?'),
          options: [bi('They pull each other', 'वे एक-दूसरे को खींचेंगे'), bi('They push away', 'वे दूर हटेंगे'), bi('Nothing happens', 'कुछ नहीं होगा')],
          answer: 0,
          why: bi('Unlike poles attract each other.', 'असमान ध्रुव एक-दूसरे को आकर्षित करते हैं।'),
          scene: picture(d => {
            barMagnet(d, [100, 120], 110, 28, { north: 'right' });
            barMagnet(d, [246, 120], 80, 24, { north: 'left', at: 0.6, move: { at: 1.2, dur: 0.8, translate: [-10, 0] } });
            arrow(d, [190, 160], [150, 160], { at: 1.4 });
          }),
        },
        {
          question: bi('A hanging bar magnet comes to rest. Which way does its N pole point?', 'लटकाया गया छड़ चुंबक रुक जाता है। उसका N ध्रुव किस ओर होता है?'),
          options: [bi('North', 'उत्तर'), bi('East', 'पूर्व'), bi('West', 'पश्चिम'), bi('Any way', 'किसी भी ओर')],
          answer: 0,
          why: bi('A freely hanging magnet always rests north-south, N pole to the north.', 'स्वतंत्र रूप से लटका चुंबक हमेशा उत्तर-दक्षिण में ठहरता है, N ध्रुव उत्तर की ओर।'),
          scene: picture(d => {
            d.line([160, 30], [160, 104], { stroke: 1.5 });
            d.line([100, 30], [220, 30], { stroke: 3 });
            barMagnet(d, [160, 112], 120, 22);
            label(d, [160, 190], '?', { at: 1, size: 30 });
          }),
        },
        {
          question: bi('Which of these is used to find directions?', 'इनमें से किसका उपयोग दिशा जानने के लिए होता है?'),
          options: [bi('Magnetic compass', 'चुंबकीय दिक्सूचक'), bi('Iron filings', 'लोहरेतन'), bi('Wooden sheet', 'लकड़ी की शीट')],
          answer: 0,
          why: bi('A compass has a magnetic needle that rests north-south.', 'दिक्सूचक में चुंबकीय सुई होती है जो उत्तर-दक्षिण में ठहरती है।'),
          scene: picture(d => {
            compass(d, [160, 118], 62, 60, { turn: -60, turnAt: 0.8 });
          }),
        },
        {
          question: bi('A sheet of glass is put between a magnet and a compass. Does the needle still turn?', 'चुंबक और दिक्सूचक के बीच काँच की शीट रखी है। क्या सुई फिर भी घूमेगी?'),
          options: [bi('Yes, it turns', 'हाँ, घूमेगी'), bi('No, glass stops it', 'नहीं, काँच रोक देगा')],
          answer: 0,
          why: bi('A magnet acts through non-magnetic materials like glass.', 'चुंबक का प्रभाव काँच जैसे अचुंबकीय पदार्थों के पार जाता है।'),
          scene: picture(d => {
            barMagnet(d, [76, 120], 90, 26);
            d.rect([146, 60], [154, 180], { stroke: 2, at: 0.4, fill: 'tint', fillOpacity: 0.4 });
            label(d, [150, 200], bi('glass', 'काँच'), { at: 0.5, size: 13 });
            compass(d, [236, 120], 44, 0, { at: 0.8, turn: -90, turnAt: 1.4 });
          }),
        },
        {
          question: bi('A magnet is brought near these. Which one is pulled?', 'इनके पास चुंबक लाया गया। कौन-सी वस्तु खिंचेगी?'),
          options: [bi('Iron nail', 'लोहे की कील'), bi('Glass tumbler', 'काँच का गिलास'), bi('Wooden pencil', 'लकड़ी की पेंसिल')],
          answer: 0,
          why: bi('Iron is a magnetic material.', 'लोहा एक चुंबकीय पदार्थ है।'),
          scene: picture(d => {
            barMagnet(d, [160, 54], 110, 26);
            nail(d, [80, 150], [80, 190], { at: 0.5 });
            thing(d, 'glass', { at: [160, 172], size: 18, start: 0.7 });
            d.poly([[236, 146], [244, 146], [244, 184], [240, 194], [236, 184]], { at: 0.9, stroke: 2.5 });
          }),
        },
      ],
    },
    {
      id: 'science-ch4-true-or-false',
      kind: 'true_false',
      title: bi('True or false: magnets', 'सही या गलत: चुंबक'),
      rounds: [
        {
          statement: bi('A magnet pulls a rubber eraser.', 'चुंबक रबड़ को खींचता है।'),
          isTrue: false,
          why: bi('Rubber is a non-magnetic material.', 'रबड़ एक अचुंबकीय पदार्थ है।'),
        },
        {
          statement: bi('Like poles repel each other.', 'समान ध्रुव एक-दूसरे को प्रतिकर्षित करते हैं।'),
          isTrue: true,
          why: bi('N pushes N away, and S pushes S away.', 'N ध्रुव N को और S ध्रुव S को दूर धकेलता है।'),
        },
        {
          statement: bi('If you break a magnet, one piece has only a north pole.', 'चुंबक तोड़ने पर एक टुकड़े में केवल उत्तरी ध्रुव रहता है।'),
          isTrue: false,
          why: bi('Every piece of a magnet still has both poles, N and S.', 'चुंबक के हर टुकड़े में दोनों ध्रुव, N और S, होते हैं।'),
        },
        {
          statement: bi('Lodestone is a magnet found in nature.', 'चुंबक पत्थर प्रकृति में पाया जाने वाला चुंबक है।'),
          isTrue: true,
          why: bi('Lodestone is a natural magnet. Most magnets today are made by people.', 'चुंबक पत्थर प्राकृतिक चुंबक है। आज के अधिकतर चुंबक कृत्रिम हैं।'),
        },
        {
          statement: bi('A hanging iron bar always rests north-south.', 'लटकाई गई लोहे की छड़ हमेशा उत्तर-दक्षिण में ठहरती है।'),
          isTrue: false,
          why: bi('An iron bar can stop in any direction. Only a magnet rests north-south.', 'लोहे की छड़ किसी भी दिशा में ठहर सकती है। केवल चुंबक उत्तर-दक्षिण में ठहरता है।'),
        },
        {
          statement: bi('Heating or hammering a magnet can make it weak.', 'चुंबक को गरम करने या हथौड़े से पीटने पर वह कमजोर हो सकता है।'),
          isTrue: true,
          why: bi('That is why we keep magnets away from heat and do not hit them.', 'इसीलिए चुंबक को गरमी से दूर रखते हैं और उसे पीटते नहीं।'),
        },
        {
          statement: bi('Repulsion is the sure test that something is a magnet.', 'प्रतिकर्षण से पक्का पता चलता है कि कोई वस्तु चुंबक है।'),
          isTrue: true,
          why: bi('A magnet pulls iron too, but only another magnet can push it away.', 'चुंबक लोहे को भी खींचता है, पर केवल दूसरा चुंबक ही उसे दूर धकेलता है।'),
        },
      ],
    },
    {
      id: 'science-ch4-sort-materials',
      kind: 'sort',
      title: bi('Magnetic or non-magnetic?', 'चुंबकीय या अचुंबकीय?'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is the material pulled by a magnet?', 'क्या यह पदार्थ चुंबक की ओर खिंचता है?'),
          bins: [bi('Magnetic', 'चुंबकीय'), bi('Non-magnetic', 'अचुंबकीय')],
          items: [
            { text: bi('Iron', 'लोहा'), bin: 0 },
            { text: bi('Wood', 'लकड़ी'), bin: 1 },
            { text: bi('Nickel', 'निकेल'), bin: 0 },
            { text: bi('Glass', 'काँच'), bin: 1 },
            { text: bi('Cobalt', 'कोबाल्ट'), bin: 0 },
            { text: bi('Plastic', 'प्लास्टिक'), bin: 1 },
          ],
          why: bi('Iron, nickel and cobalt are magnetic metals.', 'लोहा, निकेल और कोबाल्ट चुंबकीय धातुएँ हैं।'),
        },
        {
          prompt: bi('Will the magnet pick up these things?', 'क्या चुंबक इन वस्तुओं को उठाएगा?'),
          bins: [bi('Picked up', 'उठाएगा'), bi('Not picked up', 'नहीं उठाएगा')],
          items: [
            { text: bi('Iron key', 'लोहे की चाबी'), bin: 0 },
            { text: bi('Steel paper clip', 'स्टील की पेपर क्लिप'), bin: 0 },
            { text: bi('Rubber eraser', 'रबड़'), bin: 1 },
            { text: bi('Paper sheet', 'कागज की शीट'), bin: 1 },
            { text: bi('Iron sewing needle', 'लोहे की सिलाई सुई'), bin: 0 },
            { text: bi('Cotton thread', 'सूती धागा'), bin: 1 },
          ],
          why: bi('Things made of iron or steel are pulled. Rubber, paper and cotton are not.', 'लोहे या स्टील की वस्तुएँ खिंचती हैं। रबड़, कागज और सूत नहीं।'),
        },
        {
          prompt: bi('Attract or repel?', 'आकर्षण या प्रतिकर्षण?'),
          bins: [bi('Attract', 'आकर्षण'), bi('Repel', 'प्रतिकर्षण')],
          items: [
            { text: bi('N pole near S pole', 'N ध्रुव के पास S ध्रुव'), bin: 0 },
            { text: bi('N pole near N pole', 'N ध्रुव के पास N ध्रुव'), bin: 1 },
            { text: bi('S pole near S pole', 'S ध्रुव के पास S ध्रुव'), bin: 1 },
            { text: bi('S pole near N pole', 'S ध्रुव के पास N ध्रुव'), bin: 0 },
            { text: bi('Any pole near iron', 'लोहे के पास कोई भी ध्रुव'), bin: 0 },
          ],
          why: bi('Unlike poles attract, like poles repel. Iron is pulled by both poles.', 'असमान ध्रुव आकर्षित, समान ध्रुव प्रतिकर्षित करते हैं। लोहा दोनों ध्रुवों से खिंचता है।'),
        },
        {
          prompt: bi('Good or bad for a magnet?', 'चुंबक के लिए अच्छा या बुरा?'),
          bins: [bi('Good care', 'सही देखभाल'), bi('Harms it', 'हानि पहुँचाता है')],
          items: [
            { text: bi('Keep in pairs, wood between', 'जोड़ों में रखना, बीच में लकड़ी'), bin: 0 },
            { text: bi('Heating it', 'गरम करना'), bin: 1 },
            { text: bi('Hitting with a hammer', 'हथौड़े से पीटना'), bin: 1 },
            { text: bi('Soft iron pieces at the ends', 'सिरों पर नर्म लोहे के टुकड़े'), bin: 0 },
            { text: bi('Dropping it again and again', 'बार-बार गिराना'), bin: 1 },
          ],
          why: bi('Heat, hammering and dropping make a magnet weak. Pairs with keepers keep it strong.', 'गरमी, पीटना और गिराना चुंबक को कमजोर करते हैं। जोड़ों में रखने से वह बना रहता है।'),
        },
        {
          prompt: bi('Does the magnet act through it?', 'क्या चुंबक का प्रभाव इसके पार जाता है?'),
          bins: [bi('Acts through', 'पार जाता है'), bi('Is pulled itself', 'खुद खिंचता है')],
          items: [
            { text: bi('Wooden sheet', 'लकड़ी की शीट'), bin: 0 },
            { text: bi('Cardboard', 'कार्डबोर्ड'), bin: 0 },
            { text: bi('Iron plate', 'लोहे की प्लेट'), bin: 1 },
            { text: bi('Glass sheet', 'काँच की शीट'), bin: 0 },
            { text: bi('Steel spoon', 'स्टील का चम्मच'), bin: 1 },
          ],
          why: bi('A magnet acts through non-magnetic sheets. Iron and steel are pulled.', 'चुंबक अचुंबकीय शीटों के पार असर करता है। लोहा और स्टील स्वयं खिंचते हैं।'),
        },
      ],
    },
    {
      id: 'science-ch4-match-words',
      kind: 'match',
      title: bi('Match the words', 'शब्दों का मिलान करो'),
      rounds: [
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Iron filings', 'लोहरेतन'), right: bi('Very tiny bits of iron', 'लोहे के बहुत छोटे टुकड़े') },
            { left: bi('Lodestone', 'चुंबक पत्थर'), right: bi('A natural magnet', 'प्राकृतिक चुंबक') },
            { left: bi('Compass', 'दिक्सूचक'), right: bi('Finds directions', 'दिशा बताता है') },
            { left: bi('Poles', 'ध्रुव'), right: bi('Two ends of a magnet', 'चुंबक के दो सिरे') },
          ],
          why: bi('These are the main words of the chapter.', 'ये इस अध्याय के मुख्य शब्द हैं।'),
        },
        {
          prompt: bi('Match the magnet to its shape.', 'चुंबक को उसके आकार से मिलाओ।'),
          pairs: [
            { left: bi('Bar magnet', 'छड़ चुंबक'), right: bi('A straight bar', 'सीधी छड़') },
            { left: bi('U-shaped magnet', 'U-आकार चुंबक'), right: bi('Bent like the letter U', 'अक्षर U जैसा मुड़ा') },
            { left: bi('Ring magnet', 'वलय चुंबक'), right: bi('Round, with a hole', 'गोल, बीच में छेद') },
          ],
        },
        {
          prompt: bi('What happens? Match.', 'क्या होगा? मिलान करो।'),
          pairs: [
            { left: bi('N near S', 'N के पास S'), right: bi('Pull together', 'पास आते हैं') },
            { left: bi('N near N', 'N के पास N'), right: bi('Push apart', 'दूर हटते हैं') },
            { left: bi('Magnet near a nail', 'कील के पास चुंबक'), right: bi('The nail sticks', 'कील चिपक जाती है') },
            { left: bi('Magnet near a pencil', 'पेंसिल के पास चुंबक'), right: bi('Nothing moves', 'कुछ नहीं हिलता') },
          ],
          why: bi('Unlike poles attract, like poles repel, iron is pulled, wood is not.', 'असमान ध्रुव आकर्षित, समान ध्रुव प्रतिकर्षित; लोहा खिंचता है, लकड़ी नहीं।'),
        },
        {
          prompt: bi('Match the direction to its letter on a compass.', 'दिक्सूचक पर दिशा को उसके अक्षर से मिलाओ।'),
          pairs: [
            { left: bi('North', 'उत्तर'), right: bi('N', 'N (उत्तर)') },
            { left: bi('South', 'दक्षिण'), right: bi('S', 'S (दक्षिण)') },
            { left: bi('East', 'पूर्व'), right: bi('E', 'E (पूर्व)') },
            { left: bi('West', 'पश्चिम'), right: bi('W', 'W (पश्चिम)') },
          ],
          why: bi('The dial of a compass is marked N, E, S and W.', 'दिक्सूचक के डायल पर N, E, S और W लिखे होते हैं।'),
        },
        {
          prompt: bi('Match the thing to how it uses a magnet.', 'वस्तु को उसमें चुंबक के उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Pencil box', 'पेंसिल बॉक्स'), right: bi('Lid snaps shut', 'ढक्कन अपने आप बंद') },
            { left: bi('Board duster', 'बोर्ड डस्टर'), right: bi('Sticks to the board', 'बोर्ड से चिपकता है') },
            { left: bi('Matsya-yantra', 'मत्स्य-यंत्र'), right: bi('Old way to find the way at sea', 'समुद्र में दिशा का पुराना साधन') },
          ],
        },
      ],
    },
    {
      id: 'science-ch4-steps-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में रखो'),
      rounds: [
        {
          prompt: bi('Make a magnet from a sewing needle.', 'सिलाई की सुई से चुंबक बनाओ।'),
          items: [
            bi('Put the iron needle on a table', 'लोहे की सुई मेज पर रखो'),
            bi('Rub one pole of a magnet along it, one way', 'चुंबक का एक ध्रुव एक ही दिशा में रगड़ो'),
            bi('Repeat 30 to 40 times', '30 से 40 बार दोहराओ'),
            bi('Bring pins near: they are pulled', 'पास में पिनें लाओ: वे खिंचती हैं'),
          ],
          why: bi('Rubbing one way many times makes the needle a magnet.', 'एक ही दिशा में कई बार रगड़ने से सुई चुंबक बन जाती है।'),
        },
        {
          prompt: bi('Make a floating compass.', 'तैरने वाला दिक्सूचक बनाओ।'),
          items: [
            bi('Magnetise a needle', 'सुई को चुंबक बनाओ'),
            bi('Push it through a cork', 'उसे कॉर्क में घुसाओ'),
            bi('Float the cork in a bowl of water', 'कॉर्क को पानी के कटोरे में तैराओ'),
            bi('Wait: it rests north-south', 'रुको: वह उत्तर-दक्षिण में ठहरती है'),
          ],
        },
        {
          prompt: bi('Find the poles of a magnet.', 'चुंबक के ध्रुव पता करो।'),
          items: [
            bi('Spread iron filings on paper', 'कागज पर लोहरेतन फैलाओ'),
            bi('Put a bar magnet on them', 'उस पर छड़ चुंबक रखो'),
            bi('Tap the paper gently', 'कागज को धीरे से थपथपाओ'),
            bi('See most filings at the two ends', 'देखो: अधिकतर लोहरेतन दोनों सिरों पर'),
          ],
          why: bi('The ends where most filings gather are the poles.', 'जहाँ सबसे अधिक लोहरेतन जमा होता है, वे सिरे ध्रुव हैं।'),
        },
        {
          prompt: bi('Find north with a compass.', 'दिक्सूचक से उत्तर दिशा पता करो।'),
          items: [
            bi('Keep the compass flat', 'दिक्सूचक को समतल रखो'),
            bi('Wait for the needle to stop', 'सुई के रुकने तक प्रतीक्षा करो'),
            bi('Turn the box till N meets the needle', 'बॉक्स घुमाओ जब तक N सुई की सीध में न आए'),
            bi('Read the directions on the dial', 'डायल पर दिशाएँ पढ़ो'),
          ],
        },
        {
          prompt: bi('Find the direction a hanging magnet points.', 'लटके चुंबक की दिशा पता करो।'),
          items: [
            bi('Tie a thread around the middle', 'बीच में धागा बाँधो'),
            bi('Hang it so it stays level', 'उसे क्षैतिज लटकाओ'),
            bi('Turn it gently and let it stop', 'धीरे से घुमाओ और रुकने दो'),
            bi('Mark the line where it rests', 'जहाँ ठहरे, वह रेखा चिह्नित करो'),
          ],
          why: bi('Each time, it comes to rest along the same north-south line.', 'हर बार चुंबक एक ही उत्तर-दक्षिण रेखा पर ठहरता है।'),
        },
      ],
    },
    {
      id: 'science-ch4-fill-words',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली स्थान भरो'),
      rounds: [
        {
          sentence: bi('Unlike poles ___ each other.', 'असमान ध्रुव एक-दूसरे को ___ करते हैं।'),
          options: [bi('attract', 'आकर्षित'), bi('repel', 'प्रतिकर्षित')],
          answer: 0,
          why: bi('N and S pull each other.', 'N और S एक-दूसरे को खींचते हैं।'),
        },
        {
          sentence: bi('Wood is a ___ material.', 'लकड़ी एक ___ पदार्थ है।'),
          options: [bi('non-magnetic', 'अचुंबकीय'), bi('magnetic', 'चुंबकीय')],
          answer: 0,
          why: bi('A magnet does not pull wood.', 'चुंबक लकड़ी को नहीं खींचता।'),
        },
        {
          sentence: bi('A magnet always has ___ poles.', 'चुंबक के हमेशा ___ ध्रुव होते हैं।'),
          options: [bi('two', 'दो'), bi('one', 'एक'), bi('four', 'चार')],
          answer: 0,
          why: bi('Every magnet has a north pole and a south pole.', 'हर चुंबक में एक उत्तरी और एक दक्षिणी ध्रुव होता है।'),
        },
        {
          sentence: bi('The Earth behaves like a giant ___.', 'पृथ्वी एक विशाल ___ की तरह व्यवहार करती है।'),
          options: [bi('magnet', 'चुंबक'), bi('compass box', 'दिक्सूचक बॉक्स'), bi('iron nail', 'लोहे की कील')],
          answer: 0,
          why: bi('That is why a hanging magnet rests north-south.', 'इसी कारण लटका चुंबक उत्तर-दक्षिण में ठहरता है।'),
        },
        {
          sentence: bi('The needle of a compass is a small ___.', 'दिक्सूचक की सुई एक छोटा ___ है।'),
          options: [bi('magnet', 'चुंबक'), bi('pencil', 'पेंसिल'), bi('glass rod', 'काँच की छड़')],
          answer: 0,
          why: bi('A magnet shaped like a needle turns freely on a pin.', 'सुई के आकार का चुंबक एक पिन पर स्वतंत्र रूप से घूमता है।'),
        },
        {
          sentence: bi('The sun rises in the ___.', 'सूर्य ___ दिशा में उदित होता है।'),
          options: [bi('east', 'पूर्व'), bi('west', 'पश्चिम'), bi('north', 'उत्तर')],
          answer: 0,
          why: bi('Knowing east helps us check that the magnet points north-south.', 'पूर्व दिशा जानकर हम जाँचते हैं कि चुंबक उत्तर-दक्षिण में है।'),
        },
      ],
    },
    {
      id: 'science-ch4-which-quiz',
      kind: 'quiz',
      title: bi('Magnet puzzles', 'चुंबक पहेलियाँ'),
      rounds: [
        {
          question: bi('A clip fell into a glass of water. How can you take it out with dry fingers?', 'पानी के गिलास में क्लिप गिर गई। सूखी अँगुलियों से कैसे निकालोगे?'),
          options: [bi('Slide a magnet up outside', 'बाहर से चुंबक ऊपर सरकाओ'), bi('Blow on the water', 'पानी पर फूँक मारो'), bi('Shake the table', 'मेज हिलाओ')],
          answer: 0,
          why: bi('The magnet pulls the steel clip through the glass and water.', 'चुंबक काँच और पानी के पार स्टील की क्लिप को खींचता है।'),
          scene: picture(d => {
            d.path([[110, 60], [116, 196], [204, 196], [210, 60]], { stroke: 2.5 });
            d.line([114, 96], [206, 96], { role: 'primary', stroke: 2 });
            clip(d, [160, 184], { at: 0.4, move: { at: 1.4, dur: 1, translate: [52, -100] } });
            barMagnet(d, [236, 176], 60, 18, { angle: 90, at: 0.8, move: { at: 1.4, dur: 1, translate: [0, -100] } });
          }),
        },
        {
          question: bi('Two bars look the same. Only one is a magnet. Which test is sure?', 'दो छड़ें एक जैसी हैं। केवल एक चुंबक है। कौन-सा परीक्षण पक्का है?'),
          options: [bi('It repels a magnet pole', 'वह चुंबक के ध्रुव को दूर धकेले'), bi('It pulls a magnet pole', 'वह चुंबक के ध्रुव को खींचे'), bi('It is heavy', 'वह भारी हो')],
          answer: 0,
          why: bi('Iron is also pulled by a magnet. Only a magnet repels another magnet.', 'लोहा भी चुंबक से खिंचता है। केवल चुंबक ही दूसरे चुंबक को दूर धकेलता है।'),
          scene: picture(d => {
            ironBar(d, [100, 90], 110, 24);
            barMagnet(d, [100, 160], 110, 24, { plain: true, at: 0.3 });
            label(d, [230, 96], '?', { at: 0.6, size: 28 });
            label(d, [230, 166], '?', { at: 0.7, size: 28 });
          }),
        },
        {
          question: bi('A magnet is broken into 4 pieces. How many poles are there in all?', 'एक चुंबक के 4 टुकड़े हो गए। कुल कितने ध्रुव हैं?'),
          options: [bi('8', '8'), bi('2', '2'), bi('4', '4')],
          answer: 0,
          why: bi('Each of the 4 pieces has 2 poles: 4 × 2 = 8.', '4 टुकड़ों में से हर एक में 2 ध्रुव: 4 × 2 = 8।'),
        },
        {
          question: bi('Where should you keep magnets?', 'चुंबक कहाँ रखने चाहिए?'),
          options: [bi('Away from mobile phones', 'मोबाइल फोन से दूर'), bi('On a hot stove', 'गरम चूल्हे पर'), bi('Next to a computer', 'कंप्यूटर के पास')],
          answer: 0,
          why: bi('Magnets can harm phones, computers and remotes, and heat harms magnets.', 'चुंबक फोन, कंप्यूटर और रिमोट को खराब कर सकते हैं, और गरमी चुंबक को।'),
        },
        {
          question: bi('Why did sailors need a compass on a cloudy night?', 'बादल वाली रात में नाविकों को दिक्सूचक क्यों चाहिए था?'),
          options: [bi('Stars were hidden', 'तारे छिप गए थे'), bi('The sea was cold', 'समुद्र ठंडा था'), bi('The ship was iron', 'जहाज लोहे का था')],
          answer: 0,
          why: bi('They found their way by the stars. When clouds hid them, the compass showed directions.', 'वे तारों से रास्ता जानते थे। बादलों में दिक्सूचक दिशा बताता था।'),
        },
      ],
    },
  ],
};
