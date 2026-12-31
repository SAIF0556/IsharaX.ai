/**
 * Picture lessons for Class 3 Arts, chapter 4: People Around Us (हमारे आस-पास के लोग). Book: Bansuri – I, cebu104.pdf / chbu104.pdf.
 * Lesson ids start with `c3-arts-ch4-`. Test: __tests__/lineart/class3/arts/chapter4.test.ts.
 *
 * Book order: everyone looks different (noses, eyes, hair, faces) and wears clothes of different materials for
 * different needs; Activity 1 let's dress up (patterns: a shape repeated again and again), Activity 2 what to wear
 * and when (a mela, a cousin's wedding, a birthday party), Activity 3 draw a face (then the body, hands and feet),
 * Activity 4 draw hands (your own hand and an adult's hand).
 */
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, ask, cap, face, frock, hand, label, patternBand, type BandPattern, type FaceLook } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Three people who look different (page 30). */
export const FACES: ReadonlyArray<{ look: FaceLook; name: ReturnType<typeof cap> }> = [
  { look: { hair: 'short', nose: 'small', eyes: 'round' }, name: cap('Ravi', 'रवि') },
  { look: { hair: 'long', nose: 'long', eyes: 'narrow', wide: 0.75 }, name: cap('Meena', 'मीना') },
  { look: { hair: 'curly', nose: 'small', eyes: 'round', glasses: true, wide: 0.95 }, name: cap('Dadaji', 'दादाजी') },
];

/** Activity 2: the three occasions the book asks about. */
export const OCCASIONS = [
  { place: cap('A mela', 'मेला'), wear: cap('Comfortable clothes', 'आरामदायक कपड़े') },
  { place: cap("A cousin's wedding", 'संबंधी का विवाह'), wear: cap('A traditional dress', 'पारंपरिक वेशभूषा') },
  { place: cap('A birthday party', 'जन्मदिन की पार्टी'), wear: cap('A party dress', 'पार्टी की पोशाक') },
] as const;

/** Activity 3: the parts of a face to draw, in order. */
export const FACE_PARTS = [
  cap('Face shape', 'चेहरे का आकार'),
  cap('Eyes', 'आँखें'),
  cap('Ears', 'कान'),
  cap('Nose', 'नाक'),
  cap('Lips', 'होंठ'),
  cap('Hair', 'बाल'),
] as const;

/** Fingers on one hand. */
export const FINGERS = 5;

