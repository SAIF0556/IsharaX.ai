/**
 * Class 6 English, chapter 5: Culture and Tradition (संस्कृति और परंपरा). Book: Class_6_Books/English/fepr105.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `english-ch5-`. Test: __tests__/lineart/english/chapter5.test.ts.
 * Pieces: the passage "Hamara Bharat", "Kalakritiyon ka Bharat" (four art forms), the poem "The Kites",
 * the story "Ila Sachani: Embroidering Dreams with her Feet", the National War Memorial poem, and the grammar.
 */
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import { face, heart, kite, kitePoints, needle, reel, tick, tx, word } from '@/lineart/gen/english/ch5-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const c = (en: string, hi: string): Bi => ({ en, hi });

const SECTIONS = {
  passage: c('Hamara Bharat', 'हमारा भारत'),
  art: c('Kalakritiyon ka Bharat', 'कलाकृतियों का भारत'),
  kites: c('The Kites (poem)', 'पतंगें (कविता)'),
  ila: c('Ila Sachani', 'इला सचानी'),
  memorial: c('National War Memorial', 'राष्ट्रीय युद्ध स्मारक'),
  words: c('Words and grammar', 'शब्द और व्याकरण'),
} as const;

/** The six words that show order, as the book lists them. */
export const ORDER_WORDS = ['to begin', 'first', 'then', 'after that', 'next', 'finally', 'at last'] as const;

/** The steps of Dhokra metal craft, in the book's order. */
export const DHOKRA_STEPS = ['clay figure', 'wax layer', 'carve details', 'clay cover and fire', 'pour brass', 'finish'] as const;

/** The parts of a kite named in the book. */
export const KITE_PARTS = ['nose', 'spine', 'cover', 'tail', 'kite line', 'reel'] as const;

// ---------------------------------------------------------------- the passage

const bharat: Lesson = {
  id: 'english-ch5-hamara-bharat',
  section: 'passage',
  title: c('Hamara Bharat', 'हमारा भारत'),
  steps: [
    step('wise', c('Bharat is known worldwide as a land of wise and heroic people.', 'भारत दुनिया भर में समझदार और वीर लोगों की भूमि के रूप में जाना जाता है।'), d => {
      ground(d);
      front(d, { at: [95, 196], pose: 'namaste', height: 110 });
      front(d, { at: [160, 196], pose: 'armsUp', height: 110 });
      front(d, { at: [225, 196], pose: 'star', height: 110 });
      d.after(0.5);
      thing(d, 'star', { at: [160, 50], size: 16 });
      tx(d, 160, 218, c('wise and heroic', 'समझदार और वीर'), 14, 'primary');
    }, ['india', 'bharat']),
    step('culture', c('Its rich and diverse culture has attracted many travellers since ancient times.', 'इसकी समृद्ध और विविध संस्कृति ने प्राचीन समय से कई यात्रियों को खींचा है।'), d => {
      thing(d, 'globe', { at: [95, 110], size: 40 });
      d.after(0.5);
      d.path([[150, 110], [200, 110]], { stroke: 3, role: 'primary' });
      d.path([[190, 100], [200, 110], [190, 120]], { stroke: 3, role: 'primary' });
      person(d, { at: [250, 196], pose: 'walk', look: 'adult', height: 100, facing: 'left' });
      tx(d, 95, 175, 'culture', 16, 'primary');
      tx(d, 250, 218, c('travellers', 'यात्री'), 14);
    }, ['culture', 'bharat']),
    step('land', c('Bharat has rivers, lakes and high mountains. Its green forests are home to plants, insects, birds and animals.', 'भारत में नदियाँ, झीलें और ऊँचे पहाड़ हैं। हरे जंगलों में पौधे, कीड़े, पक्षी और जानवर रहते हैं।'), d => {
      thing(d, 'mountain', { at: [80, 150], size: 50 });
      d.after(0.4);
      [0, 1].forEach(k => d.path([[150, 150 + k * 16], [170, 142 + k * 16], [190, 156 + k * 16], [210, 142 + k * 16], [230, 156 + k * 16]], { stroke: 3, role: 'primary' }));
      d.after(0.4);
      thing(d, 'tree', { at: [270, 150], size: 22 });
      thing(d, 'plant', { at: [235, 190], size: 12 });
      tx(d, 80, 200, c('mountains', 'पहाड़'), 14);
      tx(d, 200, 200, c('rivers', 'नदियाँ'), 14);
      tx(d, 262, 218, c('forests', 'जंगल'), 14);
    }, ['mountain', 'river', 'tree'], {
      question: c('Which of these does the passage mention?', 'इनमें से अनुच्छेद में क्या आया है?'),
      options: [c('Rivers, lakes and high mountains', 'नदियाँ, झीलें और ऊँचे पहाड़'), c('Deserts and snow poles only', 'केवल रेगिस्तान और बर्फ़ीले ध्रुव'), c('Only big cities', 'केवल बड़े शहर')],
      answer: 0,
      why: c('The passage names rivers, lakes, mountains and green forests.', 'अनुच्छेद में नदियाँ, झीलें, पहाड़ और हरे जंगल आए हैं।'),
    }),
    step('work', c('We live here, so we must work hard. Then Bharat will prosper and be respected.', 'हम यहाँ रहते हैं, इसलिए हमें मेहनत करनी है। तब भारत आगे बढ़ेगा और उसका सम्मान होगा।'), d => {
      ground(d);
      person(d, { at: [100, 196], pose: 'dig', look: 'boy', height: 100 });
      person(d, { at: [200, 196], pose: 'hold', look: 'girl', height: 100 });
      d.after(0.5);
      heart(d, 160, 60, 20, 'accent');
      tx(d, 160, 218, c('work hard', 'मेहनत करो'), 15, 'primary');
    }, ['india']),
  ],
};

