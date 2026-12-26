/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 1: Water — The Essence of Life (जल — जीवन का आधार).
 * Book: Our Wondrous World, eeev101.pdf / ehev101.pdf. Lesson ids start with `c5-evs-ch1-`.
 * Test: __tests__/lineart/class5/evs/chapter1.test.ts.
 *
 * Book order: how much water is fresh (the glass and the spoon, salt pans), sources of freshwater (Wular Lake), the
 * forms of water (the steel glass, observing changes), the water cycle (the sealed bag, then nature), groundwater and
 * recharge (johads, Hiware Bazar), surface water (the mustard-seed slope, landforms, rivers to two seas, the Luni),
 * and life in water (the pond, the information card, water plants, waxy leaves, a river food chain).
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cloudShape, hailstone, puddle, rainStreaks, snowflake, steelPot } from '@/lineart/gen/science/ch8-water';
import { flame, iceCube, steam, tumbler } from '@/lineart/gen/science/ch7-9-lab';
import { SUBCONTINENT } from '@/lineart/gen/social/ch4-history-kit';
import { peaks } from '@/lineart/gen/social/ch1-geo';
import {
  arrow,
  ask,
  badge,
  cap,
  cross,
  deer,
  dragonfly,
  handpump,
  heron,
  hyacinth,
  label,
  lotus,
  mosquito,
  named,
  oval,
  panel,
  reeds,
  saltHeap,
  tick,
  turtle,
  waterBody,
  waterLines,
  waterScorpion,
  waterSnake,
  well,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 4: if all of Earth's water filled a 200 ml glass, the freshwater would be one 5 ml teaspoon. */
export const GLASS_ML = 200;
export const SPOON_ML = 5;
/** How many spoons fill the glass: freshwater is 1 part in this many. */
export const PARTS = GLASS_ML / SPOON_ML;

/** Page 6: water left in sunlight for three days. */
export const SUN_DAYS = 3;

/** Page 5: water's three forms. */
export const FORMS = {
  solid: cap('Solid', 'ठोस'),
  liquid: cap('Liquid', 'द्रव'),
  vapour: cap('Vapour', 'वाष्प'),
} as const;

/** The water cycle in four numbered steps (page 8), our own short words. */
export const CYCLE: Bi[] = [
  cap('The sun heats the water', 'सूर्य पानी को गर्म करता है'),
  cap('Vapour rises and forms clouds', 'वाष्प ऊपर उठकर बादल बनाती है'),
  cap('Rain, snow or hail falls', 'वर्षा, बर्फ़ या ओले गिरते हैं'),
  cap('Water flows back to the sea', 'पानी बहकर सागर में लौटता है'),
];

/** Activity 5 (page 9): which ground lets rain soak in. */
export const GROUNDS = [
  { name: cap('Concrete road', 'कंक्रीट की सड़क'), soaks: false },
  { name: cap('Green lawn', 'हरित बगीचा'), soaks: true },
  { name: cap('Paved area', 'पक्का क्षेत्र'), soaks: false },
] as const;

export type Sea = 'bay' | 'arabian';
export const SEAS: Record<Sea, Bi> = {
  bay: cap('Bay of Bengal', 'बंगाल की खाड़ी'),
  arabian: cap('Arabian Sea', 'अरब सागर'),
};

/**
 * Activity 7 (page 13) asks about the Godavari, the Narmada and the Ganga. Krishna, Kaveri, Tapi and Brahmaputra are
 * taken from the book's river map picture (page 12).
 */
export const RIVERS = [
  { name: cap('Godavari', 'गोदावरी'), sea: 'bay', inTable: true },
  { name: cap('Narmada', 'नर्मदा'), sea: 'arabian', inTable: true },
  { name: cap('Ganga', 'गंगा'), sea: 'bay', inTable: true },
  { name: cap('Krishna', 'कृष्णा'), sea: 'bay', inTable: false },
  { name: cap('Kaveri', 'कावेरी'), sea: 'bay', inTable: false },
  { name: cap('Tapi', 'ताप्ती'), sea: 'arabian', inTable: false },
  { name: cap('Brahmaputra', 'ब्रह्मपुत्र'), sea: 'bay', inTable: false },
] as const satisfies readonly { name: Bi; sea: Sea; inTable: boolean }[];

/** The labels of the landform picture (page 12). */
export const LANDFORMS = [
  cap('Ice cap', 'हिम शीर्ष'),
  cap('Mountains', 'पर्वत'),
  cap('Glacier', 'हिमनद'),
  cap('Waterfall', 'जल प्रपात'),
  cap('River', 'नदी'),
  cap('Valley', 'घाटी'),
  cap('Lake', 'झील'),
  cap('Desert', 'मरुस्थल'),
  cap('Dune', 'रेतीला टीला'),
  cap('Forest', 'वन'),
] as const;

/** Places in the chapter's "Do you know?" boxes and the state each is in. */
export const PLACES = [
  { name: cap('Wular Lake', 'वुलर झील'), state: cap('Jammu and Kashmir', 'जम्मू और कश्मीर') },
  { name: cap('Salt pans', 'लवण-पटल'), state: cap('Gujarat', 'गुजरात') },
  { name: cap('Johads', 'जोहड़'), state: cap('Rajasthan', 'राजस्थान') },
  { name: cap('Keibul Lamjao', 'केबुल लैमजाओ'), state: cap('Manipur', 'मणिपुर') },
  { name: cap('Hiware Bazar', 'हिवरे बाजार'), state: cap('Maharashtra', 'महाराष्ट्र') },
] as const;

/** The two food chains we draw (Activity 10 names the animals; the chains are ours). Each eats the one before. */
export const CHAINS = [
  [cap('Small fish', 'छोटी मछली'), cap('Big fish', 'बड़ी मछली'), cap('Pond heron', 'बगुला')],
  [cap('Mosquito', 'मच्छर'), cap('Dragonfly', 'व्याध पतंग'), cap('Frog', 'मेंढक'), cap('Water snake', 'जलीय सर्प')],
] as const;

const SECTIONS: Section[] = [
  { id: 'how-much', title: cap('How much water is fresh?', 'कितना पानी मीठा है?'), ref: '1' },
  { id: 'forms', title: cap('Water has different forms', 'जल के विभिन्न रूप'), ref: '1' },
  { id: 'cycle', title: cap('The water cycle', 'जल-चक्र'), ref: '1' },
  { id: 'groundwater', title: cap('Groundwater', 'भूमिगत जल'), ref: '1' },
  { id: 'surface', title: cap('Surface water', 'सतह जल'), ref: '1' },
  { id: 'life', title: cap('Life in water', 'जल में जीवन'), ref: '1' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A cloud with rain under it. */
function rainCloud(d: Draw, c: Pt, w: number, at = d.t): void {
  cloudShape(d, c, w, { at });
  rainStreaks(d, { x: c[0] - w / 2, y: c[1] + w * 0.22, w, h: 34 }, 6, { at: at + 0.4 });
}

/** The water cycle picture with its parts up to `upto` (1 to 4); the newest part is drawn last. */
function waterCycle(d: Draw, upto: number): void {
  const at = (part: number): number => (part < upto ? 0 : 0.6);
  waterBody(d, 20, 170, 168, 204, { at: 0 });
  label(d, [80, 196], cap('Sea', 'सागर'), { at: 0, size: 13 });
  d.path([[170, 204], [170, 168], [205, 150], [240, 98], [262, 82], [290, 112], [300, 124]], { stroke: 2.5, at: 0 });
  thing(d, 'sun', { at: [44, 44], size: 22, start: 0 });
  badge(d, [24, 100], 1, { at: at(1) });
  steam(d, [80, 160], { n: 3, gap: 22, h: 50, at: at(1) });
  arrow(d, [118, 150], [118, 96], { role: 'accent', at: at(1) + 0.4 });
  if (upto < 2) return;
  badge(d, [118, 26], 2, { at: at(2) });
  cloudShape(d, [160, 52], 70, { at: at(2) });
  arrow(d, [196, 46], [222, 46], { role: 'accent', at: at(2) + 0.3 });
  cloudShape(d, [256, 44], 64, { at: at(2) + 0.4 });
  if (upto < 3) return;
  badge(d, [300, 26], 3, { at: at(3) });
  rainStreaks(d, { x: 230, y: 66, w: 30, h: 26 }, 3, { at: at(3) });
  snowflake(d, [268, 72], 5, { at: at(3) + 0.2 });
  hailstone(d, [284, 70], { at: at(3) + 0.3 });
  if (upto < 4) return;
  d.path([[256, 100], [238, 126], [214, 148], [192, 164], [172, 176]], { role: 'primary', stroke: 3.5, at: at(4) });
  arrow(d, [214, 168], [180, 178], { role: 'accent', at: at(4) + 0.4 });
  badge(d, [226, 186], 4, { at: at(4) });
}

/** A cross-section of the ground: soil, rock and groundwater, from y0 down to 200. */
function groundLayers(d: Draw, x0: number, x1: number, y0: number, at = d.t): void {
  const rock = y0 + 40;
  const water = y0 + 82;
  d.line([x0, y0], [x1, y0], { stroke: 2.5, at });
  for (let x = x0 + 10; x < x1; x += 22) {
    d.circle([x, y0 + 18 + ((x / 22) % 2) * 8], 2, { role: 'grid', fill: 'grid', fillOpacity: 1, at });
  }
  d.line([x0, rock], [x1, rock], { role: 'grid', stroke: 2, at });
  for (let x = x0 + 6; x < x1 - 20; x += 34) {
    d.poly([[x, rock + 10], [x + 18, rock + 6], [x + 26, rock + 20], [x + 8, rock + 30]], { role: 'grid', stroke: 2, at });
  }
  d.rect([x0, water], [x1, 204], { role: 'primary', fill: 'primary', fillOpacity: 0.15, noStroke: true, at: at + 0.3 });
  waterLines(d, x0, x1, water, { rows: 2, at: at + 0.3 });
}

/** A side view of rough land for the mustard-seed slope: returns the top point. */
function hills(d: Draw, at = d.t): Pt {
  d.path([[24, 196], [70, 150], [104, 166], [150, 80], [196, 140], [226, 120], [296, 196]], { stroke: 2.5, at, dur: 0.8 });
  return [150, 80];
}

/** The India outline (shared kit), with the two seas named. */
function indiaMap(d: Draw, at = d.t): void {
  d.poly(SUBCONTINENT, { stroke: 2.5, fill: 'tint', fillOpacity: 0.2, at, dur: 1 });
  label(d, [62, 168], SEAS.arabian, { size: 13, at: at + 0.6 });
  label(d, [246, 162], SEAS.bay, { size: 13, at: at + 0.6 });
  waterLines(d, 30, 96, 182, { rows: 1, at: at + 0.6 });
  waterLines(d, 206, 290, 176, { rows: 1, at: at + 0.6 });
}

// ---------------------------------------------------------------------------------------------------
// How much water is fresh?

const saltyFresh: Lesson = {
  id: 'c5-evs-ch1-salty-fresh',
  section: 'how-much',
  title: cap('Salty water and freshwater', 'खारा पानी और मीठा पानी'),
  steps: [
    step(
      'rain',
      cap('It is raining. Afreen and Jyoti watch the drops. Where does all this water come from? Where does it go?', 'बारिश हो रही है। आफरीन और ज्योति बूँदें देखती हैं। यह सारा पानी कहाँ से आता है? कहाँ जाता है?'),
      d => {
        ground(d);
        rainCloud(d, [160, 46], 120);
        named(d, 120, cap('Afreen', 'आफरीन'), { height: 96, at: 1 });
        named(d, 200, cap('Jyoti', 'ज्योति'), { height: 92, facing: 'left', at: 1.3 });
      },
      ['rain', 'water'],
    ),
    step(
      'earth',
      cap('Water covers most of the Earth. But nearly all of it is salty sea water.', 'पृथ्वी का ज़्यादातर भाग पानी से ढका है। पर इसमें से लगभग सारा पानी समुद्र का खारा पानी है।'),
      d => {
        thing(d, 'globe', { at: [100, 110], size: 70 });
        waterBody(d, 190, 300, 96, 150, { at: 0.8 });
        label(d, [245, 176], cap('Salty', 'खारा'), { at: 1.2 });
        label(d, [100, 212], cap('Earth', 'पृथ्वी'), { at: 0.6 });
      },
      ['earth', 'ocean', 'salt'],
    ),
    step(
      'glass-spoon',
      cap(`Think of all Earth's water in a ${GLASS_ML} ml glass. Its freshwater would fit in a ${SPOON_ML} ml spoon.`, `मान लो पृथ्वी का सारा पानी ${GLASS_ML} मिलीलीटर के गिलास में है। तब मीठा पानी बस ${SPOON_ML} मिलीलीटर के चम्मच भर होगा।`),
      d => {
        tumbler(d, { x: 100, y: 180, w: 80, h: 130, level: 0.9 });
        label(d, [100, 206], `${GLASS_ML} ml`);
        label(d, [100, 30], cap('All water', 'सारा पानी'), { at: 0.6 });
        thing(d, 'spoon', { at: [232, 130], size: 44, start: 1.2 });
        d.circle([232, 104], 6, { role: 'primary', fill: 'primary', fillOpacity: 0.5, at: 1.6 });
        label(d, [232, 206], `${SPOON_ML} ml`, { at: 1.6 });
        label(d, [232, 66], cap('Freshwater', 'मीठा पानी'), { at: 1.8 });
      },
      ['freshwater', 'glass', 'spoon'],
      ask(
        cap(`All water fills a ${GLASS_ML} ml glass. How much of it is freshwater?`, `सारा पानी ${GLASS_ML} मिलीलीटर के गिलास में। उसमें मीठा पानी कितना?`),
        cap(`${SPOON_ML} ml`, `${SPOON_ML} मिलीलीटर`),
        [cap(`${GLASS_ML / 2} ml`, `${GLASS_ML / 2} मिलीलीटर`), cap(`${GLASS_ML / 4} ml`, `${GLASS_ML / 4} मिलीलीटर`)],
        cap(`Only one spoon: ${SPOON_ML} ml out of ${GLASS_ML} ml, or 1 part in ${PARTS}.`, `बस एक चम्मच: ${GLASS_ML} में से ${SPOON_ML} मिलीलीटर, यानी ${PARTS} में से 1 भाग।`),
        2,
      ),
    ),
    step(
      'need',
      cap('People, animals and plants all need freshwater. We drink it, grow crops with it and use it all day.', 'लोग, पशु और पौधे, सबको मीठा पानी चाहिए। हम इसे पीते हैं, इससे फ़सल उगाते हैं और दिन भर काम में लेते हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], look: 'boy', height: 100, pose: 'hold', holding: 'glass' });
        animal(d, 'cow', { at: [168, 196], scale: 1.6, start: 0.5 });
        [240, 262, 284].forEach((x, i) => thing(d, 'plant', { at: [x, 196], size: 18, start: 1 + i * 0.2 }));
        label(d, [262, 216], cap('Crops', 'फ़सल'), { at: 1.6 });
      },
      ['freshwater', 'drink', 'crops'],
    ),
    step(
      'salt-pans',
      cap('We cannot drink sea water. In the salt pans of Gujarat, the sun dries sea water and salt is left behind.', 'समुद्र का पानी हम नहीं पी सकते। गुजरात के लवण-पटल में धूप समुद्री पानी को सुखा देती है और नमक बच जाता है।'),
      d => {
        thing(d, 'sun', { at: [270, 40], size: 22 });
        d.rect([24, 150], [150, 180], { role: 'primary', fill: 'primary', fillOpacity: 0.12, stroke: 2, at: 0.3 });
        waterLines(d, 30, 144, 160, { rows: 1, at: 0.3 });
        label(d, [87, 204], cap('Sea water', 'समुद्री पानी'), { at: 0.5 });
        arrow(d, [160, 160], [196, 160], { role: 'accent', at: 1 });
        glyph(d, saltHeap, { at: [250, 150], size: 46, start: 1.4 });
        label(d, [250, 204], cap('Salt', 'नमक'), { at: 1.8 });
        cross(d, [87, 120], { at: 2 });
        thing(d, 'glass', { at: [87, 90], size: 16, start: 2 });
      },
      ['sea', 'salt', 'sun'],
      ask(
        cap('What do the salt pans of Gujarat give us?', 'गुजरात के लवण-पटल हमें क्या देते हैं?'),
        cap('Salt', 'नमक'),
        [cap('Sugar', 'चीनी'), cap('Drinking water', 'पीने का पानी')],
        cap('The sun dries the sea water, and salt is left.', 'धूप समुद्री पानी को सुखाती है और नमक बच जाता है।'),
        0,
      ),
    ),
  ],
};

const freshSources: Lesson = {
  id: 'c5-evs-ch1-fresh-sources',
  section: 'how-much',
  title: cap('Where we find freshwater', 'मीठा पानी कहाँ मिलता है'),
  steps: [
    step(
      'surface',
      cap('Rivers, lakes and ponds hold freshwater. Wells bring up freshwater from under the ground.', 'नदियों, झीलों और तालाबों में मीठा पानी होता है। कुएँ ज़मीन के नीचे से मीठा पानी देते हैं।'),
      d => {
        panel(d, [16, 40], [108, 180]);
        thing(d, 'river', { at: [62, 100], size: 34 });
        label(d, [62, 204], cap('River', 'नदी'));
        panel(d, [114, 40], [206, 180], { at: 0.6 });
        d.poly(oval([160, 120], 38, 16), { role: 'primary', fill: 'primary', fillOpacity: 0.15, stroke: 2.5, at: 0.6 });
        label(d, [160, 204], cap('Lake, pond', 'झील, तालाब'), { at: 0.8 });
        panel(d, [212, 40], [304, 180], { at: 1.2 });
        glyph(d, well, { at: [258, 160], size: 36, standing: true, start: 1.2 });
        label(d, [258, 204], cap('Well', 'कुआँ'), { at: 1.4 });
      },
      ['river', 'lake', 'pond', 'well'],
    ),
    step(
      'snow-rain',
      cap('Rain is freshwater too. The snow and ice on high mountains are also freshwater.', 'वर्षा का पानी भी मीठा होता है। ऊँचे पहाड़ों की बर्फ़ भी मीठा पानी है।'),
      d => {
        rainCloud(d, [80, 56], 90);
        ground(d, 150);
        label(d, [80, 176], cap('Rain', 'वर्षा'), { at: 0.8 });
        peaks(d, 170, [[210, 110], [262, 90]], { snow: true, x0: 160, x1: 304, at: 1 });
        label(d, [236, 196], cap('Snow and ice', 'बर्फ़'), { at: 1.4 });
      },
      ['rain', 'snow', 'glacier', 'mountain'],
    ),
    step(
      'wular',
      cap('Wular Lake in Jammu and Kashmir is a huge freshwater lake. It stores river water and helps stop floods.', 'जम्मू और कश्मीर की वुलर झील मीठे पानी की बहुत बड़ी झील है। यह नदी का पानी रोककर बाढ़ से बचाती है।'),
      d => {
        peaks(d, 110, [[70, 60], [130, 74], [200, 56], [260, 70]], { snow: true, x0: 20, x1: 300 });
        d.poly(oval([160, 150], 120, 30), { role: 'primary', fill: 'primary', fillOpacity: 0.15, stroke: 2.5, at: 0.8 });
        waterLines(d, 90, 230, 146, { rows: 1, at: 1 });
        d.path([[30, 120], [50, 140], [42, 150]], { role: 'primary', stroke: 3, at: 1.2 });
        label(d, [160, 206], cap('Wular Lake', 'वुलर झील'), { at: 1.4 });
      },
      ['lake', 'freshwater', 'flood'],
      ask(
        cap('Which of these is NOT freshwater?', 'इनमें से कौन मीठा पानी नहीं है?'),
        cap('Sea water', 'समुद्र का पानी'),
        [cap('Rainwater', 'वर्षा का पानी'), cap('River water', 'नदी का पानी')],
        cap('Sea water is salty, so it is not freshwater.', 'समुद्र का पानी खारा है, इसलिए वह मीठा पानी नहीं है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Forms of water

const forms: Lesson = {
  id: 'c5-evs-ch1-forms',
  section: 'forms',
  title: cap('Ice, water and vapour', 'बर्फ़, पानी और वाष्प'),
  steps: [
    step(
      'three',
      cap('Water has three forms. Ice is solid. Rain is liquid. Steam is vapour.', 'पानी के तीन रूप हैं। बर्फ़ ठोस है। वर्षा का पानी द्रव है। भाप वाष्प है।'),
      d => {
        iceCube(d, [60, 120], 50);
        label(d, [60, 190], FORMS.solid, { at: 0.4 });
        tumbler(d, { x: 160, y: 160, w: 60, h: 90, level: 0.7, at: 0.8 });
        label(d, [160, 190], FORMS.liquid, { at: 1.2 });
        steelPot(d, 260, 160, 60, 50, { at: 1.6 });
        steam(d, [260, 100], { n: 3, gap: 16, h: 50, at: 2 });
        label(d, [260, 190], FORMS.vapour, { at: 2.4 });
      },
      ['solid', 'liquid', 'vapour'],
    ),
    step(
      'cold-glass',
      cap('Put ice cubes in a steel glass. Wait a little. Tiny drops of water appear on the outside of the glass.', 'स्टील के गिलास में बर्फ़ के टुकड़े डालो। थोड़ा रुको। गिलास के बाहर पानी की नन्ही बूँदें दिखती हैं।'),
      d => {
        d.path([[110, 50], [124, 190], [196, 190], [210, 50]], { stroke: 3 });
        iceCube(d, [140, 80], 30, { at: 0.4 });
        iceCube(d, [178, 96], 30, { at: 0.6 });
        ([[106, 90], [110, 130], [114, 166], [214, 80], [209, 120], [205, 160]] as Pt[]).forEach((c, i) => d.circle(c, 4, { role: 'primary', fill: 'primary', fillOpacity: 0.6, at: 1.6 + i * 0.2 }));
        label(d, [60, 130], cap('Drops', 'बूँदें'), { at: 2.4 });
        arrow(d, [80, 130], [100, 130], { role: 'accent', at: 2.4 });
      },
      ['glass', 'water', 'cold'],
      ask(
        cap('Where do the drops on the glass come from?', 'गिलास पर बूँदें कहाँ से आईं?'),
        cap('Vapour in the air', 'हवा की वाष्प से'),
        [cap('Water leaking out', 'पानी बाहर रिसकर'), cap('The steel melting', 'स्टील पिघलकर')],
        cap('Air has water vapour. It cools on the cold glass and turns into drops.', 'हवा में जलवाष्प होती है। ठंडे गिलास पर वह ठंडी होकर बूँदें बन जाती है।'),
        0,
      ),
    ),
    step(
      'melt-boil',
      cap('Ice left out melts into water. Water heated on a stove boils and turns into steam.', 'बाहर रखी बर्फ़ पिघलकर पानी बन जाती है। चूल्हे पर गर्म पानी उबलकर भाप बन जाता है।'),
      d => {
        iceCube(d, [70, 100], 44, { hideAt: 1.2 });
        iceCube(d, [70, 112], 24, { at: 1.2, hideAt: 2.2 });
        puddle(d, [70, 140], 40, { at: 2.2 });
        label(d, [70, 190], cap('Melts', 'पिघलती है'), { at: 2.4 });
        steelPot(d, 230, 150, 70, 56, { at: 0.6 });
        flame(d, [230, 172], 12, { at: 1 });
        steam(d, [230, 86], { n: 3, gap: 18, h: 50, at: 1.6 });
        label(d, [230, 206], cap('Boils', 'उबलता है'), { at: 2.4 });
      },
      ['melt', 'boil', 'heat'],
    ),
    step(
      'three-days',
      cap(`Keep a glass of water in the sun for ${SUN_DAYS} days. The water level goes down. Some water has become vapour.`, `पानी का गिलास ${SUN_DAYS} दिन धूप में रखो। पानी का स्तर नीचे चला जाता है। कुछ पानी वाष्प बन गया है।`),
      d => {
        thing(d, 'sun', { at: [282, 36], size: 20 });
        Array.from({ length: SUN_DAYS }, (_, i) => i).forEach(i => {
          const x = 70 + i * 80;
          tumbler(d, { x, y: 170, w: 50, h: 90, level: 0.8 - i * 0.25, at: i * 0.8 });
          label(d, [x, 198], cap(`Day ${i + 1}`, `दिन ${i + 1}`), { at: i * 0.8 + 0.3 });
        });
        steam(d, [230, 70], { n: 2, gap: 14, h: 30, at: 2.4 });
      },
      ['sun', 'water', 'vapour'],
      ask(
        cap(`Water stays in the sun for ${SUN_DAYS} days. What happens?`, `पानी ${SUN_DAYS} दिन धूप में रहा। क्या होता है?`),
        cap('The level goes down', 'स्तर नीचे जाता है'),
        [cap('The level goes up', 'स्तर ऊपर आता है'), cap('It turns into ice', 'वह बर्फ़ बन जाता है')],
        cap("The sun's heat turns some water into vapour, so less is left.", 'धूप की गर्मी कुछ पानी को वाष्प बना देती है, इसलिए पानी कम रह जाता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The water cycle

const bagCycle: Lesson = {
  id: 'c5-evs-ch1-bag-cycle',
  section: 'cycle',
  title: cap('A water cycle in a bag', 'थैली में जल-चक्र'),
  steps: [
    step(
      'bag',
      cap('Draw a sun, clouds and arrows on a clear bag. Pour in coloured water until it is one third full. Seal it.', 'एक पारदर्शी थैली पर सूर्य, बादल और तीर बनाओ। उसमें रंगीन पानी डालो, एक-तिहाई तक। थैली कसकर बंद करो।'),
      d => {
        d.rect([100, 40], [220, 200], { stroke: 2.5 });
        d.line([100, 52], [220, 52], { stroke: 2, at: 0.2 });
        d.rect([100, 200 - 160 / 3], [220, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 1.4 });
        waterLines(d, 104, 216, 200 - 160 / 3, { rows: 1, at: 1.4 });
        thing(d, 'sun', { at: [128, 76], size: 12, start: 0.5 });
        cloudShape(d, [190, 78], 36, { at: 0.7 });
        arrow(d, [140, 130], [140, 106], { at: 0.9 });
        arrow(d, [198, 100], [198, 124], { at: 1 });
        label(d, [262, 175], cap('1/3 water', '1/3 पानी'), { at: 1.6, size: 13 });
      },
      ['water', 'sun', 'cloud'],
    ),
    step(
      'warm',
      cap('Hang the bag in sunlight. After a few hours the water is warm, and some of it rises as vapour.', 'थैली को धूप में टाँगो। कुछ घंटों बाद पानी गर्म हो जाता है और कुछ पानी वाष्प बनकर ऊपर उठता है।'),
      d => {
        thing(d, 'sun', { at: [48, 48], size: 26 });
        d.rect([130, 40], [250, 200], { stroke: 2.5 });
        d.rect([130, 200 - 160 / 3], [250, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true });
        waterLines(d, 134, 246, 200 - 160 / 3, { rows: 1 });
        ([[80, 80], [92, 100], [80, 120]] as Pt[]).forEach((p, i) => arrow(d, p, [124, 70 + i * 30], { role: 'accent', at: 0.5 + i * 0.2 }));
        steam(d, [190, 140], { n: 3, gap: 24, h: 50, at: 1.4 });
      },
      ['sun', 'heat', 'vapour'],
    ),
    step(
      'drops',
      cap('The vapour cools near the top and turns into tiny drops. The drops slide down into the water again.', 'वाष्प ऊपर ठंडी होकर नन्ही बूँदें बनती है। बूँदें फिसलकर फिर पानी में आ जाती हैं।'),
      d => {
        d.rect([100, 40], [220, 200], { stroke: 2.5 });
        d.rect([100, 200 - 160 / 3], [220, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true });
        waterLines(d, 104, 216, 200 - 160 / 3, { rows: 1 });
        ([[116, 62], [140, 58], [166, 64], [190, 58], [206, 66]] as Pt[]).forEach((c, i) => d.circle(c, 4, { role: 'primary', fill: 'primary', fillOpacity: 0.6, at: 0.4 + i * 0.15 }));
        d.circle([214, 70], 4, { role: 'primary', fill: 'primary', fillOpacity: 0.8, at: 1.4, move: { at: 1.6, dur: 1.4, translate: [0, 70] } });
        arrow(d, [232, 80], [232, 140], { role: 'accent', at: 1.6 });
        label(d, [268, 70], cap('Drops', 'बूँदें'), { at: 1, size: 13 });
      },
      ['water', 'vapour'],
      ask(
        cap('What warmed the water in the bag?', 'थैली का पानी किसने गर्म किया?'),
        cap('Sunlight', 'धूप'),
        [cap('The marker', 'मार्कर पेन'), cap('The cold air', 'ठंडी हवा')],
        cap('The bag hung in the sun, and sunlight heated the water.', 'थैली धूप में टँगी थी, धूप ने पानी गर्म किया।'),
        0,
      ),
    ),
  ],
};

const cycle: Lesson = {
  id: 'c5-evs-ch1-water-cycle',
  section: 'cycle',
  title: cap('The water cycle in nature', 'प्रकृति में जल-चक्र'),
  steps: [
    step('rise', cap('1. The sun heats water in seas and rivers. The water becomes vapour and goes up.', '1. सूर्य सागरों और नदियों का पानी गर्म करता है। पानी वाष्प बनकर ऊपर उठता है।'), d => waterCycle(d, 1), ['sun', 'heat', 'vapour']),
    step('clouds', cap('2. High in the sky the vapour cools. It forms clouds.', '2. ऊपर आसमान में वाष्प ठंडी होती है। उससे बादल बनते हैं।'), d => waterCycle(d, 2), ['cloud', 'vapour']),
    step('fall', cap('3. Water comes down from the clouds as rain, snow or hail.', '3. बादलों से पानी वर्षा, बर्फ़ या ओलों के रूप में नीचे आता है।'), d => waterCycle(d, 3), ['rain', 'snow', 'hail']),
    step(
      'back',
      cap('4. The water flows back into rivers, lakes and the sea. Then it all starts again. This is the water cycle.', '4. पानी बहकर नदियों, झीलों और सागर में लौटता है। फिर यह सब दोबारा होता है। यही जल-चक्र है।'),
      d => waterCycle(d, 4),
      ['water cycle', 'river', 'ocean'],
      ask(
        cap('What do we call this never-ending circle of water?', 'पानी के इस कभी न रुकने वाले चक्र को क्या कहते हैं?'),
        cap('The water cycle', 'जल-चक्र'),
        [cap('Groundwater', 'भूमिगत जल'), cap('A waterfall', 'जल प्रपात')],
        cap('Water keeps going round: up as vapour, down as rain, back to the sea.', 'पानी घूमता रहता है: वाष्प बनकर ऊपर, वर्षा बनकर नीचे, फिर सागर में।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Groundwater

const groundwater: Lesson = {
  id: 'c5-evs-ch1-groundwater',
  section: 'groundwater',
  title: cap('Water under the ground', 'ज़मीन के नीचे का पानी'),
  steps: [
    step(
      'soil-glass',
      cap('Fill a clear glass halfway with soil. Spoon in water slowly. The water soaks into the soil.', 'एक पारदर्शी गिलास आधा मिट्टी से भरो। चम्मच से धीरे-धीरे पानी डालो। पानी मिट्टी में समा जाता है।'),
      d => {
        d.path([[110, 50], [122, 196], [198, 196], [210, 50]], { stroke: 3 });
        d.poly([[116, 123], [204, 123], [198, 196], [122, 196]], { role: 'grid', fill: 'grid', fillOpacity: 0.25, noStroke: true, at: 0.4 });
        ([[134, 140], [160, 150], [184, 138], [146, 172], [176, 180]] as Pt[]).forEach(c => d.circle(c, 2.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.5 }));
        thing(d, 'spoon', { at: [228, 60], size: 26, rotate: 60, start: 1 });
        [0, 1, 2].forEach(i => d.circle([196, 70], 3.5, { role: 'primary', fill: 'primary', fillOpacity: 0.8, at: 1.4 + i * 0.5, move: { at: 1.5 + i * 0.5, dur: 0.6, translate: [-30, 52] }, hideAt: 2.2 + i * 0.5 }));
        d.poly([[118, 123], [202, 123], [200, 150], [120, 150]], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 3 });
        label(d, [270, 160], cap('Soil', 'मिट्टी'), { at: 0.6 });
      },
      ['soil', 'water', 'glass'],
    ),
    step(
      'layers',
      cap('Rainwater sinks down through soil and rocks. Deep down, it collects. We call it groundwater.', 'वर्षा का पानी मिट्टी और चट्टानों से होकर नीचे जाता है। गहराई में यह जमा होता है। इसे भूमिगत जल कहते हैं।'),
      d => {
        rainCloud(d, [160, 36], 100);
        groundLayers(d, 20, 300, 90, 0.6);
        label(d, [262, 104], cap('Soil', 'मिट्टी'), { at: 0.8, size: 13 });
        label(d, [262, 150], cap('Rock', 'चट्टान'), { at: 0.8, size: 13 });
        arrow(d, [90, 96], [90, 168], { role: 'accent', at: 1.4 });
        arrow(d, [150, 96], [150, 168], { role: 'accent', at: 1.6 });
        label(d, [160, 196], cap('Groundwater', 'भूमिगत जल'), { at: 2.2 });
      },
      ['rain', 'soil', 'groundwater'],
    ),
    step(
      'reach',
      cap('We reach groundwater by digging wells, borewells and tube wells, and by using handpumps.', 'भूमिगत जल तक पहुँचने के लिए हम कुएँ, नलकूप और ट्यूबवेल खोदते हैं और हैंडपंप लगाते हैं।'),
      d => {
        groundLayers(d, 20, 300, 110, 0);
        glyph(d, well, { at: [70, 110], size: 26, standing: true, start: 0.4 });
        d.line([70, 112], [70, 196], { role: 'grid', stroke: 2, dash: true, at: 0.8 });
        glyph(d, handpump, { at: [170, 110], size: 26, standing: true, start: 1 });
        d.line([170, 112], [170, 196], { stroke: 2.5, at: 1.2 });
        d.line([250, 112], [250, 196], { stroke: 3, at: 1.6 });
        d.rect([240, 96], [260, 110], { stroke: 2.5, at: 1.6 });
        label(d, [70, 36], cap('Well', 'कुआँ'), { at: 0.6, size: 13 });
        label(d, [176, 36], cap('Handpump', 'हैंडपंप'), { at: 1.2, size: 13 });
        label(d, [256, 36], cap('Borewell', 'नलकूप'), { at: 1.8, size: 13 });
      },
      ['groundwater', 'well'],
      ask(
        cap('What is the water stored deep under the ground called?', 'ज़मीन के नीचे गहराई में जमा पानी को क्या कहते हैं?'),
        cap('Groundwater', 'भूमिगत जल'),
        [cap('Sea water', 'समुद्री पानी'), cap('Vapour', 'वाष्प')],
        cap('Rain sinks deep and collects as groundwater. Wells reach it.', 'वर्षा का पानी गहराई में जमा होकर भूमिगत जल बनता है। कुएँ उस तक पहुँचते हैं।'),
        2,
      ),
    ),
  ],
};

const recharge: Lesson = {
  id: 'c5-evs-ch1-recharge',
  section: 'groundwater',
  title: cap('Helping rain go back under the ground', 'वर्षा का पानी ज़मीन में लौटाना'),
  steps: [
    step(
      'grounds',
      cap('Rain falls on a concrete road, a green lawn and a paved area. Only the lawn lets the rain soak in.', 'कंक्रीट की सड़क, हरे बगीचे और पक्के क्षेत्र पर वर्षा होती है। केवल बगीचे में पानी अंदर जाता है।'),
      d => {
        GROUNDS.forEach((g, i) => {
          const x0 = 16 + i * 98;
          const at = i * 0.6;
          panel(d, [x0, 40], [x0 + 92, 170], { at });
          rainStreaks(d, { x: x0 + 10, y: 50, w: 72, h: 30 }, 4, { at: at + 0.2 });
          if (g.soaks) {
            [0, 1, 2, 3].forEach(k => d.line([x0 + 16 + k * 20, 140], [x0 + 12 + k * 20, 126], { role: 'primary', stroke: 2.5, at }));
            arrow(d, [x0 + 46, 140], [x0 + 46, 166], { role: 'accent', at: 2 });
            tick(d, [x0 + 46, 106], { at: 2.4 });
          } else {
            d.rect([x0 + 8, 132], [x0 + 84, 146], { stroke: 2, fill: 'grid', fillOpacity: 0.3, at });
            cross(d, [x0 + 46, 106], { at: 2.4 });
          }
          label(d, [x0 + 46, 196], g.name, { at: at + 0.3, size: 13 });
        });
      },
      ['rain', 'road', 'grass'],
      ask(
        cap('Which ground helps refill the groundwater?', 'कौन-सी ज़मीन भूमिगत जल भरने में मदद करती है?'),
        GROUNDS[1].name,
        [GROUNDS[0].name, GROUNDS[2].name],
        cap('Rain can soak into open, green ground. Cement keeps it out.', 'खुली, हरी ज़मीन में पानी समा सकता है। सीमेंट उसे रोकता है।'),
        1,
      ),
    ),
    step(
      'city',
      cap('A city has cement almost everywhere. Rainwater runs off instead of sinking in. Groundwater does not fill up again.', 'शहर में लगभग हर जगह सीमेंट है। वर्षा का पानी अंदर जाने के बजाय बह जाता है। भूमिगत जल फिर से नहीं भरता।'),
      d => {
        ground(d, 150);
        ([[30, 70], [80, 50], [220, 60], [270, 80]] as Pt[]).forEach(([x, h], i) => d.rect([x, 150 - (h ?? 0)], [x + 36, 150], { stroke: 2.5, at: i * 0.2 }));
        rainStreaks(d, { x: 120, y: 40, w: 80, h: 40 }, 5, { at: 0.8 });
        arrow(d, [130, 144], [200, 144], { role: 'accent', at: 1.4 });
        d.rect([20, 150], [300, 164], { stroke: 2, fill: 'grid', fillOpacity: 0.3, at: 0.2 });
        cross(d, [160, 186], { at: 2 });
        label(d, [160, 216], cap('Cannot soak in', 'अंदर नहीं जा पाता'), { at: 2.2, size: 13 });
      },
      ['rain', 'groundwater', 'city'],
    ),
    step(
      'help',
      cap('Open ground, soak pits, ponds, lakes and many trees all help rain go back under the ground.', 'खुली ज़मीन, सोकपिट, तालाब, झीलें और ढेर सारे पेड़, सब वर्षा के पानी को ज़मीन में लौटाते हैं।'),
      d => {
        ground(d, 150);
        rainStreaks(d, { x: 40, y: 30, w: 240, h: 40 }, 10);
        [50, 90].forEach((x, i) => thing(d, 'tree', { at: [x, 150], size: 26, start: 0.4 + i * 0.2 }));
        d.poly(oval([170, 156], 36, 8), { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2, at: 1 });
        d.rect([236, 150], [276, 180], { stroke: 2, dash: true, at: 1.4 });
        [0, 1, 2].forEach(k => arrow(d, [70 + k * 100, 166], [70 + k * 100, 194], { role: 'accent', at: 1.8 + k * 0.2 }));
        label(d, [70, 214], cap('Trees', 'पेड़'), { at: 2.4, size: 13 });
        label(d, [170, 214], cap('Pond', 'तालाब'), { at: 2.4, size: 13 });
        label(d, [256, 214], cap('Soak pit', 'सोकपिट'), { at: 2.4, size: 13 });
      },
      ['tree', 'pond', 'lake'],
    ),
    step(
      'johad',
      cap('In Rajasthan, people build johads: small dams of earth. They hold rainwater, which slowly sinks in.', 'राजस्थान में लोग जोहड़ बनाते हैं: मिट्टी के छोटे बाँध। इनमें वर्षा का पानी रुकता है और धीरे-धीरे ज़मीन में जाता है।'),
      d => {
        d.path([[20, 150], [110, 150], [150, 110], [190, 110], [230, 150], [300, 150]], { stroke: 2.5 });
        waterBody(d, 20, 128, 132, 150, { at: 0.6 });
        rainStreaks(d, { x: 40, y: 40, w: 80, h: 40 }, 4, { at: 0.4 });
        label(d, [170, 100], cap('Johad', 'जोहड़'), { at: 1 });
        [50, 90].forEach((x, i) => arrow(d, [x, 156], [x, 190], { role: 'accent', at: 1.4 + i * 0.2 }));
        label(d, [74, 212], cap('Sinks in', 'ज़मीन में जाता है'), { at: 1.8, size: 13 });
      },
      ['rain', 'groundwater'],
    ),
    step(
      'hiware',
      cap('In Hiware Bazar, a village in Maharashtra, people work together to catch and save rainwater. Now they have plenty.', 'महाराष्ट्र के गाँव हिवरे बाजार में लोग मिलकर वर्षा का पानी रोकते और बचाते हैं। अब वहाँ भरपूर पानी है।'),
      d => {
        ground(d);
        [40, 80, 120].forEach((x, i) => person(d, { at: [x, 196], look: i === 1 ? 'woman' : 'adult', height: 80, pose: 'dig', start: i * 0.3 }));
        d.poly(oval([230, 190], 60, 12), { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2, at: 1.2 });
        rainStreaks(d, { x: 190, y: 60, w: 80, h: 50 }, 5, { at: 1 });
        label(d, [160, 40], cap('Hiware Bazar', 'हिवरे बाजार'), { at: 0.6 });
      },
      ['rain', 'water', 'village'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Surface water

const flow: Lesson = {
  id: 'c5-evs-ch1-flow',
  section: 'surface',
  title: cap('How water flows on land', 'पानी ज़मीन पर कैसे बहता है'),
  steps: [
    step(
      'slope',
      cap('Crumple a newspaper into hills and press a flat sheet over it. Pour mustard seeds on the highest point.', 'एक अख़बार मरोड़कर पहाड़ियाँ बनाओ और ऊपर दूसरा पन्ना दबाओ। सबसे ऊँची जगह पर सरसों के दाने डालो।'),
      d => {
        const top = hills(d);
        thing(d, 'bowl', { at: [top[0] + 10, top[1] - 34], size: 18, rotate: 30, start: 1 });
        [0, 1, 2, 3].forEach(i => d.circle([top[0] + 2, top[1] - 16 + i * 4], 2.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.4 + i * 0.15 }));
        label(d, [top[0], 214], cap('Highest point', 'सबसे ऊँची जगह'), { at: 1.2, size: 13 });
        arrow(d, [top[0], 196], [top[0], top[1] + 12], { role: 'grid', at: 1.2 });
      },
      ['mustard', 'seed', 'paper'],
    ),
    step(
      'spread',
      cap('The seeds roll downhill. They spread out in different ways and stop in the low places.', 'दाने ढलान से नीचे लुढ़कते हैं। वे अलग-अलग दिशाओं में फैलते हैं और नीची जगहों में रुकते हैं।'),
      d => {
        const top = hills(d, 0);
        const paths: Pt[][] = [
          [top, [128, 122], [104, 162]],
          [top, [172, 112], [196, 136]],
          [top, [138, 106], [116, 140], [104, 164]],
          [top, [190, 132], [200, 138]],
        ];
        paths.forEach((p, i) => d.dot(p, { role: 'accent', r: 4, at: 0.5 + i * 0.3, dur: 1.4 }));
        label(d, [104, 190], cap('Low place', 'नीची जगह'), { at: 2.6, size: 13 });
        label(d, [210, 166], cap('Low place', 'नीची जगह'), { at: 2.6, size: 13 });
      },
      ['seed', 'land'],
      ask(
        cap('Where do the seeds stop?', 'दाने कहाँ रुकते हैं?'),
        cap('In the low places', 'नीची जगहों में'),
        [cap('On the highest point', 'सबसे ऊँची जगह पर'), cap('In one straight line', 'एक सीधी रेखा में')],
        cap('Seeds, like water, roll down and gather where the land is low.', 'पानी की तरह दाने भी नीचे लुढ़ककर नीची जगह पर जमा होते हैं।'),
        0,
      ),
    ),
    step(
      'like-water',
      cap('A river does the same. It runs from high land to low land, bends around hills and fills low places as lakes.', 'नदी भी ऐसा ही करती है। वह ऊँची ज़मीन से नीची ज़मीन की ओर बहती है, पहाड़ियों से मुड़ती है और नीची जगह भरकर झील बनाती है।'),
      d => {
        peaks(d, 110, [[70, 80], [130, 60]], { snow: true, x0: 20, x1: 180 });
        d.path([[120, 70], [140, 110], [110, 140], [150, 168], [210, 170]], { role: 'primary', stroke: 4, at: 0.8, dur: 1.2 });
        d.poly(oval([250, 176], 44, 14), { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2.5, at: 2 });
        label(d, [250, 210], cap('Lake', 'झील'), { at: 2.2 });
        label(d, [230, 60], cap('High to low', 'ऊँचे से नीचे'), { at: 1.4 });
      },
      ['river', 'lake', 'land'],
    ),
  ],
};

const landforms: Lesson = {
  id: 'c5-evs-ch1-landforms',
  section: 'surface',
  title: cap('Water and the shape of land', 'पानी और भू-आकृतियाँ'),
  steps: [
    step(
      'high',
      cap('High up are mountains with ice caps. A glacier is slow-moving ice. Its melted water can fall as a waterfall.', 'ऊपर बर्फ़ से ढके पर्वत हैं। हिमनद धीरे खिसकती बर्फ़ है। इसका पिघला पानी जल प्रपात बनकर गिर सकता है।'),
      d => {
        peaks(d, 130, [[70, 100], [150, 112], [240, 96]], { snow: true, x0: 20, x1: 300 });
        d.poly([[136, 40], [164, 40], [170, 110], [130, 110]], { role: 'grid', fill: 'tint', fillOpacity: 0.6, stroke: 2, at: 0.8 });
        [146, 152, 158].forEach((x, i) => d.line([x, 112], [x, 170], { role: 'primary', stroke: 2.5, at: 1.4 + i * 0.1 }));
        label(d, [34, 26], LANDFORMS[0], { at: 0.6, size: 13 });
        label(d, [240, 18], LANDFORMS[1], { at: 0.6, size: 13 });
        label(d, [212, 114], LANDFORMS[2], { at: 1, size: 13 });
        arrow(d, [184, 108], [168, 100], { at: 1 });
        label(d, [222, 160], LANDFORMS[3], { at: 1.8, size: 13 });
        arrow(d, [186, 156], [164, 150], { at: 1.8 });
      },
      ['mountain', 'glacier', 'waterfall', 'snow'],
    ),
    step(
      'low',
      cap('Lower down, the river runs through a valley into a lake. Far away lies a dry desert with sand dunes, and a forest.', 'नीचे नदी घाटी से होकर झील में जाती है। दूर सूखा मरुस्थल है, जहाँ रेतीले टीले हैं, और एक वन भी है।'),
      d => {
        d.path([[20, 60], [80, 120], [140, 60]], { stroke: 2.5 });
        d.path([[80, 70], [80, 120], [104, 150], [130, 160]], { role: 'primary', stroke: 3.5, at: 0.4 });
        d.poly(oval([156, 166], 34, 12), { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2.5, at: 0.8 });
        ([[214, 120], [262, 110]] as Pt[]).forEach(([x, y], i) => d.path([[(x ?? 0) - 30, 130], [x ?? 0, y ?? 0], [(x ?? 0) + 30, 130]], { stroke: 2.5, at: 1.2 + i * 0.2 }));
        [40, 64, 88].forEach((x, i) => thing(d, 'tree', { at: [x, 214], size: 14, start: 1.6 + i * 0.1 }));
        label(d, [80, 40], LANDFORMS[5], { at: 0.4, size: 13 });
        label(d, [156, 196], LANDFORMS[6], { at: 0.8, size: 13 });
        label(d, [238, 150], LANDFORMS[8], { at: 1.4, size: 13 });
        label(d, [238, 90], LANDFORMS[7], { at: 1.4, size: 13 });
        label(d, [64, 232], LANDFORMS[9], { at: 1.8, size: 13 });
      },
      ['valley', 'lake', 'desert', 'forest'],
      ask(
        cap('Where does a river often begin?', 'नदी प्रायः कहाँ से शुरू होती है?'),
        cap('High in the mountains', 'ऊँचे पहाड़ों पर'),
        [cap('In the desert', 'मरुस्थल में'), cap('In the sea', 'सागर में')],
        cap('Rivers begin high on mountains. From there they run downhill over the land.', 'नदियाँ ऊँचे पहाड़ों पर शुरू होती हैं। वहाँ से वे ढलान पर नीचे बहती हैं।'),
        1,
      ),
    ),
  ],
};

const riversSeas: Lesson = {
  id: 'c5-evs-ch1-rivers-seas',
  section: 'surface',
  title: cap('Rivers of India and two seas', 'भारत की नदियाँ और दो सागर'),
  steps: [
    step('map', cap('Look at this map of India. The Arabian Sea is to the west. The Bay of Bengal is to the east.', 'भारत का यह मानचित्र देखो। पश्चिम में अरब सागर है। पूर्व में बंगाल की खाड़ी है।'), d => indiaMap(d), ['map', 'sea']),
    step(
      'east-west',
      cap('The Ganga and the Godavari flow east into the Bay of Bengal. The Narmada flows west into the Arabian Sea.', 'गंगा और गोदावरी पूर्व की ओर बहकर बंगाल की खाड़ी में मिलती हैं। नर्मदा पश्चिम की ओर बहकर अरब सागर में मिलती है।'),
      d => {
        indiaMap(d, 0);
        d.path([[128, 50], [150, 72], [182, 86], [214, 106]], { role: 'primary', stroke: 3.5, at: 0.8 });
        arrow(d, [204, 100], [216, 108], { role: 'primary', at: 1.2 });
        label(d, [168, 104], RIVERS[2].name, { at: 1.2, size: 13 });
        d.path([[118, 130], [150, 136], [180, 144]], { role: 'primary', stroke: 3.5, at: 1.6 });
        label(d, [238, 136], RIVERS[0].name, { at: 2, size: 13 });
        d.path([[160, 112], [132, 114], [106, 118]], { role: 'accent', stroke: 3.5, dash: true, at: 2.4 });
        label(d, [58, 132], RIVERS[1].name, { at: 2.8, size: 13 });
      },
      ['river', 'map'],
      ask(
        cap('Into which sea does the Narmada flow?', 'नर्मदा किस सागर में मिलती है?'),
        SEAS.arabian,
        [SEAS.bay],
        cap('The Narmada flows west, and the Arabian Sea is in the west.', 'नर्मदा पश्चिम की ओर बहती है, और अरब सागर पश्चिम में है।'),
        0,
      ),
    ),
    step(
      'luni',
      cap('The Luni starts in the Aravalli hills of Rajasthan. It never reaches a sea. It ends in the marshes of the Rann of Kutch.', 'लूणी नदी राजस्थान की अरावली पहाड़ियों से निकलती है। यह किसी सागर तक नहीं पहुँचती। यह कच्छ के रण के दलदल में ख़त्म होती है।'),
      d => {
        d.poly(SUBCONTINENT, { stroke: 2, role: 'grid', fill: 'tint', fillOpacity: 0.15, at: 0 });
        d.path([[112, 74], [104, 88], [92, 100]], { role: 'primary', stroke: 3.5, at: 0.6 });
        d.poly(oval([86, 106], 14, 6), { role: 'grid', stroke: 2, dash: true, at: 1.2 });
        label(d, [160, 228], cap('Luni ends in the Rann of Kutch', 'लूणी कच्छ के रण में ख़त्म'), { at: 1.6, size: 13 });
        arrow(d, [110, 212], [88, 116], { role: 'accent', at: 1.8 });
      },
      ['river', 'desert'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Life in water

const pondLife: Lesson = {
  id: 'c5-evs-ch1-pond-life',
  section: 'life',
  title: cap('Life in a pond', 'तालाब में जीवन'),
  steps: [
    step(
      'pond',
      cap('Rain has filled the pond near the school. Afreen and Jyoti see tiny fish and a little frog on a lotus leaf.', 'वर्षा से विद्यालय के पास का तालाब भर गया है। आफरीन और ज्योति नन्ही मछलियाँ और कमल के पत्ते पर बैठा छोटा मेंढक देखती हैं।'),
      d => {
        ground(d, 110);
        named(d, 40, cap('Afreen', 'आफरीन'), { height: 70, y: 110, labelY: 130 });
        named(d, 82, cap('Jyoti', 'ज्योति'), { height: 66, y: 110, labelY: 130, at: 0.2 });
        waterBody(d, 110, 304, 120, 204, { at: 0.6 });
        glyph(d, lotus, { at: [170, 110], size: 34, start: 1 });
        animal(d, 'frog', { at: [156, 122], scale: 1, start: 1.4 });
        animal(d, 'fish', { at: [230, 176], scale: 1.1, start: 1.8 });
        animal(d, 'fish', { at: [272, 150], scale: 0.9, start: 2, facing: 'left' });
      },
      ['pond', 'fish', 'frog', 'lotus'],
    ),
    step(
      'land-water',
      cap('Land animals cannot breathe in water. Fish can live in water, and they have fins to swim.', 'स्थल के जंतु पानी में साँस नहीं ले सकते। मछलियाँ पानी में रह सकती हैं, और तैरने के लिए उनके मीनपक्ष होते हैं।'),
      d => {
        ground(d, 150, { at: 0 });
        animal(d, 'cow', { at: [84, 150], scale: 1.5 });
        label(d, [80, 180], cap('On land', 'स्थल पर'), { at: 0.4 });
        waterBody(d, 170, 300, 60, 160, { at: 0.8 });
        animal(d, 'fish', { at: [236, 110], scale: 1.6, start: 1.2 });
        label(d, [236, 180], cap('In water', 'जल में'), { at: 1.4 });
        arrow(d, [266, 130], [254, 116], { role: 'accent', at: 2 });
        label(d, [284, 146], cap('Fins', 'मीनपक्ष'), { at: 2, size: 13 });
      },
      ['animals', 'fish', 'land', 'water'],
    ),
    step(
      'mouth-beak',
      cap('Look closely. A fish has a round mouth that faces up. A pond heron has a long pointed beak and thin legs.', 'ध्यान से देखो। मछली का मुँह गोल है और ऊपर की ओर है। बगुले की चोंच लंबी और नुकीली है, और पैर पतले हैं।'),
      d => {
        waterBody(d, 16, 304, 120, 204, { at: 0 });
        animal(d, 'fish', { at: [80, 170], scale: 1, rotate: -30 });
        d.circle([104, 140], 6, { role: 'accent', stroke: 2.5, at: 0.6 });
        label(d, [80, 100], cap('Mouth up', 'मुँह ऊपर'), { at: 0.8, size: 13 });
        glyph(d, heron, { at: [230, 190], size: 56, standing: true, start: 1.2 });
        label(d, [230, 40], cap('Long beak', 'लंबी चोंच'), { at: 1.8, size: 13 });
      },
      ['fish', 'pond'],
      ask(
        cap('What helps a fish swim?', 'मछली को तैरने में क्या मदद करता है?'),
        cap('Fins', 'मीनपक्ष'),
        [cap('Legs', 'पैर'), cap('A beak', 'चोंच')],
        cap('Fish move their fins to swim in water.', 'मछलियाँ मीनपक्ष चलाकर पानी में तैरती हैं।'),
        1,
      ),
    ),
  ],
};

const pondAnimals: Lesson = {
  id: 'c5-evs-ch1-pond-animals',
  section: 'life',
  title: cap('Animals in and near water', 'जल में और पास रहने वाले जंतु'),
  steps: [
    step(
      'dragonfly',
      cap('A dragonfly flies fast. It eats mosquitoes. It lays its eggs near water.', 'व्याध पतंग तेज़ उड़ती है। यह मच्छरों को खाती है। यह पानी के पास अंडे देती है।'),
      d => {
        waterBody(d, 16, 304, 160, 204, { at: 0 });
        glyph(d, dragonfly, { at: [120, 90], size: 40, rotate: 90, move: { at: 0.4, dur: 1.6, translate: [80, -10] } });
        ([[260, 60], [280, 80], [250, 96]] as Pt[]).forEach((c, i) => d.circle(c, 2.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2 + i * 0.1, hideAt: 2.2 }));
        label(d, [160, 30], cap('Dragonfly', 'व्याध पतंग'), { at: 0.4 });
      },
      ['insect', 'mosquito', 'water'],
    ),
    step(
      'scorpion',
      cap('A water scorpion is an insect that lives under water. It has pincers. It breathes air through a tube at its tail.', 'जलीय बिच्छू एक कीट है जो पानी के अंदर रहता है। इसके चिमटे जैसे पैर हैं। यह पूँछ की नली से हवा लेता है।'),
      d => {
        waterBody(d, 16, 304, 70, 204, { at: 0 });
        glyph(d, waterScorpion, { at: [160, 120], size: 48, start: 0.4 });
        d.line([160, 168], [160, 70], { role: 'accent', stroke: 2, dash: true, at: 1.2 });
        label(d, [222, 94], cap('Pincers', 'चिमटे'), { at: 1.4, size: 13 });
        label(d, [230, 60], cap('Breathing tube', 'साँस की नली'), { at: 1.8, size: 13 });
      },
      ['insect', 'water'],
    ),
    step(
      'heron-turtle',
      cap('A pond heron stands very still and waits to catch fish. A soft-shelled turtle lives in ponds and rivers.', 'बगुला बिल्कुल स्थिर खड़ा रहकर मछली पकड़ने की राह देखता है। नरम कवच वाला कछुआ तालाबों और नदियों में रहता है।'),
      d => {
        waterBody(d, 16, 304, 150, 204, { at: 0 });
        glyph(d, heron, { at: [90, 190], size: 50, standing: true });
        animal(d, 'fish', { at: [146, 180], scale: 0.9, start: 0.6 });
        glyph(d, turtle, { at: [236, 172], size: 44, start: 1.2 });
        label(d, [90, 40], cap('Pond heron', 'बगुला'), { at: 0.6, size: 13 });
        label(d, [236, 130], cap('Turtle', 'कछुआ'), { at: 1.6, size: 13 });
      },
      ['fish', 'pond', 'river'],
    ),
    step(
      'snake-cat',
      cap('A water snake is harmless. It eats fish and frogs. The fishing cat has partly webbed paws. It swims and dives for fish.', 'जलीय सर्प ज़हरीला नहीं होता। यह मछलियाँ और मेंढक खाता है। मछुआरी बिल्ली के पंजे आंशिक जालीदार होते हैं। वह तैरकर मछली पकड़ती है।'),
      d => {
        waterBody(d, 16, 200, 120, 204, { at: 0 });
        ground(d, 120, { at: 0 });
        glyph(d, waterSnake, { at: [80, 160], size: 50, start: 0.3 });
        label(d, [80, 100], cap('Water snake', 'जलीय सर्प'), { at: 0.6, size: 13 });
        animal(d, 'cat', { at: [252, 120], scale: 1.1, facing: 'left', start: 1.2 });
        animal(d, 'fish', { at: [168, 172], scale: 0.9, start: 1.6 });
        label(d, [252, 150], cap('Fishing cat', 'मछुआरी बिल्ली'), { at: 1.6, size: 13 });
      },
      ['snake', 'fish', 'frog'],
      ask(
        cap('How does a water scorpion breathe?', 'जलीय बिच्छू साँस कैसे लेता है?'),
        cap('Through a tube at its tail', 'पूँछ की नली से'),
        [cap('Through its pincers', 'चिमटों से'), cap('It never breathes', 'वह साँस नहीं लेता')],
        cap('It pushes its tail tube up to the air above the water.', 'यह अपनी पूँछ की नली पानी के ऊपर हवा तक ले जाता है।'),
        0,
      ),
    ),
  ],
};

const waterPlants: Lesson = {
  id: 'c5-evs-ch1-water-plants',
  section: 'life',
  title: cap('Plants that live in water', 'जल में रहने वाले पौधे'),
  steps: [
    step(
      'edge',
      cap('Reeds grow along the edges of a pond. They are tall and look like grass.', 'नरकुल तालाब के किनारों पर उगते हैं। ये लंबे होते हैं और घास जैसे दिखते हैं।'),
      d => {
        ground(d, 130, { at: 0 });
        waterBody(d, 130, 304, 130, 204, { at: 0 });
        [60, 100, 136].forEach((x, i) => glyph(d, reeds, { at: [x, 132], size: 30, standing: true, start: 0.4 + i * 0.2 }));
        label(d, [96, 170], cap('Reeds', 'नरकुल'), { at: 1.2 });
        label(d, [230, 186], cap('Pond', 'तालाब'), { at: 0.4, size: 13 });
      },
      ['pond', 'grass'],
    ),
    step(
      'rooted',
      cap('Lotus and water lily flowers float on the water. Their roots hold on to the pond bed below.', 'कमल और कुमुद के फूल पानी पर तैरते हैं। इनकी जड़ें नीचे तालाब के तल में जमी रहती हैं।'),
      d => {
        waterBody(d, 16, 304, 90, 196, { at: 0 });
        d.line([16, 196], [304, 196], { stroke: 2.5 });
        glyph(d, lotus, { at: [110, 80], size: 30, start: 0.4 });
        d.path([[110, 110], [104, 150], [110, 196]], { role: 'primary', stroke: 2, at: 1 });
        glyph(d, lotus, { at: [220, 80], size: 26, start: 0.6 });
        d.path([[220, 106], [228, 150], [220, 196]], { role: 'primary', stroke: 2, at: 1.2 });
        label(d, [160, 40], cap('Flowers float', 'फूल तैरते हैं'), { at: 1.4, size: 13 });
        label(d, [160, 220], cap('Roots in the pond bed', 'जड़ें तल में'), { at: 1.8, size: 13 });
      },
      ['lotus', 'pond'],
    ),
    step(
      'free',
      cap('Water hyacinth floats freely. Its roots hang in the water. It grows fast and spreads over the pond.', 'जलकुंभी पानी पर खुली तैरती है। इसकी जड़ें पानी में लटकती हैं। यह तेज़ी से बढ़कर तालाब पर फैल जाती है।'),
      d => {
        waterBody(d, 16, 304, 110, 204, { at: 0 });
        [80, 160, 240].forEach((x, i) => glyph(d, hyacinth, { at: [x, 110], size: 30, start: 0.4 + i * 0.5 }));
        label(d, [160, 40], cap('Water hyacinth', 'जलकुंभी'), { at: 0.8 });
      },
      ['water', 'leaf'],
    ),
    step(
      'phumdi',
      cap('In Manipur, Keibul Lamjao is a national park that floats! It sits on floating islands called phumdis. Sangai deer live there.', 'मणिपुर का केबुल लैमजाओ तैरता हुआ राष्ट्रीय उद्यान है! यह फुमडिस नाम के तैरते द्वीपों पर है। वहाँ सांगेइ हिरण रहते हैं।'),
      d => {
        waterBody(d, 16, 304, 150, 204, { at: 0 });
        d.poly([[60, 150], [90, 136], [230, 136], [262, 150], [230, 162], [90, 162]], { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 2.5, at: 0.4 });
        [100, 130, 200].forEach((x, i) => glyph(d, reeds, { at: [x, 138], size: 14, standing: true, start: 0.8 + i * 0.1 }));
        glyph(d, deer, { at: [168, 138], size: 34, standing: true, start: 1.2 });
        label(d, [160, 190], cap('Phumdi', 'फुमडी'), { at: 1, size: 13 });
        label(d, [160, 40], cap('Sangai deer', 'सांगेइ हिरण'), { at: 1.6, size: 13 });
      },
      ['island', 'land', 'water'],
      ask(
        cap('Which plant floats freely on the water?', 'कौन-सा पौधा पानी पर खुला तैरता है?'),
        cap('Water hyacinth', 'जलकुंभी'),
        [cap('Lotus', 'कमल'), cap('Reeds', 'नरकुल')],
        cap('Lotus roots stay in the pond bed, and reeds grow at the edge.', 'कमल की जड़ें तल में रहती हैं, और नरकुल किनारे पर उगते हैं।'),
        2,
      ),
    ),
  ],
};

const waxyLeaf: Lesson = {
  id: 'c5-evs-ch1-waxy-leaf',
  section: 'life',
  title: cap('Why leaves stay dry', 'पत्तियाँ सूखी क्यों रहती हैं'),
  steps: [
    step(
      'paper',
      cap('A drop of water soaks into plain paper. On paper coloured with a wax crayon, the drop stays round.', 'सादे कागज़ पर पानी की बूँद सोख ली जाती है। मोम के रंग से रंगे कागज़ पर बूँद गोल बनी रहती है।'),
      d => {
        panel(d, [24, 60], [148, 170], { role: 'ink' });
        thing(d, 'drop', { at: [86, 50], size: 12, move: { at: 0.4, dur: 0.6, translate: [0, 50] }, hideAt: 1.2 });
        d.poly(oval([86, 116], 26, 14), { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 1.5, dash: true, at: 1.2 });
        label(d, [86, 196], cap('Plain paper', 'सादा कागज़'), { at: 0.6, size: 13 });
        panel(d, [172, 60], [296, 170], { role: 'ink', fill: 'accent', fillOpacity: 0.15, at: 1.4 });
        thing(d, 'drop', { at: [234, 104], size: 12, start: 2 });
        label(d, [234, 196], cap('Crayon paper', 'क्रेयॉन वाला कागज़'), { at: 1.6, size: 13 });
      },
      ['paper', 'water'],
    ),
    step(
      'leaf',
      cap('Many leaves have a waxy coat like the crayon. Water rolls off. Too much water cannot get in and harm the plant.', 'कई पत्तियों पर क्रेयॉन जैसी मोम की परत होती है। पानी लुढ़क जाता है। ज़्यादा पानी अंदर जाकर पौधे को नुकसान नहीं पहुँचाता।'),
      d => {
        thing(d, 'leaf', { at: [160, 110], size: 90 });
        ([[120, 104], [168, 96], [200, 116]] as Pt[]).forEach((c, i) => thing(d, 'drop', { at: c, size: 9, start: 0.6 + i * 0.2 }));
        d.circle([200, 116], 5, { role: 'primary', fill: 'primary', fillOpacity: 0.7, at: 1.6, move: { at: 1.8, dur: 1, translate: [56, 60] } });
        label(d, [160, 200], cap('Waxy coat', 'मोम की परत'), { at: 1.4 });
      },
      ['leaf', 'water'],
      ask(
        cap('Why does the drop stay round on the crayon paper?', 'क्रेयॉन वाले कागज़ पर बूँद गोल क्यों रहती है?'),
        cap('The wax keeps water out', 'मोम पानी को रोकता है'),
        [cap('The paper is hot', 'कागज़ गर्म है'), cap('The drop is ice', 'बूँद बर्फ़ है')],
        cap('Wax does not let water soak in. Leaves use the same trick.', 'मोम पानी को अंदर नहीं जाने देता। पत्तियाँ भी ऐसा ही करती हैं।'),
        0,
      ),
    ),
  ],
};

/** One food chain in a row: each picture, with an arrow to the animal that eats it. */
function chainRow(d: Draw, items: readonly Bi[], draws: ((d: Draw, c: Pt, at: number) => void)[], y: number, at0: number): void {
  const n = items.length;
  const gap = 280 / n;
  items.forEach((name, i) => {
    const x = 20 + gap * (i + 0.5);
    const at = at0 + i * 0.7;
    draws[i]?.(d, [x, y], at);
    label(d, [x, y + 46], name, { at: at + 0.2, size: 13 });
    if (i < n - 1) arrow(d, [x + 26, y], [x + gap - 26, y], { role: 'accent', at: at + 0.4 });
  });
}

const fish = (scale: number) => (d: Draw, c: Pt, at: number) => animal(d, 'fish', { at: c, scale, start: at });
const heronAt = (d: Draw, c: Pt, at: number) => glyph(d, heron, { at: [c[0], c[1] + 28], size: 30, standing: true, start: at });

const foodChain: Lesson = {
  id: 'c5-evs-ch1-food-chain',
  section: 'life',
  title: cap('Who eats whom in a river', 'नदी में कौन किसे खाता है'),
  steps: [
    step(
      'chain',
      cap('A small fish is food for a big fish. The big fish is food for a pond heron. This is a food chain.', 'छोटी मछली बड़ी मछली का भोजन है। बड़ी मछली बगुले का भोजन है। इसे खाद्य शृंखला कहते हैं।'),
      d => chainRow(d, CHAINS[0], [fish(0.45), fish(0.9), heronAt], 110, 0),
      ['fish', 'food'],
    ),
    step(
      'another',
      cap('Another chain: a dragonfly eats a mosquito, a frog eats the dragonfly, and a water snake eats the frog.', 'एक और शृंखला: व्याध पतंग मच्छर को खाती है, मेंढक व्याध पतंग को, और जलीय सर्प मेंढक को खाता है।'),
      d =>
        chainRow(
          d,
          CHAINS[1],
          [
            (dd, c, at) => glyph(dd, mosquito, { at: c, size: 14, start: at }),
            (dd, c, at) => glyph(dd, dragonfly, { at: c, size: 22, rotate: 90, start: at }),
            (dd, c, at) => animal(dd, 'frog', { at: [c[0], c[1] + 12], scale: 0.8, start: at }),
            (dd, c, at) => glyph(dd, waterSnake, { at: c, size: 26, start: at }),
          ],
          110,
          0,
        ),
      ['mosquito', 'frog', 'snake'],
    ),
    step(
      'gone',
      cap('What if all the fish were gone? The heron and others that eat fish would go hungry. Living things depend on each other.', 'अगर सारी मछलियाँ ख़त्म हो जाएँ तो? बगुला और मछली खाने वाले दूसरे जीव भूखे रह जाएँगे। जीव एक-दूसरे पर निर्भर हैं।'),
      d => {
        waterBody(d, 16, 180, 140, 204, { at: 0 });
        animal(d, 'fish', { at: [80, 176], scale: 0.7, dash: true, hideAt: 1 });
        cross(d, [80, 176], { at: 1 });
        glyph(d, heron, { at: [240, 196], size: 46, standing: true, start: 0.4 });
        label(d, [262, 56], '?', { at: 1.6, size: 28 });
        label(d, [240, 222], cap('Hungry', 'भूखा'), { at: 1.8, size: 13 });
      },
      ['fish', 'food'],
      ask(
        cap('If all the fish were gone, who would go hungry?', 'अगर सारी मछलियाँ ख़त्म हो जाएँ, तो कौन भूखा रहेगा?'),
        cap('The pond heron', 'बगुला'),
        [cap('The mosquito', 'मच्छर'), cap('The lotus', 'कमल')],
        cap('The pond heron eats fish. Without fish it has no food.', 'बगुला मछली खाता है। मछली न हो तो उसे भोजन नहीं मिलेगा।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 1,
  topicId: 'class5.world.1',
  title: chapterTitle(5, 'evs', 1),
  sections: SECTIONS,
  lessons: [saltyFresh, freshSources, forms, bagCycle, cycle, groundwater, recharge, flow, landforms, riversSeas, pondLife, pondAnimals, waterPlants, waxyLeaf, foodChain],
};