const SECTIONS: Section[] = [
  { id: 'people', title: cap('Everyone is different', 'सब अलग-अलग हैं'), ref: '4' },
  { id: 'dress', title: cap("Let's dress up", 'आइए, तैयार होते हैं'), ref: '4' },
  { id: 'when', title: cap('What to wear and when', 'कब क्या पहनें'), ref: '4' },
  { id: 'face', title: cap('Draw a face', 'चेहरे का चित्र बनाएँ'), ref: '4' },
  { id: 'hands', title: cap('Draw hands', 'हाथों के चित्र बनाएँ'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Everyone is different

const different: Lesson = {
  id: 'c3-arts-ch4-everyone-different',
  section: 'people',
  title: cap('Everyone looks different', 'सब अलग-अलग दिखते हैं'),
  steps: [
    step(
      'faces',
      cap('Look at these faces. Their eyes, noses and hair are not the same. Every person is special.', 'इन चेहरों को देखो। इनकी आँखें, नाक और बाल एक जैसे नहीं हैं। हर व्यक्ति खास है।'),
      d => {
        FACES.forEach((f, i) => {
          const x = 62 + i * 98;
          face(d, [x, 100], 40, f.look, { at: 0.2 + i * 1.2, every: 0.15 });
          label(d, [x, 176], f.name, { at: 1 + i * 1.2 });
        });
      },
      ['face', 'eye', 'nose', 'hair'],
      ask(
        cap('Do all people look the same?', 'क्या सभी लोग एक जैसे दिखते हैं?'),
        cap('No, each one is different', 'नहीं, हर कोई अलग है'),
        [cap('Yes, all look the same', 'हाँ, सब एक जैसे हैं')],
        cap('Faces, eyes, noses and hair differ from person to person.', 'हर व्यक्ति के चेहरे, आँखें, नाक और बाल अलग होते हैं।'),
        1,
      ),
    ),
    step(
      'people',
      cap('Family, teachers and friends: each of them looks different from the others.', 'परिवार, शिक्षक और मित्र: इनमें से हर एक दूसरों से अलग दिखता है।'),
      d => {
        ground(d);
        front(d, { at: [50, 196], look: 'woman', pose: 'stand', height: 120, start: 0.2 });
        front(d, { at: [120, 196], look: 'adult', pose: 'wave', height: 130, start: 0.6 });
        front(d, { at: [200, 196], look: 'girl', pose: 'stand', height: 92, start: 1 });
        front(d, { at: [270, 196], look: 'boy', pose: 'handsOnHips', height: 98, start: 1.4 });
      },
      ['family', 'teacher', 'friend', 'people'],
    ),
  ],
};

const clothes: Lesson = {
  id: 'c3-arts-ch4-clothes',
  section: 'people',
  title: cap('Clothes for different needs', 'अलग-अलग ज़रूरत के कपड़े'),
  steps: [
    step(
      'needs',
      cap('Clothes are made of different materials. Cotton keeps us cool in summer. Wool keeps us warm in winter.', 'कपड़े अलग-अलग सामग्री से बनते हैं। गर्मी में सूती कपड़े ठंडक देते हैं। सर्दी में ऊनी कपड़े गर्म रखते हैं।'),
      d => {
        thing(d, 'sun', { at: [80, 50], size: 20, start: 0.2 });
        d.poly([[50, 90], [110, 90], [124, 112], [110, 118], [108, 180], [52, 180], [50, 118], [36, 112]], { stroke: 3, at: 0.5 });
        label(d, [80, 206], cap('Cotton', 'सूती'), { at: 1 });
        thing(d, 'cloud', { at: [240, 50], size: 22, start: 1.4 });
        [226, 240, 254].forEach((x, i) => d.text([x, 80], '*', { size: 18, at: 1.6 + i * 0.1 }));
        d.poly([[210, 90], [270, 90], [290, 170], [276, 174], [264, 120], [264, 180], [216, 180], [216, 120], [204, 174], [190, 170]], { stroke: 3, at: 1.9 });
        [110, 130, 150, 170].forEach((y, i) => patternBand(d, 'zigzag', 218, 262, y, 8, { at: 2.4 + i * 0.1, role: 'ink', stroke: 1.5 }));
        label(d, [240, 206], cap('Wool', 'ऊनी'), { at: 2.8 });
      },
      ['cotton', 'wool', 'summer', 'winter'],
      ask(
        cap('What do we wear to keep warm in winter?', 'सर्दी में गर्म रहने के लिए क्या पहनते हैं?'),
        cap('A woollen sweater', 'ऊनी स्वेटर'),
        [cap('A thin cotton shirt', 'पतली सूती कमीज़'), cap('A swimsuit', 'तैराकी की पोशाक')],
        cap('Wool is thick and warm.', 'ऊन मोटी और गर्म होती है।'),
        2,
      ),
    ),
    step(
      'many',
      cap('A frock, a shirt, a dress with waves: we change our clothes from day to day.', 'फ्रॉक, कमीज़, लहरों वाली पोशाक: हम रोज़ अलग कपड़े पहनते हैं।'),
      d => {
        frock(d, 60, 60, 170, 40, ['dots'], { at: 0.2 });
        d.poly([[130, 60], [190, 60], [204, 84], [190, 90], [190, 170], [130, 170], [130, 90], [116, 84]], { stroke: 3, at: 1.2 });
        patternBand(d, 'triangles', 136, 184, 130, 12, { at: 1.6 });
        frock(d, 260, 60, 170, 40, ['wavy', 'circles'], { at: 2.2 });
      },
      ['dress', 'shirt', 'wear', 'different'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let's dress up: patterns (Activity 1)

const patterns: Lesson = {
  id: 'c3-arts-ch4-patterns',
  section: 'dress',
  title: cap('Patterns on clothes', 'कपड़ों पर प्रतिरूप (पैटर्न)'),
  steps: [
    step(
      'repeat',
      cap('When a shape repeats again and again, it makes a pattern.', 'जब कोई आकार बार-बार दोहराया जाता है, तो पैटर्न बनता है।'),
      d => {
        d.circle([60, 60], 12, { stroke: 2.5, at: 0.2 });
        arrow(d, [84, 60], [112, 60], { at: 0.6 });
        patternBand(d, 'circles', 120, 300, 60, 30, { at: 1, role: 'ink' });
        d.poly([[48, 140], [72, 140], [60, 118]], { stroke: 2.5, at: 2 });
        arrow(d, [84, 132], [112, 132], { at: 2.4 });
        patternBand(d, 'triangles', 120, 300, 132, 30, { at: 2.8, role: 'ink' });
        label(d, [210, 200], cap('Pattern', 'पैटर्न'), { at: 3.6, size: 16 });
      },
      ['pattern', 'shape'],
      ask(
        cap('What makes a pattern?', 'पैटर्न कैसे बनता है?'),
        cap('A shape repeated again and again', 'एक आकार बार-बार दोहराने से'),
        [cap('One big shape', 'एक बड़े आकार से'), cap('A blank page', 'खाली पन्ने से')],
        cap('Repeating the same shape in a row makes a pattern.', 'एक ही आकार को कतार में दोहराने से पैटर्न बनता है।'),
        0,
      ),
    ),
    step(
      'kinds',
      cap('Make patterns with dots, lines and shapes.', 'बिंदुओं, रेखाओं और आकारों से पैटर्न बनाओ।'),
      d => {
        const rows: BandPattern[] = ['dots', 'zigzag', 'wavy', 'triangles'];
        rows.forEach((r, i) => patternBand(d, r, 40, 280, 50 + i * 44, 22, { at: 0.2 + i * 0.7, role: i % 2 ? 'primary' : 'accent', stroke: 2.5 }));
      },
      ['pattern', 'dot', 'line', 'shape'],
    ),
    step(
      'dress',
      cap('Now draw yourself in your favourite dress. Fill it with bright colours and patterns.', 'अब अपनी मनपसंद पोशाक में अपना चित्र बनाओ। उसमें चमकीले रंग और पैटर्न भरो।'),
      d => {
        face(d, [160, 46], 22, { hair: 'long', wide: 0.8 }, { at: 0.2, every: 0.1 });
        frock(d, 160, 72, 186, 56, ['dots', 'zigzag', 'triangles'], { at: 1 });
        d.line([146, 186], [146, 212], { stroke: 3, at: 3 });
        d.line([174, 186], [174, 212], { stroke: 3, at: 3 });
      },
      ['dress', 'pattern', 'colour'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What to wear and when (Activity 2)

const whatToWear: Lesson = {
  id: 'c3-arts-ch4-what-to-wear',
  section: 'when',
  title: cap('What to wear and when', 'कब क्या पहनें'),
  steps: [
    step(
      'occasions',
      cap('What will you wear to a mela? To a wedding in the family? To your next birthday party?', 'मेले में तुम क्या पहनोगे? परिवार की शादी में? अपने अगले जन्मदिन की पार्टी में?'),
      d => {
        ground(d);
        thing(d, 'kite', { at: [50, 50], size: 16, start: 0.2 });
        front(d, { at: [56, 196], look: 'boy', pose: 'wave', height: 100, start: 0.4 });
        label(d, [56, 220], OCCASIONS[0].place, { at: 0.8, size: 13 });
        [140, 160, 180].forEach((x, i) => thing(d, 'flower', { at: [x, 46], size: 8, start: 1.2 + i * 0.1 }));
        front(d, { at: [160, 196], look: 'woman', pose: 'namaste', height: 120, start: 1.4 });
        label(d, [160, 220], cap('A wedding', 'विवाह'), { at: 2.1, size: 13 });
        d.circle([268, 46], 12, { stroke: 2.5, at: 2.4 });
        d.path([[268, 58], [266, 76], [270, 90]], { stroke: 1.5, at: 2.5 });
        front(d, { at: [264, 196], look: 'girl', pose: 'armsUp', height: 96, start: 2.7 });
        label(d, [264, 220], cap('A birthday', 'जन्मदिन'), { at: 3.1, size: 13 });
      },
      ['fair', 'wedding', 'birthday', 'wear'],
    ),
    step(
      'traditional',
      cap('For a wedding, many people wear a traditional dress, like a kurta or a sari with a bright border.', 'विवाह में बहुत लोग पारंपरिक वेशभूषा पहनते हैं, जैसे कुर्ता या चमकीले किनारे वाली साड़ी।'),
      d => {
        d.poly([[60, 50], [120, 50], [136, 76], [122, 82], [122, 196], [58, 196], [58, 82], [44, 76]], { stroke: 3, at: 0.2 });
        d.line([90, 50], [90, 110], { stroke: 2, at: 0.6 });
        [66, 78, 90].forEach((y, i) => d.circle([94, y], 2.5, { fill: 'ink', at: 0.8 + i * 0.1 }));
        patternBand(d, 'triangles', 62, 118, 184, 12, { at: 1.1 });
        label(d, [90, 220], cap('Kurta', 'कुर्ता'), { at: 1.4 });
        d.poly([[210, 40], [260, 40], [280, 196], [190, 196]], { stroke: 3, at: 1.8 });
        d.line([260, 40], [200, 120], { stroke: 2.5, at: 2.2 });
        patternBand(d, 'zigzag', 196, 276, 186, 10, { at: 2.4 });
        label(d, [235, 220], cap('Sari', 'साड़ी'), { at: 2.8 });
      },
      ['traditional', 'kurta', 'wedding', 'dress'],
      ask(
        cap("In the book, where do you imagine wearing a traditional dress?", 'किताब में तुम पारंपरिक वेशभूषा कहाँ पहनने की कल्पना करते हो?'),
        OCCASIONS[1].place,
        [OCCASIONS[0].place, cap('A swimming pool', 'तरणताल')],
        cap("The book asks you to imagine a traditional dress for a cousin's wedding.", 'किताब संबंधी के विवाह के लिए पारंपरिक वेशभूषा की कल्पना करने को कहती है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Draw a face (Activity 3)

const drawFace: Lesson = {
  id: 'c3-arts-ch4-draw-face',
  section: 'face',
  title: cap('Draw a face', 'चेहरे का चित्र बनाओ'),
  steps: [
    step(
      'shape',
      cap('Start with the face shape. Then add the eyes and the ears.', 'चेहरे के आकार से शुरू करो। फिर आँखें और कान जोड़ो।'),
      d => {
        face(d, [160, 116], 70, { hair: 'none' }, { at: 0.2, every: 0.9, parts: 3 });
        label(d, [272, 60], FACE_PARTS[1], { at: 1.4 });
        arrow(d, [258, 70], [196, 98], { at: 1.5, role: 'grid' });
        label(d, [44, 60], FACE_PARTS[2], { at: 2.2 });
        arrow(d, [52, 72], [90, 106], { at: 2.3, role: 'grid' });
      },
      ['face', 'eye', 'ear'],
    ),
    step(
      'details',
      cap('Now add the nose, the lips and the hair. Draw in any style you like.', 'अब नाक, होंठ और बाल जोड़ो। अपनी पसंद के किसी भी ढंग से बनाओ।'),
      d => {
        face(d, [160, 116], 70, { hair: 'curly', nose: 'long' }, { at: 0, every: 0.6 });
        label(d, [270, 120], FACE_PARTS[3], { at: 2 });
        arrow(d, [252, 124], [176, 136], { at: 2.1, role: 'grid' });
        label(d, [270, 190], FACE_PARTS[4], { at: 2.6 });
        arrow(d, [252, 186], [186, 150], { at: 2.7, role: 'grid' });
      },
      ['nose', 'lips', 'hair'],
      ask(
        cap('How many ears do you draw on a face?', 'चेहरे पर कितने कान बनाते हो?'),
        cap('2', '2'),
        [cap('1', '1'), cap('4', '4')],
        cap('We have one ear on each side of the face.', 'चेहरे के दोनों ओर एक-एक कान होता है।'),
        1,
      ),
    ),
    step(
      'body',
      cap('Then draw the whole body: hands, fingers, feet and toes. Add your own ideas too!', 'फिर पूरा शरीर बनाओ: हाथ, उँगलियाँ, पैर और पैर की उँगलियाँ। अपने विचार भी जोड़ो!'),
      d => {
        ground(d);
        front(d, { at: [160, 196], look: 'girl', pose: 'armsOut', height: 150, start: 0.2, every: 0.15 });
      },
      ['body', 'hand', 'foot'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Draw hands (Activity 4)

const hands: Lesson = {
  id: 'c3-arts-ch4-hands',
  section: 'hands',
  title: cap('My hand and an adult’s hand', 'मेरा हाथ और बड़े का हाथ'),
  steps: [
    step(
      'trace',
      cap('Put your hand flat on paper. Draw a line all around it with a pencil.', 'अपना हाथ कागज़ पर सीधा रखो। पेंसिल से उसके चारों ओर रेखा खींचो।'),
      d => {
        d.rect([60, 20], [260, 210], { role: 'grid', stroke: 2, at: 0 });
        hand(d, [160, 196], 1.5, { role: 'primary', dash: true, at: 0.3, dur: 1.2 });
        thing(d, 'pencil', { at: [230, 70], size: 22, rotate: -60, start: 0.2 });
      },
      ['hand', 'pencil', 'tracing'],
    ),
    step(
      'compare',
      cap('Now draw an adult’s hand next to yours. Which hand is bigger? Count the fingers on each.', 'अब अपने हाथ के पास किसी बड़े का हाथ बनाओ। कौन-सा हाथ बड़ा है? दोनों पर उँगलियाँ गिनो।'),
      d => {
        hand(d, [90, 196], 1.05, { at: 0.2 });
        label(d, [90, 220], cap('My hand', 'अपना हाथ'), { at: 0.8 });
        hand(d, [226, 196], 1.55, { at: 1.2 });
        label(d, [226, 220], cap('Adult’s hand', 'बड़े का हाथ'), { at: 1.8 });
        const tips: Pt[] = [[-20, -78], [-7, -88], [7, -90], [20, -83], [-42, -54]];
        tips.forEach(([dx, dy], i) => label(d, [90 + dx * 1.05, 196 + dy * 1.05 - 10], String(i + 1), { at: 2.4 + i * 0.3, size: 12, role: 'accent' }));
      },
      ['hand', 'adult', 'big', 'small'],
      ask(
        cap('How many fingers are on one hand?', 'एक हाथ पर कितनी उँगलियाँ होती हैं?'),
        cap(String(FINGERS), String(FINGERS)),
        [cap(String(FINGERS - 1), String(FINGERS - 1)), cap(String(FINGERS * 2), String(FINGERS * 2))],
        cap('Count them: a thumb and four fingers make five.', 'गिनो: एक अँगूठा और चार उँगलियाँ मिलकर पाँच।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 4,
  topicId: 'class3.arts.4',
  title: chapterTitle(3, 'arts', 4),
  sections: SECTIONS,
  lessons: [different, clothes, patterns, whatToWear, drawFace, hands],
};
