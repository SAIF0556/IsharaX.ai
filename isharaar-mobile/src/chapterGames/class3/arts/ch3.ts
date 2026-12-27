/**
 * Chapter games for Class 3 Arts, chapter 3: Animals in Art (कला एवं जीव-जंतु). Book: Bansuri – I, cebu103.pdf / chbu103.pdf.
 * Game ids start with `c3-arts-ch3-`. Test: __tests__/chapterGames/class3/arts/ch3.test.ts.
 * The games test where animals live, their sizes and patterns, picture stories, the mask steps, acting an animal
 * without sound, and the shapes that build an animal.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground } from '@/lineart/gen/figures';
import { drawLine } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { blockElephant, catFace, ELEPHANT_SHAPES, HOMES, MASK_STEPS } from '@/lineart/lessons/class3/arts/ch3';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 3,
  topicId: 'class3.arts.3',
  games: [
    {
      id: 'c3-arts-ch3-animals-quiz',
      kind: 'quiz',
      title: bi('Animals in art quiz', 'कला एवं जीव-जंतु: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where does this animal live?', 'यह जीव कहाँ रहता है?'),
          options: [HOMES[1].place, HOMES[0].place, HOMES[2].place],
          answer: 0,
          why: bi('A fish lives and swims in water.', 'मछली पानी में रहती और तैरती है।'),
          scene: picture(d => animal(d, 'fish', { at: [160, 150], scale: 2.4 })),
        },
        {
          question: bi('Where does this animal fly?', 'यह जीव कहाँ उड़ता है?'),
          options: [HOMES[3].place, HOMES[0].place, HOMES[1].place],
          answer: 1,
          why: bi('A bird flies in the sky.', 'चिड़िया आकाश में उड़ती है।'),
          scene: picture(d => animal(d, 'bird', { at: [160, 150], scale: 2.4 })),
        },
        {
          question: bi('Which shape makes this elephant’s head?', 'इस हाथी का सिर किस आकार से बना है?'),
          options: [bi('Circle', 'वृत्त'), bi('Rectangle', 'आयत'), bi('Triangle', 'त्रिभुज')],
          answer: 0,
          why: bi('The head is round: a circle. The legs are rectangles.', 'सिर गोल है: वृत्त। पैर आयत हैं।'),
          scene: picture(d => blockElephant(d, 0, 0.2)),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [bi('A plate', 'एक थाली'), bi('A clock', 'एक घड़ी'), bi('A cat mask', 'बिल्ली का मुखौटा')],
          answer: 2,
          why: bi('It has pointed ears, whiskers and eye holes: a cat mask.', 'इसमें नुकीले कान, मूँछें और आँखों के छेद हैं: बिल्ली का मुखौटा।'),
          scene: picture(d => catFace(d, [160, 128], 64, 0, { holes: true, every: 0.1 })),
        },
        {
          question: bi('Which is the bigger animal?', 'कौन-सा जीव बड़ा है?'),
          options: [bi('The ant', 'चींटी'), bi('The elephant', 'हाथी')],
          answer: 1,
          why: bi('An elephant is very big. An ant is very small.', 'हाथी बहुत बड़ा है। चींटी बहुत छोटी है।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'elephant', { at: [110, 196], scale: 2.6 });
            animal(d, 'ant', { at: [250, 196], scale: 0.4 });
          }),
        },
        {
          question: bi('Which animal has a shell with this swirl?', 'किस जीव के खोल पर ऐसा घुमाव होता है?'),
          options: [bi('Snail', 'घोंघा'), bi('Hen', 'मुर्गी'), bi('Frog', 'मेंढक')],
          answer: 0,
          why: bi('A snail carries a swirling shell on its back.', 'घोंघा अपनी पीठ पर घुमावदार खोल रखता है।'),
          scene: picture(d => drawLine(d, 'swirling', { x: 100, y: 50, w: 120, h: 120 }, { stroke: 4 })),
        },
      ],
    },
    {
      id: 'c3-arts-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: animals in art', 'सही या गलत: कला एवं जीव-जंतु'),
      rounds: [
        {
          statement: bi('Some animals live under the ground.', 'कुछ जीव भूमि के अंदर रहते हैं।'),
          isTrue: true,
          why: bi('Ants and earthworms live under the ground.', 'चींटियाँ और केंचुए भूमि के अंदर रहते हैं।'),
        },
        {
          statement: bi('All animals have the same marks and patterns.', 'सभी जीवों पर एक जैसे निशान और पैटर्न होते हैं।'),
          isTrue: false,
          why: bi('A fish has scales, a butterfly spots, a snail a swirl.', 'मछली पर शल्क, तितली पर धब्बे, घोंघे पर घुमाव होता है।'),
        },
        {
          statement: bi('A mask needs holes so you can see.', 'मुखौटे में देखने के लिए छेद चाहिए।'),
          isTrue: true,
          why: bi('Eye holes let you see while you wear it.', 'आँखों के छेद से पहनकर भी देख सकते हो।'),
        },
        {
          statement: bi('An elephant can be drawn with simple shapes.', 'हाथी का चित्र सरल आकारों से बन सकता है।'),
          isTrue: true,
          why: bi('An oval body, a round head and rectangle legs make an elephant.', 'अंडाकार शरीर, गोल सिर और आयत पैर से हाथी बनता है।'),
        },
        {
          statement: bi('A pet fish can live in a box of sand.', 'पालतू मछली रेत के डिब्बे में रह सकती है।'),
          isTrue: false,
          why: bi('A fish needs water to live.', 'मछली को जीने के लिए पानी चाहिए।'),
        },
        {
          statement: bi('In an animal act, you can show the animal by how you move.', 'पशु अभिनय में तुम अपनी चाल से जीव दिखा सकते हो।'),
          isTrue: true,
          why: bi('Walking and playing like the animal shows which one it is.', 'उसकी तरह चलने और खेलने से पता चलता है कि वह कौन है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch3-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each animal to where it lives.', 'हर जीव को उसके रहने की जगह से मिलाओ।'),
          pairs: HOMES.map(h => ({ left: h.name, right: h.place })),
          why: bi('Animals live in the sky, in water, on land and under the ground.', 'जीव आकाश, पानी, भूमि पर और भूमि के अंदर रहते हैं।'),
        },
        {
          prompt: bi('Match each animal to its pattern.', 'हर जीव को उसके पैटर्न से मिलाओ।'),
          pairs: [
            { left: bi('Fish', 'मछली'), right: bi('Scales', 'शल्क') },
            { left: bi('Butterfly', 'तितली'), right: bi('Spots on wings', 'पंखों पर धब्बे') },
            { left: bi('Snail', 'घोंघा'), right: bi('A swirl', 'घुमाव') },
          ],
          why: bi('Each animal has its own marks.', 'हर जीव के अपने निशान होते हैं।'),
        },
        {
          prompt: bi('Match each part of the elephant to its shape.', 'हाथी के हर भाग को उसके आकार से मिलाओ।'),
          pairs: ELEPHANT_SHAPES.map(e => ({ left: e.part, right: e.shape })),
          why: bi('Simple shapes join to make the whole elephant.', 'सरल आकार मिलकर पूरा हाथी बनाते हैं।'),
        },
        {
          prompt: bi('Match each pet to its home.', 'हर पालतू जीव को उसके घर से मिलाओ।'),
          pairs: [
            { left: bi('Fish', 'मछली'), right: bi('A bowl of water', 'पानी का बर्तन') },
            { left: bi('Bird', 'चिड़िया'), right: bi('A nest', 'घोंसला') },
            { left: bi('Dog', 'कुत्ता'), right: bi('A small hut', 'छोटी झोंपड़ी') },
          ],
          why: bi('A home fits the way the pet lives.', 'घर पालतू जीव के रहने के ढंग के हिसाब से हो।'),
        },
        {
          prompt: bi('Match the cat’s face part to how it looks.', 'बिल्ली के चेहरे के भाग को उसके रूप से मिलाओ।'),
          pairs: [
            { left: bi('Ears', 'कान'), right: bi('Pointed triangles', 'नुकीले त्रिभुज') },
            { left: bi('Face', 'चेहरा'), right: bi('A circle', 'एक वृत्त') },
            { left: bi('Whiskers', 'मूँछें'), right: bi('Thin lines', 'पतली रेखाएँ') },
          ],
          why: bi('Looking at lines and shapes helps you draw a mask.', 'रेखाएँ और आकार देखकर मुखौटा बनाना आसान होता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch3-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the steps in the right order.', 'चरणों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Make an animal mask.', 'जीव का मुखौटा बनाओ।'),
          items: [...MASK_STEPS],
          why: bi('Choose, look, draw, then make it.', 'चुनो, देखो, चित्र बनाओ, फिर बनाओ।'),
        },
        {
          prompt: bi('Draw an animal with shapes.', 'आकारों से जीव का चित्र बनाओ।'),
          items: [bi('Close your eyes and imagine it', 'आँखें बंद करके सोचो'), bi('Think of the shapes', 'आकारों के बारे में सोचो'), bi('Draw the animal', 'जीव का चित्र बनाओ'), bi('Colour it', 'उसमें रंग भरो')],
          why: bi('Imagine, find the shapes, draw, then colour.', 'सोचो, आकार खोजो, चित्र बनाओ, फिर रंग भरो।'),
        },
        {
          prompt: bi('Put the bird story in order.', 'चिड़िया की कहानी क्रम से लगाओ।'),
          items: [bi('A bird makes a nest', 'चिड़िया घोंसला बनाती है'), bi('It lays eggs', 'वह अंडे देती है'), bi('Chicks come out', 'बच्चे निकलते हैं'), bi('The chicks learn to fly', 'बच्चे उड़ना सीखते हैं')],
          why: bi('A picture story shows first, next and then.', 'चित्र-कहानी पहले, फिर और उसके बाद दिखाती है।'),
        },
        {
          prompt: bi('Do an animal act.', 'पशु अभिनय करो।'),
          items: [bi('Make your mask', 'मुखौटा बनाओ'), bi('Put on the mask', 'मुखौटा पहनो'), bi('Move like the animal', 'जीव की तरह चलो'), bi('Act the story in a group', 'समूह में कहानी का अभिनय करो')],
          why: bi('First the mask, then the moves, then the group story.', 'पहले मुखौटा, फिर चाल, फिर समूह की कहानी।'),
        },
        {
          prompt: bi('Make a home for your pet.', 'पालतू जीव के लिए घर बनाओ।'),
          items: [bi('Imagine a pet', 'पालतू जीव की कल्पना करो'), bi('Give it a name', 'उसे नाम दो'), bi('Draw its home', 'उसके घर का चित्र बनाओ'), bi('Build it from sticks and leaves', 'डंडियों और पत्तियों से बनाओ')],
          why: bi('Plan your pet and its home, then build it.', 'पालतू और उसके घर की योजना बनाओ, फिर बनाओ।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch3-sort',
      kind: 'sort',
      title: bi('Sort the animals', 'जीवों को छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Where does it live?', 'यह कहाँ रहता है?'),
          bins: [bi('Water', 'पानी'), bi('Land', 'भूमि')],
          items: [
            { text: bi('Fish', 'मछली'), bin: 0 },
            { text: bi('Cow', 'गाय'), bin: 1 },
            { text: bi('Crocodile', 'मगरमच्छ'), bin: 0 },
            { text: bi('Horse', 'घोड़ा'), bin: 1 },
            { text: bi('Octopus', 'ऑक्टोपस'), bin: 0 },
            { text: bi('Dog', 'कुत्ता'), bin: 1 },
          ],
          why: bi('Fish and octopuses live in water. Crocodiles spend most time in water too.', 'मछली और ऑक्टोपस पानी में रहते हैं। मगरमच्छ भी ज़्यादातर पानी में रहता है।'),
        },
        {
          prompt: bi('Can it fly in the sky?', 'क्या यह आकाश में उड़ सकता है?'),
          bins: [bi('Flies', 'उड़ता है'), bi('Does not fly', 'नहीं उड़ता')],
          items: [
            { text: bi('Bird', 'चिड़िया'), bin: 0 },
            { text: bi('Butterfly', 'तितली'), bin: 0 },
            { text: bi('Elephant', 'हाथी'), bin: 1 },
            { text: bi('Snail', 'घोंघा'), bin: 1 },
            { text: bi('Frog', 'मेंढक'), bin: 1 },
          ],
          why: bi('Birds and butterflies have wings to fly.', 'चिड़िया और तितली के पास उड़ने के लिए पंख हैं।'),
        },
        {
          prompt: bi('Big animal or small animal?', 'बड़ा जीव या छोटा जीव?'),
          bins: [bi('Big', 'बड़ा'), bi('Small', 'छोटा')],
          items: [
            { text: bi('Elephant', 'हाथी'), bin: 0 },
            { text: bi('Ant', 'चींटी'), bin: 1 },
            { text: bi('Cow', 'गाय'), bin: 0 },
            { text: bi('Butterfly', 'तितली'), bin: 1 },
            { text: bi('Horse', 'घोड़ा'), bin: 0 },
          ],
          why: bi('Elephants, cows and horses are big. Ants and butterflies are small.', 'हाथी, गाय और घोड़ा बड़े हैं। चींटी और तितली छोटे हैं।'),
        },
        {
          prompt: bi('Useful for making a mask, or not?', 'मुखौटा बनाने के काम का या नहीं?'),
          bins: [bi('Useful', 'काम का'), bi('Not useful', 'काम का नहीं')],
          items: [
            { text: bi('Paper or a paper plate', 'कागज़ या कागज़ की थाली'), bin: 0 },
            { text: bi('Thread to tie it', 'बाँधने का धागा'), bin: 0 },
            { text: bi('Crayons', 'क्रेयॉन'), bin: 0 },
            { text: bi('A glass of milk', 'दूध का गिलास'), bin: 1 },
            { text: bi('A heavy stone', 'भारी पत्थर'), bin: 1 },
          ],
          why: bi('A mask is light: paper, colours and a thread.', 'मुखौटा हल्का होता है: कागज़, रंग और धागा।'),
        },
        {
          prompt: bi('Which shape is it, round or with corners?', 'यह आकार गोल है या कोनों वाला?'),
          bins: [bi('Round', 'गोल'), bi('Has corners', 'कोनों वाला')],
          items: [
            { text: bi('Circle', 'वृत्त'), bin: 0 },
            { text: bi('Oval', 'अंडाकार'), bin: 0 },
            { text: bi('Rectangle', 'आयत'), bin: 1 },
            { text: bi('Triangle', 'त्रिभुज'), bin: 1 },
          ],
          why: bi('Circles and ovals are round. Rectangles and triangles have corners.', 'वृत्त और अंडाकार गोल हैं। आयत और त्रिभुज के कोने हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('An elephant’s body is a big ___.', 'हाथी का शरीर एक बड़ा ___ है।'),
          options: [bi('oval', 'अंडाकार'), bi('triangle', 'त्रिभुज'), bi('star', 'तारा')],
          answer: 0,
          why: bi('The body is long and round, like an oval.', 'शरीर लंबा और गोल है, अंडाकार जैसा।'),
        },
        {
          sentence: bi('A mask shows the ___ of an animal.', 'मुखौटा किसी जीव का ___ दिखाता है।'),
          options: [bi('tail', 'पूँछ'), bi('face', 'चेहरा'), bi('home', 'घर')],
          answer: 1,
          why: bi('You draw its eyes, nose and ears on the mask.', 'मुखौटे पर उसकी आँखें, नाक और कान बनाते हैं।'),
        },
        {
          sentence: bi('Ants live ___ the ground.', 'चींटियाँ भूमि के ___ रहती हैं।'),
          options: [bi('above', 'ऊपर'), bi('under', 'अंदर'), bi('far from', 'दूर')],
          answer: 1,
          why: bi('Ants dig homes under the ground.', 'चींटियाँ भूमि के अंदर घर बनाती हैं।'),
        },
        {
          sentence: bi('A fish has ___ on its body.', 'मछली के शरीर पर ___ होते हैं।'),
          options: [bi('feathers', 'पंख'), bi('spots of fur', 'बालों के धब्बे'), bi('scales', 'शल्क')],
          answer: 2,
          why: bi('A fish is covered with small scales.', 'मछली छोटे-छोटे शल्कों से ढकी होती है।'),
        },
        {
          sentence: bi('A bird lives in a ___.', 'चिड़िया ___ में रहती है।'),
          options: [bi('nest', 'घोंसले'), bi('pond', 'तालाब'), bi('bowl', 'कटोरे')],
          answer: 0,
          why: bi('Birds make nests with twigs and grass.', 'चिड़िया तिनकों और घास से घोंसला बनाती है।'),
        },
      ],
    },
  ],
};