const ekBharat: Lesson = {
  id: 'english-ch5-ek-bharat',
  section: 'passage',
  title: c('Ek Bharat, Shreshtha Bharat', 'एक भारत, श्रेष्ठ भारत'),
  steps: [
    step('meet', c('Students meet friends from all over the country. The programme is "Ek Bharat, Shreshtha Bharat".', 'छात्र पूरे देश के दोस्तों से मिलते हैं। कार्यक्रम है "एक भारत, श्रेष्ठ भारत"।'), d => {
      d.rect([60, 40], [260, 140], { stroke: 3 });
      [0, 1, 2].forEach(i => {
        d.after(0.4);
        face(d, 100 + i * 60, 90, 18, true);
      });
      tx(d, 160, 170, 'Ek Bharat, Shreshtha Bharat', 16, 'primary');
      tx(d, 160, 200, c('a video with children from many states', 'कई राज्यों के बच्चों का वीडियो'), 13);
    }, ['bharat', 'programme', 'india']),
    step('unity', c('We all belong to one nation. Our unity in diversity makes our country wonderful.', 'हम सब एक देश के हैं। विविधता में एकता हमारे देश को अद्भुत बनाती है।'), d => {
      const cols = [0, 1, 2, 3, 4];
      cols.forEach(i => {
        d.after(0.3);
        d.circle([60 + i * 50, 100], 18, { stroke: i % 2 ? 4 : 2, dash: i === 2 });
      });
      d.after(0.5);
      d.path([[60, 140], [110, 160], [160, 140], [210, 160], [260, 140]], { stroke: 3, role: 'primary' });
      tx(d, 160, 195, c('different, but together', 'अलग-अलग, पर साथ-साथ'), 15, 'primary');
    }, ['family', 'india'], {
      question: c('What does "unity in diversity" mean?', '"unity in diversity" का क्या अर्थ है?'),
      options: [c('Different people, one nation together', 'अलग-अलग लोग, एक साथ एक देश'), c('Everyone is exactly the same', 'सब बिलकुल एक जैसे हैं')],
      answer: 0,
      why: c('Many cultures live together as one nation.', 'कई संस्कृतियाँ एक देश के रूप में साथ रहती हैं।'),
    }),
    step('pair', c('The programme pairs states with each other, so people learn about each other and share their culture.', 'यह कार्यक्रम राज्यों को जोड़े में बाँधता है, ताकि लोग एक-दूसरे को जानें और संस्कृति बाँटें।'), d => {
      word(d, [40, 80], [120, 120], 'State A', 'ink', 15);
      word(d, [200, 80], [280, 120], 'State B', 'ink', 15);
      d.after(0.5);
      d.line([120, 92], [200, 92], { stroke: 3, role: 'primary' });
      d.line([200, 108], [120, 108], { stroke: 3, role: 'accent' });
      tx(d, 160, 160, c('share and understand', 'बाँटो और समझो'), 15, 'primary');
    }, ['share', 'state']),
  ],
};

// ------------------------------------------------------------------ art forms

const aipan: Lesson = {
  id: 'english-ch5-aipan',
  section: 'art',
  title: c('Aipan from Uttarakhand', 'उत्तराखंड की ऐपण'),
  steps: [
    step('what', c('Aipan is a folk art from Uttarakhand. It is drawn on family functions and festivals.', 'ऐपण उत्तराखंड की लोककला है। यह पारिवारिक उत्सवों और त्योहारों पर बनाई जाती है।'), d => {
      d.rect([70, 50], [250, 170], { stroke: 3 });
      tx(d, 160, 40, c('wall coloured with geru (red clay)', 'गेरू (लाल मिट्टी) से रंगी दीवार'), 13);
      d.after(0.5);
      const cx = 160;
      const cy = 110;
      d.circle([cx, cy], 28, { stroke: 3, role: 'primary' });
      d.circle([cx, cy], 14, { stroke: 2, role: 'primary' });
      ([[0, -42], [42, 0], [0, 42], [-42, 0]] as Pt[]).forEach(([dx, dy]) => d.dot([[cx + dx, cy + dy]], { r: 4 }));
      tx(d, 160, 200, 'Aipan', 16, 'primary');
    }, ['festival', 'family', 'form']),
    step('how', c('The design is made with white rice flour paste. The women of the family make it on floors and walls.', 'डिज़ाइन सफ़ेद चावल के आटे के घोल से बनता है। घर की महिलाएँ इसे फ़र्श और दीवारों पर बनाती हैं।'), d => {
      thing(d, 'bowl', { at: [80, 170], size: 28 });
      tx(d, 80, 205, c('rice flour paste', 'चावल के आटे का घोल'), 13);
      d.after(0.4);
      person(d, { at: [190, 196], pose: 'bend', look: 'woman', height: 100 });
      d.path([[225, 190], [245, 178], [265, 190], [285, 178]], { stroke: 3, role: 'primary', dur: 1 });
    }, ['family', 'colours']),
    step('where', c('It is made at the puja room and outside the main door of the home.', 'यह पूजा-घर में और घर के मुख्य दरवाज़े के बाहर बनाई जाती है।'), d => {
      thing(d, 'house', { at: [160, 170], size: 60 });
      d.after(0.6);
      d.circle([160, 190], 12, { stroke: 3, role: 'primary' });
      d.circle([160, 190], 6, { stroke: 2, role: 'primary' });
      tx(d, 160, 220, c('outside the door', 'दरवाज़े के बाहर'), 13, 'primary');
    }, [], {
      question: c('What is Aipan painted with?', 'ऐपण किससे बनाई जाती है?'),
      options: [c('White rice flour paste', 'सफ़ेद चावल के आटे का घोल'), c('Brass', 'पीतल'), c('Wood polish', 'लकड़ी की पॉलिश')],
      answer: 0,
      why: c('Aipan uses white rice flour paste on geru walls.', 'ऐपण गेरू की दीवार पर चावल के आटे के घोल से बनती है।'),
    }),
  ],
};

