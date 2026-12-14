/**
 * Chapter games for Class 6 Arts, chapter 2: Changes in Typical Pictures (प्रारूपी चित्र में बदलाव).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch2-`.
 * Test: __tests__/chapterGames/class6/arts/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import { slideRounds } from '@/chapterGames/class6/arts/ch1-5-helpers';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 2,
  topicId: 'class6.arts.2',
  games: [
    {
      id: 'arts-ch2-colour-quiz',
      kind: 'quiz',
      title: bi('Natural colours quiz', 'प्राकृतिक रंग प्रश्नोत्तरी'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do you get when you mix a colour with white?', 'किसी रंग में सफेद मिलाने से क्या बनता है?'),
          options: [bi('A tint', 'टिंट'), bi('A shade', 'शेड'), bi('A binder', 'बंधक')],
          answer: 0,
          why: bi('Colour + white = tint.', 'रंग + सफेद = टिंट।'),
        },
        {
          question: bi('What do you get when you mix a colour with black?', 'किसी रंग में काला मिलाने से क्या बनता है?'),
          options: [bi('A shade', 'शेड'), bi('A tint', 'टिंट'), bi('A pigment', 'रंगद्रव्य')],
          answer: 0,
          why: bi('Colour + black = shade.', 'रंग + काला = शेड।'),
        },
        {
          question: bi('Which makes dal yellow at home?', 'घर में दाल को पीला क्या बनाता है?'),
          options: [bi('Turmeric (haldi)', 'हल्दी'), bi('Sugar', 'चीनी'), bi('Salt', 'नमक')],
          answer: 0,
          why: bi('Turmeric gives yellow.', 'हल्दी से पीला रंग मिलता है।'),
          scene: picture(d => {
            thing(d, 'bowl', { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('What does a binder do?', 'बंधक पदार्थ क्या करता है?'),
          options: [bi('Helps colour stick', 'रंग को चिपकाता है'), bi('Makes colour bigger', 'रंग को बड़ा करता है'), bi('Removes colour', 'रंग हटाता है')],
          answer: 0,
          why: bi('A binder helps colour stick to the surface.', 'बंधक रंग को सतह पर चिपकने में मदद करता है।'),
        },
        {
          question: bi('Which of these is a natural binder?', 'इनमें से कौन-सा प्राकृतिक बंधक है?'),
          options: [bi('Gum arabic', 'अरबी गोंद'), bi('Plastic', 'प्लास्टिक'), bi('Sand', 'रेत')],
          answer: 0,
          why: bi('Gum, oil, milk and egg are natural binders.', 'गोंद, तेल, दूध और अंडा प्राकृतिक बंधक हैं।'),
        },
        {
          question: bi('Where is the Bhimbetka art?', 'भीमबेटका का चित्र किस सतह पर है?'),
          options: [bi('On rock', 'चट्टान पर'), bi('On cloth', 'कपड़े पर'), bi('On palm leaf', 'ताड़ के पत्ते पर')],
          answer: 0,
          why: bi('Bhimbetka is a rock surface.', 'भीमबेटका चट्टान की सतह है।'),
          scene: picture(d => {
            thing(d, 'mountain', { at: [160, 160], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'arts-ch2-look-quiz',
      kind: 'quiz',
      title: bi('Look and choose', 'देखो और चुनो'),
      rounds: [
        {
          question: bi('The right box is a lighter green. It is a...', 'दाईं पेटी हल्का हरा है। यह है...'),
          options: [bi('Tint', 'टिंट'), bi('Shade', 'शेड')],
          answer: 0,
          why: bi('Lighter means white was added: a tint.', 'हल्का यानी सफेद मिला: टिंट।'),
          scene: picture(d => {
            d.rect([70, 80], [130, 140], { fill: 'primary', fillOpacity: 1, role: 'primary' });
            d.rect([190, 80], [250, 140], { fill: 'primary', fillOpacity: 0.25, role: 'primary', stroke: 3, at: 0.6 });
          }),
        },
        {
          question: bi('The right box is a darker green. It is a...', 'दाईं पेटी गहरा हरा है। यह है...'),
          options: [bi('Shade', 'शेड'), bi('Tint', 'टिंट')],
          answer: 0,
          why: bi('Darker means black was added: a shade.', 'गहरा यानी काला मिला: शेड।'),
          scene: picture(d => {
            d.rect([70, 80], [130, 140], { fill: 'primary', fillOpacity: 1, role: 'primary' });
            d.rect([190, 80], [250, 140], { fill: 'primary', fillOpacity: 1, role: 'primary', at: 0.6 });
            d.rect([190, 80], [250, 140], { fill: 'ink', fillOpacity: 0.5, stroke: 3, at: 0.8 });
          }),
        },
        {
          question: bi('Which thing gives a flower colour?', 'फूल से क्या मिलता है?'),
          options: [bi('Colour for painting', 'चित्र बनाने का रंग'), bi('A binder', 'बंधक')],
          answer: 0,
          why: bi('Flowers can be ground to make colour.', 'फूलों को पीसकर रंग बनाया जा सकता है।'),
          scene: picture(d => {
            thing(d, 'flower', { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('What are the leaves used for in this activity?', 'इस गतिविधि में पत्तियों का क्या उपयोग है?'),
          options: [bi('To look at shapes, lines and colours', 'आकार, रेखाएँ और रंग देखना'), bi('To eat', 'खाना')],
          answer: 0,
          why: bi('We draw three different leaves and write their colours.', 'हम तीन अलग पत्तियाँ बनाते हैं और उनके रंग लिखते हैं।'),
          scene: picture(d => {
            thing(d, 'leaf', { at: [100, 120], size: 36 });
            thing(d, 'leaf', { at: [220, 120], size: 28, start: 0.6 });
          }),
        },
        {
          question: bi('What do we gather first to make a colour?', 'रंग बनाने के लिए सबसे पहले क्या इकट्ठा करते हैं?'),
          options: [bi('Raw material', 'कच्ची सामग्री'), bi('Paper cuts', 'कागज के टुकड़े')],
          answer: 0,
          why: bi('Step 1 is to collect raw material.', 'चरण 1 में कच्ची सामग्री इकट्ठा करते हैं।'),
          scene: picture(d => {
            thing(d, 'basket', { at: [160, 120], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'arts-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: colours and nature', 'सही या गलत: रंग और प्रकृति'),
      rounds: [
        { statement: bi('Colours can be made from soil and flowers.', 'मिट्टी और फूलों से रंग बनाए जा सकते हैं।'), isTrue: true, why: bi('Plants, soil, stones and minerals give colours.', 'पौधों, मिट्टी, पत्थर और खनिजों से रंग मिलते हैं।') },
        { statement: bi('Artists always used paper.', 'कलाकार हमेशा कागज का उपयोग करते थे।'), isTrue: false, why: bi('Before paper they used rocks, walls, palm leaves and cloth.', 'कागज से पहले वे चट्टान, दीवार, ताड़ के पत्ते और कपड़े का उपयोग करते थे।') },
        { statement: bi('A shade is made by adding black.', 'काला मिलाने से शेड बनता है।'), isTrue: true, why: bi('Colour + black = shade.', 'रंग + काला = शेड।') },
        { statement: bi('A tint is darker than the colour.', 'टिंट रंग से गहरा होता है।'), isTrue: false, why: bi('A tint is lighter because of white.', 'सफेद मिलाने से टिंट हल्का होता है।') },
        { statement: bi('After grinding, the colour is sieved.', 'पीसने के बाद रंग को छाना जाता है।'), isTrue: true, why: bi('Sieving removes impurities.', 'छानने से अशुद्धियाँ निकल जाती हैं।') },
        { statement: bi('Kolam is made with rice flour.', 'कोलम चावल के आटे से बनता है।'), isTrue: true, why: bi('Kolam uses rice flour and earth colours.', 'कोलम में चावल का आटा और भूमि के रंग होते हैं।') },
      ],
    },
    {
      id: 'arts-ch2-match',
      kind: 'match',
      title: bi('Match the surface', 'सतह और कला मिलाओ'),
      rounds: slideRounds(
        [
          { left: bi('Rock', 'चट्टान'), right: bi('Bhimbetka', 'भीमबेटका') },
          { left: bi('Cave wall', 'गुफा की दीवार'), right: bi('Ajanta', 'अजंता') },
          { left: bi('Floor', 'फर्श'), right: bi('Kolam', 'कोलम') },
          { left: bi('Cloth', 'वस्त्र'), right: bi('Kalamkari', 'कलमकारी') },
          { left: bi('Dry palm leaf', 'ताड़ का सूखा पत्ता'), right: bi('Natural colours', 'प्राकृतिक रंग') },
          { left: bi('Colour + white', 'रंग + सफेद'), right: bi('Tint', 'टिंट') },
          { left: bi('Colour + black', 'रंग + काला'), right: bi('Shade', 'शेड') },
        ],
        5,
        3,
        bi('These are from the chapter.', 'ये अध्याय से हैं।'),
      ),
    },
    {
      id: 'arts-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the word', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('Colour + white = ___.', 'रंग + सफेद = ___।'), options: [bi('tint', 'टिंट'), bi('shade', 'शेड')], answer: 0, why: bi('White makes a tint.', 'सफेद से टिंट बनता है।') },
        { sentence: bi('Colour + black = ___.', 'रंग + काला = ___।'), options: [bi('shade', 'शेड'), bi('tint', 'टिंट')], answer: 0, why: bi('Black makes a shade.', 'काले से शेड बनता है।') },
        { sentence: bi('Grind the material and ___ it.', 'सामग्री को पीसकर ___ लो।'), options: [bi('sieve', 'छान'), bi('burn', 'जला'), bi('freeze', 'जमा')], answer: 0, why: bi('Sieving removes impurities.', 'छानने से अशुद्धियाँ निकलती हैं।') },
        { sentence: bi('A ___ helps colour stick.', '___ रंग को चिपकाने में सहायता करता है।'), options: [bi('binder', 'बंधक पदार्थ'), bi('brush', 'ब्रश'), bi('paper', 'कागज')], answer: 0, why: bi('A binder makes colour stick.', 'बंधक पदार्थ रंग को चिपकाता है।') },
        { sentence: bi('The coloured powder is called ___.', 'रंगीन चूर्ण को ___ कहते हैं।'), options: [bi('pigment', 'रंगद्रव्य'), bi('binder', 'बंधक'), bi('canvas', 'कैनवास')], answer: 0, why: bi('Pigment is the colour material.', 'रंगद्रव्य रंग देने वाला पदार्थ है।') },
      ],
    },
  ],
};
