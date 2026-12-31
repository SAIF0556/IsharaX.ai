/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 4: Getting to Know Plants (कुछ खोज पेड़-पौधों की).
 * Book: Our Wondrous World, ceev104.pdf / chev104.pdf. Lesson ids start with `c3-evs-ch4-`.
 * Test: __tests__/lineart/class3/evs/chapter4.test.ts.
 *
 * Book order: So many kinds of plants (Gopu, Simmi, Raj; Raj's jamun tree), trees, shrubs (and dals), herbs and
 * grasses (and grains, sugarcane, bamboo), climbers and creepers, make friends with a plant, leaves (shapes and
 * smells), parts of a plant (the tomato plant), bark, and the "Did you know?" box.
 */
import type { Draw } from '@/lineart/draw';
import { wheat } from '@/lineart/gen/science/ch3-food';
import { bigTree, climber, creeper, herb, shrub } from '@/lineart/gen/science/ch2-living';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cap, grassClump, label, leafOf, named, palm, peaks, stalk, type LeafKind } from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

export const FRIENDS = [cap('Gopu', 'गोपू'), cap('Simmi', 'सिम्मी'), cap('Raj', 'राज')] as const;

/** Raj's jamun tree (page 48): tiny white flowers, then green fruits that turn red and then purple. */
export const JAMUN_STAGES = [cap('White', 'सफेद'), cap('Green', 'हरे'), cap('Red', 'लाल'), cap('Purple', 'जामुनी')] as const;

/** The kinds of plants, with the book's examples. */
export const KINDS = {
  tree: { name: cap('Tree', 'पेड़'), examples: [cap('Mango', 'आम'), cap('Coconut', 'नारियल'), cap('Khejri', 'खेजड़ी'), cap('Jackfruit', 'कटहल'), cap('Banyan', 'बरगद'), cap('Amaltas', 'अमलताश'), cap('Peepal', 'पीपल'), cap('Chinar', 'चिनार')] },
  shrub: { name: cap('Shrub', 'झाड़ी'), examples: [cap('Hibiscus', 'गुड़हल'), cap('Rose', 'गुलाब'), cap('Tulsi', 'तुलसी'), cap('Curry leaf', 'मीठा नीम')] },
  herb: { name: cap('Herb', 'जड़ी-बूटी'), examples: [cap('Mint', 'पुदीना'), cap('Tomato', 'टमाटर'), cap('Coriander', 'धनिया'), cap('Mustard', 'सरसों')] },
  climber: { name: cap('Climber', 'लता'), examples: [cap('Money plant', 'मनी प्लांट'), cap('Jasmine', 'चमेली'), cap('Bottle gourd', 'लौकी')] },
  creeper: { name: cap('Creeper', 'बेल'), examples: [cap('Watermelon', 'तरबूज'), cap('Pumpkin', 'कद्दू')] },
} as const;

/** Dals are seeds of shrubs; grains are seeds of large grasses (pages 50, 52). */
export const DALS = [cap('Toor', 'अरहर'), cap('Masoor', 'मसूर'), cap('Moong', 'मूँग'), cap('Urad', 'उड़द')] as const;
export const GRAINS = [cap('Paddy', 'धान'), cap('Wheat', 'गेहूँ'), cap('Bajra', 'बाजरा'), cap('Ragi', 'रागी'), cap('Jowar', 'ज्वार')] as const;

/** The tomato plant's parts (page 58), bottom to top as we draw them. */
export const PARTS = [cap('Roots', 'जड़'), cap('Stem', 'तना'), cap('Leaf', 'पत्ती'), cap('Flower', 'फूल'), cap('Fruit', 'फल'), cap('Seed', 'बीज')] as const;

/** Leaves with their own smell (page 57). */
export const SMELLY_LEAVES = [cap('Tulsi', 'तुलसी'), cap('Coriander', 'धनिया'), cap('Curry leaf', 'मीठा नीम'), cap('Mint', 'पुदीना'), cap('Lemon grass', 'लेमन ग्रास')] as const;