const dhokra: Lesson = {
  id: 'english-ch5-dhokra',
  section: 'art',
  title: c('Dhokra from Odisha', 'ओडिशा का ढोकरा'),
  steps: [
    step('clay', c('Dhokra is a 4000-year-old metal craft of Odisha. First, make a figure with clay. Dry it.', 'ढोकरा ओडिशा की 4000 साल पुरानी धातु-कला है। पहले मिट्टी की आकृति बनाओ। उसे सुखाओ।'), d => {
      tx(d, 160, 44, '1  first', 16, 'primary');
      d.circle([160, 80], 18, { stroke: 3 });
      d.poly([[130, 100], [190, 100], [200, 180], [120, 180]], { stroke: 3 });
      tx(d, 160, 205, c('clay figure', 'मिट्टी की आकृति'), 14);
    }, ['form', 'make']),
    step('wax', c('Cover the figure with a layer of wax. Carve the fine details on the wax.', 'आकृति पर मोम की परत चढ़ाओ। मोम पर बारीक नक्काशी करो।'), d => {
      tx(d, 160, 44, '2  then', 16, 'primary');
      d.circle([160, 80], 24, { stroke: 3, dash: true, role: 'accent' });
      d.poly([[125, 106], [195, 106], [208, 182], [112, 182]], { stroke: 3, dash: true, role: 'accent' });
      d.after(0.5);
      ([[140, 130], [160, 126], [180, 130], [150, 150], [170, 150]] as Pt[]).forEach(([x, y]) => d.dot([[x, y]], { r: 3 }));
      tx(d, 160, 205, c('wax layer + carving', 'मोम की परत + नक्काशी'), 14);
    }, []),
    step('fire', c('Cover it with clay again and put it in the fire. The wax melts and comes out of small openings.', 'उस पर फिर मिट्टी चढ़ाओ और आग में रखो। मोम पिघलकर छोटे छेदों से बाहर आ जाता है।'), d => {
      tx(d, 160, 44, '3  after that', 16, 'primary');
      d.poly([[110, 90], [210, 90], [220, 170], [100, 170]], { stroke: 4 });
      d.after(0.5);
      ([[150, 170], [175, 170]] as Pt[]).forEach(([x, y]) => {
        d.line([x, y], [x, y + 22], { stroke: 3, role: 'accent', dur: 1 });
        d.circle([x, y + 28], 4, { stroke: 2, role: 'accent', at: d.t + 1 });
      });
      tx(d, 160, 215, c('wax melts and drips out', 'मोम पिघलकर बाहर टपकता है'), 13);
      tx(d, 270, 130, c('fire', 'आग'), 14, 'accent');
    }, ['fire']),
    step('brass', c('Next, melted brass scrap is poured into the empty space. It takes the shape of the wax.', 'फिर पिघला हुआ पीतल का कबाड़ खाली जगह में डाला जाता है। वह मोम का आकार ले लेता है।'), d => {
      tx(d, 160, 44, '4  next', 16, 'primary');
      thing(d, 'pot', { at: [100, 100], size: 24, rotate: 40 });
      d.poly([[130, 120], [210, 120], [220, 190], [120, 190]], { stroke: 4 });
      d.line([120, 120], [145, 120], { stroke: 3, role: 'accent' });
      tx(d, 160, 215, c('liquid metal fills the space', 'पिघली धातु खाली जगह भरती है'), 13);
    }, []),
    step('finish', c('Finally, break the outer clay and finish the metal figure.', 'अंत में बाहरी मिट्टी तोड़ो और धातु की आकृति को सजाकर पूरा करो।'), d => {
      tx(d, 160, 44, '5  finally', 16, 'primary');
      d.circle([160, 85], 16, { stroke: 3, role: 'accent' });
      d.poly([[135, 105], [185, 105], [195, 175], [125, 175]], { stroke: 3, role: 'accent' });
      d.after(0.4);
      thing(d, 'star', { at: [230, 80], size: 12 });
      thing(d, 'star', { at: [90, 80], size: 12 });
      tx(d, 160, 205, c('a brass Dhokra figure', 'पीतल की ढोकरा आकृति'), 14);
    }, [], {
      question: c('What melts and comes out in Dhokra?', 'ढोकरा में क्या पिघलकर बाहर आता है?'),
      options: [c('Wax', 'मोम'), c('Clay', 'मिट्टी'), c('Brass', 'पीतल')],
      answer: 0,
      why: c('The wax melts in the fire and leaves an empty space for the brass.', 'आग में मोम पिघलता है और पीतल के लिए खाली जगह बन जाती है।'),
    }),
  ],
};

const shellToys: Lesson = {
  id: 'english-ch5-coconut-kondapalli',
  section: 'art',
  title: c('Coconut shell craft and Kondapalli toys', 'नारियल के खोल की कला और कोंडापल्ली खिलौने'),
  steps: [
    step('coconut', c('Kerala: clean a brown coconut shell, make it smooth, give it a shape and fix a base so it is stable.', 'केरल: भूरे नारियल के खोल को साफ़ करो, चिकना करो, आकार दो और आधार लगाओ ताकि वह स्थिर रहे।'), d => {
      d.circle([90, 130], 34, { stroke: 3 });
      d.circle([80, 120], 3, { stroke: 2 });
      d.circle([98, 120], 3, { stroke: 2 });
      d.circle([90, 135], 3, { stroke: 2 });
      d.after(0.6);
      d.path([[170, 130], [190, 130]], { stroke: 3, role: 'primary' });
      d.path([[184, 124], [190, 130], [184, 136]], { stroke: 3, role: 'primary' });
      thing(d, 'bowl', { at: [250, 130], size: 34 });
      d.line([225, 160], [275, 160], { stroke: 4 });
      tx(d, 250, 190, c('base = stable', 'आधार = स्थिर'), 13, 'primary');
      tx(d, 90, 190, c('coconut shell', 'नारियल का खोल'), 13);
    }, ['coconut', 'make', 'shape']),
    step('polish', c('Polish it to make it shine. We make bowls and jewellery. It is biodegradable: it does not harm the environment.', 'पॉलिश से चमकाओ। कटोरे और गहने बनते हैं। यह biodegradable है: पर्यावरण को हानि नहीं पहुँचाती।'), d => {
      thing(d, 'bowl', { at: [110, 130], size: 40 });
      d.after(0.4);
      ([[70, 90], [150, 85], [160, 120]] as Pt[]).forEach(([x, y]) => thing(d, 'star', { at: [x, y], size: 8 }));
      thing(d, 'leaf', { at: [250, 120], size: 24 });
      tx(d, 250, 170, 'biodegradable', 14, 'primary');
      tx(d, 110, 190, c('shiny bowl', 'चमकता कटोरा'), 14);
    }, ['coconut'], {
      question: c('Why is a base fixed under the coconut shell?', 'नारियल के खोल के नीचे आधार क्यों लगाते हैं?'),
      options: [c('To make it stable', 'उसे स्थिर करने के लिए'), c('To make it sweet', 'उसे मीठा करने के लिए'), c('To make it heavy for sale', 'बेचने के लिए भारी करने')],
      answer: 0,
      why: c('A base keeps it from moving or rolling.', 'आधार से वह हिलता-लुढ़कता नहीं।'),
    }),
    step('kondapalli', c('Andhra Pradesh: Kondapalli toys are 400 years old. Soft wood is carved, joined with makku paste and coloured.', 'आंध्र प्रदेश: कोंडापल्ली खिलौने 400 साल पुराने हैं। नरम लकड़ी तराशी जाती है, मक्कू लेप से जोड़ी जाती है और रंगी जाती है।'), d => {
      thing(d, 'tree', { at: [60, 170], size: 24 });
      tx(d, 60, 200, c('soft wood', 'नरम लकड़ी'), 13);
      d.after(0.5);
      d.path([[100, 140], [125, 140]], { stroke: 3, role: 'primary' });
      d.path([[119, 134], [125, 140], [119, 146]], { stroke: 3, role: 'primary' });
      d.poly([[150, 170], [150, 120], [175, 120], [175, 170]], { stroke: 3 });
      d.circle([162, 105], 12, { stroke: 3 });
      d.poly([[200, 170], [200, 130], [240, 130], [240, 170]], { stroke: 3, role: 'accent' });
      d.circle([210, 175], 7, { stroke: 3 });
      d.circle([232, 175], 7, { stroke: 3 });
      tx(d, 200, 205, c('toys: people, animals, bullock carts', 'खिलौने: लोग, जानवर, बैलगाड़ी'), 12);
    }, ['colours', 'make']),
  ],
};

