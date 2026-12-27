/**
 * Chapter games for Class 4 Arts, chapter 1: Arrangements of Objects (वस्तुओं की व्यवस्था). Book: Bansuri, debu101.pdf / dhbu101.pdf.
 * Game ids start with `c4-arts-ch1-`. Test: __tests__/chapterGames/class4/arts/ch1.test.ts.
 * The games test the Panchatantra and "The Hare and the Lion" (who, what, the order of events), arranging objects,
 * the instruments of the picture gallery, the groups of objects to draw, and the steps of visual hide-and-seek.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { bear, dhak, ghatam, hare, lion, lionFace, manjira, openBox, singa, tanpura, upsideDown } from '@/lineart/gen/class4/arts/ch1to8-kit';
import { GALLERY, HIDE_STEPS, OBJECT_GROUPS, PANCHA, STORY_EVENTS } from '@/lineart/lessons/class4/arts/ch1';

const tanpuraName = GALLERY[0].name;
const dhakName = GALLERY[1].name;
const ghatamName = GALLERY[2].name;
const singaName = GALLERY[3].name;

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 1,
  topicId: 'class4.arts.1',
  games: [
    {
      id: 'c4-arts-ch1-story-quiz',
      kind: 'quiz',
      title: bi('The Hare and the Lion quiz', 'खरगोश और शेर: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What was the lion’s name?', 'शेर का नाम क्या था?'),
          options: [bi('Bhasuraka', 'भासुरका'), bi('Vishnu', 'विष्णु'), bi('Raju', 'राजू')],
          answer: 0,
          why: bi('The fierce lion of the forest was called Bhasuraka.', 'जंगल के क्रूर शेर का नाम भासुरका था।'),
          scene: picture(d => {
            ground(d);
            glyph(d, lion, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('Whose turn was it on the day of the trick?', 'चाल वाले दिन किसकी बारी थी?'),
          options: [bi('The deer', 'हिरण'), bi('The hare', 'खरगोश'), bi('The bear', 'भालू')],
          answer: 1,
          why: bi('It was the hare’s turn. He walked slowly on purpose.', 'उस दिन खरगोश की बारी थी। वह जान-बूझकर धीरे चला।'),
          scene: picture(d => {
            ground(d);
            glyph(d, hare, { at: [160, 196], size: 44, standing: true });
          }),
        },
        {
          question: bi('Where did the hare take the lion?', 'खरगोश शेर को कहाँ ले गया?'),
          options: [bi('To a cave', 'गुफा में'), bi('To a river', 'नदी पर'), bi('To a deep well', 'गहरे कुएँ पर')],
          answer: 2,
          why: bi('He took the lion to a well full of still water.', 'वह शेर को शांत पानी वाले कुएँ पर ले गया।'),
        },
        {
          question: bi('What is this lion in the water?', 'पानी में दिख रहा यह शेर क्या है?'),
          options: [bi('His reflection', 'उसकी परछाईं'), bi('His brother', 'उसका भाई'), bi('A painting', 'एक चित्र')],
          answer: 0,
          why: bi('Still water shows a mirror picture of whatever looks into it.', 'शांत पानी में झाँकने वाले की उलटी छवि दिखती है।'),
          scene: picture(d => {
            glyph(d, lionFace(), { at: [160, 62], size: 40 });
            d.path(Array.from({ length: 21 }, (_, i) => [60 + i * 10, 124 + (i % 2 ? 2 : -2)] as const), { role: 'primary', stroke: 2.5 });
            glyph(d, upsideDown(lionFace()), { at: [160, 180], size: 34, role: 'primary', far: 'primary' });
          }),
        },
        {
          question: bi('How many groups are the Panchatantra stories in?', 'पंचतंत्र की कहानियाँ कितने समूहों में हैं?'),
          options: [bi(String(PANCHA), String(PANCHA)), bi('3', '3'), bi('10', '10')],
          answer: 0,
          why: bi('"Pancha" means five, so there are five groups.', '‘पंच’ का अर्थ पाँच है, इसलिए पाँच समूह हैं।'),
        },
        {
          question: bi('What does the story teach?', 'कहानी क्या सिखाती है?'),
          options: [bi('Big animals always win', 'बड़े जानवर हमेशा जीतते हैं'), bi('Clever thinking can beat strength', 'चतुराई ताकत को हरा सकती है'), bi('Never go near water', 'पानी के पास कभी मत जाओ')],
          answer: 1,
          why: bi('The small hare beat the big lion with an idea.', 'छोटे खरगोश ने एक उपाय से बड़े शेर को हरा दिया।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch1-look-quiz',
      kind: 'quiz',
      title: bi('Look and name it', 'देखो और नाम बताओ'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which instrument is this?', 'यह कौन-सा वाद्ययंत्र है?'),
          options: [tanpuraName, singaName, dhakName],
          answer: 0,
          why: bi('A tanpura has a long neck and a big round base.', 'तानपूरे की लंबी गर्दन और बड़ी गोल तली होती है।'),
          scene: picture(d => glyph(d, tanpura, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('Which instrument is this?', 'यह कौन-सा वाद्ययंत्र है?'),
          options: [ghatamName, dhakName, tanpuraName],
          answer: 1,
          why: bi('A dhak is a big drum. It is hit with two sticks.', 'ढाक एक बड़ा ढोल है। इसे दो डंडियों से बजाते हैं।'),
          scene: picture(d => glyph(d, dhak, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('Which instrument is this clay pot?', 'मिट्टी का यह घड़ा कौन-सा वाद्ययंत्र है?'),
          options: [singaName, tanpuraName, ghatamName],
          answer: 2,
          why: bi('The ghatam is a clay pot that is tapped to play it.', 'घटम मिट्टी का घड़ा है, जिसे थपथपाकर बजाते हैं।'),
          scene: picture(d => glyph(d, ghatam, { at: [160, 124], size: 70 })),
        },
        {
          question: bi('Which instrument is this curved horn?', 'यह मुड़ा हुआ सींग जैसा बाजा कौन-सा है?'),
          options: [singaName, ghatamName, dhakName],
          answer: 0,
          why: bi('The singa is a long curved horn.', 'सिंगा एक लंबा मुड़ा हुआ सींग जैसा बाजा है।'),
          scene: picture(d => glyph(d, singa, { at: [160, 130], size: 80 })),
        },
        {
          question: bi('What does the bear play in the animal band?', 'पशुओं की मंडली में भालू क्या बजाता है?'),
          options: [bi('Dhol', 'ढोल'), bi('Manjira', 'मंजीरा'), bi('Flute', 'बाँसुरी')],
          answer: 1,
          why: bi('The bear has the small cymbals: the manjira.', 'भालू के पास छोटे झाँझ हैं: मंजीरा।'),
          scene: picture(d => {
            ground(d);
            glyph(d, bear, { at: [130, 196], size: 50, standing: true });
            glyph(d, manjira, { at: [210, 140], size: 28 });
          }),
        },
        {
          question: bi('What is this box with a little room inside?', 'अंदर छोटे कमरे वाला यह डिब्बा क्या है?'),
          options: [bi('A diorama', 'डायोरामा'), bi('A painting', 'एक चित्र'), bi('A drum', 'एक ढोल')],
          answer: 0,
          why: bi('A diorama is a small 3D scene made inside a box.', 'डायोरामा डिब्बे के अंदर बना छोटा 3D दृश्य है।'),
          scene: picture(d => {
            openBox(d, [60, 50], [260, 190], 36);
            d.rect([150, 150], [212, 166], { stroke: 2.5 });
            d.rect([118, 88], [170, 126], { stroke: 2 });
          }),
        },
      ],
    },
    {
      id: 'c4-arts-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: chapter 1', 'सही या गलत: अध्याय 1'),
      rounds: [
        {
          statement: bi('The Panchatantra was written in Sanskrit.', 'पंचतंत्र संस्कृत में लिखा गया था।'),
          isTrue: true,
          why: bi('Vishnu Sharma wrote it in Sanskrit long ago.', 'विष्णु शर्मा ने इसे बहुत पहले संस्कृत में लिखा।'),
        },
        {
          statement: bi('The hare ran fast to reach the lion on time.', 'खरगोश समय पर पहुँचने के लिए तेज़ दौड़ा।'),
          isTrue: false,
          why: bi('He walked slowly on purpose and came late.', 'वह जान-बूझकर धीरे चला और देर से पहुँचा।'),
        },
        {
          statement: bi('A cloth behind objects can make them stand out.', 'वस्तुओं के पीछे कपड़ा उन्हें उभार सकता है।'),
          isTrue: true,
          why: bi('A background cloth makes our eyes stop on the objects.', 'पीछे का कपड़ा हमारा ध्यान वस्तुओं पर टिकाता है।'),
        },
        {
          statement: bi('When you arrange and draw, draw the objects very small.', 'वस्तुएँ सजाकर बनाते समय उन्हें बहुत छोटा बनाओ।'),
          isTrue: false,
          why: bi('Draw them big, so they fill most of the paper.', 'उन्हें बड़ा बनाओ, ताकि कागज़ का ज़्यादातर भाग भरे।'),
        },
        {
          statement: bi('In hide-and-seek art, the objects must not overlap.', 'लुका-छिपी चित्र में वस्तुएँ एक-दूसरे को न ढकें।'),
          isTrue: true,
          why: bi('Step 1 says to keep the objects apart.', 'चरण 1 में वस्तुओं को अलग रखने को कहा गया है।'),
        },
        {
          statement: bi('A diorama is a flat drawing on one page.', 'डायोरामा एक पन्ने पर बना सपाट चित्र है।'),
          isTrue: false,
          why: bi('A diorama is a 3D scene, made inside a box.', 'डायोरामा डिब्बे में बना 3D दृश्य है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch1-order',
      kind: 'order',
      title: bi('Put it in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The start of the story: what happened first?', 'कहानी की शुरुआत: पहले क्या हुआ?'),
          items: STORY_EVENTS.slice(0, 4),
          why: bi('The lion was cruel, so the animals made a plan. Then came the hare’s turn.', 'शेर क्रूर था, इसलिए जानवरों ने उपाय सोचा। फिर खरगोश की बारी आई।'),
        },
        {
          prompt: bi('The end of the story: what happened next?', 'कहानी का अंत: फिर क्या हुआ?'),
          items: STORY_EVENTS.slice(2),
          why: bi('The hare came late, told of another lion, and led the lion to the well.', 'खरगोश देर से आया, दूसरे शेर की बात कही और शेर को कुएँ तक ले गया।'),
        },
        {
          prompt: bi('Visual hide-and-seek: the first steps.', 'दृश्य लुका-छिपी: पहले चरण।'),
          items: HIDE_STEPS.slice(0, 4),
          why: bi('Objects first, then the line, then the symbols that mark the shapes.', 'पहले वस्तुएँ, फिर रेखा, फिर आकृतियों पर लगने वाले चिह्न।'),
        },
        {
          prompt: bi('Visual hide-and-seek: the last steps.', 'दृश्य लुका-छिपी: आखिरी चरण।'),
          items: HIDE_STEPS.slice(2),
          why: bi('Symbols come before patterns, and the background is filled last.', 'चिह्न पैटर्न से पहले आते हैं, और पृष्ठभूमि सबसे आखिर में भरते हैं।'),
        },
        {
          prompt: bi('Make a diorama: put the steps in order.', 'डायोरामा बनाओ: चरणों को क्रम में लगाओ।'),
          items: [bi('Imagine a room and draw it', 'कमरे की कल्पना करके चित्र बनाओ'), bi('Make the furniture and curtains', 'फ़र्नीचर और परदे बनाओ'), bi('Arrange them in the box', 'उन्हें डिब्बे में सजाओ')],
          why: bi('Plan on paper first, make the things, then arrange them.', 'पहले कागज़ पर योजना, फिर चीज़ें बनाना, फिर सजाना।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch1-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each instrument to how it looks.', 'हर वाद्ययंत्र को उसके रूप से मिलाओ।'),
          pairs: GALLERY.map(g => ({ left: g.name, right: g.looks })),
          why: bi('We know each instrument by its shape.', 'हर वाद्ययंत्र को हम उसके आकार से पहचानते हैं।'),
        },
        {
          prompt: bi('Match each instrument to its picture number in the gallery.', 'हर वाद्ययंत्र को चित्रशाला में उसके चित्र की संख्या से मिलाओ।'),
          pairs: GALLERY.map(g => ({ left: g.name, right: bi(`Picture ${g.picture}`, `चित्र ${g.picture}`) })),
          why: bi('These are the answers printed in the book.', 'ये किताब में छपे उत्तर हैं।'),
        },
        {
          prompt: bi('Match each group to a thing in it.', 'हर समूह को उसकी एक चीज़ से मिलाओ।'),
          pairs: OBJECT_GROUPS.map(g => ({ left: g.group, right: g.example })),
          why: bi('A pencil is stationery, a hammer is a tool, a shirt is clothing.', 'पेंसिल स्टेशनरी है, हथौड़ा उपकरण है, कमीज़ वस्त्र है।'),
        },
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Pancha', 'पंच'), right: bi('Five', 'पाँच') },
            { left: bi('Tantra', 'तंत्र'), right: bi('Rules', 'सिद्धांत') },
            { left: bi('Diorama', 'डायोरामा'), right: bi('A 3D scene in a box', 'डिब्बे में 3D दृश्य') },
            { left: bi('Background', 'पृष्ठभूमि'), right: bi('The space behind', 'पीछे की जगह') },
          ],
          why: bi('These are the new words of the chapter.', 'ये अध्याय के नए शब्द हैं।'),
        },
        {
          prompt: bi('Match each object to its hide-and-seek symbol.', 'हर वस्तु को लुका-छिपी के उसके चिह्न से मिलाओ।'),
          pairs: [
            { left: bi('Pot', 'मटका'), right: bi('A dot', 'बिंदु') },
            { left: bi('Bucket', 'बाल्टी'), right: bi('A cross', 'गुणा का चिह्न') },
            { left: bi('Lock', 'ताला'), right: bi('A plus', 'जमा का चिह्न') },
          ],
          why: bi('Each object gets its own symbol, so a friend can find it.', 'हर वस्तु का अपना चिह्न होता है, ताकि दोस्त उसे ढूँढ़ सके।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch1-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Stationery or things for keeping clean?', 'स्टेशनरी या साफ़-सफ़ाई की चीज़ें?'),
          bins: [bi('Stationery', 'स्टेशनरी'), bi('Grooming', 'प्रसाधन')],
          items: [
            { text: bi('Pencil', 'पेंसिल'), bin: 0 },
            { text: bi('Eraser', 'रबर'), bin: 0 },
            { text: bi('Glue', 'गोंद'), bin: 0 },
            { text: bi('Comb', 'कंघी'), bin: 1 },
            { text: bi('Soap', 'साबुन'), bin: 1 },
            { text: bi('Toothbrush', 'टूथब्रश'), bin: 1 },
          ],
          why: bi('We use stationery to study and grooming things to keep clean.', 'स्टेशनरी पढ़ाई में और प्रसाधन की चीज़ें सफ़ाई में काम आती हैं।'),
        },
        {
          prompt: bi('Who did it in the story: the lion or the hare?', 'कहानी में यह किसने किया: शेर ने या खरगोश ने?'),
          bins: [bi('The lion', 'शेर'), bi('The hare', 'खरगोश')],
          items: [
            { text: bi('Hunted too many animals', 'बहुत जानवर मारे'), bin: 0 },
            { text: bi('Walked slowly', 'धीरे-धीरे चला'), bin: 1 },
            { text: bi('Jumped into the well', 'कुएँ में कूदा'), bin: 0 },
            { text: bi('Spoke of a stronger lion', 'ताकतवर शेर की बात कही'), bin: 1 },
            { text: bi('Saved the forest', 'जंगल बचाया'), bin: 1 },
          ],
          why: bi('The lion was strong but foolish. The hare was small but clever.', 'शेर ताकतवर पर मूर्ख था। खरगोश छोटा पर चतुर था।'),
        },
        {
          prompt: bi('Is it an instrument or a tool?', 'यह वाद्ययंत्र है या उपकरण?'),
          bins: [bi('Instrument', 'वाद्ययंत्र'), bi('Tool', 'उपकरण')],
          items: [
            { text: tanpuraName, bin: 0 },
            { text: dhakName, bin: 0 },
            { text: ghatamName, bin: 0 },
            { text: bi('Hammer', 'हथौड़ा'), bin: 1 },
            { text: bi('Spade', 'फावड़ा'), bin: 1 },
          ],
          why: bi('We play instruments to make music. We use tools to do work.', 'वाद्ययंत्र संगीत के लिए बजाते हैं। उपकरण काम करने के लिए होते हैं।'),
        },
        {
          prompt: bi('Good or not good, when you arrange and draw?', 'सजाकर चित्र बनाते समय: ठीक या ठीक नहीं?'),
          bins: [bi('Good', 'ठीक'), bi('Not good', 'ठीक नहीं')],
          items: [
            { text: bi('Draw the objects big', 'वस्तुएँ बड़ी बनाओ'), bin: 0 },
            { text: bi('Look at the space around', 'आस-पास की जगह देखो'), bin: 0 },
            { text: bi('Colour the objects first', 'पहले वस्तुओं में रंग भरो'), bin: 0 },
            { text: bi('Draw them tiny in a corner', 'कोने में बहुत छोटी बनाओ'), bin: 1 },
            { text: bi('Pile them all up', 'सबका ढेर लगा दो'), bin: 1 },
          ],
          why: bi('Big, well-arranged objects with space around them look best.', 'बड़ी, सजी वस्तुएँ और उनके आस-पास की जगह सबसे अच्छी लगती है।'),
        },
        {
          prompt: bi('Clothes or vessels?', 'वस्त्र या बर्तन?'),
          bins: [bi('Clothes', 'वस्त्र'), bi('Vessels', 'बर्तन')],
          items: [
            { text: bi('Shirt', 'कमीज़'), bin: 0 },
            { text: bi('Cap', 'टोपी'), bin: 0 },
            { text: bi('Socks', 'मोज़े'), bin: 0 },
            { text: bi('Bowl', 'कटोरा'), bin: 1 },
            { text: bi('Pot', 'हाँडी'), bin: 1 },
            { text: bi('Plate', 'थाली'), bin: 1 },
          ],
          why: bi('We wear clothes. We cook and eat with vessels.', 'वस्त्र पहनते हैं। बर्तनों में खाना बनाते और खाते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch1-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The Panchatantra was written by ___.', 'पंचतंत्र को ___ ने लिखा।'),
          options: [bi('Vishnu Sharma', 'विष्णु शर्मा'), bi('Nandalal Bose', 'नंदलाल बोस'), bi('the hare', 'खरगोश')],
          answer: 0,
          why: bi('The scholar Vishnu Sharma wrote it. Nandalal Bose was a painter.', 'विद्वान विष्णु शर्मा ने इसे लिखा। नंदलाल बोस चित्रकार थे।'),
        },
        {
          sentence: bi('The hare told the lion about a ___ lion.', 'खरगोश ने शेर को एक ___ शेर के बारे में बताया।'),
          options: [bi('sleeping', 'सोते हुए'), bi('stronger', 'ज़्यादा ताकतवर'), bi('baby', 'छोटे')],
          answer: 1,
          why: bi('He said a stronger lion had stopped him on the way.', 'उसने कहा कि रास्ते में एक ताकतवर शेर ने उसे रोका।'),
        },
        {
          sentence: bi('Nandalal Bose painted people at their ___.', 'नंदलाल बोस ने लोगों को उनके ___ में लगे दिखाया।'),
          options: [bi('work', 'काम'), bi('sleep', 'नींद'), bi('school', 'स्कूल')],
          answer: 0,
          why: bi('His pictures show people in many jobs.', 'उनके चित्रों में लोग अलग-अलग कामों में लगे हैं।'),
        },
        {
          sentence: bi('In visual hide-and-seek, a long ___ line cuts the objects into shapes.', 'दृश्य लुका-छिपी में एक लंबी ___ रेखा वस्तुओं को आकृतियों में बाँटती है।'),
          options: [bi('straight', 'सीधी'), bi('dotted', 'बिंदुदार'), bi('squiggly', 'टेढ़ी-मेढ़ी')],
          answer: 2,
          why: bi('The squiggly line wanders over the whole page.', 'टेढ़ी-मेढ़ी रेखा पूरे पन्ने पर घूमती है।'),
        },
        {
          sentence: bi('For a diorama, an old ___ box works well.', 'डायोरामा के लिए ___ का पुराना डिब्बा अच्छा रहता है।'),
          options: [bi('shoe', 'जूते'), bi('glass', 'गिलास'), bi('paper', 'कागज़')],
          answer: 0,
          why: bi('A carton or a shoe box gives the room its walls.', 'गत्ते या जूते का डिब्बा कमरे की दीवारें बनाता है।'),
        },
        {
          sentence: bi('The lion saw his ___ in the water.', 'शेर ने पानी में अपनी ___ देखी।'),
          options: [bi('food', 'भोजन'), bi('reflection', 'परछाईं'), bi('friend', 'दोस्त')],
          answer: 1,
          why: bi('The water showed the lion’s own face.', 'पानी में शेर का अपना ही चेहरा दिखा।'),
        },
      ],
    },
  ],
};