const SECTIONS: Section[] = [
  { id: 'kinds', title: cap('So many kinds of plants', 'तरह-तरह के पेड़-पौधे'), ref: '4' },
  { id: 'trees', title: cap('Trees and shrubs', 'पेड़ और झाड़ियाँ'), ref: '4' },
  { id: 'herbs', title: cap('Herbs and grasses', 'जड़ी-बूटियाँ और घास'), ref: '4' },
  { id: 'climbers', title: cap('Climbers and creepers', 'लताएँ और बेलें'), ref: '4' },
  { id: 'leaves', title: cap('A plant friend and its leaves', 'पौधा मित्र और पत्तियाँ'), ref: '4' },
  { id: 'parts', title: cap('Parts of a plant', 'पौधों के भाग'), ref: '4' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A plant glyph standing on the ground at x with a label under it. */
function plantAt(d: Draw, g: Parameters<typeof glyph>[1], x: number, size: number, name: Bi, at: number, labelSize = 13): void {
  glyph(d, g, { at: [x, 196], size, standing: true, start: at });
  label(d, [x, 218], name, { at: at + 0.3, size: labelSize });
}

/** A small bowl of dal or grain: a bowl with dots. */
function bowlOf(d: Draw, x: number, y: number, name: Bi, at: number): void {
  d.path([[x - 22, y], [x - 16, y + 14], [x + 16, y + 14], [x + 22, y]], { stroke: 2.5, at });
  d.line([x - 22, y], [x + 22, y], { stroke: 2.5, at });
  for (let i = 0; i < 5; i++) {
    d.circle([x - 12 + i * 6, y - 3 - (i % 2) * 3], 2.5, { role: 'accent', fill: 'accent', fillOpacity: 0.8, stroke: 1, at: at + 0.1 });
  }
  label(d, [x, y + 34], name, { at: at + 0.2, size: 13 });
}

/** Wavy "smell" lines rising from `a` towards `b`. */
function smellLines(d: Draw, a: Pt, b: Pt, at: number): void {
  [-6, 0, 6].forEach((o, i) => {
    const pts: Pt[] = Array.from({ length: 7 }, (_, k) => {
      const t = k / 6;
      const x = a[0] + (b[0] - a[0]) * t;
      const y = a[1] + (b[1] - a[1]) * t + o;
      return [x, y + Math.sin(t * Math.PI * 3) * 4] as Pt;
    });
    d.path(pts, { role: 'grid', stroke: 2, at: at + i * 0.1 });
  });
}

/** The tomato plant with its parts; returns the point each part's label points at. */
function tomatoPlant(d: Draw, at: number): Record<'root' | 'stem' | 'leaf' | 'flower' | 'fruit', Pt> {
  d.line([40, 170], [280, 170], { role: 'grid', stroke: 2, at });
  d.path([[160, 170], [158, 130], [162, 90], [160, 50]], { role: 'primary', stroke: 4, at });
  [[-30, 18], [-10, 24], [12, 22], [30, 16]].forEach(([dx, dy]) => d.path([[160, 170], [160 + (dx ?? 0) * 0.5, 170 + (dy ?? 0) * 0.6], [160 + (dx ?? 0), 170 + (dy ?? 0)]], { stroke: 2.5, at: at + 0.2 }));
  ([[[160, 120], [196, 104]], [[160, 96], [126, 80]], [[160, 66], [192, 52]]] as [Pt, Pt][]).forEach(([s, e]) => {
    d.path([s, e], { role: 'primary', stroke: 2.5, at: at + 0.4 });
    d.poly([e, [e[0] + (e[0] > 160 ? -10 : 10), e[1] - 8], [e[0] + (e[0] > 160 ? -18 : 18), e[1] + 2]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at: at + 0.5 });
  });
  d.path([[160, 140], [128, 148]], { role: 'primary', stroke: 2.5, at: at + 0.6 });
  d.circle([124, 156], 11, { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2.5, at: at + 0.7 });
  d.path([[160, 52], [176, 36]], { role: 'primary', stroke: 2, at: at + 0.8 });
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5;
    d.circle([176 + 5 * Math.cos(a), 32 + 5 * Math.sin(a)], 3.5, { role: 'accent', stroke: 1.5, at: at + 0.9 });
  }
  return { root: [160, 186], stem: [160, 128], leaf: [196, 104], flower: [176, 32], fruit: [124, 156] };
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const manyPlants: Lesson = {
  id: 'c3-evs-ch4-many-plants',
  section: 'kinds',
  title: cap('So many kinds of plants', 'तरह-तरह के पेड़-पौधे'),
  steps: [
    step(
      'walk',
      cap('Every day Gopu, Simmi and Raj go to school on foot. They pass flowers, mountains and streams.', 'गोपू, सिम्मी और राज हर दिन पैदल स्कूल जाते हैं। रास्ते में फूल, पहाड़ और झरने आते हैं।'),
      d => {
        ground(d);
        peaks(d, 196, [[264, 110, 38], [302, 70, 16]], { at: 0 });
        d.path([[204, 196], [218, 176], [206, 156], [214, 136]], { role: 'primary', stroke: 3, at: 0.4 });
        FRIENDS.forEach((f, i) => named(d, 34 + i * 50, f, { look: i === 1 ? 'girl' : 'boy', height: 76, pose: 'walk', at: 0.6 + i * 0.3 }));
        [166, 184].forEach((x, i) => thing(d, 'flower', { at: [x, 184], size: 12, start: 1.6 + i * 0.1 }));
      },
      ['friend', 'school', 'flower'],
    ),
    step(
      'shapes',
      cap('Plants come in many sizes and shapes: tiny, bushy, tall and straight, thin and curvy.', 'पौधे कई आकार और आकृतियों के होते हैं: बहुत छोटे, झाड़ीदार, सीधे और लंबे, पतले और मुड़े हुए।'),
      d => {
        ground(d);
        grassClump(d, 40, 196, 18);
        label(d, [40, 218], cap('Tiny', 'छोटा'), { size: 13, at: 0.2 });
        plantAt(d, shrub, 110, 30, cap('Bushy', 'झाड़ीदार'), 0.5);
        plantAt(d, bigTree, 190, 66, cap('Tall', 'लंबा'), 1);
        plantAt(d, climber, 272, 44, cap('Curvy', 'मुड़ा हुआ'), 1.5);
      },
      ['tree', 'shrub', 'grass'],
    ),
    step(
      'touch',
      cap('Some leaves are rough and some are smooth. Gopu likes to touch them and smell them.', 'कुछ पत्तियाँ खुरदरी होती हैं और कुछ चिकनी। गोपू को उन्हें छूना और सूँघना अच्छा लगता है।'),
      d => {
        glyph(d, leafOf('mango'), { at: [100, 100], size: 50 });
        for (let i = 0; i < 8; i++) {
          d.circle([94 + (i % 2) * 12, 70 + i * 8], 1.8, { fill: 'ink', stroke: 1, at: 0.4 });
        }
        glyph(d, leafOf('peepal'), { at: [220, 100], size: 50, start: 0.6 });
        label(d, [100, 180], cap('Rough', 'खुरदरी'), { at: 0.8 });
        label(d, [220, 180], cap('Smooth', 'चिकनी'), { at: 1.2 });
      },
      ['leaf', 'touch', 'smell'],
      ask(
        cap('What do the friends find about plants?', 'दोस्त पौधों के बारे में क्या पाते हैं?'),
        cap('Many sizes and shapes', 'कई आकार और आकृतियाँ'),
        [cap('All are the same size', 'सब एक जैसे'), cap('All are very tall', 'सब बहुत लंबे')],
        cap('Plants can be tiny, bushy, tall or curvy.', 'पौधे छोटे, झाड़ीदार, लंबे या मुड़े हुए हो सकते हैं।'),
        1,
      ),
    ),
  ],
};

const jamun: Lesson = {
  id: 'c3-evs-ch4-jamun',
  section: 'kinds',
  title: cap("Raj's jamun tree", 'राज का जामुन का पेड़'),
  steps: [
    step(
      'special',
      cap("The jamun tree is Raj's special tree. Its leaves are thick and shiny.", 'जामुन का पेड़ राज का खास पेड़ है। इसकी पत्तियाँ मोटी और चमकदार हैं।'),
      d => {
        ground(d);
        plantAt(d, bigTree, 120, 84, cap('Jamun tree', 'जामुन का पेड़'), 0, 14);
        named(d, 250, FRIENDS[2], { look: 'boy', height: 80, pose: 'point', facing: 'left', at: 0.8 });
      },
      ['tree', 'leaf'],
    ),
    step(
      'fruits',
      cap('First it has tiny white flowers. Then little green fruits come. They turn red and then purple.', 'पहले इस पर छोटे सफेद फूल आते हैं। फिर छोटे हरे फल आते हैं। वे लाल और फिर जामुनी हो जाते हैं।'),
      d => {
        JAMUN_STAGES.forEach((s, i) => {
          const x = 46 + i * 76;
          if (i === 0) {
            for (let k = 0; k < 5; k++) {
              const a = (k * 2 * Math.PI) / 5;
              d.circle([x + 8 * Math.cos(a), 100 + 8 * Math.sin(a)], 5, { stroke: 2, at: 0.2 });
            }
          } else {
            d.path(Array.from({ length: 13 }, (_, k) => [x + 10 * Math.cos((k / 12) * 2 * Math.PI), 100 + 14 * Math.sin((k / 12) * 2 * Math.PI)] as Pt), {
              role: i === 1 ? 'primary' : i === 2 ? 'accent' : 'ink',
              fill: i === 1 ? 'primary' : i === 2 ? 'accent' : 'ink',
              fillOpacity: 0.5 + i * 0.1,
              stroke: 2.5,
              at: 0.2 + i * 0.6,
            });
          }
          if (i < 3) {
            d.line([x + 22, 100], [x + 52, 100], { stroke: 2, role: 'grid', at: 0.5 + i * 0.6 });
          }
          label(d, [x, 150], s, { at: 0.4 + i * 0.6, size: 13 });
        });
      },
      ['fruits', 'flower'],
    ),
    step(
      'shade',
      cap('The friends pick the ripe purple fruits. They love to walk in the cool shade of the trees.', 'दोस्त पके जामुनी फल तोड़ते हैं। उन्हें पेड़ों की ठंडी छाँव में घूमना अच्छा लगता है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [286, 40], size: 18 });
        glyph(d, bigTree, { at: [130, 196], size: 92, standing: true });
        d.path([[50, 196], [210, 196]], { role: 'grid', stroke: 8, at: 0.4 });
        person(d, { at: [100, 196], look: 'girl', height: 70, pose: 'armsUp', start: 0.8 });
        person(d, { at: [160, 196], look: 'boy', height: 72, start: 1 });
      },
      ['tree', 'fruits'],
      ask(
        cap('What colour are ripe jamuns?', 'पके जामुन किस रंग के होते हैं?'),
        cap('Purple', 'जामुनी'),
        [cap('Green', 'हरे'), cap('White', 'सफेद')],
        cap('Green jamuns turn red and then purple when ripe.', 'हरे जामुन पककर लाल और फिर जामुनी हो जाते हैं।'),
        2,
      ),
    ),
  ],
};

const trees: Lesson = {
  id: 'c3-evs-ch4-trees',
  section: 'trees',
  title: cap('Trees', 'पेड़'),
  steps: [
    step(
      'trunk',
      cap('A tree stands on one thick, woody trunk. Leafy branches spread above, and roots grow deep below.', 'पेड़ का एक मोटा, लकड़ी वाला तना होता है। ऊपर पत्तों भरी शाखाएँ फैलती हैं, नीचे जड़ें गहरी जाती हैं।'),
      d => {
        d.rect([20, 196], [300, 236], { role: 'tint', fill: 'tint', fillOpacity: 0.3, stroke: 1 });
        glyph(d, bigTree, { at: [150, 196], size: 88, standing: true });
        [[-40, 30], [-16, 38], [14, 38], [38, 28]].forEach(([dx, dy]) => d.path([[150, 196], [150 + (dx ?? 0) * 0.5, 196 + (dy ?? 0) * 0.6], [150 + (dx ?? 0), 196 + (dy ?? 0)]], { stroke: 2.5, at: 0.6 }));
        label(d, [250, 150], cap('Trunk', 'तना'), { at: 1, size: 13 });
        d.line([226, 146], [166, 150], { role: 'grid', stroke: 1.5, at: 1 });
        label(d, [260, 70], cap('Branches', 'शाखाएँ'), { at: 1.2, size: 13 });
        d.line([228, 66], [196, 90], { role: 'grid', stroke: 1.5, at: 1.2 });
        label(d, [250, 222], cap('Roots', 'जड़ें'), { at: 1.4, size: 13 });
      },
      ['tree'],
    ),
    step(
      'names',
      cap('Mango, coconut, khejri, jackfruit, banyan, amaltas, peepal and chinar are trees.', 'आम, नारियल, खेजड़ी, कटहल, बरगद, अमलताश, पीपल और चिनार पेड़ हैं।'),
      d => {
        ground(d);
        plantAt(d, bigTree, 50, 46, KINDS.tree.examples[0], 0);
        plantAt(d, palm, 160, 54, KINDS.tree.examples[1], 0.6);
        plantAt(d, bigTree, 270, 50, KINDS.tree.examples[4], 1.2);
        [250, 262, 280, 292].forEach((x, i) => d.line([x, 140], [x, 176 + (i % 2) * 8], { stroke: 1.5, at: 1.6 }));
      },
      ['tree', 'mango', 'coconut', 'banyan'],
      ask(
        cap('Which part of a tree goes deep into the soil?', 'पेड़ का कौन-सा भाग धरती में गहराई तक जाता है?'),
        cap('The roots', 'जड़ें'),
        [cap('The branches', 'शाखाएँ'), cap('The leaves', 'पत्तियाँ')],
        cap('Roots go deep down into the soil.', 'जड़ें धरती में गहराई तक जाती हैं।'),
        0,
      ),
    ),
  ],
};

const shrubs: Lesson = {
  id: 'c3-evs-ch4-shrubs',
  section: 'trees',
  title: cap('Shrubs', 'झाड़ियाँ'),
  steps: [
    step(
      'woody',
      cap('Shrubs are medium-sized. They have many brown, woody stems that grow close to the ground.', 'झाड़ियाँ मध्यम आकार की होती हैं। इनमें भूरे रंग के कई तने होते हैं, जो धरती के पास से निकलते हैं।'),
      d => {
        ground(d);
        plantAt(d, bigTree, 70, 76, KINDS.tree.name, 0);
        plantAt(d, shrub, 180, 38, KINDS.shrub.name, 0.6, 15);
        person(d, { at: [262, 196], look: 'girl', height: 76, facing: 'left', start: 1.2 });
      },
      ['shrub', 'tree'],
    ),
    step(
      'names',
      cap('Hibiscus, rose, tulsi and curry leaf are shrubs. Simmi has a tulsi plant at home.', 'गुड़हल, गुलाब, तुलसी और मीठा नीम झाड़ियाँ हैं। सिम्मी के घर में तुलसी का पौधा है।'),
      d => {
        ground(d);
        KINDS.shrub.examples.forEach((e, i) => plantAt(d, shrub, 46 + i * 76, 28, e, i * 0.5));
      },
      ['shrub', 'rose'],
    ),
    step(
      'dal',
      cap('The dals we eat, toor, masoor, moong and urad, are seeds of shrubs.', 'हम जो दालें खाते हैं, अरहर, मसूर, मूँग और उड़द, वे झाड़ियों के बीज हैं।'),
      d => {
        DALS.forEach((x, i) => bowlOf(d, 50 + i * 74, 110, x, i * 0.4));
      },
      ['seeds', 'food'],
      ask(
        cap('Tulsi is a...', 'तुलसी एक... है'),
        KINDS.shrub.name,
        [KINDS.tree.name, cap('Grass', 'घास')],
        cap('Tulsi has many woody stems near the ground, so it is a shrub.', 'तुलसी में धरती के पास कई तने होते हैं, इसलिए यह झाड़ी है।'),
        1,
      ),
    ),
  ],
};

const herbsGrasses: Lesson = {
  id: 'c3-evs-ch4-herbs-grasses',
  section: 'herbs',
  title: cap('Herbs and grasses', 'जड़ी-बूटियाँ और घास'),
  steps: [
    step(
      'herbs',
      cap('Herbs are small plants with soft, green stems that never become woody: mint, tomato, coriander, mustard.', 'जड़ी-बूटियाँ छोटे पौधे हैं जिनके तने कोमल और हरे होते हैं, कभी लकड़ी जैसे सख्त नहीं होते: पुदीना, टमाटर, धनिया, सरसों।'),
      d => {
        ground(d);
        KINDS.herb.examples.forEach((e, i) => plantAt(d, herb, 46 + i * 76, 24, e, i * 0.5));
      },
      ['herb', 'mint', 'tomato'],
    ),
    step(
      'grass',
      cap('Grasses are herbs too. Their leaves are long, thin and flat. Their stems are hollow.', 'घास भी जड़ी-बूटी है। इसकी पत्तियाँ लंबी, पतली और चपटी होती हैं। इसके तने खोखले होते हैं।'),
      d => {
        ground(d);
        [40, 80, 120].forEach((x, i) => grassClump(d, x, 196, 50, { at: i * 0.2 }));
        d.rect([196, 100], [214, 196], { role: 'primary', stroke: 3, at: 0.8 });
        d.circle([205, 92], 9, { role: 'primary', stroke: 3, at: 1 });
        d.circle([205, 92], 4, { role: 'grid', stroke: 2, at: 1 });
        label(d, [260, 96], cap('Hollow', 'खोखला'), { at: 1.2, size: 14, role: 'accent' });
        label(d, [205, 218], cap('Stem', 'तना'), { at: 1.2, size: 13 });
        label(d, [80, 218], cap('Grass', 'घास'), { at: 0.6 });
      },
      ['grass', 'herb'],
    ),
    step(
      'grains',
      cap('Paddy, wheat, bajra, ragi and jowar are seeds of large grasses. We eat these grains.', 'धान, गेहूँ, बाजरा, रागी और ज्वार बड़ी घासों के बीज हैं। हम ये अनाज खाते हैं।'),
      d => {
        ground(d);
        GRAINS.forEach((g, i) => {
          glyph(d, wheat, { at: [40 + i * 60, 150], size: 40, start: i * 0.3 });
          label(d, [40 + i * 60, 218], g, { at: 0.2 + i * 0.3, size: 13 });
        });
      },
      ['grain', 'rice', 'seeds'],
    ),
    step(
      'tall',
      cap('Sugarcane and bamboo are tall grasses. Bamboo stays alive for more than a year.', 'गन्ना और बाँस भी घास हैं। बाँस एक वर्ष से भी अधिक समय तक जीवित रहता है।'),
      d => {
        ground(d);
        stalk(d, 70, 110, 6, { at: 0 });
        stalk(d, 90, 96, 5, { at: 0.2 });
        stalk(d, 200, 160, 7, { at: 0.6, w: 6 });
        stalk(d, 224, 150, 7, { at: 0.8, w: 6 });
        person(d, { at: [280, 196], look: 'boy', height: 72, facing: 'left', start: 1.2 });
        label(d, [80, 218], cap('Sugarcane', 'गन्ना'), { at: 0.4 });
        label(d, [212, 218], cap('Bamboo', 'बाँस'), { at: 1 });
      },
      ['bamboo', 'grass'],
      ask(
        cap('The grains we eat are seeds of...', 'हम जो अनाज खाते हैं, वे किसके बीज हैं?'),
        cap('Large grasses', 'बड़ी घासों'),
        [cap('Trees', 'पेड़ों'), cap('Climbers', 'लताओं')],
        cap('Paddy, wheat, bajra, ragi and jowar are seeds of large grasses.', 'धान, गेहूँ, बाजरा, रागी और ज्वार बड़ी घासों के बीज हैं।'),
        0,
      ),
    ),
  ],
};

const climbersCreepers: Lesson = {
  id: 'c3-evs-ch4-climbers',
  section: 'climbers',
  title: cap('Climbers and creepers', 'लताएँ और बेलें'),
  steps: [
    step(
      'climbers',
      cap('Climbers have thin, bendy stems. They climb on other plants or walls: money plant, jasmine, bottle gourd.', 'लताओं के तने पतले और लचीले होते हैं। वे दूसरे पौधों या दीवार के सहारे ऊपर चढ़ती हैं: मनी प्लांट, चमेली, लौकी।'),
      d => {
        ground(d);
        KINDS.climber.examples.forEach((e, i) => plantAt(d, climber, 60 + i * 100, 50, e, i * 0.5));
      },
      ['jasmine'],
    ),
    step(
      'creepers',
      cap('Creepers grow along the ground: watermelon and pumpkin.', 'बेलें धरती पर ही फैलकर बढ़ती हैं: तरबूज और कद्दू।'),
      d => {
        ground(d);
        KINDS.creeper.examples.forEach((e, i) => plantAt(d, creeper, 90 + i * 140, 56, e, i * 0.6, 14));
      },
      ['watermelon', 'pumpkin'],
    ),
    step(
      'money-plant',
      cap('A money plant cannot stand up by itself. It climbs a wall. With nothing to climb, it creeps on the ground.', 'मनी प्लांट अपने आप खड़ा नहीं रह सकता। वह दीवार पर चढ़ता है। सहारा न मिले तो धरती पर फैल जाता है।'),
      d => {
        ground(d);
        d.rect([40, 60], [70, 196], { stroke: 3 });
        const up: Pt[] = Array.from({ length: 13 }, (_, i) => [74 + 8 * Math.sin(i * 1.1), 196 - i * 10] as Pt);
        d.path(up, { role: 'primary', stroke: 3, at: 0.4 });
        [2, 5, 8, 11].forEach(i => d.circle(up[i] ?? [0, 0], 5, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at: 0.6 + i * 0.05 }));
        const flat: Pt[] = Array.from({ length: 13 }, (_, i) => [170 + i * 10, 192 - 3 * Math.sin(i * 1.1)] as Pt);
        d.path(flat, { role: 'primary', stroke: 3, at: 1.2 });
        [2, 5, 8, 11].forEach(i => d.circle([(flat[i] ?? [0, 0])[0], 184], 5, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at: 1.4 + i * 0.05 }));
        label(d, [74, 218], cap('Climbs', 'चढ़ता है'), { at: 1, size: 13 });
        label(d, [230, 218], cap('Creeps', 'फैलता है'), { at: 1.8, size: 13 });
      },
      [],
      ask(
        cap('A pumpkin plant spreads on the ground. It is a...', 'कद्दू का पौधा धरती पर फैलता है। यह... है'),
        KINDS.creeper.name,
        [KINDS.climber.name, KINDS.shrub.name],
        cap('Plants that grow along the ground are creepers.', 'धरती पर फैलकर बढ़ने वाले पौधे बेलें हैं।'),
        2,
      ),
    ),
  ],
};