const aboutArt: Lesson = {
  id: 'english-ch5-art-table',
  section: 'art',
  title: c('Four art forms, four states', 'चार कलाएँ, चार राज्य'),
  steps: [
    step('table', c('Aipan: Uttarakhand. Dhokra: Odisha. Coconut shell craft: Kerala. Kondapalli toys: Andhra Pradesh.', 'ऐपण: उत्तराखंड। ढोकरा: ओडिशा। नारियल के खोल की कला: केरल। कोंडापल्ली खिलौने: आंध्र प्रदेश।'), d => {
      const rows: [string, string][] = [['Aipan', 'Uttarakhand'], ['Dhokra', 'Odisha'], ['Coconut shell', 'Kerala'], ['Kondapalli', 'Andhra Pradesh']];
      rows.forEach(([a, b], i) => {
        d.after(0.4);
        word(d, [30, 40 + i * 40], [140, 72 + i * 40], a, 'primary', 14);
        d.line([140, 56 + i * 40], [170, 56 + i * 40], { stroke: 3 });
        word(d, [170, 40 + i * 40], [292, 72 + i * 40], b, 'ink', 14);
      });
    }, ['state', 'form'], {
      question: c('Which art form is from Kerala?', 'कौन-सी कला केरल की है?'),
      options: [c('Coconut shell craft', 'नारियल के खोल की कला'), c('Dhokra', 'ढोकरा'), c('Aipan', 'ऐपण'), c('Kondapalli toys', 'कोंडापल्ली खिलौने')],
      answer: 0,
      why: c('Chitra from Kerala told us about coconut shell craft.', 'केरल की चित्रा ने नारियल के खोल की कला बताई।'),
    }),
    step('madhubani', c('Madhubani painting is from Bihar. Natural colours: haldi for yellow, leaves for green, flowers for orange.', 'मधुबनी चित्रकला बिहार की है। प्राकृतिक रंग: हल्दी से पीला, पत्तों से हरा, फूलों से नारंगी।'), d => {
      ([['haldi', 'yellow'], ['leaves', 'green'], ['flowers', 'orange']] as [string, string][]).forEach(([a, b], i) => {
        d.after(0.4);
        const x = 70 + i * 90;
        d.circle([x, 100], 26, { stroke: 3, role: i === 1 ? 'primary' : i === 2 ? 'accent' : 'ink', dash: i === 0 });
        tx(d, x, 105, b, 14);
        tx(d, x, 155, a, 14, 'primary');
      });
      thing(d, 'flower', { at: [250, 195], size: 10 });
    }, ['colour', 'flower']),
  ],
};

// ------------------------------------------------------------------- grammar

const sequence: Lesson = {
  id: 'english-ch5-order-words',
  section: 'words',
  title: c('Words that show order', 'क्रम बताने वाले शब्द'),
  steps: [
    step('list', c('To tell the order of steps we use: to begin, first, then, after that, next, finally, at last.', 'क्रम बताने के लिए हम ये शब्द लगाते हैं: to begin, first, then, after that, next, finally, at last।'), d => {
      const w = ['to begin / first', 'then', 'after that', 'next', 'finally / at last'];
      w.forEach((s, i) => {
        d.after(0.4);
        word(d, [70, 36 + i * 34], [250, 62 + i * 34], `${i + 1}  ${s}`, i === 4 ? 'accent' : 'primary', 14);
      });
    }, ['first', 'make']),
    step('school', c('How I get ready: First I wash. Then I wear my dress. After that I eat. Next I wear shoes. Finally I take my bag.', 'स्कूल की तैयारी: पहले नहाता हूँ। फिर कपड़े पहनता हूँ। उसके बाद खाता हूँ। फिर जूते पहनता हूँ। अंत में बैग लेता हूँ।'), d => {
      const items: [string, string][] = [['first', 'wash'], ['then', 'dress'], ['after that', 'eat'], ['next', 'shoes'], ['finally', 'bag']];
      items.forEach(([a, b], i) => {
        d.after(0.5);
        const x = 30 + i * 58;
        d.rect([x, 70], [x + 52, 130], { stroke: 2 });
        tx(d, x + 26, 108, String(i + 1), 24, 'accent');
        tx(d, x + 26, 150, a, 12, 'primary');
        tx(d, x + 26, 170, b, 13);
      });
    }, ['first', 'make'], {
      question: c('Which word comes last in the order?', 'क्रम में सबसे आख़िर में कौन-सा शब्द आता है?'),
      options: [c('finally', 'finally'), c('first', 'first'), c('then', 'then'), c('next', 'next')],
      answer: 0,
      why: c('"Finally" or "at last" is the last step.', '"Finally" या "at last" आख़िरी चरण है।'),
    }),
  ],
};

const present: Lesson = {
  id: 'english-ch5-present-tense',
  section: 'words',
  title: c('Present tense: -s and -es', 'वर्तमान काल: -s और -es'),
  steps: [
    step('regular', c('The first form of the verb shows what happens regularly. It is the present tense.', 'क्रिया का पहला रूप बताता है कि कोई काम नियमित होता है। यह वर्तमान काल है।'), d => {
      ground(d);
      person(d, { at: [90, 196], pose: 'say', look: 'girl', height: 105 });
      tx(d, 90, 70, 'I speak', 18, 'primary');
      d.after(0.5);
      person(d, { at: [230, 196], pose: 'say', look: 'boy', height: 105 });
      tx(d, 230, 70, 'We speak', 18, 'primary');
      tx(d, 160, 220, c('every day', 'हर दिन'), 14);
    }, []),
    step('he', c('With he, she and it, add -s or -es to the verb: he speaks, she draws, it makes.', 'he, she और it के साथ क्रिया में -s या -es जोड़ो: he speaks, she draws, it makes।'), d => {
      const rows: [string, string][] = [['I / You / We / They', 'draw'], ['He / She / It', 'draws']];
      rows.forEach(([a, b], i) => {
        d.after(0.6);
        word(d, [20, 60 + i * 60], [180, 100 + i * 60], a, 'ink', 14);
        d.line([180, 80 + i * 60], [205, 80 + i * 60], { stroke: 3 });
        word(d, [205, 60 + i * 60], [300, 100 + i * 60], b, i ? 'accent' : 'primary', 16);
      });
      tx(d, 160, 190, c('+ s', '+ s'), 18, 'accent');
    }, [], {
      question: c('Which sentence is right?', 'कौन-सा वाक्य सही है?'),
      options: [c('She draws paintings.', 'She draws paintings.'), c('She draw paintings.', 'She draw paintings.')],
      answer: 0,
      why: c('With "she" the verb takes -s.', '"she" के साथ क्रिया में -s लगता है।'),
    }),
  ],
};

