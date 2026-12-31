/**
 * Picture lessons for Class 4 Arts, chapter 2: Textures in Nature (प्रकृति में बनावटें). Book: Bansuri, debu102.pdf / dhbu102.pdf.
 * Lesson ids start with `c4-arts-ch2-`. Test: __tests__/lineart/class4/arts/chapter2.test.ts.
 *
 * Book order: textures felt by touch (rough, smooth, bumpy, soft), Activity 2.1 look at trees and imagine a
 * Kalpavriksha (wish-fulfilling tree), 2.2 frottage (five steps), 2.3 collage of trunk and branches (five steps),
 * 2.4 leaf printing (seven steps). A texture is drawn as a pattern of lines, never as a colour.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  cap,
  card,
  crayon,
  ellipse,
  hatchRect,
  label,
  leafPoints,
  leafShape,
  partsTree,
  sponge,
  textureSwatch,
  tick,
  type TextureKind,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** The textures the book names (page 18), each with a thing from nature that feels that way. */
export const TEXTURES = [
  { kind: 'rough', name: cap('Rough', 'खुरदरी'), thing: cap('Tree bark', 'पेड़ की छाल') },
  { kind: 'smooth', name: cap('Smooth', 'चिकनी'), thing: cap('A pebble', 'कंकड़') },
  { kind: 'bumpy', name: cap('Bumpy', 'उभरी'), thing: cap('A jackfruit skin', 'कटहल का छिलका') },
  { kind: 'soft', name: cap('Soft', 'मुलायम'), thing: cap('A feather', 'पंख') },
] as const satisfies ReadonlyArray<{ kind: TextureKind; name: Bi; thing: Bi }>;

/** The parts of a tree to look for (page 19). */
export const TREE_PARTS = [
  cap('Roots', 'जड़ें'),
  cap('Trunk', 'तना'),
  cap('Branches', 'शाखाएँ'),
  cap('Leaves', 'पत्तियाँ'),
  cap('Flowers', 'फूल'),
  cap('Fruits', 'फल'),
  cap('Thorns', 'काँटे'),
] as const;

/** The three techniques of the chapter (page 18). */
export const TECHNIQUES = [
  { name: cap('Frottage', 'फ्रोटाज'), how: cap('Rub over a textured surface', 'उभरी सतह पर रगड़ना') },
  { name: cap('Collage', 'कोलाज'), how: cap('Paste pieces on a surface', 'सतह पर टुकड़े चिपकाना') },
  { name: cap('Leaf printing', 'पत्तों की छाप'), how: cap('Paint a leaf and press it', 'पत्ते पर रंग लगाकर दबाना') },
] as const;

/** Frottage in five steps (page 22), in our own words. */
export const FROTTAGE_STEPS: readonly Bi[] = [
  cap('Put paper on the surface', 'सतह पर कागज़ रखो'),
  cap('Hold it and rub a crayon on it', 'उसे पकड़कर क्रेयॉन घिसो'),
  cap('Look at the texture that shows', 'उभरी बनावट को देखो'),
  cap('Rub a bit harder for more detail', 'ज़्यादा बारीकी के लिए थोड़ा ज़ोर से घिसो'),
  cap('Do it again on other surfaces', 'दूसरी सतहों पर दोहराओ'),
];

/** The collage of trunk and branches in five steps (page 23), in our own words. */
export const COLLAGE_STEPS: readonly Bi[] = [
  cap('Join sheets into a big surface', 'पन्ने जोड़कर बड़ी सतह बनाओ'),
  cap('Draw the trunk and branches', 'तना और शाखाएँ बनाओ'),
  cap('Collect your frottage pieces', 'फ्रोटाज के टुकड़े इकट्ठा करो'),
  cap('Swap textures with friends', 'दोस्तों से बनावटें बदलो'),
  cap('Paste them inside the outline', 'उन्हें रूपरेखा के अंदर चिपकाओ'),
];