const plantFriend: Lesson = {
  id: 'c3-evs-ch4-plant-friend',
  section: 'leaves',
  title: cap('Make friends with a plant', 'पौधे से मित्रता'),
  steps: [
    step(
      'choose',
      cap('Choose a plant friend. Give it a name, like a pet. Water it every day and protect it.', 'एक पौधा मित्र चुनो। पालतू जानवर की तरह उसका नाम रखो। रोज पानी दो और उसकी रक्षा करो।'),
      d => {
        ground(d);
        plantAt(d, shrub, 200, 40, cap('My plant friend', 'मेरा पौधा मित्र'), 0, 14);
        person(d, { at: [110, 196], look: 'girl', height: 80, pose: 'hold', start: 0.6 });
        for (let i = 0; i < 4; i++) {
          d.line([146 + i * 6, 130 + i * 4], [150 + i * 6, 140 + i * 4], { role: 'primary', stroke: 2, at: 1 + i * 0.1 });
        }
      },
      ['friend', 'water'],
    ),
    step(
      'observe',
      cap('Check its leaves, flowers and fruits. Do you see lots, only some, or none at all?', 'उसकी पत्तियाँ, फूल और फल जाँचो। बहुत सारे हैं, थोड़े हैं या एक भी नहीं?'),
      d => {
        ground(d);
        glyph(d, shrub, { at: [90, 196], size: 46, standing: true });
        label(d, [230, 70], cap('Leaves: many', 'पत्तियाँ: अधिक'), { at: 0.6, size: 14 });
        label(d, [230, 110], cap('Flowers: a few', 'फूल: कम'), { at: 1, size: 14, role: 'accent' });
        label(d, [230, 150], cap('Fruits: none', 'फल: नहीं'), { at: 1.4, size: 14 });
      },
      ['leaf', 'flower', 'fruits'],
    ),
    step(
      'changes',
      cap('Visit it often. Look for new leaves growing. Look for old brown leaves on the ground.', 'उसके पास बार-बार जाओ। देखो, नई पत्तियाँ उग रही हैं क्या। धरती पर पुरानी भूरी पत्तियाँ देखो।'),
      d => {
        ground(d);
        glyph(d, shrub, { at: [150, 196], size: 46, standing: true });
        glyph(d, leafOf('mango'), { at: [150, 80], size: 10, start: 0.6 });
        label(d, [210, 70], cap('New', 'नई'), { at: 0.8, size: 13, role: 'primary' });
        ([[220, 190], [240, 192]] as Pt[]).forEach(([cx, cy], i) => d.path(Array.from({ length: 9 }, (_, k) => [cx - 10 + k * 2.5, cy - Math.sin((k / 8) * Math.PI) * 5] as Pt), { role: 'accent', stroke: 2.5, at: 1.2 + i * 0.2 }));
        label(d, [230, 218], cap('Old', 'पुरानी'), { at: 1.4, size: 13, role: 'accent' });
      },
      ['leaf'],
      ask(
        cap('How do you care for your plant friend?', 'अपने पौधा मित्र की देखभाल कैसे करोगे?'),
        cap('Water it every day', 'रोज पानी देना'),
        [cap('Pull off its leaves', 'पत्तियाँ तोड़ना'), cap('Never visit it', 'कभी न जाना')],
        cap('A plant friend needs water every day and care.', 'पौधा मित्र को रोज पानी और देखभाल चाहिए।'),
        0,
      ),
    ),
  ],
};