const quantity: Lesson = {
  id: 'english-ch5-quantity-words',
  section: 'words',
  title: c('Words of quantity', 'मात्रा बताने वाले शब्द'),
  steps: [
    step('many', c('The text says: many lovely things, many awards. Words like "many" tell us about quantity.', 'पाठ में है: many lovely things, many awards। "many" जैसे शब्द मात्रा बताते हैं।'), d => {
      [0, 1, 2, 3, 4, 5].forEach(i => {
        d.after(0.2);
        thing(d, 'flower', { at: [50 + i * 44, 130], size: 12 });
      });
      tx(d, 160, 180, 'many flowers', 18, 'primary');
      tx(d, 160, 205, c('countable: 1, 2, 3...', 'गिन सकते हैं: 1, 2, 3...'), 13);
    }, []),
    step('much', c('"Many" is for things we can count. "Much" is for things we cannot count, like milk or rice.', '"Many" गिनी जा सकने वाली चीज़ों के लिए है। "Much" न गिन सकने वाली चीज़ों के लिए है, जैसे दूध या चावल।'), d => {
      word(d, [20, 50], [150, 90], 'many  buses', 'primary', 15);
      word(d, [170, 50], [300, 90], 'much  milk', 'accent', 15);
      thing(d, 'glass', { at: [235, 160], size: 22 });
      [0, 1, 2].forEach(i => thing(d, 'house', { at: [50 + i * 38, 160], size: 14 }));
      tx(d, 85, 200, c('countable', 'गिनती वाली'), 13);
      tx(d, 235, 200, c('not countable', 'बिना गिनती वाली'), 13);
    }, [], {
      question: c('How ___ milk do you want?', 'आपको ___ milk चाहिए? (How ___ milk)'),
      options: [c('much', 'much'), c('many', 'many')],
      answer: 0,
      why: c('Milk cannot be counted, so we say "much".', 'दूध गिना नहीं जाता, इसलिए "much" आता है।'),
    }),
  ],
};

// --------------------------------------------------------------- the kite poem

const kitesPoem: Lesson = {
  id: 'english-ch5-kites-poem',
  section: 'kites',
  title: c('The Kites: a child dreams', 'पतंगें: बच्चे का सपना'),
  steps: [
    step('birds', c('The poem begins: "See the kites fly, like coloured birds." The kites look like birds in the sky.', 'कविता: "See the kites fly, like coloured birds।" पतंगें आसमान में रंगीन पक्षियों जैसी दिखती हैं।'), d => {
      kite(d, 70, 80, { s: 20 });
      kite(d, 160, 60, { s: 16 });
      d.after(0.5);
      animal(d, 'bird', { at: [215, 105], scale: 0.6 });
      animal(d, 'bird', { at: [265, 140], scale: 0.6 });
      tx(d, 90, 200, c('kites', 'पतंगें'), 14);
      tx(d, 245, 160, c('birds', 'पक्षी'), 14, 'primary');
    }, ['kite', 'colour', 'sky']),
    step('wish', c('The child wishes to be small and light as air, to climb on a kite and sail up.', 'बच्चा चाहता है कि वह छोटा और हवा-सा हल्का हो, पतंग पर चढ़े और ऊपर उड़ जाए।'), d => {
      ground(d);
      kite(d, 200, 70, { s: 30, tail: false });
      d.after(0.4);
      person(d, { at: [80, 196], pose: 'armsUp', look: 'girl', height: 90 });
      d.after(0.4);
      person(d, { at: [200, 112], pose: 'sit', look: 'girl', height: 26 });
      tx(d, 80, 220, c('I wish...', 'काश...'), 14);
    }, ['kite', 'child', 'small']),
    step('look', c('From up high the child would look down over the park and the rooftops of the town.', 'ऊपर से बच्चा पार्क और शहर की छतों को नीचे देखेगा।'), d => {
      kite(d, 160, 62, { s: 22, tail: false });
      thing(d, 'house', { at: [80, 190], size: 30 });
      thing(d, 'house', { at: [250, 190], size: 30 });
      thing(d, 'tree', { at: [160, 190], size: 18 });
      d.after(0.5);
      d.path([[160, 100], [160, 150]], { stroke: 3, role: 'primary', dash: true });
      d.path([[152, 142], [160, 152], [168, 142]], { stroke: 3, role: 'primary' });
      tx(d, 160, 222, c('park and rooftops', 'पार्क और छतें'), 13);
    }, ['kite', 'sky']),
    step('stare', c('The people below would stand and stare. They would wish they were the child, high in the air.', 'नीचे के लोग खड़े होकर देखेंगे। वे चाहेंगे कि वे बच्चे की जगह हों, ऊँचे आसमान में।'), d => {
      ground(d);
      kite(d, 160, 50, { s: 20, tail: false });
      person(d, { at: [80, 196], pose: 'point', look: 'adult', height: 95 });
      person(d, { at: [240, 196], pose: 'point', look: 'woman', height: 95, facing: 'left' });
      tx(d, 160, 222, 'stand and stare', 15, 'primary');
    }, ['kite', 'people'], {
      question: c('How does the child feel about flying on the kite?', 'पतंग पर उड़ने के बारे में बच्चा कैसा सोचता है?'),
      options: [c('It would be great fun', 'बहुत मज़ा आएगा'), c('It would be scary', 'डरावना होगा'), c('It would be boring', 'उबाऊ होगा')],
      answer: 0,
      why: c('The poem says: "What fun it would be".', 'कविता कहती है: "What fun it would be"।'),
    }),
  ],
};

const poemTricks: Lesson = {
  id: 'english-ch5-simile-alliteration',
  section: 'kites',
  title: c('Simile, alliteration, rhyme', 'उपमा, अनुप्रास, तुक'),
  steps: [
    step('simile', c('A simile compares two things using "like" or "as": "like coloured birds", "as light as air".', 'उपमा में "like" या "as" से दो चीज़ों की तुलना होती है: "like coloured birds", "as light as air"।'), d => {
      kite(d, 70, 80, { s: 20, tail: false });
      word(d, [120, 70], [160, 100], 'like', 'accent', 15);
      d.path([[100, 85], [120, 85]], { stroke: 3 });
      d.path([[160, 85], [180, 85]], { stroke: 3 });
      d.path([[200, 90], [225, 70], [250, 90], [275, 70]], { stroke: 3, role: 'primary' });
      tx(d, 160, 150, c('a kite is like a bird', 'पतंग पक्षी जैसी है'), 15, 'primary');
      tx(d, 160, 185, c('"like" and "as" compare', '"like" और "as" तुलना करते हैं'), 14);
    }, ['like', 'kite'], {
      question: c('Which words does a simile use?', 'उपमा में कौन-से शब्द आते हैं?'),
      options: [c('like / as', 'like / as'), c('but / and', 'but / and')],
      answer: 0,
      why: c('A simile compares with "like" or "as".', 'उपमा "like" या "as" से तुलना करती है।'),
    }),
    step('allit', c('Alliteration: words that start with the same sound, like "big bright blue bag" or "funny fan".', 'अनुप्रास: एक ही ध्वनि से शुरू होने वाले शब्द, जैसे "big bright blue bag" या "funny fan"।'), d => {
      ['big', 'bright', 'blue', 'bag'].forEach((s, i) => {
        d.after(0.4);
        word(d, [20 + i * 72, 70], [84 + i * 72, 108], s, 'primary', 15);
      });
      tx(d, 160, 150, 'b  b  b  b', 22, 'accent');
      tx(d, 160, 190, c('the same first sound', 'पहली ध्वनि एक जैसी'), 14);
    }, ['like']),
    step('words', c('The kite flies and drifts. To drift is to float slowly. Other kite words: glide, dive, soar, swoop, circle.', 'पतंग उड़ती और बहती है। drift यानी धीरे-धीरे तैरना। और शब्द: glide, dive, soar, swoop, circle।'), d => {
      kite(d, 70, 90, { s: 18, tail: false });
      kite(d, 160, 70, { s: 18, tail: false, move: { at: 0.5, dur: 2, translate: [20, -10] } });
      d.path([[240, 60], [220, 100]], { stroke: 3 });
      d.path([[236, 92], [220, 100], [228, 84]], { stroke: 3 });
      tx(d, 70, 150, 'drift', 15, 'primary');
      tx(d, 160, 150, 'soar', 15, 'primary');
      tx(d, 235, 130, 'dive', 15, 'primary');
      tx(d, 160, 200, c('words for movement', 'चलने के शब्द'), 14);
    }, ['fly', 'kite']),
  ],
};

