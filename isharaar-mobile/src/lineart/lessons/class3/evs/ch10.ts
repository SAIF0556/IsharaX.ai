/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 10: This World of Things (वस्तुओं की दुनिया).
 * Book: Our Wondrous World, ceev110.pdf / chev110.pdf. Lesson ids start with `c3-evs-ch10-`.
 * Test: __tests__/lineart/class3/evs/chapter10.test.ts.
 *
 * Book order: Khushi's sunny classroom, wood and metal, see-through materials (transparent, translucent, opaque),
 * Khushi's chain table of materials and their sources, how a spoon feels, rigid and flexible, odd pairs, solids,
 * liquids and gases, grouping ten objects, and natural and artificial things. The knock "orchestra" (sounds of
 * materials) and the coloured-sheet activity are skipped; see the notes file.
 */
import type { Draw } from '@/lineart/draw';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, arc, glyph, ground, thing } from '@/lineart/gen/figures';
import {
  balloon,
  bulb,
  cap,
  chair,
  curtain,
  door,
  iceCube,
  label,
  lampShade,
  logs,
  mangoFruit,
  nail,
  named,
  ore,
  plateSide,
  sandHeap,
  shirt,
  shoe,
  spectacles,
  stone,
  switchBoard,
  tray,
  umbrella,
  vesselOf,
  windowPane,
  wisps,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Khushi's list (page 128): objects, their material, and where the material comes from (page 129). */
export const KHUSHI_LIST: { objects: Bi; material: Bi; source: Bi }[] = [
  { objects: cap('Table, chair, door', 'मेज, कुर्सी, दरवाजा'), material: cap('Wood', 'लकड़ी'), source: cap('Trees', 'पेड़') },
  { objects: cap('Door hinges, nails', 'दरवाजे के कब्जे, कीलें'), material: cap('Metal', 'धातु'), source: cap('Ore from the Earth', 'धरती से अयस्क') },
  { objects: cap('Windowpanes, light bulb', 'खिड़की के पल्ले, बल्ब'), material: cap('Glass', 'काँच'), source: cap('Mostly sand', 'अधिकतर रेत') },
  { objects: cap('Electric switches', 'बिजली के बटन'), material: cap('Plastic', 'प्लास्टिक'), source: cap('?', '?') },
];

/** See-through words (pages 125 to 126) and the matching examples (Let us reflect D). */
export const SEE_THROUGH = [
  { word: cap('Transparent', 'पारदर्शी'), meaning: cap('See through clearly', 'साफ आर-पार दिखे'), example: cap('Glass in spectacles', 'चश्मे का काँच') },
  { word: cap('Translucent', 'पारभासी'), meaning: cap('See through partly', 'थोड़ा-थोड़ा दिखे'), example: cap('Paper lamp shade', 'कागज का लैंप शेड') },
  { word: cap('Opaque', 'अपारदर्शी'), meaning: cap('Cannot see through', 'आर-पार न दिखे'), example: cap('A plate', 'थाली') },
] as const;

/** Words that describe a metal spoon (page 129): my choice from the book's list. */
export const SPOON_WORDS = [cap('Smooth', 'चिकना'), cap('Shiny', 'चमकदार'), cap('Cold to touch', 'छूने में ठंडा')] as const;

/** The three groups (page 131). */
export type State = 'solid' | 'liquid' | 'gas';
export const STATE_NAMES: Record<State, Bi> = {
  solid: cap('Solid', 'ठोस'),
  liquid: cap('Liquid', 'द्रव'),
  gas: cap('Gas', 'गैस'),
};

/** The ten objects to group (page 131), each in its group. */
export const TEN_OBJECTS: { name: Bi; state: State }[] = [
  { name: cap('Ink', 'स्याही'), state: 'liquid' },
  { name: cap('Stone', 'पत्थर'), state: 'solid' },
  { name: cap('Smoke', 'धुआँ'), state: 'gas' },
  { name: cap('Ice', 'बर्फ'), state: 'solid' },
  { name: cap('Steam', 'भाप'), state: 'gas' },
  { name: cap('Spoon', 'चम्मच'), state: 'solid' },
  { name: cap('Honey', 'शहद'), state: 'liquid' },
  { name: cap('Bottle', 'बोतल'), state: 'solid' },
  { name: cap('Bag', 'बैग'), state: 'solid' },
  { name: cap('Water', 'पानी'), state: 'liquid' },
];

/** Things that can confuse (page 131). */
export const CONFUSING = [cap('Sand', 'रेत'), cap('Sponge', 'स्पंज'), cap('Clay', 'मिट्टी')] as const;

const SECTIONS: Section[] = [
  { id: 'classroom', title: cap("Khushi's classroom", 'खुशी की कक्षा'), ref: '10' },
  { id: 'see', title: cap('See-through materials', 'आर-पार दिखने वाले पदार्थ'), ref: '10' },
  { id: 'made', title: cap('What is it made of?', 'यह किससे बना है?'), ref: '10' },
  { id: 'states', title: cap('Solid, liquid, gas', 'ठोस, द्रव, गैस'), ref: '10' },
  { id: 'natural', title: cap('Natural and artificial', 'प्राकृतिक और कृत्रिम'), ref: '10' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Khushi's sunny classroom: a window with a flowering tree outside, a door, a table and a chair. */
function classroom(d: Draw, at = 0): void {
  ground(d);
  glyph(d, windowPane, { at: [80, 80], size: 40, start: at });
  thing(d, 'tree', { at: [88, 114], size: 26, start: at + 0.2 });
  glyph(d, windowPane, { at: [80, 80], size: 40, start: at + 0.3 });
  thing(d, 'sun', { at: [24, 26], size: 12, start: at });
  glyph(d, door, { at: [270, 196], size: 56, standing: true, start: at + 0.4 });
  thing(d, 'table', { at: [180, 196], size: 30, start: at + 0.6 });
  glyph(d, chair, { at: [130, 196], size: 20, standing: true, start: at + 0.7 });
}

/** A short arrow from a to b. */
function arrow(d: Draw, a: Pt, b: Pt, at = d.t): void {
  d.line(a, b, { stroke: 2.5, at });
  d.path([[b[0] - 6, b[1] - 5], b, [b[0] - 6, b[1] + 5]], { stroke: 2.5, at });
}

/** A glass of water. */
function waterGlass(d: Draw, x: number, y: number, at = d.t): void {
  d.poly([[x - 16, y - 40], [x + 16, y - 40], [x + 12, y], [x - 12, y]], { stroke: 3, at });
  d.poly([[x - 14, y - 24], [x + 14, y - 24], [x + 12, y], [x - 12, y]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 1, at: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const look: Lesson = {
  id: 'c3-evs-ch10-classroom',
  section: 'classroom',
  title: cap("Khushi's sunny classroom", 'खुशी की धूप भरी कक्षा'),
  steps: [
    step(
      'draw',
      cap('One morning Khushi came to school early. Sun came in through the windows. She made a drawing of the sunny room.', 'एक सुबह खुशी समय से पहले विद्यालय आई। खिड़कियों से धूप अंदर आ रही थी। उसने धूप भरी कक्षा का चित्र बनाया।'),
      d => classroom(d),
      ['classroom', 'window', 'sun'],
    ),
    step(
      'name',
      cap('Name the things: window, door, table, chair. Where do they come from? What are they made of?', 'चीजों के नाम बताओ: खिड़की, दरवाजा, मेज, कुर्सी। ये कहाँ से आईं? किससे बनी हैं?'),
      d => {
        classroom(d);
        label(d, [80, 138], cap('Window', 'खिड़की'), { at: 0.3, size: 12 });
        label(d, [270, 222], cap('Door', 'दरवाजा'), { at: 0.5, size: 12 });
        label(d, [190, 222], cap('Table', 'मेज'), { at: 0.7, size: 12 });
        label(d, [130, 222], cap('Chair', 'कुर्सी'), { at: 0.9, size: 12 });
      },
      ['window', 'door', 'chair'],
      ask(
        cap('What shone through the classroom windows?', 'कक्षा की खिड़कियों से क्या अंदर आ रहा था?'),
        cap('Sunlight', 'धूप'),
        [cap('Rain', 'बारिश'), cap('Smoke', 'धुआँ')],
        cap('Sunlight made the classroom bright and beautiful.', 'धूप से कक्षा चमकदार और सुंदर लग रही थी।'),
        0,
      ),
    ),
  ],
};

const woodMetal: Lesson = {
  id: 'c3-evs-ch10-wood-metal',
  section: 'classroom',
  title: cap('Wood and metal', 'लकड़ी और धातु'),
  steps: [
    step(
      'wood',
      cap('Wood from trees is used to make the table and the chair.', 'मेज और कुर्सी बनाने में पेड़ों से मिली लकड़ी लगी है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [70, 196], size: 60 });
        glyph(d, logs, { at: [160, 176], size: 30, start: 0.4 });
        thing(d, 'table', { at: [250, 196], size: 34, start: 0.8 });
        arrow(d, [108, 160], [128, 160], 0.3);
        arrow(d, [190, 160], [206, 160], 0.7);
        label(d, [70, 222], cap('Tree', 'पेड़'), { at: 0.1, size: 13 });
        label(d, [160, 222], cap('Wood', 'लकड़ी'), { at: 0.5, size: 13 });
        label(d, [250, 222], cap('Table', 'मेज'), { at: 0.9, size: 13 });
      },
      ['wood', 'tree'],
    ),
    step(
      'metal',
      cap('Look at the door. Its hinges, nails and latches are all metal.', 'दरवाजे को देखो। उसके कब्जे, कीलें और कुंडियाँ सब धातु की हैं।'),
      d => {
        ground(d);
        glyph(d, door, { at: [90, 196], size: 80, standing: true });
        glyph(d, nail, { at: [210, 110], size: 30, start: 0.5 });
        glyph(d, nail, { at: [250, 110], size: 30, start: 0.6 });
        label(d, [230, 170], cap('Nails', 'कीलें'), { at: 0.7, size: 13 });
        label(d, [90, 222], cap('Hinges and latch', 'कब्जे और कुंडी'), { at: 0.3, size: 13 });
      },
      ['metal', 'door'],
    ),
    step(
      'ore',
      cap('Metals come from certain rock and sediment, called ore. Ore is dug up from inside the Earth.', 'धातुएँ कुछ खास चट्टानों और मिट्टी से निकलती हैं जिन्हें अयस्क कहते हैं। अयस्क धरती के अंदर से खोदकर निकालते हैं।'),
      d => {
        d.line([10, 96], [310, 96], { role: 'grid', stroke: 3 });
        d.rect([10, 96], [310, 232], { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 0.15 });
        glyph(d, ore, { at: [160, 176], size: 36, start: 0.4 });
        label(d, [160, 226], cap('Ore', 'अयस्क'), { at: 0.6, role: 'accent' });
        label(d, [160, 60], cap('Inside the Earth', 'धरती के अंदर'), { at: 0.2, size: 13 });
        d.line([160, 70], [160, 130], { stroke: 2, dash: true, at: 0.3 });
      },
      ['metal', 'earth', 'rock'],
      ask(
        cap('Where do we get wood from?', 'लकड़ी कहाँ से मिलती है?'),
        cap('Trees', 'पेड़'),
        [cap('Sand', 'रेत'), cap('Rocks', 'चट्टानें')],
        cap('Wood comes from trees; metals come from ore.', 'लकड़ी पेड़ों से; धातु अयस्क से मिलती है।'),
        0,
      ),
    ),
  ],
};

const seeThrough: Lesson = {
  id: 'c3-evs-ch10-see-through',
  section: 'see',
  title: cap('Glass is like that!', 'काँच ऐसा ही है!'),
  steps: [
    step(
      'touch',
      cap('Outside was a tree covered in flowers. Khushi tried to touch them, but her hand hit the glass!', 'बाहर फूलों से लदा एक पेड़ था। खुशी ने फूल छूने चाहे, पर उसका हाथ काँच से टकराया!'),
      d => {
        thing(d, 'tree', { at: [100, 190], size: 56 });
        ([[80, 110], [110, 100], [124, 124], [92, 132]] as Pt[]).forEach((c, i) => thing(d, 'flower', { at: c, size: 7, start: 0.2 + i * 0.1 }));
        glyph(d, windowPane, { at: [110, 120], size: 80, start: 0.5 });
        named(d, 260, cap('Khushi', 'खुशी'), { look: 'girl', height: 90, pose: 'point', facing: 'left', at: 0.7 });
      },
      ['glass', 'flower', 'see'],
    ),
    step(
      'look',
      cap('Look at a bulb through different things. Some you see through clearly, some partly, some not at all.', 'अलग-अलग चीजों से बल्ब को देखो। कुछ से साफ दिखता है, कुछ से थोड़ा, कुछ से बिल्कुल नहीं।'),
      d => {
        glyph(d, bulb, { at: [160, 50], size: 22 });
        glyph(d, spectacles, { at: [60, 130], size: 34, start: 0.3 });
        glyph(d, lampShade, { at: [160, 130], size: 32, start: 0.6 });
        glyph(d, plateSide, { at: [260, 130], size: 40, start: 0.9 });
        [cap('Clearly', 'साफ'), cap('Partly', 'थोड़ा'), cap('Not at all', 'बिल्कुल नहीं')].forEach((t, i) => label(d, [60 + i * 100, 196], t, { at: 0.4 + i * 0.3, size: 13 }));
      },
      ['bulb', 'light', 'see'],
    ),
    step(
      'sun',
      cap('Take care! Never keep looking at the sun, directly or through anything. It will harm your eyes.', 'ध्यान रखो! सूरज की ओर लगातार कभी मत देखो, न सीधे, न किसी चीज से। इससे आँखों को नुकसान होगा।'),
      d => {
        thing(d, 'sun', { at: [80, 70], size: 36 });
        d.line([150, 40], [290, 180], { role: 'accent', stroke: 5, at: 0.4 });
        d.circle([220, 110], 70, { role: 'accent', stroke: 5, at: 0.3 });
        glyph(d, spectacles, { at: [220, 110], size: 40, start: 0.2 });
        label(d, [160, 214], cap('Never look at the sun', 'सूरज को मत देखो'), { at: 0.6, role: 'accent' });
      },
      ['sun', 'see'],
      ask(
        cap('Why should we not keep looking at the sun?', 'सूरज की ओर लगातार क्यों नहीं देखना चाहिए?'),
        cap('It harms our eyes', 'आँखों को नुकसान होता है'),
        [cap('It makes us cold', 'ठंड लगती है'), cap('It makes rain', 'बारिश होती है')],
        cap('Looking at the sun, even through glass, harms the eyes.', 'सूरज को देखना, काँच से भी, आँखों को नुकसान देता है।'),
        0,
      ),
    ),
  ],
};

const words: Lesson = {
  id: 'c3-evs-ch10-words',
  section: 'see',
  title: cap('Transparent, translucent, opaque', 'पारदर्शी, पारभासी, अपारदर्शी'),
  steps: [
    step(
      'transparent',
      cap('Things you can see through are transparent. Most kinds of glass are transparent.', 'जिन चीजों के आर-पार देख सकते हैं, वे पारदर्शी हैं। अधिकतर काँच पारदर्शी होता है।'),
      d => {
        thing(d, 'flower', { at: [160, 116], size: 20 });
        glyph(d, windowPane, { at: [160, 110], size: 60, start: 0.3 });
        label(d, [160, 210], SEE_THROUGH[0].word, { at: 0.6, role: 'primary' });
      },
      ['glass', 'see'],
    ),
    step(
      'opaque',
      cap('You cannot see through wood. Things you cannot see through are opaque. Glass is transparent; wood is opaque.', 'लकड़ी के आर-पार नहीं देख सकते। जिनके आर-पार न दिखे, वे अपारदर्शी हैं। काँच पारदर्शी है; लकड़ी अपारदर्शी।'),
      d => {
        thing(d, 'flower', { at: [160, 116], size: 20 });
        d.rect([100, 50], [220, 170], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 1, at: 0.3 });
        [80, 110, 140].forEach((y, i) => d.line([110, y], [210, y + 6], { role: 'ink', stroke: 1.5, at: 0.4 + i * 0.1 }));
        label(d, [160, 210], SEE_THROUGH[2].word, { at: 0.6, role: 'accent' });
      },
      ['wood', 'see'],
    ),
    step(
      'translucent',
      cap('Some things are in between: you can see through them only partly. They are translucent, like a paper lamp shade.', 'कुछ चीजें बीच की होती हैं: उनसे थोड़ा-थोड़ा दिखता है। वे पारभासी हैं, जैसे कागज का लैंप शेड।'),
      d => {
        glyph(d, lampShade, { at: [160, 110], size: 60 });
        label(d, [160, 210], SEE_THROUGH[1].word, { at: 0.6, role: 'primary' });
      },
      ['paper', 'lamp'],
      ask(
        cap('You cannot see through a wooden door. It is…', 'लकड़ी के दरवाजे के आर-पार नहीं दिखता। वह है…'),
        SEE_THROUGH[2].word,
        [SEE_THROUGH[0].word, SEE_THROUGH[1].word],
        cap('Things we cannot see through at all are opaque.', 'जिनके आर-पार बिल्कुल न दिखे, वे अपारदर्शी हैं।'),
        2,
      ),
    ),
  ],
};

const chain: Lesson = {
  id: 'c3-evs-ch10-made-of',
  section: 'made',
  title: cap("Khushi's list of materials", 'खुशी की पदार्थों की सूची'),
  steps: [
    step(
      'list',
      cap('Khushi grouped things by what they are made of: wood, metal, glass and plastic.', 'खुशी ने चीजों को उनके पदार्थ से बाँटा: लकड़ी, धातु, काँच और प्लास्टिक।'),
      d => {
        glyph(d, chair, { at: [45, 120], size: 20, standing: true });
        glyph(d, nail, { at: [121, 100], size: 18, start: 0.3 });
        glyph(d, bulb, { at: [197, 100], size: 18, start: 0.6 });
        glyph(d, switchBoard, { at: [273, 100], size: 22, start: 0.9 });
        KHUSHI_LIST.forEach((row, i) => {
          const x = 45 + i * 76;
          label(d, [x, 160], row.material, { at: i * 0.3 + 0.2, size: 14, role: 'accent' });
        });
      },
      ['wood', 'metal', 'glass', 'plastic'],
    ),
    step(
      'sources',
      cap('Where do the materials come from? Wood comes from trees. Glass is made mostly of sand. Metal comes from ore.', 'ये पदार्थ कहाँ से आते हैं? लकड़ी पेड़ से। काँच अधिकतर रेत से बनता है। धातु अयस्क से।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [60, 196], size: 44 });
        glyph(d, sandHeap, { at: [160, 168], size: 32, start: 0.4 });
        glyph(d, ore, { at: [260, 176], size: 30, start: 0.8 });
        (
          [
            [KHUSHI_LIST[0]?.material, cap('Trees', 'पेड़'), 60],
            [KHUSHI_LIST[2]?.material, cap('Sand', 'रेत'), 160],
            [KHUSHI_LIST[1]?.material, cap('Ore', 'अयस्क'), 260],
          ] as [Bi, Bi, number][]
        ).forEach(([m, src, x], i) => {
          label(d, [x, 80], m, { at: 0.2 + i * 0.4, size: 15, role: 'accent' });
          label(d, [x, 222], src, { at: 0.3 + i * 0.4, size: 13 });
        });
      },
      ['wood', 'sand', 'glass', 'tree'],
    ),
    step(
      'more',
      cap('Some things are made of materials not in her list. Clay and rubber are missing. What else can you add?', 'कुछ चीजें ऐसे पदार्थों से बनी हैं जो सूची में नहीं हैं। मिट्टी और रबड़ छूट गए हैं। तुम और क्या जोड़ सकते हो?'),
      d => {
        glyph(d, vesselOf('clay'), { at: [100, 140], size: 36, standing: true });
        d.circle([220, 110], 30, { stroke: 6, at: 0.4 });
        d.circle([220, 110], 14, { stroke: 2, at: 0.5 });
        label(d, [100, 170], cap('Clay', 'मिट्टी'), { at: 0.2 });
        label(d, [220, 170], cap('Rubber', 'रबड़'), { at: 0.6 });
      },
      ['brick'],
      ask(
        cap('Glass is made mostly of…', 'काँच अधिकतर किससे बनता है?'),
        cap('Sand', 'रेत'),
        [cap('Wood', 'लकड़ी'), cap('Cloth', 'कपड़ा')],
        cap('The book says glass is made mostly of sand.', 'किताब कहती है कि काँच अधिकतर रेत से बनता है।'),
        1,
      ),
    ),
  ],
};

const feel: Lesson = {
  id: 'c3-evs-ch10-spoon',
  section: 'made',
  title: cap('How does it feel?', 'छूकर कैसा लगता है?'),
  steps: [
    step(
      'spoon',
      cap('Could you know a material with your eyes closed? Hold your spoon. Is it metal, wood or something else?', 'क्या आँखें बंद करके पदार्थ पहचान सकते हो? अपना चम्मच पकड़ो। यह धातु, लकड़ी या कुछ और है?'),
      d => {
        thing(d, 'spoon', { at: [100, 110], size: 50 });
        d.circle([240, 96], 40, { stroke: 3, at: 0.3 });
        d.path(arc([224, 90], 9, 0, 180, 8), { stroke: 3, at: 0.4 });
        d.path(arc([256, 90], 9, 0, 180, 8), { stroke: 3, at: 0.5 });
        label(d, [240, 160], cap('Eyes closed', 'आँखें बंद'), { at: 0.6, size: 13 });
      },
      ['spoon', 'metal'],
    ),
    step(
      'words',
      cap('A metal spoon is smooth and shiny. It feels cold to the touch.', 'धातु का चम्मच चिकना और चमकदार होता है। छूने में ठंडा लगता है।'),
      d => {
        thing(d, 'spoon', { at: [160, 90], size: 50 });
        ([[140, 60], [178, 72]] as Pt[]).forEach(([x, y], i) => d.path([[x - 6, y], [x, y - 6], [x + 6, y], [x, y + 6], [x - 6, y]], { role: 'glow', stroke: 2.5, at: 0.3 + i * 0.1 }));
        SPOON_WORDS.forEach((w, i) => label(d, [60 + i * 100, 190], w, { at: 0.5 + i * 0.3, size: 14, role: 'primary' }));
      },
      ['spoon', 'cold'],
      ask(
        cap('How does a metal spoon feel to touch?', 'धातु का चम्मच छूने में कैसा लगता है?'),
        cap('Cold', 'ठंडा'),
        [cap('Hot', 'गरम'), cap('Furry', 'रोएँदार')],
        cap('A metal spoon feels cold to the touch.', 'धातु का चम्मच छूने में ठंडा लगता है।'),
        0,
      ),
    ),
  ],
};

const bend: Lesson = {
  id: 'c3-evs-ch10-bend',
  section: 'made',
  title: cap('Does it bend?', 'क्या यह मुड़ता है?'),
  steps: [
    step(
      'rigid',
      cap('Wood is hard and rigid. It does not bend. That is why we make tables of wood.', 'लकड़ी कठोर और कड़ी होती है। यह मुड़ती नहीं। इसीलिए मेज लकड़ी से बनाते हैं।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [160, 196], size: 50 });
        label(d, [160, 222], cap('Hard, rigid', 'कठोर, कड़ी'), { at: 0.5, role: 'accent' });
      },
      ['wood', 'hard'],
    ),
    step(
      'flexible',
      cap('Fabric is soft and flexible. So we make clothes and curtains of fabric. Imagine clothes made of wood!', 'कपड़ा मुलायम और लचीला होता है। इसलिए पोशाक और परदे कपड़े से बनते हैं। सोचो, लकड़ी के कपड़े हों तो!'),
      d => {
        glyph(d, curtain, { at: [80, 110], size: 50 });
        glyph(d, shirt, { at: [200, 110], size: 36, start: 0.4 });
        label(d, [80, 186], cap('Curtain', 'परदा'), { at: 0.3, size: 13 });
        label(d, [200, 186], cap('Clothes', 'पोशाक'), { at: 0.6, size: 13 });
        label(d, [160, 222], cap('Soft, flexible', 'मुलायम, लचीला'), { at: 0.9, role: 'primary' });
      },
      ['cloth', 'curtain', 'soft'],
      ask(
        cap('Why are clothes made of fabric?', 'कपड़े (पोशाक) कपड़े से क्यों बनते हैं?'),
        cap('Fabric is soft and flexible', 'कपड़ा मुलायम और लचीला है'),
        [cap('Fabric is hard', 'कपड़ा कठोर है'), cap('Fabric is shiny', 'कपड़ा चमकदार है')],
        cap('Flexible fabric suits clothes and curtains; rigid wood suits tables.', 'लचीला कपड़ा पोशाक-परदों के लिए; कड़ी लकड़ी मेज के लिए।'),
        0,
      ),
    ),
  ],
};

const odd: Lesson = {
  id: 'c3-evs-ch10-odd-pairs',
  section: 'made',
  title: cap('Odd pairs', 'बेमेल जोड़ियाँ'),
  steps: [
    step(
      'umbrella',
      cap('An umbrella made of paper? It will not work. Paper tears when it gets wet in the rain.', 'कागज का छाता? यह काम नहीं करेगा। बारिश में गीला होकर कागज फट जाएगा।'),
      d => {
        thing(d, 'cloud', { at: [160, 34], size: 30 });
        [110, 140, 180, 210].forEach((x, i) => d.line([x, 60], [x - 6, 80], { role: 'primary', stroke: 2.5, at: 0.2 + i * 0.05 }));
        glyph(d, umbrella(true), { at: [160, 140], size: 60, start: 0.4 });
        label(d, [160, 222], cap('Paper umbrella tears', 'कागज का छाता फटता है'), { at: 0.8, role: 'accent' });
      },
      ['umbrella', 'paper', 'rain'],
    ),
    step(
      'walls',
      cap('Could a wall be made of water? No, it would just flow away. Walls are built from solid things like stone, brick or wood.', 'क्या पानी से दीवार बन सकती है? नहीं, वह तो बह जाएगी। दीवारें पत्थर, ईंट या लकड़ी जैसी ठोस चीजों से बनती हैं।'),
      d => {
        ground(d);
        for (let r = 0; r < 5; r++)
          for (let c = 0; c < 4; c++) {
            const x = 30 + c * 30 + (r % 2) * 15;
            d.rect([x, 176 - r * 20], [x + 28, 194 - r * 20], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.4, at: (r * 4 + c) * 0.03 });
          }
        label(d, [90, 222], cap('Bricks: yes', 'ईंट: हाँ'), { at: 0.8, size: 13, role: 'primary' });
        d.path([[210, 196], [220, 180], [240, 190], [260, 178], [280, 196]], { role: 'primary', stroke: 3, at: 0.9 });
        label(d, [245, 222], cap('Water: no', 'पानी: नहीं'), { at: 1.1, size: 13, role: 'accent' });
      },
      ['wall', 'water', 'brick', 'stone'],
      ask(
        cap('Why can a paper umbrella not work?', 'कागज का छाता काम क्यों नहीं करेगा?'),
        cap('Paper tears when wet', 'गीला होकर कागज फटता है'),
        [cap('Paper is too heavy', 'कागज बहुत भारी है'), cap('Paper is shiny', 'कागज चमकदार है')],
        cap('Paper gets wet in the rain and tears.', 'बारिश में कागज गीला होकर फट जाता है।'),
        0,
      ),
    ),
  ],
};

const states: Lesson = {
  id: 'c3-evs-ch10-states',
  section: 'states',
  title: cap('Does it flow?', 'क्या यह बहता है?'),
  steps: [
    step(
      'solid',
      cap('A stone or a brick keeps its own shape. Such things are called solids.', 'पत्थर या ईंट अपना आकार बनाए रखते हैं। ऐसी चीजों को ठोस कहते हैं।'),
      d => {
        ground(d);
        glyph(d, stone, { at: [110, 170], size: 34 });
        d.rect([180, 156], [250, 194], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.4, at: 0.4 });
        label(d, [160, 60], STATE_NAMES.solid, { at: 0.6, size: 20, role: 'accent' });
      },
      ['solid', 'stone', 'brick'],
    ),
    step(
      'liquid',
      cap('Water has no shape of its own. It flows and takes the shape of the cup you pour it into. So water is a liquid.', 'पानी का अपना कोई आकार नहीं होता। यह बहता है और जिस गिलास में डालो, उसी का आकार ले लेता है। इसलिए पानी द्रव है।'),
      d => {
        thing(d, 'bottle', { at: [90, 100], size: 34, rotate: 110 });
        d.path([[118, 112], [130, 130], [136, 150]], { role: 'primary', stroke: 3, at: 0.4 });
        waterGlass(d, 140, 196, 0.5);
        ground(d);
        label(d, [240, 80], STATE_NAMES.liquid, { at: 0.8, size: 20, role: 'primary' });
      },
      ['liquid', 'water'],
    ),
    step(
      'gas',
      cap('Air flows too, but it does not stay in a cup. It floats in and out. Air is a gas.', 'हवा भी बहती है, पर गिलास में नहीं रुकती। अंदर-बाहर होती रहती है। हवा गैस है।'),
      d => {
        glyph(d, balloon, { at: [100, 100], size: 50 });
        [0, 1, 2].forEach(i => d.path([[180, 80 + i * 30], [210, 70 + i * 30], [240, 80 + i * 30], [270, 70 + i * 30]], { role: 'grid', stroke: 2.5, at: 0.4 + i * 0.15 }));
        label(d, [225, 200], STATE_NAMES.gas, { at: 0.9, size: 20 });
      },
      ['gas', 'air', 'balloon'],
      ask(
        cap('Water flows and stays in a cup. It is a…', 'पानी बहता है और गिलास में रहता है। यह है…'),
        STATE_NAMES.liquid,
        [STATE_NAMES.solid, STATE_NAMES.gas],
        cap('Liquids flow and take the shape of the cup.', 'द्रव बहते हैं और गिलास में रहते हैं।'),
        1,
      ),
    ),
  ],
};

const group: Lesson = {
  id: 'c3-evs-ch10-group',
  section: 'states',
  title: cap('Tray, bottle or balloon?', 'ट्रे, बोतल या गुब्बारा?'),
  steps: [
    step(
      'sort',
      cap('Solids go on the tray, liquids in the bottle, gases in the balloon. Ice and a stone are solids. Honey is a liquid. Steam is a gas.', 'ठोस ट्रे पर, द्रव बोतल में, गैस गुब्बारे में। बर्फ और पत्थर ठोस हैं। शहद द्रव है। भाप गैस है।'),
      d => {
        glyph(d, tray, { at: [60, 150], size: 50 });
        glyph(d, iceCube, { at: [40, 124], size: 16, start: 0.3 });
        glyph(d, stone, { at: [80, 128], size: 16, start: 0.4 });
        thing(d, 'bottle', { at: [160, 120], size: 40, start: 0.5 });
        glyph(d, balloon, { at: [250, 110], size: 50, start: 0.7 });
        wisps(d, 296, 150, { at: 0.8, h: 40 });
        label(d, [60, 196], STATE_NAMES.solid, { at: 0.3, size: 14 });
        label(d, [160, 196], STATE_NAMES.liquid, { at: 0.6, size: 14 });
        label(d, [260, 196], STATE_NAMES.gas, { at: 0.9, size: 14 });
      },
      ['solid', 'liquid', 'gas', 'honey'],
    ),
    step(
      'confusing',
      cap('Some things can confuse us, like sand, a sponge or clay. Sand pours, but each grain is solid.', 'कुछ चीजें उलझन में डालती हैं, जैसे रेत, स्पंज या मिट्टी। रेत बहती-सी है, पर हर दाना ठोस है।'),
      d => {
        glyph(d, sandHeap, { at: [70, 120], size: 40 });
        d.rect([140, 100], [200, 140], { role: 'glow', stroke: 3, fill: 'glow', fillOpacity: 0.9, at: 0.4 });
        ([[152, 112], [170, 124], [188, 110], [160, 132]] as Pt[]).forEach(c => d.circle(c, 3, { role: 'accent', stroke: 1.5, at: 0.5 }));
        glyph(d, vesselOf('clay'), { at: [260, 146], size: 28, standing: true, start: 0.7 });
        CONFUSING.forEach((c, i) => label(d, [70 + i * 95, 180], c, { at: 0.2 + i * 0.3, size: 14 }));
      },
      ['sand'],
      ask(
        cap('Where does steam go: tray, bottle or balloon?', 'भाप कहाँ जाएगी: ट्रे, बोतल या गुब्बारा?'),
        cap('Balloon (gas)', 'गुब्बारा (गैस)'),
        [cap('Tray (solid)', 'ट्रे (ठोस)'), cap('Bottle (liquid)', 'बोतल (द्रव)')],
        cap('Steam is a gas, like smoke, so it goes in the balloon.', 'भाप धुएँ की तरह गैस है, इसलिए गुब्बारे में।'),
        2,
      ),
    ),
  ],
};

const natural: Lesson = {
  id: 'c3-evs-ch10-natural',
  section: 'natural',
  title: cap('Natural or artificial?', 'प्राकृतिक या कृत्रिम?'),
  steps: [
    step(
      'tree',
      cap('Khushi drew a mango tree with a mango and a bird. People did not make them. Things found in nature are natural.', 'खुशी ने आम का पेड़, आम और एक चिड़िया बनाई। इन्हें मनुष्यों ने नहीं बनाया। प्रकृति में मिलने वाली चीजें प्राकृतिक हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [140, 196], size: 80 });
        glyph(d, mangoFruit, { at: [116, 100], size: 12, start: 0.4 });
        glyph(d, mangoFruit, { at: [166, 92], size: 12, start: 0.5 });
        animal(d, 'bird', { at: [196, 70], scale: 0.8, start: 0.7 });
        label(d, [260, 150], cap('Natural', 'प्राकृतिक'), { at: 0.9, role: 'primary' });
      },
      ['natural', 'tree', 'mango'],
    ),
    step(
      'alive',
      cap('Some things from nature are living, such as plants and animals. Others, like rocks, water and air, are non-living.', 'प्रकृति की कुछ चीजें सजीव हैं, जैसे पौधे और जानवर। कुछ निर्जीव हैं, जैसे चट्टानें, पानी और हवा।'),
      d => {
        thing(d, 'tree', { at: [50, 120], size: 30 });
        animal(d, 'cow', { at: [110, 106], scale: 0.7, start: 0.2 });
        label(d, [80, 150], cap('Alive', 'सजीव'), { at: 0.3, size: 13, role: 'primary' });
        glyph(d, stone, { at: [200, 104], size: 18, start: 0.5 });
        thing(d, 'drop', { at: [240, 100], size: 14, start: 0.6 });
        d.path([[262, 96], [276, 90], [290, 96], [304, 90]], { role: 'grid', stroke: 2.5, at: 0.7 });
        label(d, [250, 150], cap('Not alive', 'निर्जीव'), { at: 0.8, size: 13, role: 'accent' });
        d.line([160, 60], [160, 170], { role: 'grid', stroke: 1.5, at: 0 });
      },
      ['natural', 'rock', 'water', 'air'],
    ),
    step(
      'artificial',
      cap('Things made by people are artificial, like clothes, shoes and tables.', 'मनुष्यों की बनाई चीजें कृत्रिम हैं, जैसे कपड़े, जूते और मेज।'),
      d => {
        ground(d);
        glyph(d, shirt, { at: [60, 130], size: 30 });
        glyph(d, shoe, { at: [160, 170], size: 30, start: 0.3 });
        thing(d, 'table', { at: [260, 196], size: 34, start: 0.6 });
        label(d, [160, 60], cap('Artificial', 'कृत्रिम'), { at: 0.9, role: 'accent' });
      },
      ['shoes'],
    ),
    step(
      'season',
      cap('Trees bear fruit at special times of year. When did Khushi draw her mango tree: January or June? Think about it.', 'पेड़ों पर साल के खास समय फल लगते हैं। खुशी ने आम का पेड़ कब बनाया होगा: जनवरी या जून? सोचो।'),
      d => {
        glyph(d, mangoFruit, { at: [160, 70], size: 30 });
        d.rect([50, 120], [140, 180], { stroke: 2.5, at: 0.3 });
        d.rect([180, 120], [270, 180], { stroke: 2.5, at: 0.5 });
        label(d, [95, 156], cap('January', 'जनवरी'), { at: 0.4, size: 14 });
        label(d, [225, 156], cap('June', 'जून'), { at: 0.6, size: 14 });
        label(d, [160, 214], cap('?', '?'), { at: 0.8, size: 24, role: 'accent' });
      },
      ['mango', 'tree'],
      ask(
        cap('Which of these is artificial?', 'इनमें से कौन-सी चीज कृत्रिम है?'),
        cap('Shoes', 'जूते'),
        [cap('A bird', 'चिड़िया'), cap('A rock', 'चट्टान')],
        cap('People make shoes; birds and rocks are natural.', 'जूते मनुष्य बनाते हैं; चिड़िया और चट्टान प्राकृतिक हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 10,
  topicId: 'class3.world.10',
  title: chapterTitle(3, 'evs', 10),
  sections: SECTIONS,
  lessons: [look, woodMetal, seeThrough, words, chain, feel, bend, odd, states, group, natural],
};