const leaves: Lesson = {
  id: 'c3-evs-ch4-leaves',
  section: 'leaves',
  title: cap('Leaves', 'पत्तियाँ'),
  steps: [
    step(
      'shapes',
      cap('Each kind of plant has its own leaves. They differ in colour, shape and size.', 'हर तरह के पौधे की पत्तियाँ अलग होती हैं। उनके रंग, आकृति और आकार में अंतर होता है।'),
      d => {
        const list: [LeafKind, Bi][] = [
          ['peepal', cap('Peepal', 'पीपल')],
          ['mango', cap('Mango', 'आम')],
          ['lotus', cap('Lotus', 'कमल')],
          ['khejri', cap('Khejri', 'खेजड़ी')],
        ];
        list.forEach(([k, n], i) => {
          glyph(d, leafOf(k), { at: [46 + i * 76, 100], size: 34, start: i * 0.4 });
          label(d, [46 + i * 76, 168], n, { at: 0.2 + i * 0.4 });
        });
      },
      ['leaf', 'mango', 'lotus'],
    ),
    step(
      'smell',
      cap('Leaves smell different too: tulsi, coriander, curry leaf, mint and lemon grass.', 'पत्तियों की गंध भी अलग होती है: तुलसी, धनिया, मीठा नीम, पुदीना और लेमन ग्रास।'),
      d => {
        glyph(d, leafOf('mango'), { at: [80, 110], size: 40 });
        smellLines(d, [110, 100], [200, 90], 0.6);
        person(d, { at: [240, 196], look: 'boy', height: 90, facing: 'left', start: 0.2 });
        label(d, [80, 180], cap('Rub a leaf, then smell', 'पत्ती मसलकर सूँघो'), { at: 1.2, size: 13 });
      },
      ['leaf', 'smell'],
    ),
    step(
      'brother',
      cap("Raj's brother cannot see. He smells fruits nearby and knows them: mango, pineapple, jackfruit, guava, jamun.", 'राज का भाई देख नहीं सकता। वह आस-पास के फलों को सूँघकर पहचान लेता है: आम, अनानास, कटहल, अमरूद, जामुन।'),
      d => {
        ground(d);
        person(d, { at: [230, 196], look: 'boy', height: 90, facing: 'left' });
        d.poly(Array.from({ length: 17 }, (_, k) => {
          const a = (k / 16) * 2 * Math.PI;
          return [80 + 16 * Math.cos(a) + 4 * Math.sin(a * 2), 120 + 22 * Math.sin(a)] as Pt;
        }), { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2.5, at: 0.4 });
        d.path([[80, 98], [84, 90], [96, 88]], { role: 'primary', stroke: 2.5, at: 0.5 });
        smellLines(d, [104, 116], [196, 106], 0.8);
        label(d, [80, 170], cap('Mango', 'आम'), { at: 1, size: 14 });
      },
      ['smell', 'mango', 'guava'],
      ask(
        cap("How does Raj's brother know the fruits?", 'राज का भाई फलों को कैसे पहचानता है?'),
        cap('By their smell', 'सूँघकर'),
        [cap('By their colour', 'रंग देखकर'), cap('By their size', 'आकार देखकर')],
        cap('He cannot see, so he smells the fruits to know them.', 'वह देख नहीं सकता, इसलिए फलों को सूँघकर पहचानता है।'),
        0,
      ),
    ),
  ],
};