const kiteParts: Lesson = {
  id: 'english-ch5-kite-parts',
  section: 'kites',
  title: c('Parts of a kite', 'पतंग के हिस्से'),
  steps: [
    step('body', c('A kite has a nose at the top, a spine down the middle and a cover. The cover is the coloured paper.', 'पतंग के ऊपर nose, बीच में spine और ऊपर cover होता है। cover रंगीन कागज़ है।'), d => {
      const [top] = kitePoints(160, 100, 40);
      kite(d, 160, 100, { s: 40, tail: false });
      d.after(0.5);
      tx(d, 160, top[1] - 8, 'nose', 14, 'primary');
      d.line([160, 120], [160, 140], { stroke: 3, role: 'accent' });
      tx(d, 205, 125, 'spine', 14, 'accent');
      tx(d, 250, 100, 'cover', 14, 'primary');
      d.line([225, 98], [200, 98], { stroke: 2 });
    }, ['kite', 'shape']),
    step('tail', c('The tail hangs at the end. The kite line goes to the reel, which winds the line.', 'पूँछ (tail) नीचे लटकती है। kite line रील (reel) तक जाती है, जो डोर लपेटती है।'), d => {
      kite(d, 100, 70, { s: 22 });
      tx(d, 150, 140, 'tail', 14, 'primary');
      d.line([135, 135], [112, 125], { stroke: 2 });
      reel(d, 250, 150, 22);
      d.after(0.4);
      d.path([[122, 70], [170, 100], [230, 140]], { stroke: 2, role: 'accent' });
      tx(d, 195, 80, 'kite line', 14, 'accent');
      tx(d, 250, 195, 'reel', 14, 'primary');
    }, ['kite', 'line'], {
      question: c('What winds the kite line?', 'kite line को कौन लपेटता है?'),
      options: [c('The reel', 'रील (reel)'), c('The tail', 'पूँछ (tail)'), c('The nose', 'नोक (nose)')],
      answer: 0,
      why: c('The kite line is wrapped around the reel.', 'kite line रील पर लिपटी रहती है।'),
    }),
    step('cinquain', c('A cinquain has five lines: a noun, two describing words, three action words, two words for the action, and a synonym.', 'सिंक्वेन पाँच पंक्तियों की कविता है: संज्ञा, दो विशेषण, तीन क्रियाएँ, क्रिया के दो विशेषण और एक समानार्थी शब्द।'), d => {
      const lines = ['kite', 'pretty, colourful', 'flying, floating, soaring', 'quickly, happily', 'paper-bird'];
      lines.forEach((s, i) => {
        d.after(0.4);
        tx(d, 160, 52 + i * 34, s, i === 0 || i === 4 ? 17 : 15, i === 0 ? 'primary' : 'ink');
        tx(d, 30, 52 + i * 34, String(i + 1), 14, 'accent');
      });
    }, ['paragraph', 'noun', 'kite']),
  ],
};

const kiteFestival: Lesson = {
  id: 'english-ch5-kite-festival',
  section: 'kites',
  title: c('The Kite Festival', 'पतंग महोत्सव'),
  steps: [
    step('when', c('The Kite Festival is in January, at Makar Sankranti. People fly kites from terraces and rooftops.', 'पतंग महोत्सव जनवरी में, मकर संक्रांति पर होता है। लोग छतों पर पतंग उड़ाते हैं।'), d => {
      thing(d, 'sun', { at: [270, 50], size: 16 });
      kite(d, 90, 70, { s: 18 });
      kite(d, 180, 55, { s: 16 });
      thing(d, 'house', { at: [130, 200], size: 40 });
      person(d, { at: [130, 148], pose: 'throw', look: 'boy', height: 50 });
      tx(d, 250, 150, c('January', 'जनवरी'), 16, 'accent');
      tx(d, 250, 175, 'Makar Sankranti', 13);
    }, ['festival', 'kite']),
    step('where', c('It is called Uttarayan in Western India. Gujarat is the main centre. Rajasthan and Telangana celebrate it too.', 'पश्चिम भारत में इसे उत्तरायण कहते हैं। गुजरात मुख्य केंद्र है। राजस्थान और तेलंगाना में भी मनाते हैं।'), d => {
      word(d, [40, 50], [280, 86], 'Uttarayan: Western India', 'primary', 15);
      ['Gujarat (main)', 'Rajasthan', 'Telangana'].forEach((s, i) => {
        d.after(0.4);
        word(d, [40, 110 + i * 38], [200, 140 + i * 38], s, i ? 'ink' : 'accent', 14);
      });
      kite(d, 250, 150, { s: 20, tail: false });
    }, ['festival', 'india'], {
      question: c('Which state is the main centre of Uttarayan?', 'उत्तरायण का मुख्य केंद्र कौन-सा राज्य है?'),
      options: [c('Gujarat', 'गुजरात'), c('Kerala', 'केरल'), c('Odisha', 'ओडिशा')],
      answer: 0,
      why: c('Gujarat is the main centre of celebrations.', 'गुजरात उत्सव का मुख्य केंद्र है।'),
    }),
    step('other', c('Punjab flies kites at Baisakhi and Basant Panchami. People also fly kites on Independence Day.', 'पंजाब में बैसाखी और बसंत पंचमी पर पतंग उड़ती है। लोग स्वतंत्रता दिवस पर भी पतंग उड़ाते हैं।'), d => {
      kite(d, 80, 70, { s: 20 });
      kite(d, 160, 90, { s: 20 });
      kite(d, 240, 70, { s: 20 });
      tx(d, 60, 215, 'Baisakhi', 13);
      tx(d, 160, 215, 'Basant Panchami', 13);
      tx(d, 255, 215, c('15 Aug', '15 अगस्त'), 13);
    }, ['festival', 'kite']),
  ],
};