/** Leaf printing in seven steps (page 24), in our own words. */
export const LEAF_PRINT_STEPS: readonly Bi[] = [
  cap('Collect different leaves', 'अलग-अलग पत्ते इकट्ठा करो'),
  cap('Mix paint and water to a paste', 'रंग और पानी का गाढ़ा मिश्रण बनाओ'),
  cap('Put paste on the leaf', 'पत्ते पर मिश्रण लगाओ'),
  cap('Press it hard on the paper', 'उसे कागज़ पर ज़ोर से दबाओ'),
  cap('Lift it off with care', 'उसे सावधानी से उठाओ'),
  cap('Repeat with other leaves', 'दूसरे पत्तों से दोहराओ'),
  cap('Make patterns as you print', 'छापते हुए पैटर्न बनाओ'),
];

const SECTIONS: Section[] = [
  { id: 'textures', title: cap('Textures in nature', 'प्रकृति में बनावटें'), ref: '2' },
  { id: 'trees', title: cap('Imagine a wish-fulfilling tree', 'कल्पवृक्ष की कल्पना'), ref: '2' },
  { id: 'frottage', title: cap('Frottage', 'फ्रोटाज'), ref: '2' },
  { id: 'collage', title: cap('Collage of trunk and branches', 'तने व शाखाओं का कोलाज'), ref: '2' },
  { id: 'print', title: cap('Print the leaves', 'पत्तों की छाप'), ref: '2' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A sheet of paper (a rectangle with a folded corner). */
function sheet(d: Draw, a: Pt, b: Pt, at: number, o: { dash?: boolean } = {}): void {
  d.poly([a, [b[0] - 12, a[1]], [b[0], a[1] + 12], b, [a[0], b[1]]], { stroke: 2.5, at, dash: o.dash });
  d.path([[b[0] - 12, a[1]], [b[0] - 12, a[1] + 12], [b[0], a[1] + 12]], { stroke: 1.5, at: at + 0.2 });
}

/** Crayon strokes across a box that pick up a leaf's veins: dense strokes where the leaf is. */
function rubbing(d: Draw, c: Pt, w: number, h: number, at: number, every = 0.04, strong = false): void {
  for (let i = 0; i < 16; i++) {
    const y = c[1] - h / 2 + (h * (i + 0.5)) / 16;
    d.line([c[0] - w / 2, y], [c[0] + w / 2, y + 6], { role: 'accent', stroke: strong ? 2.5 : 1.5, at: at + i * every, dur: 0.15 });
  }
}

/** A tree trunk with two branches drawn as an outline (for the collage). */
const TRUNK: Pt[] = [
  [140, 210],
  [146, 130],
  [108, 84],
  [96, 52],
  [112, 52],
  [150, 110],
  [160, 60],
  [174, 60],
  [172, 112],
  [208, 70],
  [224, 76],
  [178, 140],
  [182, 210],
];

// ---------------------------------------------------------------------------------------------------
// Textures in nature

const feelTextures: Lesson = {
  id: 'c4-arts-ch2-textures',
  section: 'textures',
  title: cap('Textures you can feel', 'बनावटें जिन्हें छूकर जानते हैं'),
  steps: [
    step(
      'four',
      cap('A texture is how a surface feels when you touch it. It can be rough, smooth, bumpy or soft.', 'बनावट यानी किसी सतह को छूने पर वह कैसी लगती है। वह खुरदरी, चिकनी, उभरी या मुलायम हो सकती है।'),
      d => {
        TEXTURES.forEach((t, i) => {
          const x = 46 + i * 76;
          textureSwatch(d, t.kind, [x, 100], 56, { at: 0.2 + i * 0.7 });
          label(d, [x, 152], t.name, { at: 0.6 + i * 0.7, size: 15 });
        });
      },
      ['surface', 'skin'],
    ),
    step(
      'nature',
      cap('Nature is full of textures. Tree bark is rough. A pebble is smooth. A feather is soft.', 'प्रकृति बनावटों से भरी है। पेड़ की छाल खुरदरी है। कंकड़ चिकना है। पंख मुलायम है।'),
      d => {
        d.poly([[34, 50], [74, 50], [78, 150], [30, 150]], { stroke: 3, at: 0.2 });
        [62, 84, 106, 128].forEach((y, i) => d.path([[38, y], [50, y + 6], [62, y - 2], [72, y + 5]], { stroke: 1.5, at: 0.4 + i * 0.1 }));
        label(d, [54, 178], TEXTURES[0].thing, { at: 0.8, size: 13 });
        d.poly(ellipse([160, 116], 38, 24), { stroke: 3, at: 1.2 });
        d.path([[140, 106], [150, 100], [162, 99]], { role: 'grid', stroke: 2, at: 1.4 });
        label(d, [160, 178], TEXTURES[1].thing, { at: 1.6, size: 13 });
        d.path([[236, 156], [282, 56]], { stroke: 2.5, at: 2 });
        Array.from({ length: 8 }, (_, i) => {
          const t = 0.15 + i * 0.1;
          const p: Pt = [236 + 46 * t, 156 - 100 * t];
          d.path([p, [p[0] - 18, p[1] - 6]], { stroke: 1.5, at: 2.2 + i * 0.05, dur: 0.1 });
          d.path([p, [p[0] + 16, p[1] + 2]], { stroke: 1.5, at: 2.2 + i * 0.05, dur: 0.1 });
          return p;
        });
        label(d, [258, 178], TEXTURES[3].thing, { at: 2.8, size: 13 });
      },
      ['surface', 'leaf'],
    ),
    step(
      'compare',
      cap('Does tree bark feel the same as a leaf? No! Bark is rough. Most leaves feel smooth.', 'क्या पेड़ की छाल पत्ते जैसी लगती है? नहीं! छाल खुरदरी है। ज़्यादातर पत्ते चिकने लगते हैं।'),
      d => {
        textureSwatch(d, 'rough', [90, 96], 80, { at: 0.2 });
        label(d, [90, 158], cap('Bark: rough', 'छाल: खुरदरी'), { at: 0.6 });
        leafShape(d, [230, 96], 26, 42, { at: 1, tilt: 20 });
        label(d, [230, 158], cap('Leaf: smooth', 'पत्ता: चिकना'), { at: 1.4 });
        d.text([160, 104], cap('≠', '≠'), { size: 30, at: 1.8 });
      },
      ['leaf', 'surface'],
      ask(
        cap('How does tree bark feel?', 'पेड़ की छाल कैसी लगती है?'),
        TEXTURES[0].name,
        [TEXTURES[3].name, TEXTURES[1].name],
        cap('Bark has cracks and ridges, so it feels rough.', 'छाल में दरारें और उभार होते हैं, इसलिए वह खुरदरी लगती है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 2.1 Imagine a wish-fulfilling tree

const lookAtTrees: Lesson = {
  id: 'c4-arts-ch2-trees',
  section: 'trees',
  title: cap('Look closely at trees', 'पेड़ों को ध्यान से देखो'),
  steps: [
    step(
      'sizes',
      cap('Trees come in many sizes. Some are tall, some are short, some are big and wide.', 'पेड़ कई आकार के होते हैं। कुछ लंबे, कुछ छोटे और कुछ बड़े और फैले हुए होते हैं।'),
      d => {
        ground(d);
        d.line([60, 196], [62, 70], { stroke: 3, at: 0.2 });
        [-70, -35, 0, 35, 70].forEach((a, i) => {
          const r = (a * Math.PI) / 180;
          d.path([[62, 70], [62 + Math.sin(r) * 34, 70 - Math.cos(r) * 18 + 14]], { role: 'primary', stroke: 3, at: 0.5 + i * 0.08 });
        });
        label(d, [62, 222], cap('Tall', 'लंबा'), { at: 0.9 });
        thing(d, 'tree', { at: [146, 196], size: 22, start: 1.2 });
        label(d, [146, 222], cap('Short', 'छोटा'), { at: 1.5 });
        d.poly([[236, 196], [240, 130], [256, 130], [260, 196]], { stroke: 3, at: 1.8 });
        d.poly(ellipse([248, 104], 56, 34), { role: 'primary', stroke: 3, at: 2 });
        label(d, [248, 222], cap('Big and wide', 'बड़ा और फैला'), { at: 2.5 });
      },
      ['tree', 'level'],
    ),
    step(
      'parts',
      cap('Look at the parts of a tree: roots, trunk, branches, leaves, flowers, fruits and thorns.', 'पेड़ के अंग देखो: जड़ें, तना, शाखाएँ, पत्तियाँ, फूल, फल और काँटे।'),
      d => {
        const p = partsTree(d, [150, 196], 150, { at: 0.2 });
        const tag = (pt: Pt, where: Pt, text: Bi, t: number): void => {
          d.line(pt, [where[0] + (where[0] < pt[0] ? 26 : -26), where[1] - 4], { role: 'grid', stroke: 1.2, at: t });
          label(d, where, text, { at: t + 0.1, size: 13 });
        };
        tag(p.roots, [46, 220], TREE_PARTS[0], 1.8);
        tag(p.trunk, [256, 170], TREE_PARTS[1], 2);
        tag(p.branch, [42, 128], TREE_PARTS[2], 2.2);
        tag(p.leaves, [36, 76], TREE_PARTS[3], 2.4);
        tag(p.flower, [268, 34], TREE_PARTS[4], 2.6);
        tag(p.fruit, [270, 104], TREE_PARTS[5], 2.8);
        tag(p.thorn, [262, 140], TREE_PARTS[6], 3);
      },
      ['tree', 'trunk', 'branch', 'leaf'],
    ),
    step(
      'gifts',
      cap('Trees give us so much: air to breathe, fruits and cool shade.', 'पेड़ हमें बहुत कुछ देते हैं: साँस लेने को हवा, फल और ठंडी छाया।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [120, 196], size: 60, start: 0.2 });
        person(d, { at: [196, 196], pose: 'sit', look: 'girl', height: 80, facing: 'left', start: 0.8 });
        thing(d, 'apple', { at: [240, 84], size: 14, start: 1.2 });
        label(d, [276, 90], cap('Fruit', 'फल'), { at: 1.4, size: 13 });
        [44, 58].forEach((y, i) => d.path(Array.from({ length: 7 }, (_, k) => [212 + k * 10, y + (k % 2 ? 3 : -3)] as Pt), { role: 'grid', stroke: 2, at: 1.6 + i * 0.1 }));
        label(d, [244, 32], cap('Air', 'हवा'), { at: 1.8, size: 13 });
        label(d, [196, 222], cap('Shade', 'छाया'), { at: 2, size: 13 });
      },
      ['tree'],
      ask(
        cap('Which part of a tree holds up the branches?', 'पेड़ का कौन-सा अंग शाखाओं को थामता है?'),
        TREE_PARTS[1],
        [TREE_PARTS[0], TREE_PARTS[3]],
        cap('The thick trunk holds up the branches. The roots hold the tree in the ground.', 'मोटा तना शाखाओं को थामता है। जड़ें पेड़ को ज़मीन में पकड़े रखती हैं।'),
        2,
      ),
    ),
  ],
};

const kalpavriksha: Lesson = {
  id: 'c4-arts-ch2-kalpavriksha',
  section: 'trees',
  title: cap('Kalpavriksha: the wish-fulfilling tree', 'कल्पवृक्ष: इच्छा पूरी करने वाला पेड़'),
  steps: [
    step(
      'what',
      cap('Very old books tell of the Kalpavriksha, a tree that makes wishes come true.', 'बहुत पुराने ग्रंथों में कल्पवृक्ष की बात है: एक पेड़ जो इच्छाएँ पूरी करता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [160, 196], size: 70, start: 0.2 });
        thing(d, 'star', { at: [110, 70], size: 12, start: 1 });
        thing(d, 'star', { at: [210, 60], size: 12, start: 1.2 });
        thing(d, 'star', { at: [170, 40], size: 10, start: 1.4 });
        card(d, [60, 120], 76, 30, cap('A wish', 'एक इच्छा'), { at: 1.8, textSize: 13 });
        d.line([98, 120], [128, 110], { role: 'grid', stroke: 1.5, at: 2 });
      },
      ['tree', 'creation'],
    ),
    step(
      'imagine',
      cap('Imagine your own magic tree. It can be any size, any shape, any colour.', 'अपने जादुई पेड़ की कल्पना करो। वह किसी भी आकार, रूप या रंग का हो सकता है।'),
      d => {
        ground(d);
        d.poly([[60, 196], [64, 120], [76, 120], [80, 196]], { stroke: 3, at: 0.2 });
        [0, 1, 2].forEach(i => d.circle([70, 66 + i * 20], 22 - i * 4, { role: 'primary', stroke: 2.5, at: 0.5 + i * 0.2 }));
        d.poly([[150, 196], [154, 110], [166, 110], [170, 196]], { stroke: 3, at: 1.2 });
        d.poly([[160, 40], [206, 116], [114, 116]], { role: 'primary', stroke: 3, at: 1.4 });
        d.poly([[244, 196], [248, 130], [258, 130], [262, 196]], { stroke: 3, at: 2 });
        Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2;
          leafShape(d, [253 + Math.cos(a) * 26, 104 + Math.sin(a) * 26], 9, 16, { tilt: (a * 180) / Math.PI + 90, veins: false, role: 'primary', at: 2.2 + i * 0.1 });
          return a;
        });
      },
      ['tree', 'idea'],
    ),
    step(
      'sketch',
      cap('Make two or three small sketches of your tree. Then pick the one you like best.', 'अपने पेड़ के दो-तीन छोटे स्केच बनाओ। फिर जो सबसे अच्छा लगे, उसे चुनो।'),
      d => {
        [0, 1, 2].forEach(i => {
          const x = 60 + i * 100;
          sheet(d, [x - 40, 50], [x + 40, 160], 0.2 + i * 0.5);
          badge(d, [x, 38], i + 1, { at: 0.3 + i * 0.5 });
          d.line([x, 150], [x, 116], { stroke: 2, at: 0.4 + i * 0.5 });
          if (i === 0) d.circle([x, 96], 22, { role: 'primary', stroke: 2, at: 0.5 });
          if (i === 1) d.poly([[x, 66], [x + 24, 116], [x - 24, 116]], { role: 'primary', stroke: 2, at: 1 });
          if (i === 2) d.poly(ellipse([x, 98], 30, 18), { role: 'primary', stroke: 2, at: 1.5 });
        });
        tick(d, [260, 186], { at: 2.2 });
      },
      ['draw', 'tree'],
      ask(
        cap('What is a Kalpavriksha?', 'कल्पवृक्ष क्या है?'),
        cap('A tree that grants wishes', 'इच्छा पूरी करने वाला पेड़'),
        [cap('A kind of flower', 'एक तरह का फूल'), cap('A forest animal', 'जंगल का एक जानवर')],
        cap('Old books describe the Kalpavriksha as a wish-fulfilling tree.', 'पुराने ग्रंथ कल्पवृक्ष को इच्छा पूरी करने वाला पेड़ बताते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 2.2 Frottage

const frottage: Lesson = {
  id: 'c4-arts-ch2-frottage',
  section: 'frottage',
  title: cap('Frottage: rubbing out a texture', 'फ्रोटाज: रगड़कर बनावट उभारना'),
  steps: [
    step(
      'what',
      cap('Frottage means rubbing a crayon on paper laid over a textured surface. The texture shows up on the paper.', 'फ्रोटाज यानी उभरी सतह पर रखे कागज़ पर क्रेयॉन घिसना। सतह की बनावट कागज़ पर उभर आती है।'),
      d => {
        TECHNIQUES.forEach((t, i) => {
          const y = 56 + i * 56;
          label(d, [70, y + 5], t.name, { at: 0.2 + i * 0.6, size: 16 });
          label(d, [204, y + 5], t.how, { at: 0.4 + i * 0.6, size: 13 });
        });
        d.rect([14, 30], [306, 82], { role: 'accent', stroke: 2, dash: true, at: 2.2 });
      },
      ['process', 'surface'],
    ),
    step(
      'place',
      cap('Step 1: Put a sheet of paper on the surface. Here it is a leaf.', 'चरण 1: सतह पर कागज़ का पन्ना रखो। यहाँ यह एक पत्ता है।'),
      d => {
        leafShape(d, [160, 116], 40, 70, { at: 0.2 });
        sheet(d, [70, 36], [250, 200], 1.2, { dash: true });
        label(d, [160, 226], cap('Paper on top of the leaf', 'पत्ते के ऊपर कागज़'), { at: 1.8, size: 13 });
      },
      ['leaf', 'surface'],
    ),
    step(
      'rub',
      cap('Step 2 and 3: Hold the paper still and rub a crayon over it. Look: the leaf’s lines appear!', 'चरण 2 और 3: कागज़ को पकड़े रखो और उस पर क्रेयॉन घिसो। देखो: पत्ते की रेखाएँ उभर आईं!'),
      d => {
        sheet(d, [70, 36], [250, 200], 0, { dash: true });
        rubbing(d, [160, 116], 150, 150, 0.4, 0.08);
        leafShape(d, [160, 116], 40, 70, { at: 1.4 });
        glyph(d, crayon, { at: [262, 60], size: 22, rotate: 40, start: 0.2 });
      },
      ['crayon', 'pencil'],
    ),
    step(
      'harder',
      cap('Step 4 and 5: Rub a little harder to get more detail. Then try other surfaces, like bark or a stone.', 'चरण 4 और 5: ज़्यादा बारीकी के लिए थोड़ा ज़ोर से घिसो। फिर दूसरी सतहें आज़माओ, जैसे छाल या पत्थर।'),
      d => {
        sheet(d, [24, 40], [144, 180], 0);
        rubbing(d, [84, 110], 100, 120, 0.2, 0.03, true);
        leafShape(d, [84, 110], 26, 48, { at: 0.8, stroke: 3 });
        label(d, [84, 204], cap('Leaf', 'पत्ता'), { at: 1, size: 13 });
        sheet(d, [176, 40], [296, 180], 1.2);
        textureSwatch(d, 'rough', [236, 110], 90, { at: 1.4 });
        label(d, [236, 204], cap('Bark', 'छाल'), { at: 2, size: 13 });
      },
      ['crayon', 'surface'],
      ask(
        cap('In frottage, what do you rub on the paper?', 'फ्रोटाज में कागज़ पर क्या घिसते हो?'),
        cap('A crayon', 'क्रेयॉन'),
        [cap('Water', 'पानी'), cap('Glue', 'गोंद')],
        cap('Rubbing a crayon or pencil makes the texture show up.', 'क्रेयॉन या पेंसिल घिसने से बनावट उभर आती है।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 2.3 Collage of trunk and branches

/** Small rubbed patches, each a different texture, used as collage pieces. */
function texturePiece(d: Draw, c: Pt, k: number, at: number): void {
  const kinds: TextureKind[] = ['rough', 'bumpy', 'soft'];
  textureSwatch(d, kinds[k % 3] ?? 'rough', c, 24, { at });
}

const collage: Lesson = {
  id: 'c4-arts-ch2-collage',
  section: 'collage',
  title: cap('A collage of trunk and branches', 'तने और शाखाओं का कोलाज'),
  steps: [
    step(
      'what',
      cap('A collage is art made by pasting different things on a surface: paper, leaves, cloth.', 'कोलाज ऐसी कलाकृति है जो सतह पर अलग-अलग चीज़ें चिपकाकर बनती है: कागज़, पत्ते, कपड़ा।'),
      d => {
        d.rect([60, 40], [260, 190], { stroke: 2.5, at: 0 });
        d.poly([[80, 60], [140, 54], [150, 110], [86, 118]], { stroke: 2, at: 0.4 });
        hatchRect(d, [96, 70], [136, 100], 45, 6, { at: 0.6 });
        leafShape(d, [200, 86], 18, 30, { tilt: 30, at: 1 });
        d.poly([[110, 140], [190, 132], [196, 176], [116, 180]], { stroke: 2, at: 1.4 });
        hatchRect(d, [124, 146], [182, 170], 90, 5, { at: 1.6 });
        label(d, [160, 216], cap('Paper, leaf, cloth', 'कागज़, पत्ता, कपड़ा'), { at: 2.2, size: 13 });
      },
      ['paste', 'surface'],
    ),
    step(
      'outline',
      cap('Join sheets or old newspapers into one big surface. Draw the trunk and branches of your tree on it.', 'पन्ने या पुराने अख़बार जोड़कर एक बड़ी सतह बनाओ। उस पर अपने पेड़ का तना और शाखाएँ बनाओ।'),
      d => {
        [0, 1].forEach(r => [0, 1].forEach(c => d.rect([40 + c * 120, 24 + r * 96], [160 + c * 120, 120 + r * 96], { role: 'grid', stroke: 1.5, at: 0.2 + (r * 2 + c) * 0.2 })));
        d.poly(TRUNK, { stroke: 3, at: 1.2, dur: 1.2 });
      },
      ['trunk', 'branch', 'outline'],
    ),
    step(
      'paste',
      cap('Swap frottage pieces with friends. Paste them inside the trunk and branches.', 'दोस्तों से फ्रोटाज के टुकड़े बदलो। उन्हें तने और शाखाओं के अंदर चिपकाओ।'),
      d => {
        d.poly(TRUNK, { stroke: 3, at: 0 });
        const spots: Pt[] = [[162, 190], [162, 160], [124, 84], [167, 84], [198, 100]];
        spots.forEach((s, i) => texturePiece(d, s, i, 0.4 + i * 0.5));
        texturePiece(d, [270, 196], 1, 0.2);
        arrow(d, [252, 186], [190, 164], { at: 0.6 });
      },
      ['paste', 'trunk'],
      ask(
        cap('What is a collage?', 'कोलाज क्या है?'),
        cap('Art made by pasting pieces', 'टुकड़े चिपकाकर बनी कला'),
        [cap('Art made by rubbing', 'रगड़कर बनी कला'), cap('A kind of tree', 'एक तरह का पेड़')],
        cap('In a collage you paste paper, leaves or cloth on a surface.', 'कोलाज में सतह पर कागज़, पत्ते या कपड़ा चिपकाते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 2.4 Print the leaves

/** A painted leaf print: the leaf's outline filled with short lines (paint), with its veins left clear. */
function leafPrint(d: Draw, c: Pt, w: number, h: number, tilt: number, at: number): void {
  d.poly(leafPoints(c, w, h, tilt), { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.25, at, dur: 0.3 });
  leafShape(d, c, w, h, { tilt, role: 'primary', at: at + 0.1 });
}

const leafPrinting: Lesson = {
  id: 'c4-arts-ch2-leaf-print',
  section: 'print',
  title: cap('Print with leaves', 'पत्तों से छाप बनाओ'),
  steps: [
    step(
      'gather',
      cap('Pick up fallen leaves: big ones, small ones, many shapes. Stir paint with a little water until it is a thick paste.', 'गिरे हुए पत्ते चुनो: बड़े, छोटे, कई आकार के। रंग में थोड़ा पानी मिलाकर गाढ़ा मिश्रण बनाओ।'),
      d => {
        leafShape(d, [50, 90], 16, 34, { at: 0.2, tilt: -20 });
        leafShape(d, [100, 96], 24, 30, { at: 0.5 });
        leafShape(d, [146, 88], 10, 40, { at: 0.8, tilt: 15 });
        thing(d, 'bowl', { at: [240, 110], size: 40, start: 1.2 });
        thing(d, 'brush', { at: [272, 70], size: 20, rotate: -30, start: 1.6 });
        label(d, [100, 160], cap('Leaves', 'पत्ते'), { at: 1, size: 13 });
        label(d, [240, 160], cap('Paint paste', 'रंग का मिश्रण'), { at: 1.8, size: 13 });
      },
      ['leaf', 'mixture'],
    ),
    step(
      'apply',
      cap('Put the paste on the leaf with a finger, a sponge or a brush.', 'उँगली, स्पंज या ब्रश से पत्ते पर मिश्रण लगाओ।'),
      d => {
        leafShape(d, [110, 116], 40, 70, { at: 0 });
        d.poly(leafPoints([110, 116], 40, 70), { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at: 1.2, dur: 0.8 });
        glyph(d, sponge, { at: [236, 64], size: 30, start: 0.2 });
        label(d, [236, 102], cap('Sponge', 'स्पंज'), { at: 0.4, size: 13 });
        thing(d, 'brush', { at: [236, 146], size: 26, rotate: -30, start: 0.6 });
        label(d, [236, 186], cap('Brush', 'ब्रश'), { at: 0.8, size: 13 });
      },
      ['print', 'leaf'],
    ),
    step(
      'press',
      cap('Put the leaf on the paper, paint side down. Press hard. Then lift it off with care.', 'पत्ते को रंग वाली तरफ़ से कागज़ पर रखो। ज़ोर से दबाओ। फिर सावधानी से उठा लो।'),
      d => {
        d.rect([40, 150], [280, 210], { stroke: 2.5, at: 0 });
        leafShape(d, [160, 120], 30, 50, { tilt: 90, at: 0.2, move: { at: 0.6, dur: 0.8, translate: [0, 60] }, hideAt: 2.4 });
        arrow(d, [160, 60], [160, 128], { at: 0.6 });
        label(d, [200, 54], cap('Press', 'दबाओ'), { at: 0.6, size: 13 });
        leafPrint(d, [160, 180], 22, 46, 90, 2.4);
        label(d, [160, 232], cap('The print', 'छाप'), { at: 2.8, size: 13 });
      },
      ['print', 'surface'],
    ),
    step(
      'tree',
      cap('Print many leaves on the branches of your collage tree. Make patterns. Then ask friends to make wishes!', 'अपने कोलाज वाले पेड़ की शाखाओं पर कई पत्ते छापो। पैटर्न बनाओ। फिर दोस्तों से इच्छा माँगने को कहो!'),
      d => {
        d.poly(TRUNK, { stroke: 3, at: 0 });
        const prints: Array<[Pt, number]> = [[[96, 40], -30], [[132, 66], 20], [[160, 40], 0], [[196, 50], 30], [[234, 66], 50], [[92, 92], -60], [[222, 100], 70]];
        prints.forEach(([c, t], i) => leafPrint(d, c, 9, 17, t, 0.4 + i * 0.3));
        card(d, [262, 168], 70, 28, cap('My wish', 'मेरी इच्छा'), { at: 2.8, textSize: 12 });
      },
      ['leaf', 'print', 'tree'],
      ask(
        cap('After you press the painted leaf, what do you do?', 'रंग लगे पत्ते को दबाने के बाद क्या करते हो?'),
        cap('Lift it off with care', 'सावधानी से उठाते हैं'),
        [cap('Rub it with a crayon', 'क्रेयॉन से घिसते हैं'), cap('Leave it stuck there', 'वहीं चिपका छोड़ते हैं')],
        cap('Lift the leaf gently, and its print stays on the paper.', 'पत्ते को धीरे से उठाओ, उसकी छाप कागज़ पर रह जाती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 2,
  topicId: 'class4.arts.2',
  title: chapterTitle(4, 'arts', 2),
  sections: SECTIONS,
  lessons: [feelTextures, lookAtTrees, kalpavriksha, frottage, collage, leafPrinting],
};

