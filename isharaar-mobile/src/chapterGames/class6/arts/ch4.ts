/**
 * Chapter games for Class 6 Arts, chapter 4: Paper Crafts (कागज के शिल्प).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch4-`.
 * Test: __tests__/chapterGames/class6/arts/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { slideRounds } from '@/chapterGames/class6/arts/ch1-5-helpers';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { crane } from '@/lineart/gen/arts/ch1-5-kit';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 4,
  topicId: 'class6.arts.4',
  games: [
    {
      id: 'arts-ch4-paper-quiz',
      kind: 'quiz',
      title: bi('Paper crafts quiz', 'कागज शिल्प प्रश्नोत्तरी'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is paper folding called?', 'कागज मोड़ने की कला को क्या कहते हैं?'),
          options: [bi('Origami', 'ओरिगामी'), bi('Sanjhi', 'सांझी'), bi('Weaving', 'बुनाई')],
          answer: 0,
          why: bi('Origami began in Japan.', 'ओरिगामी जापान में शुरू हुई।'),
          scene: picture(d => {
            glyph(d, crane, { at: [160, 115], size: 55 });
          }),
        },
        {
          question: bi('Which bird is a symbol of peace in this story?', 'इस कहानी में शांति का प्रतीक कौन-सा पक्षी है?'),
          options: [bi('The crane (saras)', 'सारस'), bi('The hen', 'मुर्गी'), bi('The crow', 'कौआ')],
          answer: 0,
          why: bi('Paper cranes became a symbol of peace.', 'कागज के सारस शांति के प्रतीक बन गए।'),
        },
        {
          question: bi('How many cranes did Sadako make?', 'सदाको ने कितने सारस बनाए?'),
          options: [bi('644', '644'), bi('1000', '1000'), bi('11', '11')],
          answer: 0,
          why: bi('She made 644 of the 1000 she hoped for.', 'उसने चाहे गए 1000 में से 644 बनाए।'),
        },
        {
          question: bi('Where is Sanjhi a traditional art?', 'सांझी कहाँ की पारंपरिक कला है?'),
          options: [bi('Mathura', 'मथुरा'), bi('Kutch', 'कच्छ'), bi('Delhi', 'दिल्ली')],
          answer: 0,
          why: bi('Sanjhi is from Mathura, Uttar Pradesh.', 'सांझी उत्तर प्रदेश के मथुरा की कला है।'),
        },
        {
          question: bi('What was Sanjhi first used for?', 'सांझी का आरंभ में किसलिए उपयोग होता था?'),
          options: [bi('Stencils for rangoli', 'रंगोली के साँचे'), bi('Weaving mats', 'चटाई बुनना'), bi('Folding cranes', 'सारस मोड़ना')],
          answer: 0,
          why: bi('It was used as moulds for rangoli.', 'यह रंगोली के साँचों के रूप में उपयोग होती थी।'),
        },
        {
          question: bi('What is the crossing of threads in cloth called?', 'वस्त्र में आड़े-तिरछे धागों को क्या कहते हैं?'),
          options: [bi('Tana-bana (warp and weft)', 'ताना-बाना'), bi('Origami', 'ओरिगामी'), bi('Bunting', 'ध्वज पताका')],
          answer: 0,
          why: bi('Threads cross to make cloth.', 'धागे एक-दूसरे को काटकर वस्त्र बनाते हैं।'),
        },
      ],
    },
    {
      id: 'arts-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: paper crafts', 'सही या गलत: कागज शिल्प'),
      rounds: [
        { statement: bi('Origami began in Japan.', 'ओरिगामी की उत्पत्ति जापान में हुई।'), isTrue: true, why: bi('The book says it began in Japan.', 'पुस्तक के अनुसार यह जापान में शुरू हुई।') },
        { statement: bi('Sadako made 1000 cranes.', 'सदाको ने 1000 सारस बनाए।'), isTrue: false, why: bi('She made 644.', 'उसने 644 सारस बनाए।') },
        { statement: bi('Bunting hangs on threads at festivals.', 'त्योहारों पर धागों पर पताका लटकाई जाती है।'), isTrue: true, why: bi('Bunting is a festival decoration.', 'ध्वज पताका त्योहार की सजावट है।') },
        { statement: bi('Weaving uses strips that cross over and under.', 'बुनाई में पट्टियाँ एक-दूसरे के ऊपर-नीचे जाती हैं।'), isTrue: true, why: bi('Over one, under one.', 'एक के ऊपर, एक के नीचे।') },
        { statement: bi('Use scissors without any care.', 'कैंची का बिना ध्यान दिए उपयोग करो।'), isTrue: false, why: bi('Always take safety care with scissors.', 'कैंची के साथ सुरक्षा का ध्यान अवश्य रखो।') },
        { statement: bi('The paper crane is a symbol of peace.', 'कागज का सारस शांति का प्रतीक है।'), isTrue: true, why: bi('People send cranes to the Peace Memorial.', 'लोग शांति स्मारक पर सारस भेजते हैं।') },
      ],
    },
    {
      id: 'arts-ch4-match',
      kind: 'match',
      title: bi('Match the craft', 'शिल्प और अर्थ मिलाओ'),
      rounds: slideRounds(
        [
          { left: bi('Origami', 'ओरिगामी'), right: bi('Folding paper', 'कागज मोड़ना') },
          { left: bi('Sanjhi', 'सांझी'), right: bi('Cutting paper stencils', 'कागज के साँचे काटना') },
          { left: bi('Weaving', 'बुनाई'), right: bi('Strips over and under', 'पट्टियाँ ऊपर-नीचे') },
          { left: bi('Bunting', 'ध्वज पताका'), right: bi('Decoration on threads', 'धागे पर सजावट') },
          { left: bi('Crane', 'सारस'), right: bi('Symbol of peace', 'शांति का प्रतीक') },
          { left: bi('Tana-bana', 'ताना-बाना'), right: bi('Crossing threads', 'आड़े-तिरछे धागे') },
          { left: bi('Scissors', 'कैंची'), right: bi('Use with care', 'सावधानी से उपयोग') },
        ],
        5,
        3,
        bi('These are from the chapter.', 'ये अध्याय से हैं।'),
      ),
    },
    {
      id: 'arts-ch4-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the weaving steps.', 'बुनाई के चरण क्रम में लगाओ।'),
          items: [bi('Place strips upright', 'पट्टियाँ सीधी रखो'), bi('Pass a strip over and under', 'आड़ी पट्टी ऊपर-नीचे निकालो'), bi('Start the next strip the opposite way', 'अगली पट्टी उलटे क्रम से शुरू करो'), bi('The mat is ready', 'चटाई तैयार')],
          why: bi('Upright strips first, then weave.', 'पहले सीधी पट्टियाँ, फिर बुनाई।'),
        },
        {
          prompt: bi('Order the Sanjhi steps.', 'सांझी के चरण क्रम में लगाओ।'),
          items: [bi('Fold the paper', 'कागज मोड़ो'), bi('Cut shapes carefully', 'आकार सावधानी से काटो'), bi('Open the paper', 'कागज खोलो'), bi('See the pattern', 'समानाकृति देखो')],
          why: bi('Fold, cut, open, look.', 'मोड़ो, काटो, खोलो, देखो।'),
        },
        {
          prompt: bi('Order Sadako\'s story.', 'सदाको की कहानी क्रम में लगाओ।'),
          items: [bi('She was ill', 'वह बीमार थी'), bi('She started folding cranes', 'उसने सारस बनाना शुरू किया'), bi('She made 644', 'उसने 644 बनाए'), bi('Cranes became a peace symbol', 'सारस शांति के प्रतीक बने')],
          why: bi('This is the order of the story.', 'यह कहानी का क्रम है।'),
        },
        {
          prompt: bi('Order the bunting steps.', 'ध्वज पताका के चरण क्रम में लगाओ।'),
          items: [bi('Cut flags from paper', 'कागज से झंडियाँ काटो'), bi('Cut patterns in them', 'उनमें आकार काटो'), bi('Hang them on a thread', 'धागे पर लटकाओ')],
          why: bi('Make the flags, decorate, then hang.', 'झंडियाँ बनाओ, सजाओ, फिर लटकाओ।'),
        },
        {
          prompt: bi('Order the crafts by the number of steps shown: fold, cut, weave.', 'क्रम से लगाओ: मोड़ना, काटना, बुनना (पुस्तक का क्रम)।'),
          items: [bi('Folding', 'मोड़ना'), bi('Cutting', 'काटना'), bi('Weaving', 'बुनना')],
          why: bi('The book gives activities 1, 2 and 3 in this order.', 'पुस्तक में गतिविधि 1, 2 और 3 इसी क्रम में हैं।'),
        },
      ],
    },
    {
      id: 'arts-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('Paper folding is called ___.', 'कागज मोड़ने की कला ___ कहलाती है।'), options: [bi('origami', 'ओरिगामी'), bi('sanjhi', 'सांझी')], answer: 0, why: bi('Origami is paper folding.', 'ओरिगामी कागज मोड़ना है।') },
        { sentence: bi('Sadako was ___ years old.', 'सदाको ___ साल की थी।'), options: [bi('11', '11'), bi('21', '21'), bi('6', '6')], answer: 0, why: bi('She was 11.', 'वह 11 साल की थी।') },
        { sentence: bi('The paper crane is a symbol of ___.', 'कागज का सारस ___ का प्रतीक है।'), options: [bi('peace', 'शांति'), bi('war', 'युद्ध')], answer: 0, why: bi('Cranes stand for peace.', 'सारस शांति के प्रतीक हैं।') },
        { sentence: bi('A mat is made by ___ paper strips.', 'चटाई कागज की पट्टियों की ___ से बनती है।'), options: [bi('weaving', 'बुनाई'), bi('painting', 'रंगाई')], answer: 0, why: bi('Strips go over and under.', 'पट्टियाँ ऊपर-नीचे जाती हैं।') },
        { sentence: bi('Sanjhi is a tradition of ___.', 'सांझी ___ की परंपरा है।'), options: [bi('Mathura', 'मथुरा'), bi('Chennai', 'चेन्नई')], answer: 0, why: bi('It is from Mathura.', 'यह मथुरा की है।') },
      ],
    },
    {
      id: 'arts-ch4-look-quiz',
      kind: 'quiz',
      title: bi('Look and choose', 'देखो और चुनो'),
      rounds: [
        {
          question: bi('What tool is this?', 'यह कौन-सा उपकरण है?'),
          options: [bi('Scissors', 'कैंची'), bi('Ruler', 'फुटा')],
          answer: 0,
          why: bi('Scissors cut paper. Use with care.', 'कैंची कागज काटती है। सावधानी रखो।'),
          scene: picture(d => {
            thing(d, 'scissors', { at: [160, 115], size: 50 });
          }),
        },
        {
          question: bi('What is shown?', 'यह क्या है?'),
          options: [bi('A paper crane', 'कागज का सारस'), bi('A paper boat', 'कागज की नाव')],
          answer: 0,
          why: bi('A crane has a neck, wings and a tail.', 'सारस की गर्दन, पंख और पूँछ होती है।'),
          scene: picture(d => {
            glyph(d, crane, { at: [160, 115], size: 55 });
          }),
        },
        {
          question: bi('This paper is...', 'यह कागज है...'),
          options: [bi('Paper', 'कागज'), bi('A drum', 'ढोल')],
          answer: 0,
          why: bi('Paper is the magic material of this chapter.', 'कागज इस अध्याय की जादुई सामग्री है।'),
          scene: picture(d => {
            thing(d, 'paper', { at: [160, 115], size: 50 });
          }),
        },
        {
          question: bi('How many strips are upright?', 'कितनी पट्टियाँ सीधी हैं?'),
          options: [bi('5', '5'), bi('3', '3'), bi('8', '8')],
          answer: 0,
          why: bi('Count the strips: there are 5.', 'पट्टियाँ गिनो: 5 हैं।'),
          scene: picture(d => {
            for (let i = 0; i < 5; i++) d.rect([90 + i * 30, 50], [112 + i * 30, 170], { stroke: 3, at: i * 0.3 });
          }),
        },
        {
          question: bi('What does the dashed line show?', 'बिंदुओं वाली रेखा क्या दिखाती है?'),
          options: [bi('Where to fold', 'कहाँ मोड़ना है'), bi('Where to paint', 'कहाँ रंगना है')],
          answer: 0,
          why: bi('A dashed line is a fold line.', 'बिंदुओं वाली रेखा तह की रेखा है।'),
          scene: picture(d => {
            d.rect([100, 60], [220, 180], { stroke: 3 });
            d.line([100, 60], [220, 180], { dash: true, role: 'accent', stroke: 3, at: 0.5 });
          }),
        },
      ],
    },
  ],
};