const parts: Lesson = {
  id: 'c3-evs-ch4-parts',
  section: 'parts',
  title: cap('Parts of a plant', 'पौधों के भाग'),
  steps: [
    step(
      'tomato',
      cap('Look at this tomato plant. Its parts are the roots, stem, leaves, flowers and fruits.', 'इस टमाटर के पौधे को देखो। इसके भाग हैं जड़, तना, पत्तियाँ, फूल और फल।'),
      d => {
        const p = tomatoPlant(d, 0);
        const tags: [Pt, Pt, Bi][] = [
          [p.root, [230, 196], PARTS[0]],
          [p.stem, [80, 112], PARTS[1]],
          [p.leaf, [256, 112], PARTS[2]],
          [p.flower, [250, 30], PARTS[3]],
          [p.fruit, [60, 166], PARTS[4]],
        ];
        tags.forEach(([to, at, name], i) => {
          d.line(at, to, { role: 'grid', stroke: 1.5, at: 1.2 + i * 0.3 });
          label(d, [at[0], at[1] + (at[1] > to[1] ? 14 : -4)], name, { at: 1.2 + i * 0.3, size: 14, role: 'accent' });
        });
      },
      ['tomato', 'leaf', 'flower'],
    ),
    step(
      'seed',
      cap('Cut a tomato fruit. The seeds are inside the fruit.', 'टमाटर का फल काटो। बीज फल के अंदर होते हैं।'),
      d => {
        d.circle([110, 110], 44, { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 3 });
        d.circle([110, 110], 34, { role: 'accent', stroke: 1.5, at: 0.4 });
        ([[96, 96], [124, 96], [92, 122], [128, 124], [110, 134], [110, 86]] as Pt[]).forEach((c, i) => d.circle(c, 3.5, { fill: 'ink', stroke: 1, at: 0.6 + i * 0.1 }));
        d.line([160, 110], [220, 110], { role: 'grid', stroke: 1.5, at: 1.2 });
        label(d, [250, 116], PARTS[5], { at: 1.3, size: 16, role: 'accent' });
      },
      ['seed', 'tomato'],
      ask(
        cap('Which part of a plant is under the soil?', 'पौधे का कौन-सा भाग मिट्टी के नीचे होता है?'),
        cap('The roots', 'जड़'),
        [cap('The flower', 'फूल'), cap('The fruit', 'फल')],
        cap('Roots grow down into the soil.', 'जड़ें मिट्टी में नीचे की ओर बढ़ती हैं।'),
        1,
      ),
    ),
  ],
};

