/**
 * Picture lessons for Class 5 Arts, chapter 5: Spreading the Message (संदेश का प्रचार-प्रसार). Book: Bansuri,
 * eebu105.pdf / ehbu105.pdf. Lesson ids start with `c5-arts-ch5-`. Test: __tests__/lineart/class5/arts/chapter5.test.ts.
 *
 * Book order: ways to share news of a school event, poster topics, Basics of Poster Design (pictures and few words),
 * Emphasis (size, bright colour, highlight or underline), Order of Importance (newspaper headlines; the poster for the
 * missing pet Rangu), Activity 5.1 Create Your Poster in eight steps, design in adverts, and the summative invitation
 * card. 'Speaking to others' about an event is shown as telling people face to face. A bright colour is always drawn as
 * a strong solid fill next to light outlines, never by colour alone.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  box,
  cap,
  hand,
  label,
  newspaper,
  smallPrint,
  tick,
  underline,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Ways to share news of a school event (page 41). */
export const SHARE_WAYS = [cap('Telling people', 'लोगों को बताना'), cap('Posters', 'पोस्टर'), cap('Invitation cards', 'निमंत्रण पत्र'), cap('Online messages', 'ऑनलाइन संदेश')] as const;

/** Topics posters remind people about (page 41). */
export const POSTER_TOPICS = [
  cap('Road safety', 'सड़क-सुरक्षा'),
  cap('Personal safety', 'व्यक्तिगत सुरक्षा'),
  cap('Cleanliness', 'स्वच्छता'),
  cap('Nutrition and hygiene', 'पोषण और स्वास्थ्य'),
  cap('Good habits', 'अच्छी आदतें'),
  cap('School rules', 'विद्यालय के नियम'),
] as const;

/** Three ways to give a part emphasis (page 43). */
export const EMPHASIS_WAYS = [cap('Big size', 'बड़ा आकार'), cap('Bright colour', 'चमकदार रंग'), cap('Highlight or underline', 'उभारना या रेखांकित करना')] as const;

/** The missing-pet poster (page 44), most important part first. */
export const RANGU_POSTER = [
  { part: cap('Photo of Rangu', 'रंगू का चित्र'), rank: cap('Most important', 'अति महत्त्वपूर्ण') },
  { part: cap('The word MISSING', '‘लापता’ शब्द'), rank: cap('Very important', 'बहुत महत्त्वपूर्ण') },
  { part: cap('Contact details', 'संपर्क विवरण'), rank: cap('Less important', 'कम महत्त्वपूर्ण') },
] as const;

/** The eight steps of Activity 5.1 (pages 46-47), in order. */
export const POSTER_STEPS = [
  cap('Choose a message', 'संदेश चुनो'),
  cap('Plan the pictures and sizes', 'चित्र और आकार तय करो'),
  cap('Write a short phrase', 'छोटा वाक्यांश लिखो'),
  cap('Plan the order of importance', 'प्राथमिकता क्रम तय करो'),
  cap('Make a rough layout', 'प्रारंभिक रूपरेखा बनाओ'),
  cap('Check the layout', 'रूपरेखा जाँचो'),
  cap('Draw margin and guide lines', 'हाशिया और रेखाएँ खींचो'),
  cap('Draw, add details, colour', 'चित्र, विवरण और रंग'),
] as const;

/** The poster sheet and its margin (page 47). */
export const POSTER_SHEET = 'A3';
export const MARGIN_CM = 3;

const SECTIONS: Section[] = [
  { id: 'share', title: cap('Sharing news of an event', 'कार्यक्रम की सूचना देना'), ref: '5' },
  { id: 'design', title: cap('Basics of poster design', 'पोस्टर डिज़ाइन के मूल तत्व'), ref: '5' },
  { id: 'create', title: cap('Create your poster', 'अपना पोस्टर बनाओ'), ref: '5.1' },
  { id: 'adverts', title: cap('Design in adverts and cards', 'विज्ञापन और कार्ड में डिज़ाइन'), ref: '5.1' },
];

/** A poster sheet from `a` to `b`. */
function sheet(d: Draw, a: Pt, b: Pt, at: number): void {
  d.rect(a, b, { stroke: 2.5, at });
}

