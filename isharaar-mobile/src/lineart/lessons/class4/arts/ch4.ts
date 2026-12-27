/**
 * Picture lessons for Class 4 Arts, chapter 4: People in Action (व्यक्तियों द्वारा की जाने वाली गतिविधियाँ).
 * Book: Bansuri, debu104.pdf / dhbu104.pdf. Lesson ids start with `c4-arts-ch4-`. Test:
 * __tests__/lineart/class4/arts/chapter4.test.ts.
 *
 * Book order: people's poses tell stories; Activity 4.1 a visual journal and the statue game (one-minute sketches);
 * 4.2 bodies drawn from circles and ovals; 4.3 toy people of India and Channapatna, the toy town; 4.4 the spinning
 * paper doll (shapes and sizes, head cone, torso cylinder, costume, then putting it together on a stick).
 * The book's spoken "statue!" call becomes a STATUE card held up, so nobody needs to hear it.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  OVAL_POSES,
  arrow,
  ask,
  badge,
  boxForm,
  cap,
  card,
  coneForm,
  crayon,
  cylinderForm,
  dotFill,
  ellipse,
  label,
  ovalFigure,
  paperDoll,
  same,
  sphereForm,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Everyday actions a friend acts out in the statue game (Activity 4.1). */
export const STATUE_ACTIONS = [cap('Bathing', 'नहाना'), cap('Playing', 'खेलना'), cap('Eating', 'खाना')] as const;

/** The minutes each statue sketch takes (Activity 4.1). */
export const SKETCH_MINUTES = 1;

/** What dolls in India are made of (Activity 4.3, the English book's list). */
export const TOY_MATERIALS = [
  cap('Clay', 'मिट्टी'),
  cap('Wood', 'लकड़ी'),
  cap('Cloth', 'कपड़ा'),
  cap('Jute', 'जूट'),
  cap('Palm leaves', 'ताड़ के पत्ते'),
  cap('Paper mache', 'कागज़ की लुगदी'),
  cap('Shells', 'सीपियाँ'),
  cap('Metal', 'धातु'),
] as const;

/** The forms seen in Channapatna toys (Activity 4.3, "Do you know?"). */
export const TOY_FORMS = [cap('Cylinder', 'बेलन'), cap('Sphere', 'गोला'), cap('Cube', 'घन'), cap('Cuboid', 'घनाभ')] as const;

/** The paper doll's parts and their sizes in centimetres, width by length (Activity 4.4). */
export const DOLL_PARTS = [
  { part: cap('Head', 'सिर'), w: 3, h: 5, count: 1 },
  { part: cap('Torso', 'धड़'), w: 3, h: 6, count: 1 },
  { part: cap('Arm', 'हाथ'), w: 0.8, h: 9, count: 2 },
  { part: cap('Leg', 'टाँग'), w: 0.8, h: 11, count: 2 },
  { part: cap('Costume', 'परिधान'), w: 6, h: 6, count: 1 },
] as const;

/** Making the parts (Activity 4.4, steps 1 to 6), in our own words. */
export const DOLL_MAKE_STEPS: readonly Bi[] = [
  cap('Draw the shapes on paper', 'कागज़ पर आकृतियाँ बनाओ'),
  cap('Colour them if the paper is plain', 'सादा कागज़ हो तो रंग भरो'),
  cap('Cut out the shapes', 'आकृतियाँ काटो'),
  cap('Roll the head into a cone', 'सिर को शंकु में लपेटो'),
  cap('Roll the torso into a cylinder', 'धड़ को बेलन में लपेटो'),
  cap('Fold and snip the costume', 'परिधान मोड़ो और काटो'),
];

/** Putting the doll together on the stick (Activity 4.4, step 7), in our own words. */
export const DOLL_BUILD_STEPS: readonly Bi[] = [
  cap('Glue the legs round the stick', 'टाँगों को लकड़ी पर लपेटकर चिपकाओ'),
  cap('Slide the costume over the legs', 'परिधान को टाँगों के ऊपर रखो'),
  cap('Glue the arms on the torso', 'धड़ पर हाथ चिपकाओ'),
  cap('Put the head on top', 'ऊपर सिर लगाओ'),
  cap('Spin the doll', 'गुड़िया को घुमाओ'),
];

