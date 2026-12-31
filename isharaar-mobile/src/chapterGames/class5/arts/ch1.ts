/**
 * Chapter games for Class 5 Arts, chapter 1: Objects on the Move (गतिशील वस्तुएँ). Book: Bansuri, eebu101.pdf / ehbu101.pdf.
 * Game ids start with `c5-arts-ch1-`. Test: __tests__/chapterGames/class5/arts/ch1.test.ts.
 * The games test the shapes in vehicles, the story of the wheel, the visual elements, the parts of a bicycle, the
 * order of making steps, and what makes a bus stop good for everyone.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { bicycle, bus, sailBoat } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { DRAW_STEPS, MODEL_MATERIALS, VISUAL_ELEMENTS } from '@/lineart/lessons/class5/arts/ch1';

const circle = bi('Circle', 'वृत्त');
const square = bi('Square', 'वर्ग');
const triangle = bi('Triangle', 'त्रिभुज');
const rectangle = bi('Rectangle', 'आयत');

/** A quiz picture of the bus with one of its shapes drawn thick. */
const busScene = (mark: 'body' | 'window' | 'wheel') =>
  picture(d => {
    ground(d, 190);
    const s = bus(d, 50, 270, 190, { at: 0 });
    if (mark === 'body') d.rect(s.body[0], s.body[1], { role: 'accent', stroke: 5, at: 0.8 });
    const w = s.windows[1];
    if (mark === 'window' && w) d.rect(w[0], w[1], { role: 'accent', stroke: 5, at: 0.8 });
    const c = s.wheels[0];
    if (mark === 'wheel' && c) d.circle(c, s.r + 3, { role: 'accent', stroke: 5, at: 0.8 });
  });