const bark: Lesson = {
  id: 'c3-evs-ch4-bark',
  section: 'parts',
  title: cap('Bark', 'छाल'),
  steps: [
    step(
      'bark',
      cap('The trunk is wrapped in a tough outer skin called bark. Look closely: small animals and plants may live on it.', 'तने पर एक सख्त बाहरी परत होती है, जिसे छाल कहते हैं। ध्यान से देखो: इस पर छोटे जीव और पौधे हो सकते हैं।'),
      d => {
        d.path([[110, 230], [116, 20]], { stroke: 4 });
        d.path([[210, 230], [204, 20]], { stroke: 4 });
        for (let i = 0; i < 9; i++) {
          const y = 36 + i * 22;
          d.path([[124 + (i % 3) * 8, y], [134 + (i % 3) * 8, y + 10], [128 + (i % 3) * 8, y + 18]], { role: 'ink', stroke: 2, at: 0.3 + i * 0.05 });
          d.path([[180 - (i % 2) * 10, y + 6], [190 - (i % 2) * 10, y + 14]], { role: 'ink', stroke: 2, at: 0.3 + i * 0.05 });
        }
        animal(d, 'ant', { at: [160, 120], scale: 0.5, start: 1 });
        label(d, [260, 120], cap('Bark', 'छाल'), { at: 1.2, size: 16, role: 'accent' });
      },
      ['tree'],
    ),
    step(
      'rubbing',
      cap('Press a paper on the bark. Rub a crayon on it. The bark pattern comes on the paper.', 'छाल पर कागज रखकर दबाओ। उस पर रंग रगड़ो। कागज पर छाल का छापा आ जाता है।'),
      d => {
        d.path([[60, 230], [64, 20]], { stroke: 4 });
        d.path([[150, 230], [146, 20]], { stroke: 4 });
        d.rect([74, 70], [138, 160], { stroke: 2.5, role: 'ink', fill: 'tint', fillOpacity: 0.3, at: 0.4 });
        for (let i = 0; i < 5; i++) {
          d.path([[80, 80 + i * 16], [104, 86 + i * 16], [132, 80 + i * 16]], { role: 'accent', stroke: 2.5, at: 0.8 + i * 0.2 });
        }
        d.rect([200, 70], [264, 160], { stroke: 2.5, at: 2 });
        for (let i = 0; i < 5; i++) {
          d.path([[206, 80 + i * 16], [230, 86 + i * 16], [258, 80 + i * 16]], { role: 'accent', stroke: 2.5, at: 2.2 });
        }
        label(d, [232, 186], cap('Bark pattern', 'छाल का छापा'), { at: 2.4, size: 13 });
      },
      ['tree', 'touch'],
      ask(
        cap('What is bark?', 'छाल क्या है?'),
        cap('The hard cover of a trunk', 'तने का सख्त आवरण'),
        [cap('A kind of leaf', 'एक तरह की पत्ती'), cap('A root', 'एक जड़')],
        cap('The trunk is wrapped in a tough outer skin called bark.', 'तने की सख्त बाहरी परत को छाल कहते हैं।'),
        0,
      ),
    ),
  ],
};

