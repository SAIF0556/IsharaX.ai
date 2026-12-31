/**
 * Chapter games for Class 4 Arts, chapter 2: Textures in Nature (प्रकृति में बनावटें). Book: Bansuri, debu102.pdf / dhbu102.pdf.
 * Game ids start with `c4-arts-ch2-`. Test: __tests__/chapterGames/class4/arts/ch2.test.ts.
 * The games test the four textures, the parts of a tree, the Kalpavriksha, and the steps and tools of frottage,
 * collage and leaf printing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { crayon, leafShape, partsTree, sponge, textureSwatch } from '@/lineart/gen/class4/arts/ch1to8-kit';
import { COLLAGE_STEPS, FROTTAGE_STEPS, LEAF_PRINT_STEPS, TECHNIQUES, TEXTURES, TREE_PARTS } from '@/lineart/lessons/class4/arts/ch2';

const rough = TEXTURES[0].name;
const smooth = TEXTURES[1].name;
const bumpy = TEXTURES[2].name;
const soft = TEXTURES[3].name;
const frottage = TECHNIQUES[0].name;
const collage = TECHNIQUES[1].name;
const leafPrinting = TECHNIQUES[2].name;

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 2,
  topicId: 'class4.arts.2',
  games: [
    {
      id: 'c4-arts-ch2-texture-quiz',
      kind: 'quiz',
      title: bi('Textures and trees quiz', 'बनावट और पेड़: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This pattern shows a texture. Which one?', 'यह पैटर्न एक बनावट दिखाता है। कौन-सी?'),
          options: [bumpy, rough, soft],
          answer: 0,
          why: bi('Rows of little round bumps: the surface is bumpy.', 'छोटे-छोटे गोल उभारों की कतारें: सतह उभरी है।'),
          scene: picture(d => textureSwatch(d, 'bumpy', [160, 116], 130)),
        },
        {
          question: bi('This pattern shows a texture. Which one?', 'यह पैटर्न एक बनावट दिखाता है। कौन-सी?'),
          options: [smooth, soft, rough],
          answer: 2,
          why: bi('Jagged, broken marks show a rough surface, like bark.', 'टेढ़े-मेढ़े टूटे निशान खुरदरी सतह दिखाते हैं, जैसे छाल।'),
          scene: picture(d => textureSwatch(d, 'rough', [160, 116], 130)),
        },
        {
          question: bi('Which texture does a feather have?', 'पंख की बनावट कैसी होती है?'),
          options: [rough, soft, bumpy],
          answer: 1,
          why: bi('A feather feels soft when you touch it.', 'छूने पर पंख मुलायम लगता है।'),
        },
        {
          question: bi('Which part of the tree is marked?', 'पेड़ का कौन-सा अंग दिखाया गया है?'),
          options: [TREE_PARTS[2], TREE_PARTS[1], TREE_PARTS[0]],
          answer: 1,
          why: bi('The thick part that rises from the ground is the trunk.', 'ज़मीन से ऊपर उठता मोटा भाग तना है।'),
          scene: picture(d => {
            const p = partsTree(d, [130, 200], 160);
            d.circle(p.trunk, 22, { role: 'accent', stroke: 3, dash: true });
            d.line([p.trunk[0] + 22, p.trunk[1]], [250, p.trunk[1]], { role: 'accent', stroke: 2 });
            d.text([268, p.trunk[1] + 6], '?', { size: 22 });
          }),
        },
        {
          question: bi('What is this tool used for in frottage?', 'फ्रोटाज में यह किस काम आता है?'),
          options: [bi('Rubbing over paper', 'कागज़ पर घिसने'), bi('Cutting paper', 'कागज़ काटने'), bi('Pasting leaves', 'पत्ते चिपकाने')],
          answer: 0,
          why: bi('You rub a crayon over the paper to pick up the texture.', 'बनावट उभारने के लिए कागज़ पर क्रेयॉन घिसते हैं।'),
          scene: picture(d => glyph(d, crayon, { at: [160, 116], size: 70, rotate: 30 })),
        },
        {
          question: bi('What can you use to put paint on a leaf?', 'पत्ते पर रंग लगाने के लिए क्या ले सकते हो?'),
          options: [bi('A crayon', 'क्रेयॉन'), bi('A pebble', 'कंकड़'), bi('A sponge', 'स्पंज')],
          answer: 2,
          why: bi('A finger, a sponge or a brush can spread the paint paste.', 'उँगली, स्पंज या ब्रश से रंग का मिश्रण फैलाया जा सकता है।'),
          scene: picture(d => {
            glyph(d, sponge, { at: [110, 120], size: 50 });
            leafShape(d, [240, 120], 30, 56, { tilt: 20 });
          }),
        },
      ],
    },
    {
      id: 'c4-arts-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: textures in nature', 'सही या गलत: प्रकृति में बनावटें'),
      rounds: [
        {
          statement: bi('We feel a texture by touching it.', 'बनावट को हम छूकर अनुभव करते हैं।'),
          isTrue: true,
          why: bi('Rough, smooth, bumpy and soft are felt with our hands.', 'खुरदरी, चिकनी, उभरी और मुलायम बनावट हाथ से पता चलती है।'),
        },
        {
          statement: bi('Tree bark feels just like a leaf.', 'पेड़ की छाल बिल्कुल पत्ते जैसी लगती है।'),
          isTrue: false,
          why: bi('Bark is rough. Most leaves are smooth.', 'छाल खुरदरी होती है। ज़्यादातर पत्ते चिकने होते हैं।'),
        },
        {
          statement: bi('A Kalpavriksha is a tree that grants wishes.', 'कल्पवृक्ष इच्छा पूरी करने वाला पेड़ है।'),
          isTrue: true,
          why: bi('Old books describe it as a wish-fulfilling tree.', 'पुराने ग्रंथ उसे इच्छा पूरी करने वाला पेड़ बताते हैं।'),
        },
        {
          statement: bi('In frottage, you cut and paste paper.', 'फ्रोटाज में कागज़ काटकर चिपकाते हैं।'),
          isTrue: false,
          why: bi('Frottage is rubbing. Cutting and pasting is collage.', 'फ्रोटाज रगड़ना है। काटना-चिपकाना कोलाज है।'),
        },
        {
          statement: bi('Pressing harder in frottage shows more detail.', 'फ्रोटाज में ज़्यादा दबाने से ज़्यादा बारीकी दिखती है।'),
          isTrue: true,
          why: bi('A little more pressure picks up finer lines.', 'थोड़ा ज़्यादा दबाव बारीक रेखाएँ उभार देता है।'),
        },
        {
          statement: bi('For leaf printing, the paint should be very watery.', 'पत्तों की छाप के लिए रंग बहुत पतला होना चाहिए।'),
          isTrue: false,
          why: bi('Mix paint and a little water into a thick, creamy paste.', 'रंग में थोड़ा पानी मिलाकर गाढ़ा मलाई जैसा मिश्रण बनाओ।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch2-order',
      kind: 'order',
      title: bi('Steps in order', 'चरण सही क्रम में'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Frottage: the first steps.', 'फ्रोटाज: पहले चरण।'),
          items: FROTTAGE_STEPS.slice(0, 4),
          why: bi('Paper first, then rub, look, and rub harder.', 'पहले कागज़, फिर घिसना, देखना, और ज़ोर से घिसना।'),
        },
        {
          prompt: bi('Collage of trunk and branches: the first steps.', 'तने व शाखाओं का कोलाज: पहले चरण।'),
          items: COLLAGE_STEPS.slice(0, 3),
          why: bi('Make the surface, draw the outline, then collect the pieces.', 'सतह बनाओ, रूपरेखा बनाओ, फिर टुकड़े इकट्ठा करो।'),
        },
        {
          prompt: bi('Collage: the last steps.', 'कोलाज: आखिरी चरण।'),
          items: COLLAGE_STEPS.slice(2),
          why: bi('Collect, swap with friends, then paste inside the outline.', 'इकट्ठा करो, दोस्तों से बदलो, फिर रूपरेखा के अंदर चिपकाओ।'),
        },
        {
          prompt: bi('Leaf printing: the first steps.', 'पत्तों की छाप: पहले चरण।'),
          items: LEAF_PRINT_STEPS.slice(0, 4),
          why: bi('Leaves and paste come first, then paint the leaf and press it.', 'पहले पत्ते और मिश्रण, फिर पत्ते पर रंग और दबाना।'),
        },
        {
          prompt: bi('Leaf printing: the last steps.', 'पत्तों की छाप: आखिरी चरण।'),
          items: LEAF_PRINT_STEPS.slice(3, 7),
          why: bi('Press, lift with care, repeat, and build patterns.', 'दबाओ, सावधानी से उठाओ, दोहराओ और पैटर्न बनाओ।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch2-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each technique to what you do.', 'हर तकनीक को उसके काम से मिलाओ।'),
          pairs: TECHNIQUES.map(t => ({ left: t.name, right: t.how })),
          why: bi('Frottage rubs, collage pastes, leaf printing presses.', 'फ्रोटाज में रगड़ना, कोलाज में चिपकाना, छाप में दबाना।'),
        },
        {
          prompt: bi('Match each texture to a thing from nature.', 'हर बनावट को प्रकृति की एक चीज़ से मिलाओ।'),
          pairs: TEXTURES.map(t => ({ left: t.name, right: t.thing })),
          why: bi('Touch them and you can feel the difference.', 'उन्हें छूकर तुम अंतर महसूस कर सकते हो।'),
        },
        {
          prompt: bi('Match each tree part to what it does.', 'पेड़ के हर अंग को उसके काम से मिलाओ।'),
          pairs: [
            { left: TREE_PARTS[0], right: bi('Hold the tree in the soil', 'पेड़ को मिट्टी में पकड़े रखती हैं') },
            { left: TREE_PARTS[1], right: bi('Holds up the branches', 'शाखाओं को थामता है') },
            { left: TREE_PARTS[5], right: bi('Good to eat', 'खाने में अच्छे') },
            { left: TREE_PARTS[6], right: bi('Sharp and pointed', 'नुकीले और चुभने वाले') },
          ],
          why: bi('Each part of a tree has its own job.', 'पेड़ के हर अंग का अपना काम है।'),
        },
        {
          prompt: bi('Match each tool to its technique.', 'हर औज़ार को उसकी तकनीक से मिलाओ।'),
          pairs: [
            { left: bi('Crayon', 'क्रेयॉन'), right: frottage },
            { left: bi('Glue', 'गोंद'), right: collage },
            { left: bi('Paint paste', 'रंग का मिश्रण'), right: leafPrinting },
          ],
          why: bi('We rub with a crayon, paste with glue, print with paint.', 'क्रेयॉन से घिसते, गोंद से चिपकाते, रंग से छापते हैं।'),
        },
        {
          prompt: bi('Match each tree to its size.', 'हर पेड़ को उसके आकार से मिलाओ।'),
          pairs: [
            { left: bi('Palm tree', 'ताड़ का पेड़'), right: bi('Tall', 'लंबा') },
            { left: bi('Banyan tree', 'बरगद का पेड़'), right: bi('Big and wide', 'बड़ा और फैला') },
            { left: bi('Young plant', 'नन्हा पौधा'), right: bi('Small', 'छोटा') },
          ],
          why: bi('Trees come in many sizes: look at them closely.', 'पेड़ कई आकार के होते हैं: उन्हें ध्यान से देखो।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch2-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Rough or smooth?', 'खुरदरी या चिकनी?'),
          bins: [rough, smooth],
          items: [
            { text: bi('Tree bark', 'पेड़ की छाल'), bin: 0 },
            { text: bi('A rock with cracks', 'दरारों वाली चट्टान'), bin: 0 },
            { text: bi('Dry soil', 'सूखी मिट्टी'), bin: 0 },
            { text: bi('A river pebble', 'नदी का कंकड़'), bin: 1 },
            { text: bi('A banana leaf', 'केले का पत्ता'), bin: 1 },
            { text: bi('A glass bottle', 'काँच की बोतल'), bin: 1 },
          ],
          why: bi('Cracks and ridges feel rough. Even, polished faces feel smooth.', 'दरारें और उभार खुरदरे लगते हैं। समतल, चमकदार सतहें चिकनी लगती हैं।'),
        },
        {
          prompt: bi('Soft or bumpy?', 'मुलायम या उभरी?'),
          bins: [soft, bumpy],
          items: [
            { text: bi('A feather', 'पंख'), bin: 0 },
            { text: bi('Cotton', 'रुई'), bin: 0 },
            { text: bi('A flower petal', 'फूल की पंखुड़ी'), bin: 0 },
            { text: bi('Jackfruit skin', 'कटहल का छिलका'), bin: 1 },
            { text: bi('A bitter gourd', 'करेला'), bin: 1 },
          ],
          why: bi('Soft things are gentle to touch. Bumpy things have little lumps.', 'मुलायम चीज़ें छूने में कोमल हैं। उभरी चीज़ों पर छोटे उभार होते हैं।'),
        },
        {
          prompt: bi('Is it a part of a tree?', 'क्या यह पेड़ का अंग है?'),
          bins: [bi('Part of a tree', 'पेड़ का अंग'), bi('Not a part', 'अंग नहीं')],
          items: [
            { text: TREE_PARTS[0], bin: 0 },
            { text: TREE_PARTS[2], bin: 0 },
            { text: TREE_PARTS[6], bin: 0 },
            { text: bi('Crayon', 'क्रेयॉन'), bin: 1 },
            { text: bi('Newspaper', 'अख़बार'), bin: 1 },
          ],
          why: bi('Roots, branches and thorns grow on trees. Crayons and newspapers do not.', 'जड़ें, शाखाएँ और काँटे पेड़ पर उगते हैं। क्रेयॉन और अख़बार नहीं।'),
        },
        {
          prompt: bi('Which technique needs it?', 'किस तकनीक में यह चाहिए?'),
          bins: [frottage, leafPrinting],
          items: [
            { text: bi('Crayon', 'क्रेयॉन'), bin: 0 },
            { text: bi('Paper on bark', 'छाल पर कागज़'), bin: 0 },
            { text: bi('Rubbing', 'रगड़ना'), bin: 0 },
            { text: bi('Paint paste', 'रंग का मिश्रण'), bin: 1 },
            { text: bi('Sponge', 'स्पंज'), bin: 1 },
            { text: bi('Pressing hard', 'ज़ोर से दबाना'), bin: 1 },
          ],
          why: bi('Frottage rubs a crayon. Leaf printing presses a painted leaf.', 'फ्रोटाज में क्रेयॉन घिसते हैं। छाप में रंग लगा पत्ता दबाते हैं।'),
        },
        {
          prompt: bi('What do trees give us?', 'पेड़ हमें क्या देते हैं?'),
          bins: [bi('Trees give it', 'पेड़ देते हैं'), bi('Trees do not', 'पेड़ नहीं देते')],
          items: [
            { text: bi('Air to breathe', 'साँस लेने की हवा'), bin: 0 },
            { text: bi('Fruits', 'फल'), bin: 0 },
            { text: bi('Shade', 'छाया'), bin: 0 },
            { text: bi('Plastic', 'प्लास्टिक'), bin: 1 },
            { text: bi('Glass', 'काँच'), bin: 1 },
          ],
          why: bi('Trees give oxygen, fruits and shade. Plastic and glass are made in factories.', 'पेड़ ऑक्सीजन, फल और छाया देते हैं। प्लास्टिक और काँच कारखाने में बनते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch2-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Rubbing a crayon over a textured surface is called ___.', 'उभरी सतह पर क्रेयॉन घिसने को ___ कहते हैं।'),
          options: [collage, frottage, leafPrinting],
          answer: 1,
          why: bi('Frottage captures a texture by rubbing.', 'फ्रोटाज रगड़कर बनावट उभारता है।'),
        },
        {
          sentence: bi('Pasting pieces of paper or leaves on a surface makes a ___.', 'सतह पर कागज़ या पत्तों के टुकड़े चिपकाने से ___ बनता है।'),
          options: [collage, frottage],
          answer: 0,
          why: bi('A collage is made by pasting.', 'कोलाज चिपकाकर बनता है।'),
        },
        {
          sentence: bi('A tree that grants wishes is called a ___.', 'इच्छा पूरी करने वाले पेड़ को ___ कहते हैं।'),
          options: [bi('Kalpavriksha', 'कल्पवृक्ष'), bi('banyan', 'बरगद'), bi('cactus', 'नागफनी')],
          answer: 0,
          why: bi('Old books tell of the Kalpavriksha.', 'पुराने ग्रंथों में कल्पवृक्ष का वर्णन है।'),
        },
        {
          sentence: bi('For leaf printing, mix paint and water into a creamy ___.', 'पत्तों की छाप के लिए रंग और पानी का गाढ़ा ___ बनाओ।'),
          options: [bi('juice', 'रस'), bi('paste', 'मिश्रण'), bi('powder', 'चूर्ण')],
          answer: 1,
          why: bi('A thick paste sticks to the leaf and makes a clear print.', 'गाढ़ा मिश्रण पत्ते पर चिपकता है और साफ़ छाप बनाता है।'),
        },
        {
          sentence: bi('A feather feels ___.', 'पंख ___ लगता है।'),
          options: [rough, bumpy, soft],
          answer: 2,
          why: bi('A feather is light and soft to touch.', 'पंख हल्का और छूने में मुलायम होता है।'),
        },
      ],
    },
  ],
};