// ------------------------------------------------------------------- Ila story

const ilaStart: Lesson = {
  id: 'english-ch5-ila-start',
  section: 'ila',
  title: c('Ila and her family', 'इला और उसका परिवार'),
  steps: [
    step('meet', c('Ila Sachani lives in Moti Vavdi village, Gujarat. She makes cushions and bedcovers with a shiny needle.', 'इला सचानी गुजरात के मोटी वावडी गाँव में रहती है। वह चमकती सुई से तकिये और चादरें बनाती है।'), d => {
      front(d, { at: [90, 196], pose: 'stand', height: 110 });
      needle(d, 170, 150, 60);
      d.after(0.4);
      d.rect([200, 120], [280, 180], { stroke: 3, role: 'primary' });
      d.line([210, 135], [270, 135], { stroke: 2, dash: true });
      d.line([210, 150], [270, 150], { stroke: 2, dash: true });
      tx(d, 90, 220, 'Ila Sachani', 15, 'primary');
      tx(d, 240, 200, 'Kathiawar', 13);
    }, ['embroidery', 'colours', 'bright']),
    step('hands', c('Ila was born with hands hanging loose by her sides. She could not use them in the usual way. Other children drew and picked flowers.', 'इला के हाथ बगल में ढीले लटके थे। वह उन्हें सामान्य तरीके से नहीं चला सकती थी। दूसरे बच्चे चित्र बनाते और फूल तोड़ते थे।'), d => {
      ground(d);
      front(d, { at: [80, 196], pose: 'stand', height: 105 });
      tx(d, 80, 218, 'Ila', 14, 'primary');
      d.after(0.4);
      person(d, { at: [200, 196], pose: 'dig', look: 'girl', height: 90 });
      person(d, { at: [260, 196], pose: 'bend', look: 'boy', height: 90 });
      thing(d, 'flower', { at: [270, 150], size: 8 });
      tx(d, 230, 218, c('other children', 'दूसरे बच्चे'), 13);
    }, ['child', 'hands']),
    step('family', c('Her mother and grandmother knew Kathiawar embroidery. They taught Ila to make patterns with her feet.', 'उसकी माँ और दादी कठियावाड़ी कढ़ाई जानती थीं। उन्होंने इला को पैरों से डिज़ाइन बनाना सिखाया।'), d => {
      ground(d);
      front(d, { at: [70, 196], pose: 'stand', height: 105 });
      front(d, { at: [130, 196], pose: 'stand', height: 95 });
      d.after(0.4);
      person(d, { at: [230, 196], pose: 'sit', look: 'girl', height: 100 });
      d.line([255, 190], [285, 178], { stroke: 3, role: 'primary' });
      tx(d, 100, 220, c('mother, grandmother', 'माँ, दादी'), 13);
      tx(d, 245, 220, c('learning with feet', 'पैरों से सीखना'), 13);
    }, ['family', 'embroidery'], {
      question: c('Who taught Ila embroidery?', 'इला को कढ़ाई किसने सिखाई?'),
      options: [c('Her mother and grandmother', 'उसकी माँ और दादी'), c('A school teacher', 'स्कूल की शिक्षिका'), c('A shop owner', 'दुकानदार')],
      answer: 0,
      why: c('They knew Kathiawar embroidery and shared it with Ila.', 'वे कठियावाड़ी कढ़ाई जानती थीं और इला को सिखाया।'),
    }),
    step('thread', c('Threading a needle was hard, but Ila did not give up. She became an expert at a young age. Her brother and sister helped.', 'सुई में धागा डालना कठिन था, पर इला ने हार नहीं मानी। कम उम्र में वह माहिर हो गई। भाई-बहन ने मदद की।'), d => {
      needle(d, 90, 130, 80);
      d.after(0.5);
      tick(d, 230, 90);
      tx(d, 230, 130, c('did not give up', 'हार नहीं मानी'), 14, 'primary');
      tx(d, 130, 190, c('Kachhi, Kashmiri, Lucknawi', 'कच्छी, कश्मीरी, लखनवी'), 13);
    }, ['embroidery']),
  ],
};

const ilaFame: Lesson = {
  id: 'english-ch5-ila-fame',
  section: 'ila',
  title: c('Ila becomes famous', 'इला प्रसिद्ध होती है'),
  steps: [
    step('spread', c('Ila made designs for family and friends. They were awestruck. Soon the villagers knew her skill too.', 'इला परिवार और दोस्तों के लिए डिज़ाइन बनाती थी। वे हैरान रह गए। जल्दी गाँव वाले भी उसका हुनर जान गए।'), d => {
      front(d, { at: [80, 196], pose: 'stand', height: 90 });
      d.after(0.5);
      [140, 190, 240].forEach((x, i) => {
        d.after(0.3);
        face(d, x, 130 - i * 8, 14, true);
        d.line([x - 14, 150 - i * 8], [x - 40, 160], { stroke: 1.5, role: 'grid', dash: true });
      });
      tx(d, 190, 200, c('the news spreads', 'खबर फैलती है'), 14, 'primary');
    }, ['family']),
    step('exhibition', c('The government office in Surat showed her work at a state exhibition. People bought her creations.', 'सूरत के सरकारी कार्यालय ने उसका काम राज्य प्रदर्शनी में दिखाया। लोगों ने उसकी कृतियाँ खरीदीं।'), d => {
      d.rect([50, 50], [270, 118], { stroke: 3 });
      tx(d, 160, 42, c('state exhibition', 'राज्य प्रदर्शनी'), 14, 'primary');
      [0, 1, 2].forEach(i => {
        d.after(0.3);
        d.rect([68 + i * 62, 64], [110 + i * 62, 104], { stroke: 2 });
        d.line([74 + i * 62, 84], [104 + i * 62, 84], { stroke: 2, dash: true });
      });
      person(d, { at: [160, 196], pose: 'point', look: 'adult', height: 70 });
      tx(d, 250, 190, c('buy', 'खरीदो'), 14);
    }, ['state', 'embroidery']),
    step('awards', c('Ila joined national exhibitions and won many awards, even the President\'s Medal.', 'इला ने राष्ट्रीय प्रदर्शनियों में भाग लिया और कई पुरस्कार जीते, राष्ट्रपति पदक भी।'), d => {
      thing(d, 'star', { at: [160, 90], size: 36 });
      d.after(0.5);
      thing(d, 'star', { at: [80, 120], size: 14 });
      thing(d, 'star', { at: [240, 120], size: 14 });
      tx(d, 160, 175, c("President's Medal", 'राष्ट्रपति पदक'), 16, 'primary');
    }, ['national'], {
      question: c('Which medal did Ila receive?', 'इला को कौन-सा पदक मिला?'),
      options: [c("The President's Medal", 'राष्ट्रपति पदक'), c('A sports trophy', 'खेल की ट्रॉफ़ी'), c('A school prize', 'स्कूल का पुरस्कार')],
      answer: 0,
      why: c('She became a celebrated artist and received the President\'s Medal.', 'वह प्रसिद्ध कलाकार बनी और उसे राष्ट्रपति पदक मिला।'),
    }),
    step('free', c('Her art gave her a regular income and new independence. Challenges can be turned into victories with hard work.', 'कला से उसे नियमित आमदनी और नई आज़ादी मिली। मेहनत से कठिनाइयाँ जीत में बदल सकती हैं।'), d => {
      d.after(0.2);
      word(d, [30, 70], [130, 110], c('challenge', 'कठिनाई'), 'accent', 15);
      d.path([[135, 90], [185, 90]], { stroke: 4, role: 'primary' });
      d.path([[175, 80], [185, 90], [175, 100]], { stroke: 4, role: 'primary' });
      word(d, [190, 70], [290, 110], c('victory', 'जीत'), 'primary', 15);
      tx(d, 160, 160, c('focus + hard work + never give up', 'ध्यान + मेहनत + हार न मानना'), 13);
    }, ['share']),
  ],
};