const didYouKnow: Lesson = {
  id: 'c3-evs-ch4-facts',
  section: 'parts',
  title: cap('Did you know?', 'क्या आप जानते हैं?'),
  steps: [
    step(
      'sugar',
      cap('Sugar is made from the stem of the sugarcane.', 'गन्ने के तने से गुड़ बनाया जाता है।'),
      d => {
        ground(d);
        stalk(d, 90, 140, 7, { at: 0 });
        d.line([120, 130], [180, 130], { stroke: 2.5, at: 0.6 });
        d.poly([[180, 124], [192, 130], [180, 136]], { fill: 'ink', at: 0.6 });
        d.path([[220, 120], [226, 150], [266, 150], [272, 120]], { stroke: 2.5, at: 1 });
        d.line([220, 120], [272, 120], { stroke: 2.5, at: 1 });
        for (let i = 0; i < 6; i++) {
          d.rect([228 + (i % 3) * 12, 108 - Math.floor(i / 3) * 10], [236 + (i % 3) * 12, 116 - Math.floor(i / 3) * 10], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 1.5, at: 1.2 });
        }
        label(d, [90, 218], cap('Sugarcane stem', 'गन्ने का तना'), { at: 0.4, size: 13 });
        label(d, [246, 176], cap('Sugar', 'गुड़'), { at: 1.4 });
      },
      ['sugar'],
    ),
    step(
      'bamboo',
      cap('Bamboo is the tallest grass.', 'बाँस सबसे लंबी घास है।'),
      d => {
        ground(d);
        grassClump(d, 60, 196, 26);
        glyph(d, wheat, { at: [130, 164], size: 32, start: 0.3 });
        stalk(d, 220, 170, 8, { at: 0.6, w: 6 });
        label(d, [60, 218], cap('Grass', 'घास'), { at: 0.2, size: 13 });
        label(d, [130, 218], cap('Wheat', 'गेहूँ'), { at: 0.5, size: 13 });
        label(d, [220, 218], cap('Bamboo', 'बाँस'), { at: 0.8, size: 14, role: 'accent' });
      },
      ['bamboo', 'grass'],
    ),
    step(
      'rafflesia',
      cap('Rafflesia is the biggest flower. It is as big as an umbrella!', 'रेफलेशिया सबसे बड़ा फूल है। यह एक छाते जितना बड़ा होता है!'),
      d => {
        ground(d);
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          d.circle([100 + 34 * Math.cos(a), 150 + 20 * Math.sin(a)], 22, { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2.5, at: i * 0.15 });
        }
        d.circle([100, 150], 14, { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.8 });
        d.path([[190, 196], [190, 100]], { stroke: 3, at: 1.2 });
        d.path([[150, 112], [170, 92], [190, 86], [210, 92], [230, 112]], { stroke: 3, at: 1.2 });
        d.line([150, 112], [230, 112], { stroke: 2, at: 1.2 });
        label(d, [100, 218], cap('Rafflesia', 'रेफलेशिया'), { at: 1, size: 14, role: 'accent' });
        label(d, [210, 218], cap('Umbrella', 'छाता'), { at: 1.4, size: 13 });
      },
      ['flower', 'umbrella'],
      ask(
        cap('Which is the tallest grass?', 'सबसे लंबी घास कौन-सी है?'),
        cap('Bamboo', 'बाँस'),
        [cap('Wheat', 'गेहूँ'), cap('Mint', 'पुदीना')],
        cap('Bamboo is the tallest grass.', 'बाँस सबसे लंबी घास है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 4,
  topicId: 'class3.world.4',
  title: chapterTitle(3, 'evs', 4),
  sections: SECTIONS,
  lessons: [manyPlants, jamun, trees, shrubs, herbsGrasses, climbersCreepers, plantFriend, leaves, parts, bark, didYouKnow],
};