/** The poster for the missing pet Rangu inside the sheet from `a` to `b`, with its parts drawn in order. */
function ranguPoster(d: Draw, a: Pt, b: Pt, at: number): void {
  const [x0, y0] = a;
  const [x1, y1] = b;
  const cx = (x0 + x1) / 2;
  const h = y1 - y0;
  sheet(d, a, b, at);
  d.rect([x0 + 10, y0 + 10], [x1 - 10, y0 + h * 0.55], { stroke: 2, at: at + 0.2 });
  animal(d, 'dog', { at: [cx, y0 + h * 0.5], scale: (h * 0.24) / 60, start: at + 0.4 });
  label(d, [cx, y0 + h * 0.72], cap('MISSING!', 'लापता!'), { at: at + 0.9, size: 20 });
  smallPrint(d, x0 + 14, x1 - 14, y0 + h * 0.84, 2, { at: at + 1.2 });
}

// ---------------------------------------------------------------------------------------------------
// Sharing news of an event (chapter opening)

const shareNews: Lesson = {
  id: 'c5-arts-ch5-share-news',
  section: 'share',
  title: cap('Spreading the word', 'सूचना फैलाना'),
  steps: [
    step(
      'event',
      cap('School events are fun but need a lot of planning. We want many people to know about them and come.', 'विद्यालय के कार्यक्रम आनंददायक होते हैं पर बहुत तैयारी माँगते हैं। हम चाहते हैं कि बहुत लोग जानें और आएँ।'),
      d => {
        ground(d, 200);
        thing(d, 'school', { at: [80, 200], size: 60, start: 0.2 });
        front(d, { at: [180, 200], pose: 'wave', look: 'girl', height: 90, start: 0.8 });
        front(d, { at: [230, 200], pose: 'clap', look: 'boy', height: 90, start: 1 });
        front(d, { at: [280, 200], pose: 'armsUp', look: 'woman', height: 100, start: 1.2 });
      },
      ['school', 'event', 'plan'],
    ),
    step(
      'ways',
      cap('We can tell people face to face, or use posters, invitation cards and online messages.', 'हम लोगों को आमने-सामने बता सकते हैं, या पोस्टर, निमंत्रण पत्र और ऑनलाइन संदेश का उपयोग कर सकते हैं।'),
      d => {
        const spots: Pt[] = [[44, 90], [124, 90], [204, 90], [256, 90]];
        front(d, { at: [30, 130], pose: 'wave', look: 'boy', height: 60, start: 0.2 });
        front(d, { at: [60, 130], pose: 'stand', look: 'girl', height: 56, start: 0.3 });
        sheet(d, [100, 40], [148, 130], 0.6);
        label(d, [124, 74], cap('Fair', 'मेला'), { at: 0.8, size: 13 });
        smallPrint(d, 106, 142, 96, 3, { at: 0.9 });
        box(d, [180, 60], [228, 120], { at: 1.1 });
        d.line([204, 60], [204, 120], { stroke: 1.5, dash: true, at: 1.2 });
        d.rect([262, 40], [306, 130], { stroke: 2.5, at: 1.5 });
        box(d, [268, 60], [300, 78], { at: 1.7 });
        box(d, [268, 88], [300, 106], { at: 1.8 });
        SHARE_WAYS.forEach((w, i) => label(d, [spots[i]?.[0] ?? 0, 160 + (i % 2) * 24], w, { at: 0.4 + i * 0.4, size: 12 }));
      },
      ['message', 'card', 'phone'],
    ),
    step(
      'remember',
      cap('A poster or card should look attractive. It should also make the details easy to remember.', 'पोस्टर या कार्ड आकर्षक दिखना चाहिए। उसकी जानकारी भी आसानी से याद रहनी चाहिए।'),
      d => {
        sheet(d, [100, 20], [220, 220], 0.2);
        label(d, [160, 60], cap('Sports Day', 'खेल दिवस'), { at: 0.4, size: 20 });
        thing(d, 'ball', { at: [160, 112], size: 28, start: 0.8 });
        label(d, [160, 170], cap('Friday, 10 am', 'शुक्रवार, सुबह 10 बजे'), { at: 1.2, size: 14 });
        smallPrint(d, 116, 204, 192, 2, { at: 1.4 });
      },
      ['remember', 'event'],
    ),
    step(
      'topics',
      cap('Posters can remind people of big topics: safety on roads and for ourselves, clean places, healthy food, good habits and school rules.', 'पोस्टर लोगों को ज़रूरी विषय याद दिला सकते हैं: सड़क पर और अपनी सुरक्षा, साफ़ जगहें, सेहतमंद भोजन, अच्छी आदतें और विद्यालय के नियम।'),
      d => {
        POSTER_TOPICS.forEach((t, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const a: Pt = [8 + col * 156, 6 + row * 78];
          sheet(d, a, [a[0] + 148, a[1] + 72], 0.2 + i * 0.3);
          label(d, [a[0] + 74, a[1] + 62], t, { at: 0.3 + i * 0.3, size: 12 });
        });
        road(d, [82, 30], 0.4);
        hand(d, [238, 32], 9, { at: 0.7 });
        thing(d, 'bucket', { at: [82, 110], size: 14, start: 1 });
        thing(d, 'apple', { at: [238, 110], size: 14, start: 1.3 });
        thing(d, 'book', { at: [82, 188], size: 18, start: 1.6 });
        thing(d, 'school', { at: [238, 204], size: 20, start: 1.9 });
      },
      ['cleanliness', 'hygiene', 'nutrition', 'rule'],
      ask(
        cap('Which of these is a poster topic named in the book?', 'इनमें से कौन-सा किताब में दिया पोस्टर विषय है?'),
        cap('Road safety', 'सड़क-सुरक्षा'),
        [cap('Your best toy', 'तुम्हारा पसंदीदा खिलौना'), cap('A secret plan', 'एक गुप्त योजना')],
        cap('Posters remind people of important topics like road safety and cleanliness.', 'पोस्टर लोगों को सड़क-सुरक्षा और स्वच्छता जैसे ज़रूरी विषय याद दिलाते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Basics of poster design: emphasis and order of importance

const posterBasics: Lesson = {
  id: 'c5-arts-ch5-poster-basics',
  section: 'design',
  title: cap('What makes a poster work', 'पोस्टर कैसे काम करता है'),
  steps: [
    step(
      'mix',
      cap('A poster mixes pictures and a few words. It catches our eye and gives its message quickly.', 'पोस्टर में चित्र और कुछ शब्द मिले होते हैं। यह ध्यान खींचता है और संदेश जल्दी पहुँचाता है।'),
      d => {
        sheet(d, [90, 14], [230, 226], 0.2);
        label(d, [160, 52], cap('Wash your hands', 'हाथ धोओ'), { at: 0.4, size: 16 });
        hands(d, [160, 120], 0.8);
        smallPrint(d, 104, 216, 190, 3, { at: 1.4 });
        label(d, [276, 60], cap('Picture', 'चित्र'), { at: 1.6, size: 12 });
        arrow(d, [262, 70], [200, 110], { at: 1.7 });
        label(d, [40, 60], cap('Few words', 'कुछ शब्द'), { at: 1.9, size: 12 });
        arrow(d, [50, 70], [96, 52], { at: 2 });
      },
      ['message', 'attention'],
    ),
    step(
      'first',
      cap('Look at a poster. What do you see first? Usually the biggest, boldest part catches your eye.', 'पोस्टर देखो। सबसे पहले क्या दिखता है? प्रायः सबसे बड़ा और गाढ़ा भाग ध्यान खींचता है।'),
      d => {
        sheet(d, [90, 14], [230, 226], 0.2);
        label(d, [160, 52], cap('Wash your hands', 'हाथ धोओ'), { at: 0.2, size: 16 });
        hands(d, [160, 120], 0.2);
        smallPrint(d, 104, 216, 190, 3, { at: 0.2 });
        badge(d, [70, 46], 1, { at: 0.8 });
        badge(d, [70, 120], 2, { at: 1.2 });
        badge(d, [70, 196], 3, { at: 1.6 });
      },
      ['attention', 'size'],
      ask(
        cap('Why does a poster use only a few words?', 'पोस्टर में कम शब्द क्यों होते हैं?'),
        cap('So the message is quick to get', 'ताकि संदेश जल्दी समझ आए'),
        [cap('Because paper is costly', 'क्योंकि कागज़ महँगा है'), cap('To hide the message', 'संदेश छिपाने के लिए')],
        cap('Pictures and a few words let people get the message at a glance.', 'चित्र और कुछ शब्दों से लोग एक नज़र में संदेश समझ लेते हैं।'),
        0,
      ),
    ),
  ],
};

/** A short stretch of road with a dashed middle line, centred at `c`: the road-safety picture. */
function road(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.line([x - 40, y - 12], [x + 40, y - 12], { stroke: 2.5, at });
  d.line([x - 40, y + 12], [x + 40, y + 12], { stroke: 2.5, at });
  d.line([x - 36, y], [x + 36, y], { stroke: 2, dash: true, at: at + 0.1 });
}

/** Two hands under drops of water: the picture on the hand-washing poster. */
function hands(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.path([[x - 40, y + 30], [x - 30, y + 6], [x - 6, y], [x - 4, y + 30]], { stroke: 2.5, at });
  d.path([[x + 40, y + 30], [x + 30, y + 6], [x + 6, y], [x + 4, y + 30]], { stroke: 2.5, at: at + 0.1 });
  [-12, 0, 12].forEach((dx, i) => thing(d, 'drop', { at: [x + dx, y - 26 + (i % 2) * 8], size: 7, start: at + 0.2 + i * 0.1 }));
}

const emphasis: Lesson = {
  id: 'c5-arts-ch5-emphasis',
  section: 'design',
  title: cap('Emphasis', 'प्रमुखता'),
  steps: [
    step(
      'what',
      cap('Emphasis means giving one part more importance than the rest. It pulls the eye to the main message.', 'प्रमुखता का अर्थ है एक भाग को बाकी से ज़्यादा महत्त्व देना। यह आँखों को मुख्य संदेश तक ले जाती है।'),
      d => {
        [[60, 80], [110, 160], [250, 70], [270, 170], [60, 190]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 12, { stroke: 2, at: 0.2 + i * 0.1 }));
        d.circle([170, 120], 44, { stroke: 4, fill: 'ink', fillOpacity: 0.6, at: 0.9 });
        label(d, [170, 196], cap('Your eye goes here', 'आँख यहीं जाती है'), { at: 1.3, size: 13 });
      },
      ['attention', 'priority'],
    ),
    step(
      'ways',
      cap('Make a part stand out: make it big, give it a bright colour, or highlight or underline it.', 'किसी भाग को उभारो: उसे बड़ा करो, चमकदार रंग दो, या उसे उभारो या रेखांकित करो।'),
      d => {
        label(d, [60, 70], cap('BIG', 'बड़ा'), { at: 0.2, size: 34 });
        label(d, [60, 120], cap('small', 'छोटा'), { at: 0.3, size: 13 });
        d.circle([160, 70], 24, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.9, at: 0.8 });
        d.circle([160, 128], 18, { role: 'grid', stroke: 2, at: 0.9 });
        d.rect([222, 52], [306, 80], { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 0.3, at: 1.4 });
        label(d, [264, 72], cap('SAVE', 'बचाओ'), { at: 1.3, size: 16 });
        label(d, [264, 120], cap('WATER', 'पानी'), { at: 1.5, size: 16 });
        underline(d, 228, 300, 128, { at: 1.7 });
        label(d, [60, 200], EMPHASIS_WAYS[0], { at: 2, size: 12 });
        label(d, [160, 200], EMPHASIS_WAYS[1], { at: 2.2, size: 12 });
        label(d, [262, 200], cap('Highlight, underline', 'उभार, रेखांकन'), { at: 2.4, size: 12 });
      },
      ['size', 'bright', 'underline'],
    ),
    step(
      'poster',
      cap('In this poster, the drop is big and strong, so you see it first. The small words come after.', 'इस पोस्टर में बूँद बड़ी और गाढ़ी है, इसलिए पहले दिखती है। छोटे शब्द बाद में दिखते हैं।'),
      d => {
        sheet(d, [90, 10], [230, 230], 0.2);
        thing(d, 'drop', { at: [160, 90], size: 56, start: 0.4 });
        label(d, [160, 186], cap('Every drop counts', 'हर बूँद कीमती'), { at: 1, size: 15 });
        underline(d, 104, 216, 194, { at: 1.3 });
        smallPrint(d, 104, 216, 210, 2, { at: 1.5 });
      },
      ['size', 'attention', 'water'],
      ask(
        cap('Which of these gives a part emphasis?', 'इनमें से कौन-सा किसी भाग को प्रमुखता देता है?'),
        cap('Making it big', 'उसे बड़ा बनाना'),
        [cap('Making it tiny and pale', 'उसे बहुत छोटा और फीका बनाना'), cap('Hiding it in a corner', 'उसे कोने में छिपाना')],
        cap('Big size, a bright colour, a highlight or an underline all give emphasis.', 'बड़ा आकार, चमकदार रंग, उभार या रेखांकन, सभी प्रमुखता देते हैं।'),
        2,
      ),
    ),
  ],
};

const orderOfImportance: Lesson = {
  id: 'c5-arts-ch5-order',
  section: 'design',
  title: cap('Order of importance', 'प्राथमिकता क्रम'),
  steps: [
    step(
      'newspaper',
      cap('In a newspaper, the main headlines are big and bold, so we read them first. Less important news is printed smaller.', 'समाचार-पत्र में मुख्य शीर्षक बड़े और गाढ़े होते हैं, इसलिए पहले पढ़े जाते हैं। कम ज़रूरी समाचार छोटे छपते हैं।'),
      d => {
        newspaper(d, [60, 20], [260, 220], { at: 0.2 });
        label(d, [292, 34], '1', { at: 1.2, size: 16 });
        arrow(d, [284, 30], [266, 30], { at: 1.3 });
        label(d, [292, 200], '2', { at: 1.6, size: 16 });
        arrow(d, [284, 196], [266, 196], { at: 1.7 });
      },
      ['order', 'priority', 'size'],
    ),
    step(
      'rangu',
      cap('Rangu the pet is missing. On the poster, Rangu’s photo gets the most space. The word MISSING comes next.', 'पालतू रंगू लापता है। पोस्टर में रंगू के चित्र को सबसे ज़्यादा जगह मिली है। उसके बाद ‘लापता’ शब्द आता है।'),
      d => {
        ranguPoster(d, [90, 10], [230, 230], 0.2);
        badge(d, [70, 70], 1, { at: 1.6 });
        badge(d, [70, 168], 2, { at: 1.8 });
        badge(d, [70, 200], 3, { at: 2 });
      },
      ['missing', 'pet', 'priority'],
    ),
    step(
      'contact',
      cap('Sanju and Neema’s phone number is needed too, but it is less important, so it gets less space.', 'संजू और नीमा का फ़ोन नंबर भी ज़रूरी है, पर कम महत्त्वपूर्ण है, इसलिए उसे कम जगह मिली है।'),
      d => {
        ranguPoster(d, [20, 10], [160, 230], 0);
        RANGU_POSTER.forEach((r, i) => {
          const y = 60 + i * 64;
          label(d, [240, y], r.part, { at: 0.6 + i * 0.5, size: 13 });
          label(d, [240, y + 20], r.rank, { at: 0.8 + i * 0.5, size: 12 });
        });
      },
      ['phone', 'order', 'hierarchy'],
      ask(
        cap('On the missing-pet poster, what gets the most space?', 'लापता पालतू के पोस्टर में सबसे ज़्यादा जगह किसे मिली?'),
        cap('The pet’s photo', 'पालतू का चित्र'),
        [cap('The phone number', 'फ़ोन नंबर'), cap('The owner’s name', 'मालिक का नाम')],
        cap('The photo is most important, so it is biggest. MISSING comes next, then the contact.', 'चित्र सबसे महत्त्वपूर्ण है, इसलिए सबसे बड़ा है। फिर ‘लापता’, फिर संपर्क।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Create your poster (Activity 5.1)

const posterPlan: Lesson = {
  id: 'c5-arts-ch5-poster-plan',
  section: 'create',
  title: cap('Plan your poster', 'अपने पोस्टर की योजना'),
  steps: [
    step(
      'message',
      cap('Step 1: Choose a message for your friends, like a clean classroom, road safety or everyday hygiene.', 'चरण 1: मित्रों के लिए एक संदेश चुनो, जैसे साफ़ कक्षा, सड़क-सुरक्षा या रोज़ की स्वच्छता।'),
      d => {
        badge(d, [30, 30], 1, { at: 0 });
        thing(d, 'bucket', { at: [70, 120], size: 30, start: 0.2 });
        road(d, [160, 120], 0.5);
        front(d, { at: [160, 180], pose: 'stand', look: 'girl', height: 40, start: 0.6 });
        hands(d, [260, 120], 0.8);
        label(d, [70, 200], cap('Clean classroom', 'साफ़ कक्षा'), { at: 0.4, size: 12 });
        label(d, [160, 200], cap('Road safety', 'सड़क-सुरक्षा'), { at: 0.7, size: 12 });
        label(d, [260, 200], cap('Hygiene', 'स्वच्छता'), { at: 1, size: 12 });
      },
      ['message', 'cleanliness', 'hygiene'],
    ),
    step(
      'pictures',
      cap('Step 2: Plan the pictures you want and decide how big each one should be.', 'चरण 2: तय करो कि कौन-से चित्र चाहिए और हर एक कितना बड़ा होगा।'),
      d => {
        badge(d, [30, 30], 2, { at: 0 });
        thing(d, 'bucket', { at: [120, 120], size: 60, start: 0.3 });
        thing(d, 'brush', { at: [230, 140], size: 26, start: 0.8 });
        label(d, [120, 210], cap('Big', 'बड़ा'), { at: 0.6, size: 13 });
        label(d, [230, 210], cap('Small', 'छोटा'), { at: 1, size: 13 });
      },
      ['plan', 'size'],
    ),
    step(
      'phrase',
      cap('Step 3: Write a short phrase for your message. Ask your teacher to check the grammar and spelling.', 'चरण 3: संदेश के लिए छोटा वाक्यांश लिखो। व्याकरण और वर्तनी जाँचने के लिए शिक्षक से कहो।'),
      d => {
        badge(d, [30, 30], 3, { at: 0 });
        box(d, [30, 70], [240, 130], { at: 0.2 });
        label(d, [135, 108], cap('Keep our class clean!', 'अपनी कक्षा साफ़ रखो!'), { at: 0.5, size: 16 });
        person(d, { at: [290, 230], pose: 'point', look: 'woman', height: 90, facing: 'left', start: 1 });
        tick(d, [100, 180], { at: 1.6 });
        label(d, [150, 186], cap('Checked', 'जाँचा गया'), { at: 1.7, size: 13 });
      },
      ['grammar', 'teacher'],
    ),
    step(
      'hierarchy',
      cap('Step 4: Plan the order of importance for the pictures and words, from most to least important.', 'चरण 4: चित्रों और शब्दों का प्राथमिकता क्रम तय करो, सबसे ज़्यादा से सबसे कम महत्त्वपूर्ण तक।'),
      d => {
        badge(d, [30, 30], 4, { at: 0 });
        const rows: Array<[Bi, number]> = [
          [cap('Bucket picture', 'बाल्टी का चित्र'), 120],
          [cap('Keep our class clean!', 'अपनी कक्षा साफ़ रखो!'), 90],
          [cap('Class 5', 'कक्षा 5'), 56],
        ];
        rows.forEach(([t, w], i) => {
          badge(d, [70, 70 + i * 56], i + 1, { at: 0.3 + i * 0.4 });
          d.rect([96, 56 + i * 56], [96 + w * 1.6, 84 + i * 56], { stroke: 2, fill: 'ink', fillOpacity: 0.15 * (3 - i), at: 0.4 + i * 0.4 });
          label(d, [100 + w * 0.8, 75 + i * 56], t, { at: 0.5 + i * 0.4, size: 12 });
        });
      },
      ['hierarchy', 'priority', 'order'],
      ask(
        cap('What is the order of importance?', 'प्राथमिकता क्रम क्या है?'),
        cap('Most to least important parts', 'सबसे ज़्यादा से कम महत्त्वपूर्ण भाग'),
        [cap('The order of colours', 'रंगों का क्रम'), cap('The size of the paper', 'कागज़ का आकार')],
        cap('It is the plan of which part people should notice first, next and last.', 'यह योजना है कि लोग कौन-सा भाग पहले, फिर और अंत में देखें।'),
        0,
      ),
    ),
  ],
};

const posterMake: Lesson = {
  id: 'c5-arts-ch5-poster-make',
  section: 'create',
  title: cap('Make your poster', 'अपना पोस्टर बनाओ'),
  steps: [
    step(
      'layout',
      cap('Step 5: Make a rough layout. Decide where the words go and how much space they take.', 'चरण 5: प्रारंभिक रूपरेखा बनाओ। तय करो कि शब्द कहाँ आएँगे और कितनी जगह लेंगे।'),
      d => {
        badge(d, [30, 30], 5, { at: 0 });
        sheet(d, [90, 14], [230, 226], 0.2);
        d.rect([104, 28], [216, 60], { stroke: 1.5, dash: true, at: 0.5 });
        d.rect([104, 70], [216, 170], { stroke: 1.5, dash: true, at: 0.8 });
        d.rect([104, 180], [216, 210], { stroke: 1.5, dash: true, at: 1.1 });
        label(d, [270, 48], cap('Words', 'शब्द'), { at: 0.6, size: 12 });
        label(d, [270, 124], cap('Picture', 'चित्र'), { at: 0.9, size: 12 });
        label(d, [270, 200], cap('Details', 'विवरण'), { at: 1.2, size: 12 });
      },
      ['rough', 'plan'],
    ),
    step(
      'check',
      cap('Step 6: Check the layout. Is the most important part seen first? Do your eyes move in the order you planned?', 'चरण 6: रूपरेखा जाँचो। क्या सबसे ज़रूरी भाग पहले दिखता है? क्या आँखें तय क्रम में चलती हैं?'),
      d => {
        badge(d, [30, 30], 6, { at: 0 });
        sheet(d, [90, 14], [230, 226], 0);
        d.rect([104, 70], [216, 170], { stroke: 1.5, dash: true, at: 0 });
        d.rect([104, 28], [216, 60], { stroke: 1.5, dash: true, at: 0 });
        d.rect([104, 180], [216, 210], { stroke: 1.5, dash: true, at: 0 });
        label(d, [276, 96], cap('Seen first?', 'पहले दिखा?'), { at: 0.5, size: 13 });
        arrow(d, [264, 106], [194, 120], { at: 0.6 });
        badge(d, [126, 120], 1, { at: 0.3 });
        badge(d, [126, 44], 2, { at: 0.8 });
        badge(d, [126, 195], 3, { at: 1.3 });
      },
      ['order', 'attention'],
    ),
    step(
      'margin',
      cap('Step 7: Take an A3 sheet. Draw a 3 cm margin on all four sides, then light guide lines to keep words straight.', 'चरण 7: A3 कागज़ लो। चारों ओर 3 सेंटीमीटर का हाशिया खींचो, फिर शब्द सीधे लिखने के लिए हल्की रेखाएँ।'),
      d => {
        badge(d, [30, 30], 7, { at: 0 });
        sheet(d, [80, 10], [240, 230], 0.2);
        d.rect([100, 30], [220, 210], { stroke: 1.5, dash: true, at: 0.6 });
        [50, 64, 78].forEach((y, i) => d.line([100, y], [220, y], { role: 'grid', stroke: 1.5, at: 1 + i * 0.1 }));
        arrow(d, [276, 74], [232, 74], { at: 1.4 });
        label(d, [284, 96], cap('3 cm', '3 सेमी'), { at: 1.5, size: 14 });
        thing(d, 'ruler', { at: [40, 160], size: 30, start: 1.6 });
      },
      ['margin', 'ruler'],
      ask(
        cap('How wide is the margin on the A3 sheet?', 'A3 कागज़ पर हाशिया कितना चौड़ा है?'),
        cap('3 cm on all four sides', 'चारों ओर 3 सेमी'),
        [cap('1 cm on top only', 'केवल ऊपर 1 सेमी'), cap('No margin', 'कोई हाशिया नहीं')],
        cap('A 3 cm margin on every side keeps the poster neat.', 'हर ओर 3 सेमी का हाशिया पोस्टर को साफ़-सुथरा रखता है।'),
        2,
      ),
    ),
    step(
      'finish',
      cap('Step 8: Draw the pictures, add details and colour your poster.', 'चरण 8: चित्र बनाओ, विवरण जोड़ो और पोस्टर में रंग भरो।'),
      d => {
        badge(d, [30, 30], 8, { at: 0 });
        sheet(d, [80, 10], [240, 230], 0);
        label(d, [160, 52], cap('Keep our class clean!', 'अपनी कक्षा साफ़ रखो!'), { at: 0.3, size: 14 });
        underline(d, 96, 224, 60, { at: 0.6 });
        thing(d, 'bucket', { at: [160, 130], size: 50, start: 0.8 });
        smallPrint(d, 100, 220, 200, 2, { at: 1.4 });
        thing(d, 'brush', { at: [276, 160], size: 24, start: 1.6 });
      },
      ['colour', 'draw'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Design in adverts and invitation cards

const adverts: Lesson = {
  id: 'c5-arts-ch5-adverts',
  section: 'adverts',
  title: cap('Design in adverts', 'विज्ञापनों में डिज़ाइन'),
  steps: [
    step(
      'cut',
      cap('Adverts use the same design ideas. Cut small adverts from old newspapers or magazines and paste them in your book.', 'विज्ञापनों में भी यही डिज़ाइन सिद्धांत होते हैं। पुराने समाचार-पत्रों से छोटे विज्ञापन काटकर अपनी किताब में चिपकाओ।'),
      d => {
        newspaper(d, [20, 30], [140, 210], { at: 0.2 });
        thing(d, 'scissors', { at: [170, 120], size: 22, start: 1 });
        d.rect([200, 60], [300, 180], { stroke: 2.5, dash: true, at: 1.4 });
        label(d, [250, 110], cap('SALE', 'सेल'), { at: 1.6, size: 22 });
        smallPrint(d, 212, 288, 140, 3, { at: 1.8 });
      },
      ['advertisement'],
    ),
    step(
      'mark',
      cap('Mark the emphasis in each advert, and number its parts in their order of importance.', 'हर विज्ञापन में प्रमुखता पर निशान लगाओ, और उसके भागों को प्राथमिकता क्रम में अंक दो।'),
      d => {
        d.rect([90, 30], [230, 210], { stroke: 2.5, at: 0 });
        label(d, [160, 90], cap('SALE', 'सेल'), { at: 0, size: 30 });
        d.circle([160, 80], 54, { role: 'accent', stroke: 3, at: 0.6 });
        smallPrint(d, 106, 214, 150, 4, { at: 0 });
        badge(d, [60, 80], 1, { at: 1 });
        badge(d, [60, 160], 2, { at: 1.3 });
      },
      ['advertisement', 'priority'],
      ask(
        cap('Where else are design principles used?', 'डिज़ाइन सिद्धांत और कहाँ उपयोग होते हैं?'),
        cap('In advertisements', 'विज्ञापनों में'),
        [cap('Only in maths books', 'केवल गणित की किताबों में'), cap('Nowhere else', 'और कहीं नहीं')],
        cap('Adverts also use emphasis and the order of importance to catch your eye.', 'विज्ञापन भी ध्यान खींचने के लिए प्रमुखता और प्राथमिकता क्रम का उपयोग करते हैं।'),
        1,
      ),
    ),
  ],
};

const invitation: Lesson = {
  id: 'c5-arts-ch5-invitation',
  section: 'adverts',
  title: cap('Make an invitation card', 'निमंत्रण पत्र बनाओ'),
  steps: [
    step(
      'format',
      cap('Make an invitation card for a family event, like a wedding or a new home. First choose its size and its fold.', 'किसी पारिवारिक कार्यक्रम, जैसे विवाह या गृह प्रवेश, के लिए निमंत्रण पत्र बनाओ। पहले उसका आकार और मोड़ तय करो।'),
      d => {
        d.rect([30, 50], [130, 190], { stroke: 2.5, at: 0.2 });
        label(d, [80, 214], cap('Flat card', 'सपाट कार्ड'), { at: 0.4, size: 12 });
        d.poly([[180, 50], [240, 60], [240, 200], [180, 190]], { stroke: 2.5, at: 0.8 });
        d.poly([[240, 60], [300, 50], [300, 190], [240, 200]], { stroke: 2.5, at: 1 });
        label(d, [240, 222], cap('Single fold', 'एक मोड़'), { at: 1.2, size: 12 });
      },
      ['card', 'wedding', 'size'],
    ),
    step(
      'design',
      cap('Draw a border design. Add pictures that show the event, and write clear words: what, when and where.', 'किनारे की सजावट बनाओ। कार्यक्रम दिखाने वाले चित्र जोड़ो, और साफ़ शब्द लिखो: क्या, कब और कहाँ।'),
      d => {
        d.rect([70, 14], [250, 226], { stroke: 2.5, at: 0 });
        for (let x = 82; x <= 238; x += 13) {
          d.circle([x, 26], 4, { role: 'accent', stroke: 1.5, at: 0.3 + (x - 82) * 0.004 });
          d.circle([x, 214], 4, { role: 'accent', stroke: 1.5, at: 0.3 + (x - 82) * 0.004 });
        }
        thing(d, 'diya', { at: [160, 76], size: 28, start: 1 });
        label(d, [160, 128], cap('Please come!', 'कृपया पधारें!'), { at: 1.3, size: 16 });
        smallPrint(d, 96, 224, 156, 3, { at: 1.6, gap: 12 });
      },
      ['border', 'card', 'event'],
      ask(
        cap('What should the words on an invitation card tell?', 'निमंत्रण पत्र के शब्द क्या बताएँ?'),
        cap('What, when and where', 'क्या, कब और कहाँ'),
        [cap('Only the colour of the card', 'केवल कार्ड का रंग'), cap('Nothing at all', 'कुछ भी नहीं')],
        cap('Guests need to know the event, the day and time, and the place.', 'मेहमानों को कार्यक्रम, दिन और समय, और जगह जाननी होती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 5,
  topicId: 'class5.arts.5',
  title: chapterTitle(5, 'arts', 5),
  sections: SECTIONS,
  lessons: [shareNews, posterBasics, emphasis, orderOfImportance, posterPlan, posterMake, adverts, invitation],
};