const ilaWords: Lesson = {
  id: 'english-ch5-ila-words',
  section: 'words',
  title: c('Synonyms and antonyms', 'समानार्थी और विलोम शब्द'),
  steps: [
    step('syn', c('Synonyms mean almost the same. tiny = small. wonderful = fantastic. quiet = silent. task = work. tough = difficult.', 'समानार्थी शब्दों का अर्थ लगभग एक जैसा होता है। tiny = small, wonderful = fantastic, quiet = silent, task = work, tough = difficult।'), d => {
      ([['tiny', 'small'], ['wonderful', 'fantastic'], ['quiet', 'silent'], ['task', 'work'], ['tough', 'difficult']] as [string, string][]).forEach(([a, b], i) => {
        d.after(0.4);
        tx(d, 80, 55 + i * 34, a, 16, 'primary');
        d.line([125, 50 + i * 34], [170, 50 + i * 34], { stroke: 3 });
        d.line([125, 56 + i * 34], [170, 56 + i * 34], { stroke: 3 });
        tx(d, 240, 55 + i * 34, b, 16);
      });
    }, ['small']),
    step('anti', c('Antonyms mean the opposite. tiny - huge. wonderful - terrible. quiet - noisy. task - pastime. tough - easy.', 'विलोम शब्दों का अर्थ उलटा होता है। tiny - huge, wonderful - terrible, quiet - noisy, task - pastime, tough - easy।'), d => {
      ([['tiny', 'huge'], ['wonderful', 'terrible'], ['quiet', 'noisy'], ['task', 'pastime'], ['tough', 'easy']] as [string, string][]).forEach(([a, b], i) => {
        d.after(0.4);
        tx(d, 80, 55 + i * 34, a, 16, 'primary');
        d.path([[125, 50 + i * 34], [170, 50 + i * 34]], { stroke: 3, role: 'accent' });
        d.path([[135, 44 + i * 34], [125, 50 + i * 34], [135, 56 + i * 34]], { stroke: 3, role: 'accent' });
        d.path([[160, 44 + i * 34], [170, 50 + i * 34], [160, 56 + i * 34]], { stroke: 3, role: 'accent' });
        tx(d, 240, 55 + i * 34, b, 16);
      });
    }, [], {
      question: c('What is the antonym of "tough"?', '"tough" का विलोम क्या है?'),
      options: [c('easy', 'easy'), c('difficult', 'difficult'), c('hard', 'hard')],
      answer: 0,
      why: c('"Tough" means hard; its opposite is "easy".', '"Tough" यानी कठिन; उसका उलटा "easy" है।'),
    }),
  ],
};

// ------------------------------------------------------------- War Memorial

const memorial: Lesson = {
  id: 'english-ch5-war-memorial',
  section: 'memorial',
  title: c('National War Memorial', 'राष्ट्रीय युद्ध स्मारक'),
  steps: [
    step('what', c('The National War Memorial in New Delhi was made in February 2019. It honours our brave soldiers.', 'नई दिल्ली का राष्ट्रीय युद्ध स्मारक फरवरी 2019 में बना। यह हमारे बहादुर सैनिकों का सम्मान करता है।'), d => {
      d.rect([100, 90], [220, 170], { stroke: 3 });
      d.rect([80, 170], [240, 186], { stroke: 3 });
      tx(d, 160, 138, 'Memorial', 16, 'primary');
      d.after(0.5);
      front(d, { at: [50, 196], pose: 'stand', height: 70 });
      front(d, { at: [270, 196], pose: 'stand', height: 70 });
      tx(d, 160, 66, c('Feb 2019', 'फरवरी 2019'), 14);
    }, ['national', 'india']),
    step('flame', c('The eternal flame (Amar Jawan Jyoti) glows in silence. We remember their courage and sacrifice with pride.', 'अमर जवान ज्योति मौन में जलती रहती है। हम गर्व से उनके साहस और बलिदान को याद करते हैं।'), d => {
      thing(d, 'diya', { at: [160, 170], size: 30 });
      d.after(0.5);
      d.poly([[160, 70], [172, 105], [160, 125], [148, 105]], { stroke: 3, role: 'accent' });
      heart(d, 90, 100, 14, 'accent');
      heart(d, 230, 100, 14, 'accent');
      tx(d, 160, 215, 'Amar Jawan Jyoti', 14, 'primary');
    }, ['india'], {
      question: c('What does the eternal flame remind us of?', 'अनंत ज्योति हमें क्या याद दिलाती है?'),
      options: [c('Soldiers\' courage and sacrifice', 'सैनिकों का साहस और बलिदान'), c('A festival of kites', 'पतंग का त्योहार'), c('A kind of embroidery', 'एक तरह की कढ़ाई')],
      answer: 0,
      why: c('The flame honours the sacrifice of our soldiers.', 'ज्योति हमारे सैनिकों के बलिदान का सम्मान करती है।'),
    }),
  ],
};

// quiet use of helpers kept for tests
export const KITE_COUNT = KITE_PARTS.length;

export const CHAPTER_5: Chapter = {
  subject: 'english',
  number: 5,
  topicId: 'class6.english.5',
  title: { en: 'Culture and Tradition', hi: 'संस्कृति और परंपरा' },
  sections: [
    { id: 'passage', title: SECTIONS.passage, ref: '5' },
    { id: 'art', title: SECTIONS.art, ref: '5' },
    { id: 'kites', title: SECTIONS.kites, ref: '5' },
    { id: 'ila', title: SECTIONS.ila, ref: '5' },
    { id: 'memorial', title: SECTIONS.memorial, ref: '5' },
    { id: 'words', title: SECTIONS.words, ref: '5' },
  ],
  lessons: [bharat, ekBharat, aipan, dhokra, shellToys, aboutArt, kitesPoem, poemTricks, kiteParts, kiteFestival, ilaStart, ilaFame, memorial, sequence, present, quantity, ilaWords],
};
