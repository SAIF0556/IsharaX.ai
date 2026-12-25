/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 8: How Things are Made (वस्तुओं का निर्माण).
 * Book: Our Wondrous World, deev108.pdf / dhev108.pdf. Game ids start with `c4-evs-ch8-`.
 * Test: __tests__/chapterGames/class4/evs/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { braille, cardboardBox, greetingCard, paperCup, paperPot, soakingBowl, talapatra, tissueBox } from '@/lineart/gen/class4/evs/kit';
import { FIVE_RS } from '@/lineart/lessons/class4/evs/ch8';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 8,
  topicId: 'class4.world.8',
  games: [
    {
      id: 'c4-evs-ch8-quiz',
      kind: 'quiz',
      title: bi('How things are made quiz', 'वस्तुओं का निर्माण: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This pot looks like paper but feels rough. What is it made from?', 'यह पात्र कागज़ जैसा दिखता है पर खुरदरा है। यह किससे बना है?'),
          options: [bi('Recycled paper', 'पुनर्चक्रित कागज़'), bi('Glass', 'काँच'), bi('Iron', 'लोहा')],
          answer: 0,
          why: bi('Recycled paper feels rough, unlike a drawing book.', 'पुनर्चक्रित कागज़ कला पुस्तिका की तरह चिकना नहीं, खुरदरा होता है।'),
          scene: picture(d => {
            glyph(d, paperPot, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Paper bits soak with these seeds overnight. Which seeds?', 'कागज़ के टुकड़े इन बीजों के साथ रातभर भीगते हैं। कौन-से बीज?'),
          options: [bi('Methi', 'मेथी'), bi('Mango', 'आम'), bi('Peanut', 'मूँगफली')],
          answer: 0,
          why: bi('Methi (fenugreek) seeds bind the pulp.', 'मेथी के बीज लुगदी को जोड़कर रखते हैं।'),
          scene: picture(d => {
            glyph(d, soakingBowl, { at: [160, 130], size: 70 });
          }),
        },
        {
          question: bi('Pihu made this for Maa from recycled paper. What is it?', 'पीहू ने यह पुनर्चक्रित कागज़ से माँ के लिए बनाया। यह क्या है?'),
          options: [bi('A greeting card', 'अभिनंदन पत्र'), bi('A kite', 'पतंग'), bi('A boat', 'नाव')],
          answer: 0,
          why: bi('Maa called it a special gift.', 'माँ ने इसे विशेष उपहार कहा।'),
          scene: picture(d => {
            glyph(d, greetingCard, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Long ago in India, people wrote on these palm leaves. What were they called?', 'पहले भारत में लोग इन ताड़ के पत्तों पर लिखते थे। इन्हें क्या कहते थे?'),
          options: [bi('Talapatra', 'ताड़पत्र'), bi('Cardboard', 'गत्ता'), bi('Napkins', 'नैपकिन')],
          answer: 0,
          why: bi('People also used cloth, leaves and wooden boards.', 'लोग कपड़े, पत्ते और लकड़ी के तख़्ते भी उपयोग करते थे।'),
          scene: picture(d => {
            glyph(d, talapatra, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('Which paper is thin, soft and soaks up water?', 'कौन-सा कागज़ पतला, मुलायम है और पानी सोखता है?'),
          options: [bi('Tissue paper', 'टिश्यू पेपर'), bi('Cardboard', 'गत्ता'), bi('Chart paper', 'चार्ट पेपर')],
          answer: 0,
          why: bi('That is why we clean with tissue paper.', 'इसीलिए टिश्यू पेपर से सफ़ाई करते हैं।'),
          scene: picture(d => {
            glyph(d, tissueBox, { at: [100, 120], size: 50 });
            glyph(d, cardboardBox, { at: [230, 120], size: 50 });
          }),
        },
        {
          question: bi('People who cannot see read this paper by touch. What is it?', 'जो देख नहीं सकते, वे इस कागज़ को छूकर पढ़ते हैं। यह क्या है?'),
          options: [bi('Braille paper', 'ब्रेल पेपर'), bi('Newspaper', 'अख़बार'), bi('Tissue paper', 'टिश्यू पेपर')],
          answer: 0,
          why: bi('Patterns of tiny bumps stand for letters, numbers and marks.', 'छोटे उभारों के पैटर्न अक्षर, संख्याएँ और चिह्न बताते हैं।'),
          scene: picture(d => {
            glyph(d, braille, { at: [160, 120], size: 90 });
          }),
        },
        {
          question: bi('Saying no to this single-use cup is which R?', 'एक बार उपयोग वाले इस कप को ना कहना कौन-सा R है?'),
          options: [bi(FIVE_RS[0].r.en, FIVE_RS[0].r.hi), bi(FIVE_RS[4].r.en, FIVE_RS[4].r.hi), bi(FIVE_RS[2].r.en, FIVE_RS[2].r.hi)],
          answer: 0,
          why: bi('Refuse means saying no to things that make waste.', 'अस्वीकार करने का अर्थ है कचरा बनाने वाली चीज़ों को ना कहना।'),
          scene: picture(d => {
            ground(d);
            glyph(d, paperCup, { at: [160, 140], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c4-evs-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      rounds: [
        {
          statement: bi('Drawing books and newspapers are made from trees.', 'कला पुस्तिका और अख़बार पेड़ों से बनते हैं।'),
          isTrue: true,
          why: bi('Paper napkins and chart paper are too.', 'कागज़ के नैपकिन और चार्ट पेपर भी।'),
        },
        {
          statement: bi('Recycling paper can help save trees.', 'कागज़ के पुनर्चक्रण से पेड़ बच सकते हैं।'),
          isTrue: true,
          why: bi('Pihu read this in the newspaper.', 'पीहू ने यह अख़बार में पढ़ा।'),
        },
        {
          statement: bi('Making paper needs very little water.', 'कागज़ बनाने में बहुत कम पानी लगता है।'),
          isTrue: false,
          why: bi('Paper uses up trees, plenty of water and much energy.', 'इसमें बहुत पेड़, बहुत पानी और बहुत ऊर्जा लगती है।'),
        },
        {
          statement: bi('Natural dyes come from parts of plants.', 'प्राकृतिक रंग पौधों के भागों से बनते हैं।'),
          isTrue: true,
          why: bi('Leaf, flower, root, seed and stem can all give colour.', 'पत्ती, फूल, जड़, बीज और तना सब रंग दे सकते हैं।'),
        },
        {
          statement: bi('Cardboard is thin and soft.', 'गत्ता पतला और मुलायम होता है।'),
          isTrue: false,
          why: bi('Cardboard is thick and hard; tissue is thin and soft.', 'गत्ता मोटा और सख़्त है; टिश्यू पतला और मुलायम।'),
        },
        {
          statement: bi('Paper can be made from banana fibre.', 'केले के रेशे से कागज़ बन सकता है।'),
          isTrue: true,
          why: bi('Such choices save trees.', 'ऐसे विकल्प पेड़ बचाते हैं।'),
        },
        {
          statement: bi('Using a gift bag again is Recycle.', 'उपहार का थैला फिर से काम में लेना पुनर्चक्रण है।'),
          isTrue: false,
          why: bi('Using it again as it is, is Reuse.', 'उसे वैसे ही फिर से काम में लेना पुनः उपयोग है।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each R with its example.', 'हर R को उसके उदाहरण से मिलाओ।'),
          pairs: FIVE_RS.slice(0, 4).map(f => ({ left: f.r, right: f.example })),
        },
        {
          prompt: bi('Match each paper with its use.', 'हर कागज़ को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Tissue paper', 'टिश्यू पेपर'), right: bi('Cleaning', 'सफ़ाई') },
            { left: bi('Cardboard', 'गत्ता'), right: bi('Boxes', 'डिब्बे') },
            { left: bi('Braille paper', 'ब्रेल पेपर'), right: bi('Reading by touch', 'छूकर पढ़ना') },
            { left: bi('Newspaper', 'अख़बार'), right: bi('News to read', 'समाचार पढ़ना') },
          ],
        },
        {
          prompt: bi('Match each step of recycled paper with what you use.', 'पुनर्चक्रित कागज़ के हर चरण को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: bi('Soak', 'भिगोना'), right: bi('Water and methi seeds', 'पानी और मेथी के बीज') },
            { left: bi('Mash', 'पीसना'), right: bi('Grinder or hands', 'ग्राइंडर या हाथ') },
            { left: bi('Roll out', 'बेलना'), right: bi('A flat base', 'समतल जगह') },
          ],
        },
        {
          prompt: bi('Match each R with what it means.', 'हर R को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Refuse', 'अस्वीकार करना'), right: bi('Say no', 'ना कहना') },
            { left: bi('Reduce', 'कम करना'), right: bi('Use with care', 'ध्यान से उपयोग') },
            { left: bi('Reuse', 'पुनः उपयोग'), right: bi('Use many times', 'कई बार उपयोग') },
            { left: bi('Recycle', 'पुनर्चक्रण'), right: bi('Make into something new', 'कुछ नया बनाना') },
          ],
        },
        {
          prompt: bi('Match what people wrote on before paper.', 'कागज़ से पहले लोग किस पर लिखते थे, मिलाओ।'),
          pairs: [
            { left: bi('In India', 'भारत में'), right: bi('Palm leaves', 'ताड़ के पत्ते') },
            { left: bi('From trees', 'पेड़ों से'), right: bi('Wooden boards', 'लकड़ी के तख़्ते') },
            { left: bi('Woven', 'बुना हुआ'), right: bi('Cloth', 'कपड़ा') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch8-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Make recycled paper: put the steps in order.', 'पुनर्चक्रित कागज़ बनाओ: चरण क्रम में लगाओ।'),
          items: [bi('Collect newspaper and methi', 'अख़बार और मेथी लो'), bi('Tear and soak overnight', 'फाड़कर रातभर भिगोओ'), bi('Mash into pulp', 'पीसकर लुगदी बनाओ'), bi('Roll into thin sheets', 'पतली परतें बेलो'), bi('Leave to dry', 'सूखने दो')],
        },
        {
          prompt: bi('From tree to book: put it in order.', 'पेड़ से किताब तक: क्रम में लगाओ।'),
          items: [bi('Trees are cut', 'पेड़ काटे जाते हैं'), bi('Wood becomes pulp', 'लकड़ी की लुगदी बनती है'), bi('Pulp is made into paper', 'लुगदी से कागज़ बनता है'), bi('Paper is made into books', 'कागज़ से किताबें बनती हैं')],
        },
        {
          prompt: bi("Pihu's Sunday: put it in order.", 'पीहू का रविवार: क्रम में लगाओ।'),
          items: [bi('She sees trees in the newspaper', 'अख़बार में पेड़ देखती है'), bi('Maa explains paper comes from trees', 'माँ बताती हैं कागज़ पेड़ों से बनता है'), bi('They make recycled paper', 'वे पुनर्चक्रित कागज़ बनाते हैं'), bi('Pihu gives Maa a card', 'पीहू माँ को कार्ड देती है')],
        },
        {
          prompt: bi('Colour your paper fairly: put the steps in order.', 'कागज़ को बराबरी से रंगो: चरण क्रम में लगाओ।'),
          items: [bi('Cut same-size pieces', 'एक जैसे टुकड़े काटो'), bi('Take the same amount of each colour', 'हर रंग बराबर मात्रा में लो'), bi('Colour each piece', 'हर टुकड़ा रंगो'), bi('Compare bright and dull', 'चमकीला और फीका तुलना करो')],
        },
        {
          prompt: bi('The 5Rs: put them in the order the book gives.', '5R: पुस्तक के क्रम में लगाओ।'),
          items: FIVE_RS.slice(0, 5).map(f => bi(f.r.en, f.r.hi)),
        },
      ],
    },
    {
      id: 'c4-evs-ch8-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is it made from trees?', 'क्या यह पेड़ों से बनता है?'),
          bins: [bi('From trees', 'पेड़ों से'), bi('Not paper', 'कागज़ नहीं')],
          items: [
            { text: bi('Drawing book', 'कला पुस्तिका'), bin: 0 },
            { text: bi('Newspaper', 'अख़बार'), bin: 0 },
            { text: bi('Paper napkin', 'कागज़ का नैपकिन'), bin: 0 },
            { text: bi('Chart paper', 'चार्ट पेपर'), bin: 0 },
            { text: bi('Steel spoon', 'स्टील का चम्मच'), bin: 1 },
            { text: bi('Glass bottle', 'काँच की बोतल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which R is it?', 'यह कौन-सा R है?'),
          bins: [bi('Refuse', 'अस्वीकार करना'), bi('Reuse', 'पुनः उपयोग'), bi('Repurpose', 'पुनः प्रयोजन')],
          items: [
            { text: bi('No plastic straw', 'प्लास्टिक स्ट्रॉ नहीं'), bin: 0 },
            { text: bi('No paper cups', 'कागज़ के कप नहीं'), bin: 0 },
            { text: bi('Cloth bags again', 'कपड़े के थैले फिर से'), bin: 1 },
            { text: bi('Old books to juniors', 'पुरानी किताबें छोटों को'), bin: 1 },
            { text: bi('Bottle into a vase', 'बोतल से फूलदान'), bin: 2 },
            { text: bi('Newspaper toys', 'अख़बार के खिलौने'), bin: 2 },
          ],
        },
        {
          prompt: bi('Thin and soft, or thick and hard?', 'पतला-मुलायम या मोटा-सख़्त?'),
          bins: [bi('Thin and soft', 'पतला और मुलायम'), bi('Thick and hard', 'मोटा और सख़्त')],
          items: [
            { text: bi('Tissue paper', 'टिश्यू पेपर'), bin: 0 },
            { text: bi('Paper napkin', 'कागज़ का नैपकिन'), bin: 0 },
            { text: bi('Cardboard', 'गत्ता'), bin: 1 },
            { text: bi('Cardboard box', 'गत्ते का डिब्बा'), bin: 1 },
            { text: bi('Wooden board', 'लकड़ी का तख़्ता'), bin: 1 },
          ],
        },
        {
          prompt: bi('Natural dye or not?', 'प्राकृतिक रंग है या नहीं?'),
          bins: [bi('Natural', 'प्राकृतिक'), bi('Not a dye', 'रंग नहीं')],
          items: [
            { text: bi('Turmeric', 'हल्दी'), bin: 0 },
            { text: bi('Spinach', 'पालक'), bin: 0 },
            { text: bi('Beetroot', 'चुकंदर'), bin: 0 },
            { text: bi('Henna', 'मेंहदी'), bin: 0 },
            { text: bi('Water', 'पानी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it save paper or waste it?', 'यह कागज़ बचाता है या बर्बाद करता है?'),
          bins: [bi('Saves paper', 'कागज़ बचाता है'), bi('Wastes paper', 'कागज़ बर्बाद करता है')],
          items: [
            { text: bi('Write on both sides', 'दोनों ओर लिखना'), bin: 0 },
            { text: bi('Use blank pages', 'खाली पन्ने काम में लेना'), bin: 0 },
            { text: bi('Make recycled paper', 'पुनर्चक्रित कागज़ बनाना'), bin: 0 },
            { text: bi('Tear clean pages', 'साफ़ पन्ने फाड़ना'), bin: 1 },
            { text: bi('Paper cups each day', 'रोज़ कागज़ के कप'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('Paper is made from ___.', 'कागज़ ___ से बनता है।'),
          options: [bi('trees', 'पेड़ों'), bi('stones', 'पत्थरों'), bi('plastic', 'प्लास्टिक')],
          answer: 0,
          why: bi('So recycling paper saves trees.', 'इसलिए कागज़ का पुनर्चक्रण पेड़ बचाता है।'),
        },
        {
          sentence: bi('Methi seeds work as a ___ material in paper pulp.', 'कागज़ की लुगदी में मेथी के बीज ___ सामग्री का काम करते हैं।'),
          options: [bi('binding', 'बंधनकारी'), bi('colouring', 'रंगने वाली'), bi('cooling', 'ठंडा करने वाली')],
          answer: 0,
          why: bi('They help hold the pulp together.', 'ये लुगदी को जोड़कर रखते हैं।'),
        },
        {
          sentence: bi('Book paper is made from ___ pulp.', 'किताब का कागज़ ___ की लुगदी से बनता है।'),
          options: [bi('wood', 'लकड़ी'), bi('rice', 'चावल'), bi('sand', 'रेत')],
          answer: 0,
          why: bi('Many trees are cut for it.', 'इसके लिए बहुत पेड़ काटे जाते हैं।'),
        },
        {
          sentence: bi('Turmeric gave the paper a dull ___ colour.', 'हल्दी से कागज़ पर फीका ___ रंग आया।'),
          options: [bi('yellow', 'पीला'), bi('blue', 'नीला'), bi('black', 'काला')],
          answer: 0,
          why: bi('This is the one result the book prints.', 'पुस्तक में यही एक परिणाम छपा है।'),
        },
        {
          sentence: bi('Braille helps people who cannot see to read by ___.', 'ब्रेल उन लोगों को, जो देख नहीं सकते, ___ से पढ़ने में मदद करता है।'),
          options: [bi('touch', 'छूने'), bi('smell', 'सूँघने'), bi('taste', 'चखने')],
          answer: 0,
          why: bi('They feel patterns of tiny bumps.', 'वे छोटे उभारों के पैटर्न महसूस करते हैं।'),
        },
        {
          sentence: bi('Turning old newspaper into handmade paper is ___.', 'पुराने अख़बार से हाथ का बना कागज़ बनाना ___ है।'),
          options: [bi('recycling', 'पुनर्चक्रण'), bi('refusing', 'अस्वीकार करना'), bi('wasting', 'बर्बादी')],
          answer: 0,
          why: bi('Recycle turns a thing into something new.', 'पुनर्चक्रण से कोई चीज़ कुछ नई बन जाती है।'),
        },
      ],
    },
  ],
};