/** The costume square, folded and cut (Activity 4.4, step 6), in our own words. */
export const COSTUME_STEPS: readonly Bi[] = [
  cap('First fold', 'पहला मोड़'),
  cap('Second fold', 'दूसरा मोड़'),
  cap('Snip the edge', 'किनारा काटो'),
  cap('Open and crease', 'खोलो, क्रीज़ बनाओ'),
];

/** The arm folds that make the doll look alive (Activity 4.4, step 7). */
export const ARM_FOLDS = [cap('Shoulder', 'कंधा'), cap('Elbow', 'कोहनी'), cap('Wrist', 'कलाई')] as const;

const SECTIONS: Section[] = [
  { id: 'journal', title: cap('Visual journal', 'दृश्य पत्रिका'), ref: '4' },
  { id: 'shapes', title: cap('Drawing body movements', 'शारीरिक गतिविधियों का चित्रण'), ref: '4' },
  { id: 'toys', title: cap('Toy people', 'खिलौने'), ref: '4' },
  { id: 'doll', title: cap('Spinning paper doll', 'नृत्य करती कागज़ी गुड़िया'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A one-minute timer: a clock face whose hand sweeps once. */
function timer(d: Draw, c: Pt, r: number, at: number): void {
  d.circle(c, r, { stroke: 3, at });
  d.line([c[0] - 6, c[1] - r - 6], [c[0] + 6, c[1] - r - 6], { stroke: 3, at });
  d.line(c, [c[0], c[1] - r * 0.8], { stroke: 2.5, role: 'accent', at: at + 0.2, move: { at: at + 0.4, dur: 2, rotate: { c, deg: 360 } } });
}

/** A nesting doll (a Channapatna-style wooden toy): a round head on a rounded body. */
function nestingDoll(d: Draw, foot: Pt, h: number, at: number): void {
  const [x, y] = foot;
  const w = h * 0.36;
  d.path([[x - w, y], [x - w * 1.05, y - h * 0.45], [x - w * 0.8, y - h * 0.62], [x + w * 0.8, y - h * 0.62], [x + w * 1.05, y - h * 0.45], [x + w, y]], { stroke: 2.5, at });
  d.line([x - w, y], [x + w, y], { stroke: 2.5, at });
  d.circle([x, y - h * 0.8], h * 0.2, { stroke: 2.5, at: at + 0.2 });
  d.circle([x, y - h * 0.8], h * 0.12, { stroke: 1.5, at: at + 0.3 });
  d.line([x - w, y - h * 0.3], [x + w, y - h * 0.3], { stroke: 1.5, role: 'accent', at: at + 0.4 });
}

/** A strip of paper drawn to scale (1 cm = `k` units) with its size below. */
function strip(d: Draw, x: number, top: number, wcm: number, hcm: number, k: number, text: string, at: number): void {
  d.rect([x - (wcm * k) / 2, top], [x + (wcm * k) / 2, top + hcm * k], { stroke: 2, at });
  label(d, [x, top + hcm * k + 16], same(text), { at: at + 0.1, size: 12 });
}

// ---------------------------------------------------------------------------------------------------
// People in action, and Activity 4.1 Visual journal

const actions: Lesson = {
  id: 'c4-arts-ch4-actions',
  section: 'journal',
  title: cap('Poses tell stories', 'मुद्राएँ कहानी कहती हैं'),
  steps: [
    step(
      'crowd',
      cap('In a busy place people walk, run, bend and eat. Each pose tells its own story.', 'भीड़ वाली जगह पर लोग चलते, दौड़ते, झुकते और खाते हैं। हर मुद्रा अपनी कहानी कहती है।'),
      d => {
        ground(d, 196, { at: 0 });
        person(d, { at: [50, 196], pose: 'walk', height: 100, start: 0.2 });
        person(d, { at: [125, 196], pose: 'run', height: 100, start: 0.6 });
        person(d, { at: [200, 196], pose: 'bend', height: 100, start: 1 });
        person(d, { at: [270, 196], pose: 'eat', height: 100, start: 1.4, facing: 'left' });
      },
      ['action', 'walk', 'run'],
    ),
    step(
      'journal',
      cap('A journal is a book for ideas, notes and fast sketches. Have some sheets of paper at hand.', 'पत्रिका एक किताब है जिसमें विचार, टिप्पणियाँ और जल्दी बने रेखाचित्र रखते हैं। कागज़ के कुछ पन्ने तैयार रखो।'),
      d => {
        d.poly([[40, 50], [158, 60], [158, 200], [40, 190]], { stroke: 3, at: 0.2 });
        d.poly([[158, 60], [276, 50], [276, 190], [158, 200]], { stroke: 3, at: 0.3 });
        [80, 96, 112, 128].forEach((y, i) => d.line([56, y], [140, y + 8], { role: 'grid', stroke: 2, at: 0.6 + i * 0.1 }));
        ovalFigure(d, OVAL_POSES.run, [216, 180], 100, { at: 1.2 });
      },
      ['book', 'idea', 'draw'],
    ),
    step(
      'statue',
      cap('Statue game: a friend acts out bathing, playing or eating. When you like a pose, hold up a STATUE card. Your friend freezes.', 'स्टैचू खेल: मित्र नहाने, खेलने या खाने का अभिनय करता है। मुद्रा अच्छी लगे तो स्टैचू कार्ड उठाओ। मित्र रुक जाता है।'),
      d => {
        ground(d, 196, { at: 0 });
        person(d, { at: [90, 196], pose: 'eat', height: 110, start: 0.2 });
        person(d, { at: [236, 196], pose: 'armsUp', height: 100, start: 1, facing: 'left' });
        card(d, [236, 62], 90, 34, cap('STATUE!', 'स्टैचू!'), { at: 1.4, textSize: 16 });
        label(d, [90, 228], cap('Freeze!', 'रुको!'), { at: 2.2, size: 13 });
      },
      ['game', 'stop', 'eat'],
    ),
    step(
      'sketch',
      cap('Sketch the frozen pose in one minute. It does not need to be perfect: rough and quick is fine.', 'रुकी हुई मुद्रा का रेखाचित्र एक मिनट में बनाओ। सही होना ज़रूरी नहीं: जल्दी और कच्चा भी ठीक है।'),
      d => {
        timer(d, [70, 110], 40, 0.2);
        label(d, [70, 180], cap('1 minute', '1 मिनट'), { at: 0.4 });
        d.rect([150, 40], [290, 200], { stroke: 2.5, at: 0.2 });
        ovalFigure(d, OVAL_POSES.eat, [220, 190], 130, { at: 0.8, dash: true });
      },
      ['minute', 'draw'],
      ask(
        cap('How long is each statue sketch?', 'हर स्टैचू रेखाचित्र कितनी देर में बनाते हैं?'),
        cap('One minute', 'एक मिनट'),
        [cap('One hour', 'एक घंटा'), cap('One day', 'एक दिन')],
        cap('Quick one-minute sketches catch the pose. They can be rough.', 'एक मिनट के जल्दी बने रेखाचित्र मुद्रा पकड़ लेते हैं। वे कच्चे भी हो सकते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 4.2 Drawing body movements

const bodyShapes: Lesson = {
  id: 'c4-arts-ch4-body-shapes',
  section: 'shapes',
  title: cap('Bodies from circles and ovals', 'वृत्त और अंडाकार से शरीर'),
  steps: [
    step(
      'forms',
      cap('Look closely: a body is made of round forms like balls and tube forms like cylinders.', 'ध्यान से देखो: शरीर गेंद जैसी गोल और बेलन जैसी लंबी आकृतियों से बना है।'),
      d => {
        sphereForm(d, [80, 100], 44, { at: 0.2 });
        label(d, [80, 176], TOY_FORMS[1], { at: 0.6 });
        cylinderForm(d, [230, 100], 60, 100, { at: 1 });
        label(d, [230, 176], TOY_FORMS[0], { at: 1.4 });
      },
      ['sphere', 'cylinder', 'body'],
    ),
    step(
      'ovals',
      cap('Draw a person with a circle for the head and ovals for the chest, hips, arms and legs.', 'व्यक्ति बनाओ: सिर के लिए वृत्त, और छाती, कूल्हों, हाथों और पैरों के लिए अंडाकार।'),
      d => {
        ovalFigure(d, OVAL_POSES.stand, [160, 214], 190, { at: 0.2 });
        label(d, [240, 30], cap('Circle', 'वृत्त'), { at: 2 });
        arrow(d, [222, 34], [178, 34], { at: 2 });
        label(d, [262, 100], cap('Ovals', 'अंडाकार'), { at: 2.4 });
        arrow(d, [238, 100], [190, 100], { at: 2.4 });
      },
      ['circle', 'oval', 'body'],
    ),
    step(
      'move',
      cap('Turn and bend the ovals at the joints to show action: running, kicking, dancing.', 'क्रिया दिखाने के लिए जोड़ों पर अंडाकार मोड़ो: दौड़ना, किक मारना, नाचना।'),
      d => {
        ground(d, 210, { at: 0 });
        ovalFigure(d, OVAL_POSES.run, [60, 196], 120, { at: 0.2 });
        ovalFigure(d, OVAL_POSES.kick, [160, 208], 120, { at: 1.2 });
        ovalFigure(d, OVAL_POSES.dance, [262, 208], 110, { at: 2.2 });
      },
      ['run', 'kick', 'dance'],
    ),
    step(
      'dance',
      cap('Watch people and draw them. Draw the poses you practise in dance. Sketch as many actions as you can.', 'लोगों को देखकर उनका चित्र बनाओ। नृत्य की मुद्राएँ बनाओ। जितनी हो सकें, उतनी क्रियाएँ बनाओ।'),
      d => {
        ground(d, 210, { at: 0 });
        ovalFigure(d, OVAL_POSES.dance, [70, 208], 120, { at: 0.2 });
        ovalFigure(d, OVAL_POSES.bend, [170, 208], 110, { at: 1.2 });
        ovalFigure(d, OVAL_POSES.eat, [260, 208], 120, { at: 2.2 });
      },
      ['dance', 'action', 'draw'],
      ask(
        cap('Which shapes help you sketch a body?', 'शरीर बनाने में कौन-सी आकृतियाँ मदद करती हैं?'),
        cap('Circles and ovals', 'वृत्त और अंडाकार'),
        [cap('Only squares', 'केवल वर्ग'), cap('Only triangles', 'केवल त्रिभुज')],
        cap('The head is a circle and the other parts are ovals.', 'सिर वृत्त है और बाकी अंग अंडाकार हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 4.3 Toy people

const toys: Lesson = {
  id: 'c4-arts-ch4-toys',
  section: 'toys',
  title: cap('Toy people of India', 'भारत के खिलौने'),
  steps: [
    step(
      'materials',
      cap('Each part of India makes its own toys. Dolls can be clay or wood, cloth or jute, palm leaves, paper mache, shells or metal.', 'भारत का हर हिस्सा अपने खिलौने बनाता है। गुड़िया मिट्टी, लकड़ी, कपड़े, जूट, ताड़ के पत्तों, कागज़ की लुगदी, सीपियों या धातु से बनती हैं।'),
      d => {
        TOY_MATERIALS.forEach((m, i) => {
          const x = 58 + (i % 3) * 102;
          const y = 56 + Math.floor(i / 3) * 62;
          card(d, [x, y], 94, 36, m, { at: 0.2 + i * 0.25, textSize: 13 });
        });
      },
      ['toy', 'wood', 'cloth'],
    ),
    step(
      'town',
      cap('Channapatna in Karnataka is known as the toy town. It has long made bright, painted wooden toys.', 'कर्नाटक का चन्नापटना खिलौनों का शहर कहलाता है। वहाँ बहुत समय से रंग-बिरंगे लकड़ी के खिलौने बनते हैं।'),
      d => {
        ground(d, 200, { at: 0 });
        ([[70, 100], [150, 74], [214, 54], [262, 38]] as const).forEach(([x, h], i) => nestingDoll(d, [x, 200], h, 0.2 + i * 0.5));
        label(d, [160, 40], cap('Channapatna, Karnataka', 'चन्नापटना, कर्नाटक'), { at: 2.4, size: 15 });
      },
      ['toy', 'karnataka', 'town'],
    ),
    step(
      'forms',
      cap('These toys use simple forms: cylinders, spheres, cubes and cuboids.', 'इन खिलौनों में सरल आकृतियाँ होती हैं: बेलन, गोला, घन और घनाभ।'),
      d => {
        cylinderForm(d, [46, 100], 44, 70, { at: 0.2 });
        sphereForm(d, [124, 100], 32, { at: 0.6 });
        boxForm(d, [200, 104], 54, 54, { at: 1 });
        boxForm(d, [276, 108], 40, 70, { at: 1.4 });
        TOY_FORMS.forEach((f, i) => label(d, [46 + i * 77, 176], f, { at: 0.4 + i * 0.4, size: 13 }));
      },
      ['cylinder', 'sphere', 'cube'],
    ),
    step(
      'stories',
      cap('Look at a doll. What is it made of? Who could it be? Make up its story and play with it.', 'एक गुड़िया देखो। वह किससे बनी है? वह कौन हो सकती है? उसकी कहानी बनाओ और उससे खेलो।'),
      d => {
        nestingDoll(d, [110, 200], 130, 0.2);
        ([[200, 70], [236, 110], [270, 70]] as const).forEach(([x, y], i) => d.text([x, y], '?', { size: 28, at: 1.2 + i * 0.3 }));
        thing(d, 'book', { at: [240, 170], size: 26, start: 2.2 });
      },
      ['toy', 'idea', 'play'],
      ask(
        cap('Which town is called the toy town?', 'किस शहर को खिलौनों का शहर कहते हैं?'),
        cap('Channapatna', 'चन्नापटना'),
        [cap('Shimla', 'शिमला'), cap('Delhi', 'दिल्ली')],
        cap('Channapatna in Karnataka is famous for its wooden toys.', 'कर्नाटक का चन्नापटना अपने लकड़ी के खिलौनों के लिए प्रसिद्ध है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 4.4 Spinning paper doll: making the parts

const K = 10; // 1 cm drawn as 10 units

const dollParts: Lesson = {
  id: 'c4-arts-ch4-doll-parts',
  section: 'doll',
  title: cap('Paper doll: make the parts', 'कागज़ी गुड़िया: अंग बनाओ'),
  steps: [
    step(
      'materials',
      cap('You need a thin stick, half a sheet of A4 paper, glue, pens, and crayons or paint if you like.', 'तुम्हें चाहिए: पतली लकड़ी, A4 का आधा कागज़, गोंद, पेन, और चाहो तो क्रेयॉन या रंग।'),
      d => {
        d.line([40, 40], [40, 200], { stroke: 4, at: 0.2 });
        label(d, [40, 222], cap('Stick', 'लकड़ी'), { at: 0.3, size: 13 });
        d.rect([74, 60], [154, 170], { stroke: 2.5, at: 0.6 });
        label(d, [114, 192], cap('Paper', 'कागज़'), { at: 0.7, size: 13 });
        thing(d, 'bottle', { at: [190, 120], size: 28, start: 1 });
        label(d, [190, 192], cap('Glue', 'गोंद'), { at: 1.1, size: 13 });
        thing(d, 'pencil', { at: [236, 120], size: 24, start: 1.4, rotate: 90 });
        label(d, [236, 192], cap('Pen', 'पेन'), { at: 1.5, size: 13 });
        glyph(d, crayon, { at: [282, 120], size: 30, start: 1.8 });
        label(d, [282, 192], cap('Crayon', 'क्रेयॉन'), { at: 1.9, size: 13 });
      },
      ['stick', 'paper', 'glue'],
    ),
    step(
      'shapes',
      cap('Draw the shapes in cm: head 3 × 5, torso 3 × 6, two arms 0.8 × 9, two legs 0.8 × 11, costume 6 × 6.', 'आकृतियाँ सेमी. में बनाओ: सिर 3 × 5, धड़ 3 × 6, दो हाथ 0.8 × 9, दो टाँगें 0.8 × 11, परिधान 6 × 6।'),
      d => {
        strip(d, 34, 30, 3, 5, K, '3 × 5', 0.2);
        label(d, [34, 112], DOLL_PARTS[0].part, { at: 0.3, size: 12 });
        strip(d, 84, 30, 3, 6, K, '3 × 6', 0.6);
        label(d, [84, 122], DOLL_PARTS[1].part, { at: 0.7, size: 12 });
        [122, 136].forEach((x, i) => d.rect([x - 4, 30], [x + 4, 120], { stroke: 2, at: 1 + i * 0.1 }));
        label(d, [129, 136], same('0.8 × 9'), { at: 1.1, size: 12 });
        label(d, [129, 152], DOLL_PARTS[2].part, { at: 1.2, size: 12 });
        [178, 192].forEach((x, i) => d.rect([x - 4, 30], [x + 4, 140], { stroke: 2, at: 1.4 + i * 0.1 }));
        label(d, [185, 156], same('0.8 × 11'), { at: 1.5, size: 12 });
        label(d, [185, 172], DOLL_PARTS[3].part, { at: 1.6, size: 12 });
        strip(d, 264, 30, 6, 6, K, '6 × 6', 1.8);
        label(d, [264, 122], DOLL_PARTS[4].part, { at: 1.9, size: 12 });
      },
      ['rectangle', 'square', 'instructions'],
    ),
    step(
      'cut',
      cap('Colour the shapes if your paper is plain. Then cut them out.', 'कागज़ सादा हो तो आकृतियों में रंग भरो। फिर उन्हें काट लो।'),
      d => {
        d.rect([50, 60], [130, 160], { stroke: 2, dash: true, at: 0.2 });
        dotFill(d, [56, 66], [124, 154], 12, { at: 0.5 });
        thing(d, 'scissors', { at: [150, 176], size: 30, start: 1.4 });
        arrow(d, [176, 110], [214, 110], { at: 1.8 });
        d.rect([230, 60], [290, 160], { stroke: 3, at: 2 });
      },
      ['colour', 'cut', 'scissors'],
    ),
    step(
      'head',
      cap('Roll the smaller rectangle into a cone and glue the edge. Draw a face on it: this is the head.', 'छोटे आयत को शंकु में लपेटो और किनारा चिपकाओ। उस पर चेहरा बनाओ: यह सिर है।'),
      d => {
        d.rect([40, 70], [100, 170], { stroke: 2.5, at: 0.2 });
        arrow(d, [120, 120], [170, 120], { at: 0.6 });
        coneForm(d, [236, 70], 34, [236, 180], { at: 1 });
        d.circle([226, 98], 3, { fill: 'ink', stroke: 1, at: 1.6 });
        d.circle([246, 98], 3, { fill: 'ink', stroke: 1, at: 1.6 });
        d.path([[228, 120], [236, 126], [244, 120]], { stroke: 2, at: 1.8 });
        label(d, [236, 214], cap('Cone', 'शंकु'), { at: 2 });
      },
      ['cone', 'head', 'face'],
    ),
    step(
      'torso',
      cap('Roll the bigger rectangle into a cylinder and glue the edges: this is the torso.', 'बड़े आयत को बेलन में लपेटो और किनारे चिपकाओ: यह धड़ है।'),
      d => {
        d.rect([40, 60], [100, 180], { stroke: 2.5, at: 0.2 });
        arrow(d, [120, 120], [170, 120], { at: 0.6 });
        cylinderForm(d, [236, 120], 60, 110, { at: 1 });
        label(d, [236, 214], TOY_FORMS[0], { at: 1.8 });
      },
      ['cylinder', 'roll', 'body'],
    ),
    step(
      'costume',
      cap('For the costume, fold the square twice, snip the edge, then open it out and press the creases.', 'परिधान के लिए वर्ग को दो बार मोड़ो, किनारा काटो, फिर खोलकर क्रीज़ दबाओ।'),
      d => {
        d.rect([14, 90], [64, 140], { stroke: 2.5, at: 0.2 });
        d.poly([[80, 90], [130, 140], [80, 140]], { stroke: 2.5, at: 0.6 });
        badge(d, [100, 166], 1, { at: 0.6 });
        d.poly([[150, 115], [175, 140], [150, 140]], { stroke: 2.5, at: 1.1 });
        badge(d, [160, 166], 2, { at: 1.1 });
        d.poly([[194, 115], [219, 140], [194, 140]], { stroke: 2.5, at: 1.6 });
        d.path([[204, 140], [210, 132], [216, 140]], { stroke: 2, role: 'accent', at: 1.8 });
        badge(d, [206, 166], 3, { at: 1.6 });
        d.poly(ellipse([272, 115], 32, 32, 16), { stroke: 2.5, at: 2.2 });
        [0, 45, 90, 135].forEach((deg, i) => {
          const r = (deg * Math.PI) / 180;
          d.line([272 - 32 * Math.cos(r), 115 - 32 * Math.sin(r)], [272 + 32 * Math.cos(r), 115 + 32 * Math.sin(r)], { role: 'grid', stroke: 1.5, at: 2.4 + i * 0.05 });
        });
        d.circle([272, 115], 6, { stroke: 2, at: 2.6 });
        badge(d, [272, 166], 4, { at: 2.2 });
      },
      ['dress', 'paper', 'cut'],
      ask(
        cap('Which form do you roll for the head?', 'सिर के लिए कौन-सी आकृति लपेटते हो?'),
        cap('A cone', 'शंकु'),
        [cap('A cylinder', 'बेलन'), cap('A cube', 'घन')],
        cap('The small rectangle rolls into a cone. The bigger one makes the cylinder torso.', 'छोटा आयत शंकु बनता है। बड़ा आयत बेलन जैसा धड़ बनता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 4.4 Spinning paper doll: putting it together

const DOLL_C: Pt = [160, 122];

const dollBuild: Lesson = {
  id: 'c4-arts-ch4-doll-build',
  section: 'doll',
  title: cap('Paper doll: put it together', 'कागज़ी गुड़िया: जोड़ो'),
  steps: [
    step(
      'legs',
      cap('Wrap one end of each leg strip round the stick and glue it.', 'हर टाँग की पट्टी का एक सिरा लकड़ी पर लपेटकर चिपकाओ।'),
      d => {
        paperDoll(d, DOLL_C, 1, { at: 0.2 });
        badge(d, [60, 40], 1, { at: 0.2 });
      },
      ['stick', 'glue'],
    ),
    step(
      'costume',
      cap('Slide the costume down over the legs. Decorate it.', 'परिधान को नीचे सरकाकर टाँगों के ऊपर रखो। उसे सजाओ।'),
      d => {
        paperDoll(d, DOLL_C, 2, { at: 0, from: 2 });
        badge(d, [60, 40], 2, { at: 0 });
      },
      ['dress', 'paper'],
    ),
    step(
      'arms',
      cap('Slide the torso on and glue the arms to it. Fold the arms at the shoulders, elbows and wrists.', 'धड़ लगाओ और उस पर हाथ चिपकाओ। हाथों को कंधों, कोहनियों और कलाइयों पर मोड़ो।'),
      d => {
        paperDoll(d, DOLL_C, 3, { at: 0, from: 3 });
        badge(d, [60, 40], 3, { at: 0 });
        ARM_FOLDS.forEach((f, i) => label(d, [262, 90 + i * 22], f, { at: 1.4 + i * 0.2, size: 13 }));
        arrow(d, [226, 108], [200, 116], { at: 1.6 });
      },
      ['arm', 'shoulder', 'glue'],
    ),
    step(
      'head',
      cap('Put the head on top and decorate it. Your doll is ready!', 'ऊपर सिर लगाओ और सजाओ। तुम्हारी गुड़िया तैयार है!'),
      d => {
        paperDoll(d, DOLL_C, 4, { at: 0, from: 4 });
        badge(d, [60, 40], 4, { at: 0 });
      },
      ['head', 'face'],
    ),
    step(
      'spin',
      cap('Roll the stick between your palms. The doll spins and its costume swings out!', 'लकड़ी को हथेलियों के बीच घुमाओ। गुड़िया घूमती है और उसका परिधान फैल जाता है!'),
      d => {
        paperDoll(d, DOLL_C, 4, { at: 0, from: 4 });
        const ring = ellipse([160, 172], 70, 16, 28);
        d.path(ring.slice(2, 16), { stroke: 2.5, role: 'accent', at: 0.6, dur: 0.8 });
        arrow(d, ring[14] ?? [90, 172], ring[16] ?? [96, 168], { role: 'accent', at: 1.4 });
        label(d, [160, 226], cap('Spin!', 'घुमाओ!'), { at: 1.6, size: 15 });
      },
      ['spin', 'spinning', 'play'],
      ask(
        cap('What goes on the stick first?', 'लकड़ी पर सबसे पहले क्या लगता है?'),
        cap('The legs', 'टाँगें'),
        [cap('The head', 'सिर'), cap('The arms', 'हाथ')],
        cap('Legs first, then the costume, the torso with arms, and the head last.', 'पहले टाँगें, फिर परिधान, हाथों वाला धड़ और आख़िर में सिर।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 4,
  topicId: 'class4.arts.4',
  title: chapterTitle(4, 'arts', 4),
  sections: SECTIONS,
  lessons: [actions, bodyShapes, toys, dollParts, dollBuild],
};
