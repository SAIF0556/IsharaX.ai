/**
 * Chapter games for Class 6 Science, chapter 10: Living Creatures: Exploring their Characteristics (सजीव — विशेषताओं का अन्वेषण).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch10-`.
 * Test: __tests__/chapterGames/class6/science/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, thing } from '@/lineart/gen/figures';

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 10,
  topicId: 'class6.science.10',
  games: [
    {
      id: 'science-ch10-living-quiz',
      kind: 'quiz',
      title: bi('Living things quiz', 'सजीव प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which of these is living?', 'इनमें से कौन-सा सजीव है?'),
          options: [bi('Pigeon', 'कबूतर'), bi('Pencil', 'पेंसिल'), bi('Car', 'कार')],
          answer: 0,
          why: bi('A pigeon eats, grows, breathes and reproduces.', 'कबूतर भोजन करता है, बढ़ता है, श्वास लेता है और जनन करता है।'),
          scene: picture(d => {
            animal(d, 'bird', { at: [100, 150], scale: 0.9 });
            thing(d, 'pencil', { at: [220, 130], size: 24, start: 0.6 });
            ground(d);
          }),
        },
        {
          question: bi('Removing waste from the body is called…', 'शरीर से अपशिष्ट निकालना क्या कहलाता है?'),
          options: [bi('Excretion', 'उत्सर्जन'), bi('Respiration', 'श्वसन'), bi('Reproduction', 'जनन')],
          answer: 0,
          why: bi('Sweat and urine are wastes that leave the body.', 'पसीना और मूत्र शरीर से निकलने वाले अपशिष्ट हैं।'),
        },
        {
          question: bi('Touching a hot cup, you pull your hand back. The hot cup is a…', 'गरम प्याला छूकर तुम हाथ हटा लेते हो। गरम प्याला क्या है?'),
          options: [bi('Stimulus', 'उद्दीपन'), bi('Response', 'अनुक्रिया'), bi('Waste', 'अपशिष्ट')],
          answer: 0,
          why: bi('A stimulus makes a living thing respond.', 'उद्दीपन सजीव को अनुक्रिया के लिए प्रेरित करता है।'),
        },
        {
          question: bi('What do leaves use to let air in and out?', 'पत्तियाँ वायु के आने-जाने के लिए किसका उपयोग करती हैं?'),
          options: [bi('Stomata', 'रंध्र'), bi('Roots', 'जड़ें'), bi('Seeds', 'बीज')],
          answer: 0,
          why: bi('Stomata are tiny pores on a leaf.', 'रंध्र पत्ती पर छोटे-छोटे छिद्र हैं।'),
          scene: picture(d => {
            thing(d, 'leaf', { at: [160, 110], size: 50 });
          }),
        },
        {
          question: bi('Which stage does a mosquito larva become?', 'मच्छर का लार्वा किसमें बदलता है?'),
          options: [bi('Pupa', 'प्यूपा'), bi('Egg', 'अंडा'), bi('Adult', 'वयस्क')],
          answer: 0,
          why: bi('The order is egg, larva, pupa, adult.', 'क्रम है अंडा, लार्वा, प्यूपा, वयस्क।'),
        },
        {
          question: bi('The young of a frog that swims with a tail is a…', 'पूँछ से तैरने वाला मेंढक का बच्चा क्या कहलाता है?'),
          options: [bi('Tadpole', 'टैडपोल'), bi('Froglet', 'मंडूकक'), bi('Frogspawn', 'जलांडक')],
          answer: 0,
          why: bi('A tadpole uses its tail to swim.', 'टैडपोल पूँछ से तैरता है।'),
          scene: picture(d => {
            animal(d, 'frog', { at: [160, 150], scale: 1 });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'science-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: living things', 'सही या गलत: सजीव'),
      rounds: [
        { statement: bi('A car moves, so it is living.', 'कार चलती है, इसलिए वह सजीव है।'), isTrue: false, why: bi('A car cannot eat, grow or breathe.', 'कार न खाती है, न बढ़ती है, न श्वास लेती है।') },
        { statement: bi('Plants also show movement.', 'पौधे भी गति करते हैं।'), isTrue: true, why: bi('A flower opening is a movement.', 'फूल का खिलना गति है।') },
        { statement: bi('Non-living things reproduce.', 'निर्जीव जनन करते हैं।'), isTrue: false, why: bi('A pencil or a chair has no young ones.', 'पेंसिल या कुर्सी के बच्चे नहीं होते।') },
        { statement: bi('Plants breathe in and out through the stomata.', 'पौधे रंध्रों से वायु अंदर-बाहर करते हैं।'), isTrue: true, why: bi('Stomata are tiny pores on leaves.', 'रंध्र पत्तियों पर छोटे छिद्र हैं।') },
        { statement: bi('Bean seeds need light to sprout.', 'फली के बीजों को अंकुरण के लिए प्रकाश चाहिए।'), isTrue: false, why: bi('Seeds in the dark pot sprouted.', 'अँधेरे गमले के बीज अंकुरित हुए।') },
        { statement: bi('The root of a plant grows down.', 'पौधे की जड़ नीचे की ओर बढ़ती है।'), isTrue: true, why: bi('Even an upside-down plant’s root bends down.', 'उल्टे पौधे की जड़ भी मुड़कर नीचे बढ़ती है।') },
        { statement: bi('Kerosene on still water kills larvae.', 'स्थिर जल पर मिट्टी का तेल लार्वा को मार देता है।'), isTrue: true, why: bi('The oil layer keeps air away from them.', 'तेल की परत उन्हें वायु से अलग कर देती है।') },
        { statement: bi('An adult frog has a tail.', 'वयस्क मेंढक की पूँछ होती है।'), isTrue: false, why: bi('The tail is gone in the adult frog.', 'वयस्क मेंढक की पूँछ नहीं होती।') },
      ],
    },
    {
      id: 'science-ch10-sort-living',
      kind: 'sort',
      title: bi('Living or non-living?', 'सजीव या निर्जीव?'),
      rounds: [
        [['Pigeon', 'कबूतर', 0], ['Plant', 'पौधा', 0], ['Pencil', 'पेंसिल', 1], ['Book', 'पुस्तक', 1], ['Car', 'कार', 1]],
        [['Cat', 'बिल्ली', 0], ['Hen', 'मुर्गी', 0], ['Chair', 'कुर्सी', 1], ['Stone', 'पत्थर', 1]],
        [['Frog', 'मेंढक', 0], ['Mosquito', 'मच्छर', 0], ['Rose plant', 'गुलाब का पौधा', 0], ['Bucket', 'बाल्टी', 1], ['Cup', 'प्याला', 1]],
        [['Cow', 'गाय', 0], ['Climber', 'आरोही लता', 0], ['Table', 'मेज', 1], ['Bicycle', 'साइकिल', 1]],
        [['Snail', 'घोंघा', 0], ['Amla tree', 'आँवले का पेड़', 0], ['Shell on the path', 'रास्ते में पड़ा खोल', 1], ['Toy car', 'खिलौना कार', 1]],
      ].map(items => ({
        prompt: bi('Put each one in the right box.', 'हर एक को सही डिब्बे में रखो।'),
        bins: [bi('Living', 'सजीव'), bi('Non-living', 'निर्जीव')],
        items: items.map(([en, hi, bin]) => ({ text: bi(en as string, hi as string), bin: bin as number })),
        why: bi('Living things move, eat, grow, breathe and reproduce.', 'सजीव गति, भोजन, वृद्धि, श्वसन और जनन करते हैं।'),
      })),
    },
    {
      id: 'science-ch10-order-cycles',
      kind: 'order',
      title: bi('Life cycles in order', 'जीवन-चक्र क्रम में'),
      rounds: [
        {
          prompt: bi('Mosquito: put the stages in order.', 'मच्छर: अवस्थाओं को क्रम में लगाओ।'),
          items: [bi('Egg', 'अंडा'), bi('Larva', 'लार्वा'), bi('Pupa', 'प्यूपा'), bi('Adult', 'वयस्क')],
          why: bi('A mosquito has 4 stages.', 'मच्छर की 4 अवस्थाएँ होती हैं।'),
        },
        {
          prompt: bi('Frog: put the stages in order.', 'मेंढक: अवस्थाओं को क्रम में लगाओ।'),
          items: [bi('Frogspawn', 'जलांडक'), bi('Tadpole', 'टैडपोल'), bi('Tadpole with legs', 'पैरों वाला टैडपोल'), bi('Froglet', 'मंडूकक'), bi('Adult frog', 'वयस्क मेंढक')],
          why: bi('The tail is lost as the legs grow.', 'पैर बनने पर पूँछ घटती जाती है।'),
        },
        {
          prompt: bi('Bean plant: put the stages in order.', 'फली का पौधा: अवस्थाओं को क्रम में लगाओ।'),
          items: [bi('Seed', 'बीज'), bi('Sprouting', 'अंकुरण'), bi('Leaves appear', 'पत्तियाँ आती हैं'), bi('Flowers appear', 'फूल आते हैं'), bi('Fruits appear', 'फल आते हैं')],
          why: bi('Seed to plant to new seeds is the life cycle.', 'बीज से पौधा और नए बीज तक जीवन-चक्र है।'),
        },
        {
          prompt: bi('Silk moth: put the stages in order.', 'रेशम कीट: अवस्थाओं को क्रम में लगाओ।'),
          items: [bi('Egg', 'अंडा'), bi('Larva', 'लार्वा'), bi('Larva wraps thread', 'लार्वा धागा लपेटता है'), bi('Pupa', 'प्यूपा'), bi('Adult', 'वयस्क')],
          why: bi('The thread is used to make silk.', 'इस धागे से रेशम बनता है।'),
        },
        {
          prompt: bi('Frog: put these in order of time.', 'मेंढक: इन्हें समय के क्रम में लगाओ।'),
          items: [bi('Frogspawn (day 1)', 'जलांडक (दिन 1)'), bi('Tadpole (day 7–10)', 'टैडपोल (दिन 7–10)'), bi('Froglet (week 12)', 'मंडूकक (सप्ताह 12)'), bi('Frog (week 14)', 'मेंढक (सप्ताह 14)')],
          why: bi('A frog needs about 14 weeks.', 'मेंढक बनने में लगभग 14 सप्ताह लगते हैं।'),
        },
      ],
    },
    {
      id: 'science-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Excretion', 'उत्सर्जन'), right: bi('Removing waste', 'अपशिष्ट निकालना') },
            { left: bi('Reproduction', 'जनन'), right: bi('Giving birth to young', 'नवजात को जन्म देना') },
            { left: bi('Growth', 'वृद्धि'), right: bi('Becoming bigger', 'बड़ा होना') },
            { left: bi('Respiration', 'श्वसन'), right: bi('Breathing in and out', 'श्वास अंदर-बाहर') },
          ],
        },
        {
          prompt: bi('Match each stimulus with the response.', 'हर उद्दीपन को अनुक्रिया से मिलाओ।'),
          pairs: [
            { left: bi('Thorn', 'काँटा'), right: bi('Lift the foot', 'पैर उठाना') },
            { left: bi('Hot cup', 'गरम प्याला'), right: bi('Pull the hand back', 'हाथ हटाना') },
            { left: bi('Touching chhui-mui', 'छुई-मुई को छूना'), right: bi('Leaves close', 'पत्तियाँ बंद होना') },
            { left: bi('Sunset', 'सूर्यास्त'), right: bi('Amla leaves close', 'आँवले की पत्तियाँ बंद') },
          ],
        },
        {
          prompt: bi('Match each frog stage with its feature.', 'मेंढक की हर अवस्था को उसकी विशेषता से मिलाओ।'),
          pairs: [
            { left: bi('Frogspawn', 'जलांडक'), right: bi('White jelly of eggs', 'अंडों की सफेद जेली') },
            { left: bi('Tadpole', 'टैडपोल'), right: bi('Swims with a tail', 'पूँछ से तैरता है') },
            { left: bi('Froglet', 'मंडूकक'), right: bi('Starts to go on land', 'थल पर जाने लगता है') },
            { left: bi('Frog', 'मेंढक'), right: bi('No tail, water and land', 'पूँछ नहीं, जल और थल') },
          ],
        },
        {
          prompt: bi('Match each plant with what it does.', 'हर पौधे को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Drosera', 'ड्रोसेरा'), right: bi('Holds insects', 'कीटों को जकड़ता है') },
            { left: bi('Climber', 'आरोही लता'), right: bi('Wraps round a stick', 'छड़ी पर लिपटती है') },
            { left: bi('Chhui-mui', 'छुई-मुई'), right: bi('Closes when touched', 'छूने पर बंद होती') },
          ],
        },
        {
          prompt: bi('Match each pot with what happened.', 'हर गमले को उसके परिणाम से मिलाओ।'),
          pairs: [
            { left: bi('Pot A: sun, no water', 'गमला क: धूप, जल नहीं'), right: bi('No sprouting: no water', 'अंकुरण नहीं: जल नहीं') },
            { left: bi('Pot B: too much water', 'गमला ख: अत्यधिक जल'), right: bi('No sprouting: no air', 'अंकुरण नहीं: वायु नहीं') },
            { left: bi('Pot C: dark, moist', 'गमला ग: अँधेरा, नम'), right: bi('Sprouted in the dark', 'अँधेरे में अंकुरित') },
            { left: bi('Pot D: sun, moist', 'गमला घ: धूप, नम'), right: bi('Sprouted well', 'अच्छी तरह अंकुरित') },
          ],
          why: bi('Seeds need water and air, not light.', 'बीजों को जल और वायु चाहिए, प्रकाश नहीं।'),
        },
      ],
    },
    {
      id: 'science-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Living things need ___ to grow.', 'सजीवों को बढ़ने के लिए ___ चाहिए।'),
          options: [bi('food', 'भोजन'), bi('a car', 'कार'), bi('a stone', 'पत्थर')],
          answer: 0,
          why: bi('Food gives nutrition for growth.', 'भोजन से वृद्धि के लिए पोषण मिलता है।'),
        },
        {
          sentence: bi('The seed coat is made soft by ___.', 'बीजावरण को ___ मुलायम करता है।'),
          options: [bi('water', 'जल'), bi('light', 'प्रकाश')],
          answer: 0,
          why: bi('Water helps the embryo grow.', 'जल भ्रूण को बढ़ने में मदद करता है।'),
        },
        {
          sentence: bi('The shoot of a plant grows ___ the light.', 'पौधे का प्ररोह प्रकाश ___ बढ़ता है।'),
          options: [bi('toward', 'की ओर'), bi('away from', 'से दूर')],
          answer: 0,
          why: bi('In beaker C the shoot grew toward the light.', 'बीकर ग में प्ररोह प्रकाश की ओर बढ़ा।'),
        },
        {
          sentence: bi('Larvae and pupae come to the surface to ___.', 'लार्वा और प्यूपा सतह पर ___ के लिए आते हैं।'),
          options: [bi('breathe', 'श्वास लेने'), bi('sleep', 'सोने'), bi('eat leaves', 'पत्ते खाने')],
          answer: 0,
          why: bi('They breathe air from the surface.', 'वे सतह से वायु लेते हैं।'),
        },
        {
          sentence: bi('A mosquito has ___ stages.', 'मच्छर की ___ अवस्थाएँ होती हैं।'),
          options: [bi('4', '4'), bi('2', '2'), bi('6', '6')],
          answer: 0,
          why: bi('Egg, larva, pupa and adult.', 'अंडा, लार्वा, प्यूपा और वयस्क।'),
        },
        {
          sentence: bi('Seed to plant to new seeds is the ___.', 'बीज से पौधा और नए बीज तक ___ है।'),
          options: [bi('life cycle', 'जीवन-चक्र'), bi('stimulus', 'उद्दीपन')],
          answer: 0,
          why: bi('The cycle repeats from one generation to the next.', 'चक्र एक पीढ़ी से अगली पीढ़ी तक चलता है।'),
        },
      ],
    },
  ],
};