const element = (i: number) => VISUAL_ELEMENTS[i]?.name ?? bi('', '');

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 1,
  topicId: 'class5.arts.1',
  games: [
    {
      id: 'c5-arts-ch1-shapes-quiz',
      kind: 'quiz',
      title: bi('Shapes in vehicles', 'वाहनों में आकार'),
      intro: bi('Look at the thick lines in each picture. Choose the shape.', 'हर चित्र में मोटी रेखा देखो। आकार चुनो।'),
      rounds: [
        {
          question: bi('The bus body is drawn thick. Which shape is it?', 'बस का ढाँचा मोटी रेखा से बना है। यह कौन-सा आकार है?'),
          options: [square, rectangle, circle],
          answer: 1,
          why: bi('It has 4 corners and is longer than it is tall: a rectangle.', 'इसके 4 कोने हैं और यह ऊँचाई से ज़्यादा लंबा है: आयत।'),
          scene: busScene('body'),
        },
        {
          question: bi('One window is drawn thick. Which shape is it?', 'एक खिड़की मोटी रेखा से बनी है। यह कौन-सा आकार है?'),
          options: [triangle, circle, square],
          answer: 2,
          why: bi('Its 4 sides look the same length: a square.', 'इसकी चारों भुजाएँ बराबर दिखती हैं: वर्ग।'),
          scene: busScene('window'),
        },
        {
          question: bi('One wheel is drawn thick. Which shape is it?', 'एक पहिया मोटी रेखा से बना है। यह कौन-सा आकार है?'),
          options: [circle, rectangle, triangle],
          answer: 0,
          why: bi('A wheel is round. Round wheels can roll.', 'पहिया गोल होता है। गोल पहिए लुढ़कते हैं।'),
          scene: busScene('wheel'),
        },
        {
          question: bi('Look at the middle of the bicycle frame. Which shape do you see?', 'साइकिल के ढाँचे के बीच में देखो। कौन-सा आकार दिखता है?'),
          options: [circle, triangle, square],
          answer: 1,
          why: bi('The frame bars make a shape with 3 sides: a triangle.', 'ढाँचे की छड़ें 3 भुजाओं वाला आकार बनाती हैं: त्रिभुज।'),
          scene: picture(d => {
            bicycle(d, [96, 170], 1.3, { at: 0, every: 0.1 });
            d.poly([[145, 170], [135, 115], [96, 170]], { role: 'accent', stroke: 5, at: 1 });
          }),
        },
        {
          question: bi('The sail of this boat is drawn. Which shape is the sail?', 'इस नाव का पाल बना है। पाल किस आकार का है?'),
          options: [triangle, rectangle, circle],
          answer: 0,
          why: bi('The sail has 3 corners: a triangle.', 'पाल के 3 कोने हैं: त्रिभुज।'),
          scene: picture(d => {
            glyph(d, sailBoat, { at: [160, 120], size: 80, start: 0 });
          }),
        },
        {
          question: bi('Which visual element is this single dot?', 'यह अकेला बिंदु कौन-सा दृश्यात्मक तत्व है?'),
          options: [element(1), element(0), element(4)],
          answer: 1,
          why: bi('A single dot is a point. Many points in a row make a line.', 'अकेला निशान बिंदु है। कतार में बहुत-से बिंदु रेखा बनाते हैं।'),
          scene: picture(d => {
            d.circle([160, 120], 9, { fill: 'ink', fillOpacity: 1, at: 0 });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: wheels and pictures', 'सही या गलत: पहिए और चित्र'),
      rounds: [
        {
          statement: bi('The first wheel was a potter’s wheel.', 'पहला पहिया कुम्हार का चाक था।'),
          isTrue: true,
          why: bi('The book says the wheel began as a potter’s wheel, long before carts.', 'किताब बताती है कि पहिया पहले कुम्हार का चाक था, गाड़ियों से बहुत पहले।'),
        },
        {
          statement: bi('The wheel was invented only 50 years ago.', 'पहिए का आविष्कार सिर्फ़ 50 साल पहले हुआ।'),
          isTrue: false,
          why: bi('It was invented more than 5000 years ago.', 'इसका आविष्कार 5000 से ज़्यादा साल पहले हुआ।'),
        },
        {
          statement: bi('A picture has parts called visual elements.', 'चित्र के भागों को दृश्यात्मक तत्व कहते हैं।'),
          isTrue: true,
          why: bi('Point, line, shape, colour, texture, value and space are its parts.', 'बिंदु, रेखा, आकार, रंग, सतही बनावट, मात्रा और स्थान इसके भाग हैं।'),
        },
        {
          statement: bi('Texture tells how light or dark something is.', 'सतही बनावट बताती है कि कोई चीज़ कितनी हल्की या गहरी है।'),
          isTrue: false,
          why: bi('That is value. Texture is how a surface feels: rough or smooth.', 'वह मात्रा है। सतही बनावट बताती है कि सतह कैसी लगती है: खुरदरी या चिकनी।'),
        },
        {
          statement: bi('You can build a model vehicle from old cardboard and bottle caps.', 'पुराने गत्ते और बोतल के ढक्कनों से वाहन का मॉडल बन सकता है।'),
          isTrue: true,
          why: bi('The book lists waste things like these for the model.', 'किताब मॉडल के लिए ऐसी बेकार चीज़ें बताती है।'),
        },
        {
          statement: bi('A bus stop only needs to suit young, strong people.', 'बस स्टॉप सिर्फ़ जवान और तगड़े लोगों के लिए ठीक होना चाहिए।'),
          isTrue: false,
          why: bi('It must suit older people, children and people with disabilities too.', 'यह बुज़ुर्गों, बच्चों और दिव्यांग लोगों के लिए भी ठीक होना चाहिए।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch1-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each part to its vehicle.', 'हर भाग को उसके वाहन से मिलाओ।'),
          pairs: [
            { left: bi('Pedal', 'पेडल'), right: bi('Bicycle', 'साइकिल') },
            { left: bi('Steering wheel', 'स्टीयरिंग व्हील'), right: bi('Bus', 'बस') },
            { left: bi('Sail', 'पाल'), right: bi('Boat', 'नाव') },
            { left: bi('Wings', 'पंख'), right: bi('Aeroplane', 'हवाई जहाज़') },
          ],
          why: bi('Each vehicle has its own parts.', 'हर वाहन के अपने भाग होते हैं।'),
        },
        {
          prompt: bi('Match each visual element to what it is.', 'हर दृश्यात्मक तत्व को उसके अर्थ से मिलाओ।'),
          pairs: [0, 4, 5, 6].map(i => ({ left: element(i), right: VISUAL_ELEMENTS[i]?.what ?? bi('', '') })),
          why: bi('These are four of the seven visual elements.', 'ये सात दृश्यात्मक तत्वों में से चार हैं।'),
        },
        {
          prompt: bi('Match each shape to a part of the bus.', 'हर आकार को बस के एक भाग से मिलाओ।'),
          pairs: [
            { left: rectangle, right: bi('Bus body', 'बस का ढाँचा') },
            { left: square, right: bi('Window', 'खिड़की') },
            { left: circle, right: bi('Wheel', 'पहिया') },
          ],
          why: bi('A bus is made of simple shapes.', 'बस सरल आकारों से बनी है।'),
        },
        {
          prompt: bi('Match each bus stop part to how it helps.', 'बस स्टॉप के हर भाग को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Roof', 'छत'), right: bi('Keeps off sun and rain', 'धूप और बारिश से बचाती है') },
            { left: bi('Bench', 'बेंच'), right: bi('A place to sit', 'बैठने की जगह') },
            { left: bi('Ramp', 'रैंप'), right: bi('A wheelchair can go up', 'व्हीलचेयर ऊपर जा सकती है') },
          ],
          why: bi('These make waiting easy for everyone.', 'इनसे सबके लिए इंतज़ार आसान होता है।'),
        },
        {
          prompt: bi('Match each wheel to its use.', 'हर पहिए को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Potter’s wheel', 'कुम्हार का चाक'), right: bi('Making pots', 'बर्तन बनाना') },
            { left: bi('Cart wheel', 'गाड़ी का पहिया'), right: bi('Carrying goods', 'सामान ढोना') },
            { left: bi('Giant wheel', 'बड़ा झूला'), right: bi('A ride at a fair', 'मेले की सवारी') },
          ],
          why: bi('The wheel has many uses, old and new.', 'पहिए के पुराने और नए, कई काम हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch1-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the steps for drawing a vehicle in order.', 'वाहन का चित्र बनाने के चरण क्रम में लगाओ।'),
          items: DRAW_STEPS.slice(1),
          why: bi('Shapes first, then details, shadow, colour, and the message last.', 'पहले आकार, फिर बारीकियाँ, परछाईं, रंग, और अंत में संदेश।'),
        },
        {
          prompt: bi('Put the story of the wheel in order.', 'पहिए की कहानी क्रम में लगाओ।'),
          items: [bi('Potter’s wheel', 'कुम्हार का चाक'), bi('Carts and chariots', 'गाड़ियाँ और रथ'), bi('Buses and cycles today', 'आज की बसें और साइकिलें')],
          why: bi('The potter’s wheel came first, more than 5000 years ago.', 'कुम्हार का चाक सबसे पहले आया, 5000 से ज़्यादा साल पहले।'),
        },
        {
          prompt: bi('Put the dream vehicle steps in order.', 'स्वप्न वाहन के चरण क्रम में लगाओ।'),
          items: [bi('Imagine your vehicle', 'अपने वाहन की कल्पना करो'), bi('Draw a sketch', 'रेखाचित्र बनाओ'), bi('Build a model', 'मॉडल बनाओ'), bi('Decorate the model', 'मॉडल सजाओ')],
          why: bi('The sketch guides the model. Decorate it when it is built.', 'रेखाचित्र मॉडल बनाने में मदद करता है। बनने के बाद उसे सजाओ।'),
        },
        {
          prompt: bi('Put the group’s bus stop work in order.', 'समूह के बस स्टॉप के काम को क्रम में लगाओ।'),
          items: [
            bi('Talk about real bus stops', 'असली बस स्टॉप पर बात करो'),
            bi('Draw your own idea', 'अपना विचार बनाओ'),
            bi('Share it with the group', 'समूह को दिखाओ'),
            bi('Make one plan together', 'मिलकर एक योजना बनाओ'),
            bi('Build a 3D model', 'त्रि-आयामी मॉडल बनाओ'),
          ],
          why: bi('Ideas come first. The model is built from the shared plan.', 'पहले विचार आते हैं। मॉडल साझा योजना से बनता है।'),
        },
        {
          prompt: bi('Put the steps for a pattern from parts in order.', 'भागों से प्रतिरूप बनाने के चरण क्रम में लगाओ।'),
          items: [bi('Choose two or three parts', 'दो या तीन भाग चुनो'), bi('Draw the first part', 'पहला भाग बनाओ'), bi('Repeat the parts in order', 'भागों को क्रम में दोहराओ'), bi('Add colours', 'रंग भरो')],
          why: bi('Repeating the parts in order makes the pattern. Colour comes last.', 'भागों को क्रम में दोहराने से प्रतिरूप बनता है। रंग अंत में।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch1-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it fly, sail or roll?', 'यह उड़ता है, तैरता है या लुढ़कता है?'),
          bins: [bi('Flies', 'उड़ता है'), bi('Sails', 'तैरता है'), bi('Rolls', 'लुढ़कता है')],
          items: [
            { text: bi('Aeroplane', 'हवाई जहाज़'), bin: 0 },
            { text: bi('Helicopter', 'हेलीकॉप्टर'), bin: 0 },
            { text: bi('Boat', 'नाव'), bin: 1 },
            { text: bi('Ship', 'जहाज़'), bin: 1 },
            { text: bi('Bus', 'बस'), bin: 2 },
            { text: bi('Bicycle', 'साइकिल'), bin: 2 },
          ],
          why: bi('Vehicles move in the air, on water or on wheels.', 'वाहन हवा में, पानी पर या पहियों पर चलते हैं।'),
        },
        {
          prompt: bi('Is it a visual element or a bicycle part?', 'यह दृश्यात्मक तत्व है या साइकिल का भाग?'),
          bins: [bi('Visual element', 'दृश्यात्मक तत्व'), bi('Bicycle part', 'साइकिल का भाग')],
          items: [
            { text: element(1), bin: 0 },
            { text: element(3), bin: 0 },
            { text: element(4), bin: 0 },
            { text: bi('Pedal', 'पेडल'), bin: 1 },
            { text: bi('Seat', 'सीट'), bin: 1 },
            { text: bi('Handlebar', 'हैंडल'), bin: 1 },
          ],
          why: bi('A picture is made of visual elements. A bicycle is made of parts like pedals.', 'चित्र दृश्यात्मक तत्वों से बनता है। साइकिल पेडल जैसे भागों से।'),
        },
        {
          prompt: bi('Is it round, or does it have corners?', 'यह गोल है या इसके कोने हैं?'),
          bins: [bi('Round', 'गोल'), bi('Has corners', 'कोने हैं')],
          items: [
            { text: bi('Wheel', 'पहिया'), bin: 0 },
            { text: bi('Steering wheel', 'स्टीयरिंग व्हील'), bin: 0 },
            { text: bi('Bottle cap', 'बोतल का ढक्कन'), bin: 0 },
            { text: bi('Bus window', 'बस की खिड़की'), bin: 1 },
            { text: bi('Matchbox', 'माचिस की डिब्बी'), bin: 1 },
            { text: bi('Bus body', 'बस का ढाँचा'), bin: 1 },
          ],
          why: bi('Wheels and caps are circles. Boxes and windows have corners.', 'पहिए और ढक्कन वृत्त हैं। डिब्बों और खिड़कियों के कोने होते हैं।'),
        },
        {
          prompt: bi('For your model: use it yourself, or ask an adult?', 'मॉडल के लिए: खुद इस्तेमाल करो या बड़े से पूछो?'),
          bins: [bi('Use it yourself', 'खुद इस्तेमाल करो'), bi('Ask an adult', 'बड़े से पूछो')],
          items: [
            ...MODEL_MATERIALS.map(m => ({ text: m, bin: 0 })),
            { text: bi('Glue', 'गोंद'), bin: 0 },
            { text: bi('Scissors', 'कैंची'), bin: 1 },
            { text: bi('Paper cutter', 'कागज़ काटने का चाकू'), bin: 1 },
          ],
          why: bi('Waste things and glue are safe. Ask an adult before using sharp tools.', 'बेकार चीज़ें और गोंद सुरक्षित हैं। धारदार औज़ार से पहले बड़े से पूछो।'),
        },
        {
          prompt: bi('Does it make waiting at a bus stop easy or hard?', 'इससे बस स्टॉप पर इंतज़ार आसान होता है या कठिन?'),
          bins: [bi('Easy', 'आसान'), bi('Hard', 'कठिन')],
          items: [
            { text: bi('A roof', 'छत'), bin: 0 },
            { text: bi('A bench', 'बेंच'), bin: 0 },
            { text: bi('A ramp', 'रैंप'), bin: 0 },
            { text: bi('No shade at noon', 'दोपहर में छाया नहीं'), bin: 1 },
            { text: bi('Only high steps', 'सिर्फ़ ऊँची सीढ़ियाँ'), bin: 1 },
            { text: bi('No place to sit', 'बैठने की जगह नहीं'), bin: 1 },
          ],
          why: bi('A roof, a bench and a ramp help everyone wait well.', 'छत, बेंच और रैंप से सबको इंतज़ार में आराम मिलता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch1-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The first wheel was a ___ wheel.', 'पहला पहिया ___ का चाक था।'),
          options: [bi('potter’s', 'कुम्हार'), bi('bus', 'बस'), bi('cycle', 'साइकिल')],
          answer: 0,
          why: bi('Potters used the wheel more than 5000 years ago.', 'कुम्हार 5000 से ज़्यादा साल पहले से पहिए का उपयोग करते थे।'),
        },
        {
          sentence: bi('The parts of a picture are called visual ___.', 'चित्र के भागों को दृश्यात्मक ___ कहते हैं।'),
          options: [bi('wheels', 'पहिए'), bi('elements', 'तत्व'), bi('posters', 'पोस्टर')],
          answer: 1,
          why: bi('Point, line, shape and colour are visual elements.', 'बिंदु, रेखा, आकार और रंग दृश्यात्मक तत्व हैं।'),
        },
        {
          sentence: bi('Under the vehicle on the ground, draw its ___.', 'ज़मीन पर वाहन के नीचे उसकी ___ बनाओ।'),
          options: [bi('roof', 'छत'), bi('name', 'नाम'), bi('shadow', 'परछाईं')],
          answer: 2,
          why: bi('A shadow falls on the ground under the vehicle.', 'परछाईं वाहन के नीचे ज़मीन पर पड़ती है।'),
        },
        {
          sentence: bi('A ___ helps a wheelchair reach the bus stop.', 'व्हीलचेयर को बस स्टॉप तक पहुँचाने में ___ मदद करता है।'),
          options: [bi('ramp', 'रैंप'), bi('wall', 'दीवार'), bi('step', 'पायदान')],
          answer: 0,
          why: bi('A wheelchair rolls up a gentle slope.', 'व्हीलचेयर हल्की ढलान पर चढ़ सकती है।'),
        },
        {
          sentence: bi('Repeat parts in an order to make a ___.', 'भागों को एक क्रम में दोहराकर ___ बनाओ।'),
          options: [bi('shadow', 'परछाईं'), bi('pattern', 'प्रतिरूप'), bi('wheel', 'पहिया')],
          answer: 1,
          why: bi('A pattern is something repeated in an order.', 'क्रम में दोहराई गई चीज़ प्रतिरूप है।'),
        },
      ],
    },
  ],
};
