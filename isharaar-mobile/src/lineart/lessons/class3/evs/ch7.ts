/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 7: Water — A Precious Gift (पानी है अनमोल).
 * Book: Our Wondrous World, ceev107.pdf / chev107.pdf. Lesson ids start with `c3-evs-ch7-`.
 * Test: __tests__/lineart/class3/evs/chapter7.test.ts.
 *
 * Book order: the rain riddle and rain clues, looking closely at rain, where rainwater goes, water at home (taps,
 * pipes and the roof tank; wells, pumps, carriers and tankers), water in daily life and storing it (Surya and Barkha's
 * two buckets), vessels for storing water, used water and reuse, "Every drop counts", and making a birdbath. The rain
 * songs and the river poem need singing and are left out; every rain question here is about what you see.
 */
import type { Draw } from '@/lineart/draw';
import { tap } from '@/lineart/gen/science/ch11-treasures';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  cap,
  handPump,
  label,
  named,
  pottedPlant,
  rainLines,
  tanker,
  vesselOf,
  wellPulley,
  type Vessel,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Where rainwater goes (pages 88 to 89). */
export const RAIN_GOES = [cap('Soaks into the soil', 'मिट्टी में समा जाता है'), cap('Collects in puddles', 'गड्ढों में भर जाता है'), cap('Flows away', 'बह जाता है')] as const;

/** Places where water gathers (page 89). */
export const WATER_PLACES = [cap('Puddles', 'गड्ढे'), cap('Ponds', 'तालाब'), cap('Lakes', 'झीलें'), cap('Seas', 'सागर'), cap('Oceans', 'महासागर')] as const;

/** Ways to draw water from a well (page 91). */
export const WELL_WAYS = [cap('Pulley', 'घिरनी'), cap('Hand pump', 'हैंडपंप'), cap('Electric pump', 'बिजली का पंप')] as const;

/** Surya and Barkha's stored water when the pipeline burst (page 92). */
export const STORED_BUCKETS = 2;

/** The vessels on page 93, in the book's order. */
export const VESSELS: { kind: Vessel; name: Bi; material: Bi }[] = [
  { kind: 'clay', name: cap('Clay pot', 'मिट्टी का घड़ा'), material: cap('Clay', 'मिट्टी') },
  { kind: 'surahi', name: cap('Clay surahi', 'मिट्टी की सुराही'), material: cap('Clay', 'मिट्टी') },
  { kind: 'copper', name: cap('Copper vessel', 'ताँबे का बर्तन'), material: cap('Copper', 'ताँबा') },
  { kind: 'brass', name: cap('Brass pot', 'पीतल का घड़ा'), material: cap('Brass', 'पीतल') },
  { kind: 'steel', name: cap('Steel pot', 'स्टील का घड़ा'), material: cap('Steel', 'स्टील') },
  { kind: 'aluminium', name: cap('Aluminium pot', 'एल्यूमीनियम का बर्तन'), material: cap('Aluminium', 'एल्यूमीनियम') },
  { kind: 'glass', name: cap('Glass bottle', 'काँच की बोतल'), material: cap('Glass', 'काँच') },
  { kind: 'plastic', name: cap('Plastic bottle', 'प्लास्टिक की बोतल'), material: cap('Plastic', 'प्लास्टिक') },
  { kind: 'bucket', name: cap('Plastic bucket', 'प्लास्टिक की बाल्टी'), material: cap('Plastic', 'प्लास्टिक') },
];

/** What used (dirty) water can still do (page 95). */
export const REUSE = [cap('Water plants', 'पौधों को पानी'), cap('Flush toilets', 'शौचालय में')] as const;

/** Making a birdbath (page 97), in order. */
export const BIRDBATH_STEPS = [
  cap('Take a shallow, wide container', 'कम गहरा, चौड़ा बर्तन लो'),
  cap('Put in stones for birds to sit', 'पक्षियों के बैठने को कंकड़ रखो'),
  cap('Add fresh water', 'साफ पानी भरो'),
  cap('Change the water often', 'पानी बार-बार बदलो'),
  cap('Clean it twice a week', 'हफ्ते में दो बार साफ करो'),
] as const;
export const BIRDBATH_MAX_CM = 10;

const SECTIONS: Section[] = [
  { id: 'rain', title: cap('Here comes the rain', 'बारिश आई'), ref: '7' },
  { id: 'where', title: cap('Where does rainwater go?', 'बारिश का पानी कहाँ गया?'), ref: '7' },
  { id: 'home', title: cap('Water at home', 'घर में पानी'), ref: '7' },
  { id: 'store', title: cap('Storing water', 'पानी जमा करना'), ref: '7' },
  { id: 'care', title: cap('Every drop counts', 'हर बूँद कीमती'), ref: '7' },
  { id: 'birdbath', title: cap('Make a birdbath', 'बर्डबाथ बनाओ'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A cloud at c; dark clouds are filled. */
function cloud(d: Draw, c: Pt, size: number, dark = false, at = d.t): void {
  const [x, y] = c;
  const s = size / 40;
  d.poly(
    [[x - 40 * s, y + 10 * s], [x - 36 * s, y - 6 * s], [x - 18 * s, y - 12 * s], [x - 6 * s, y - 24 * s], [x + 14 * s, y - 20 * s], [x + 24 * s, y - 8 * s], [x + 40 * s, y - 2 * s], [x + 40 * s, y + 10 * s]],
    { stroke: 2.5, fill: dark ? 'ink' : 'tint', fillOpacity: dark ? 0.55 : 0.6, at },
  );
}

/** A puddle (flat blue shape) centred at c. */
function puddle(d: Draw, c: Pt, w: number, at = d.t): void {
  d.poly([[c[0] - w, c[1]], [c[0] - w * 0.6, c[1] - 5], [c[0] + w * 0.5, c[1] - 6], [c[0] + w, c[1]], [c[0] + w * 0.4, c[1] + 5], [c[0] - w * 0.5, c[1] + 5]], { role: 'primary', fill: 'primary', fillOpacity: 0.5, stroke: 2, at });
}

/** A vessel with its name under it. */
function vesselAt(d: Draw, v: { kind: Vessel; name: Bi }, x: number, at: number, low = false): void {
  glyph(d, vesselOf(v.kind), { at: [x, 176], size: 30, standing: true, start: at });
  label(d, [x, low ? 216 : 198], v.name, { at: at + 0.2, size: 12 });
}

/** The birdbath: a shallow wide bowl on the ground at x. */
function birdbath(d: Draw, x: number, at = d.t): void {
  d.poly([[x - 70, 170], [x + 70, 170], [x + 56, 196], [x - 56, 196]], { stroke: 3, fill: 'tint', at });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const riddle: Lesson = {
  id: 'c3-evs-ch7-riddle',
  section: 'rain',
  title: cap('Rain, rain, come again!', 'बरसो रे, मेघा-मेघा!'),
  steps: [
    step(
      'riddle',
      cap('A riddle: what comes down but never goes up? It is the rain!', 'पहेली: नीचे तो आती है, पर ऊपर कभी नहीं जाती। बताओ, क्या है? बारिश!'),
      d => {
        ground(d);
        cloud(d, [160, 60], 60);
        rainLines(d, 110, 210, 80, 190, { at: 0.6 });
        label(d, [270, 120], cap('?', '?'), { at: 0.2, size: 30, role: 'accent' });
        label(d, [160, 222], cap('Rain', 'बारिश'), { at: 1.4, role: 'primary' });
      },
      ['rain'],
    ),
    step(
      'clues',
      cap('For one week, look up at the sky each day. Can you spot signs that rain is coming?', 'एक हफ्ते तक हर दिन ऊपर आसमान देखो। क्या तुम्हें बारिश आने के संकेत दिखते हैं?'),
      d => {
        d.line([160, 30], [160, 210], { role: 'grid', stroke: 1.5 });
        thing(d, 'sun', { at: [80, 80], size: 26 });
        cloud(d, [230, 70], 44, true, 0.5);
        cloud(d, [270, 100], 34, true, 0.7);
        label(d, [80, 180], cap('Rain today?', 'आज बारिश?'), { at: 0.3, size: 13 });
        label(d, [240, 180], cap('Rain today?', 'आज बारिश?'), { at: 0.9, size: 13 });
      },
      ['sky', 'cloud', 'sun'],
      ask(
        cap('What comes down but never goes up?', 'क्या नीचे आता है पर कभी ऊपर नहीं जाता?'),
        cap('Rain', 'बारिश'),
        [cap('A kite', 'पतंग'), cap('A bird', 'पक्षी')],
        cap('Rain falls down from the sky and never goes back up as rain.', 'बारिश आसमान से नीचे आती है, ऊपर नहीं जाती।'),
        0,
      ),
    ),
  ],
};

const lookAtRain: Lesson = {
  id: 'c3-evs-ch7-rain',
  section: 'rain',
  title: cap('Look closely at the rain', 'बारिश को ध्यान से देखो'),
  steps: [
    step(
      'heavy',
      cap('Is it light rain or heavy rain? In very heavy rain you do not see drops, only lines or sheets of water.', 'बारिश हल्की है या तेज? बहुत तेज बारिश में बूँदें नहीं, केवल पानी की धाराएँ या चादरें दिखती हैं।'),
      d => {
        ground(d);
        d.line([160, 30], [160, 196], { role: 'grid', stroke: 1.5 });
        cloud(d, [80, 50], 40);
        rainLines(d, 40, 120, 70, 190, { at: 0.4 });
        cloud(d, [240, 50], 40, true, 0.8);
        rainLines(d, 190, 290, 70, 196, { heavy: true, at: 1 });
        label(d, [80, 222], cap('Light', 'हल्की'), { at: 0.6 });
        label(d, [240, 222], cap('Heavy', 'तेज'), { at: 1.3 });
      },
      ['light', 'heavy', 'rain'],
    ),
    step(
      'slant',
      cap('Does the rain fall straight down, or is it slanting? Guess why.', 'क्या बारिश सीधी गिर रही है या तिरछी? अनुमान लगाओ क्यों।'),
      d => {
        ground(d);
        d.line([160, 30], [160, 196], { role: 'grid', stroke: 1.5 });
        cloud(d, [80, 50], 40);
        rainLines(d, 44, 116, 70, 190, { heavy: true, at: 0.4 });
        cloud(d, [240, 50], 40, false, 0.8);
        rainLines(d, 200, 260, 70, 190, { heavy: true, slant: 40, at: 1 });
        label(d, [80, 222], cap('Straight', 'सीधी'), { at: 0.6 });
        label(d, [240, 222], cap('Slanting', 'तिरछी'), { at: 1.3 });
      },
      ['rain'],
    ),
    step(
      'collect',
      cap('Catch some rain in a pot or a bowl. Is the water clean or dirty?', 'किसी बर्तन में बारिश का थोड़ा पानी भरो। वह पानी साफ है या गंदा?'),
      d => {
        ground(d);
        cloud(d, [160, 46], 50);
        rainLines(d, 120, 200, 66, 150, { at: 0.4 });
        glyph(d, vesselOf('bucket'), { at: [160, 196], size: 30, standing: true, start: 0.8 });
        label(d, [270, 120], cap('Clean?', 'साफ?'), { at: 1.2, size: 13 });
        label(d, [270, 150], cap('Dirty?', 'गंदा?'), { at: 1.4, size: 13 });
      },
      ['rain', 'bucket'],
      ask(
        cap('In very heavy rain, what do you see?', 'बहुत तेज बारिश में क्या दिखता है?'),
        cap('Lines or sheets of water', 'पानी की धाराएँ या चादरें'),
        [cap('Only a few drops', 'कुछ ही बूँदें'), cap('No water at all', 'कोई पानी नहीं')],
        cap('Heavy rain falls so fast that you see lines or sheets of water.', 'तेज बारिश इतनी तेजी से गिरती है कि पानी की धाराएँ दिखती हैं।'),
        0,
      ),
    ),
  ],
};

const whereRain: Lesson = {
  id: 'c3-evs-ch7-where',
  section: 'where',
  title: cap('Where does rainwater go?', 'बारिश का पानी कहाँ जाता है?'),
  steps: [
    step(
      'surfaces',
      cap('Rain lands everywhere. Some sinks into the ground, some fills puddles and some runs off.', 'बारिश हर जगह गिरती है। कुछ पानी जमीन में समा जाता है, कुछ गड्ढों में भरता है और कुछ बह जाता है।'),
      d => {
        d.rect([16, 196], [110, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 1.5 });
        d.rect([110, 196], [210, 236], { role: 'ink', fill: 'ink', fillOpacity: 0.15, stroke: 1.5 });
        d.rect([210, 196], [304, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 1.5 });
        ground(d);
        rainLines(d, 30, 290, 40, 180);
        [[40, 204], [60, 214], [80, 206]].forEach(([x = 0, y = 0], i) => d.line([x, y], [x, y + 10], { role: 'primary', stroke: 2.5, at: 0.6 + i * 0.1 }));
        puddle(d, [160, 194], 30, 1);
        d.path([[226, 192], [256, 196], [290, 192]], { role: 'primary', stroke: 3, at: 1.4 });
        d.poly([[290, 186], [300, 192], [290, 198]], { role: 'primary', stroke: 2, at: 1.4 });
        [cap('Soaks in', 'समा जाता है'), cap('Puddle', 'गड्ढा'), cap('Flows away', 'बह जाता है')].forEach((g, i) => label(d, [62 + i * 98, 230], g, { at: 0.7 + i * 0.4, size: 12 }));
      },
      ['rain', 'soil', 'road'],
    ),
    step(
      'underground',
      cap('Water that soaks in flows slowly under the soil. Some is stored between rocks and soil. Our wells get this water.', 'मिट्टी में समाया पानी धीरे-धीरे अंदर बहता है। कुछ चट्टानों और मिट्टी के बीच जमा होता है। यही पानी कुओं में आता है।'),
      d => {
        d.rect([16, 110], [304, 236], { role: 'accent', fill: 'accent', fillOpacity: 0.2, stroke: 1.5 });
        ground(d, 110);
        ([[50, 204], [110, 214], [170, 204], [280, 210]] as Pt[]).forEach(c => d.circle(c, 10, { stroke: 2, fill: 'ink', fillOpacity: 0.2 }));
        d.rect([30, 186], [290, 232], { role: 'primary', fill: 'primary', fillOpacity: 0.35, stroke: 1.5, at: 0.8 });
        d.rect([190, 94], [242, 110], { stroke: 3, fill: 'tint', at: 0.4 });
        d.line([206, 110], [206, 196], { stroke: 2.5, at: 0.6 });
        d.line([226, 110], [226, 196], { stroke: 2.5, at: 0.6 });
        [80, 120, 160].forEach((x, i) => d.line([x, 120], [x + 10, 176], { role: 'primary', stroke: 2.5, dash: true, at: 0.4 + i * 0.1 }));
        label(d, [216, 80], cap('Well', 'कुआँ'), { at: 0.5 });
        label(d, [200, 228], cap('Underground water', 'भूमि के नीचे का पानी'), { at: 1, size: 12, role: 'primary' });
      },
      ['well', 'soil', 'water'],
    ),
    step(
      'rivers',
      cap('Streams carry water to rivers. The rest collects in puddles, ponds, lakes, seas and oceans.', 'धाराएँ बहकर नदियों तक पहुँचती हैं। बाकी पानी गड्ढों, तालाबों और झीलों में, और सागर-महासागरों में इकट्ठा होता है।'),
      d => {
        ground(d);
        d.path([[30, 60], [70, 90], [80, 130], [130, 160], [200, 170], [300, 172]], { role: 'primary', stroke: 4 });
        d.path([[30, 72], [62, 102], [70, 140], [126, 176], [200, 186], [300, 190]], { role: 'primary', stroke: 4 });
        puddle(d, [250, 110], 40, 0.8);
        label(d, [60, 40], cap('Stream', 'धारा'), { at: 0.3, size: 13 });
        label(d, [180, 220], cap('River', 'नदी'), { at: 0.6, size: 13 });
        label(d, [250, 80], cap('Pond, lake', 'तालाब, झील'), { at: 1, size: 13 });
      },
      ['river', 'pond', 'lake', 'sea'],
    ),
    step(
      'sun',
      cap('After the rain stops, the sun comes out. Water left on hard ground dries up.', 'बारिश रुकने पर सूरज निकलता है। सख्त जमीन पर बचा पानी सूख जाता है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [80, 70], size: 30 });
        puddle(d, [200, 194], 50);
        d.poly([[160, 194], [180, 190], [220, 190], [240, 194], [220, 198], [180, 198]], { role: 'tint', fill: 'tint', stroke: 0, at: 1.2 });
        label(d, [200, 222], cap('It dries up', 'सूख जाता है'), { at: 1.4, size: 13 });
      },
      ['sun', 'water'],
      ask(
        cap('Where does the water in our wells come from?', 'हमारे कुओं में पानी कहाँ से आता है?'),
        cap('From under the ground', 'भूमि के नीचे से'),
        [cap('From the sun', 'सूरज से'), cap('From the tap', 'नल से')],
        cap('Rainwater soaks in and is stored under the ground; wells get it.', 'बारिश का पानी भूमि में जमा होता है; कुएँ उसी से भरते हैं।'),
        1,
      ),
    ),
  ],
};

const taps: Lesson = {
  id: 'c3-evs-ch7-taps',
  section: 'home',
  title: cap('Taps, pipes and tanks', 'नल, पाइप और टंकी'),
  steps: [
    step(
      'taps',
      cap('Surya and Barkha get water from taps at home. At school, they get water from taps too.', 'सूर्या और बरखा को घर में नलों से पानी मिलता है। स्कूल में भी उन्हें नलों से पानी मिलता है।'),
      d => {
        ground(d);
        named(d, 70, cap('Surya', 'सूर्या'), { look: 'boy', height: 88 });
        named(d, 250, cap('Barkha', 'बरखा'), { look: 'girl', height: 84, facing: 'left' });
        d.line([130, 120], [160, 120], { stroke: 3 });
        glyph(d, tap, { at: [172, 132], size: 16, start: 0.4 });
        [0, 1, 2].forEach(i => d.line([180, 136 + i * 12], [180, 144 + i * 12], { role: 'primary', stroke: 3, at: 0.8 + i * 0.1 }));
      },
      ['tap', 'water', 'school'],
    ),
    step(
      'pipes',
      cap('Taps get water through pipes. Surya and Barkha follow the pipes. They find a tank on the roof!', 'नलों में पानी पाइपों से आता है। सूर्या और बरखा पाइपों के पीछे-पीछे जाते हैं। उन्हें छत पर एक टंकी मिलती है!'),
      d => {
        ground(d);
        d.rect([60, 100], [220, 196], { stroke: 3 });
        d.rect([150, 50], [200, 100], { stroke: 3, fill: 'tint', at: 0.8 });
        d.path([[190, 100], [190, 140], [120, 140], [120, 150]], { stroke: 3, role: 'accent', at: 0.4 });
        glyph(d, tap, { at: [128, 160], size: 12, start: 0.3 });
        label(d, [262, 74], cap('Tank', 'टंकी'), { at: 1, role: 'accent' });
        label(d, [262, 140], cap('Pipe', 'पाइप'), { at: 0.6 });
      },
      ['tap', 'roof'],
    ),
    step(
      'puzzle',
      cap('How did the water get into the tank? Bigger pipes may bring water from far away.', 'टंकी में पानी कैसे आया? बड़े-बड़े पाइप शायद दूर से पानी लाते हैं।'),
      d => {
        ground(d);
        d.rect([200, 100], [300, 196], { stroke: 3 });
        d.rect([240, 60], [280, 100], { stroke: 3, fill: 'tint' });
        d.path([[16, 180], [150, 180], [150, 80], [240, 80]], { stroke: 7, role: 'accent', at: 0.4 });
        label(d, [80, 160], cap('From far away', 'दूर से'), { at: 0.8, size: 13 });
        label(d, [150, 54], cap('?', '?'), { at: 1, size: 24, role: 'accent' });
      },
      ['water'],
      ask(
        cap('Where do the pipes to the taps start?', 'नलों के पाइप कहाँ से आते हैं?'),
        cap('A tank on the roof', 'छत की टंकी से'),
        [cap('A tree', 'पेड़ से'), cap('A cloud', 'बादल से')],
        cap('Surya and Barkha followed the pipes to a tank on the roof.', 'सूर्या और बरखा पाइपों के पीछे छत की टंकी तक पहुँचे।'),
        0,
      ),
    ),
  ],
};

const wells: Lesson = {
  id: 'c3-evs-ch7-wells',
  section: 'home',
  title: cap('Wells, pumps and tankers', 'कुएँ, पंप और टैंकर'),
  steps: [
    step(
      'well',
      cap('Some families take water from a well or a borewell. They pull it up with a hand pump, an electric pump, or a pulley.', 'कुछ परिवार कुएँ या बोरवेल से पानी लेते हैं। वे इसे हैंडपंप, बिजली के पंप या घिरनी से ऊपर खींचते हैं।'),
      d => {
        ground(d);
        wellPulley(d, 90);
        handPump(d, 230, { at: 0.8 });
        label(d, [90, 222], cap('Pulley', 'घिरनी'), { at: 0.6 });
        label(d, [230, 222], cap('Hand pump', 'हैंडपंप'), { at: 1.2 });
      },
      ['well', 'water'],
    ),
    step(
      'carry',
      cap('Sometimes people carry water home from a well, a river or a lake. Say a big thank you to them!', 'कभी-कभी लोग कुएँ, नदी या झील से पानी घर लाते हैं। उन्हें बड़ा-सा धन्यवाद कहो!'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'woman', height: 96, pose: 'walk', move: { at: 0.4, dur: 1.4, translate: [60, 0] } });
        glyph(d, vesselOf('brass'), { at: [110, 80], size: 12, move: { at: 0.4, dur: 1.4, translate: [60, 0] } });
        label(d, [260, 80], cap('Thank you!', 'धन्यवाद!'), { at: 1.6, role: 'accent' });
      },
      ['thank you', 'water'],
    ),
    step(
      'tanker',
      cap('Some homes get water from a tanker. Where does the tanker bring water from?', 'कुछ घरों में पानी टैंकर से आता है। टैंकर पानी कहाँ से लाता है?'),
      d => {
        ground(d);
        tanker(d, 150);
        label(d, [130, 224], cap('Water tanker', 'पानी का टैंकर'), { at: 0.6 });
      },
      ['truck', 'water'],
      ask(
        cap('What helps pull water up from a well?', 'कुएँ से पानी खींचने में क्या मदद करता है?'),
        cap('A pulley', 'घिरनी'),
        [cap('A kite', 'पतंग'), cap('A ladder', 'सीढ़ी')],
        cap('A pulley, a hand pump or an electric pump draws water up.', 'घिरनी, हैंडपंप या बिजली का पंप पानी ऊपर खींचते हैं।'),
        1,
      ),
    ),
  ],
};

const storing: Lesson = {
  id: 'c3-evs-ch7-store',
  section: 'store',
  title: cap('Water every day', 'रोज का पानी'),
  steps: [
    step(
      'uses',
      cap('We need water every day: to drink, to cook, to bathe and to wash. How many mugs do you use to brush?', 'हमें रोज पानी चाहिए: पीने, खाना बनाने, नहाने और धोने के लिए। ब्रश करने में कितने मग लगते हैं?'),
      d => {
        thing(d, 'glass', { at: [50, 110], size: 24 });
        glyph(d, vesselOf('aluminium'), { at: [125, 130], size: 26, standing: true, start: 0.3 });
        glyph(d, vesselOf('bucket'), { at: [200, 130], size: 26, standing: true, start: 0.6 });
        glyph(d, vesselOf('steel'), { at: [272, 130], size: 26, standing: true, start: 0.9 });
        (
          [
            [cap('Drink', 'पीना'), 50],
            [cap('Cook', 'खाना बनाना'), 125],
            [cap('Bathe', 'नहाना'), 200],
            [cap('Wash', 'धोना'), 272],
          ] as [Bi, number][]
        ).forEach(([t, x], i) => label(d, [x, 170], t, { at: i * 0.3 + 0.2, size: 13 }));
      },
      ['drink', 'cook', 'bath', 'wash'],
    ),
    step(
      'no-water',
      cap(`One day the pipeline burst. No water today! But Surya and Barkha had stored ${STORED_BUCKETS} buckets of water.`, `एक दिन पाइपलाइन फट गई। आज पानी नहीं! पर सूर्या और बरखा ने ${STORED_BUCKETS} बाल्टी पानी जमा किया था।`),
      d => {
        ground(d);
        glyph(d, tap, { at: [60, 100], size: 18 });
        label(d, [60, 150], cap('No water!', 'पानी नहीं!'), { at: 0.3, size: 13, role: 'accent' });
        glyph(d, vesselOf('bucket'), { at: [190, 196], size: 30, standing: true, start: 0.8 });
        glyph(d, vesselOf('bucket'), { at: [260, 196], size: 30, standing: true, start: 1 });
        label(d, [225, 222], cap(`${STORED_BUCKETS} buckets`, `${STORED_BUCKETS} बाल्टी`), { at: 1.2 });
      },
      ['bucket', 'water'],
    ),
    step(
      'why',
      cap('If water does not come all day, we keep some stored. Long ago, with no pipes or taps, people made vessels to hold it.', 'पानी हर समय न आए, तो हम कुछ जमा करके रखते हैं। बहुत पहले पाइप और नल नहीं थे, तो लोगों ने पानी रखने के बर्तन बनाए।'),
      d => {
        ground(d);
        glyph(d, vesselOf('clay'), { at: [90, 196], size: 40, standing: true });
        glyph(d, vesselOf('surahi'), { at: [200, 196], size: 40, standing: true, start: 0.5 });
        label(d, [90, 222], cap('Clay pot', 'मिट्टी का घड़ा'), { at: 0.3, size: 13 });
        label(d, [200, 222], cap('Clay surahi', 'मिट्टी की सुराही'), { at: 0.8, size: 13 });
      },
      ['water'],
      ask(
        cap(`How many buckets had Surya and Barkha stored?`, 'सूर्या और बरखा ने कितनी बाल्टी पानी जमा किया था?'),
        cap(`${STORED_BUCKETS}`, `${STORED_BUCKETS}`),
        [cap('5', '5'), cap('None', 'एक भी नहीं')],
        cap('They had stored two buckets, so they still had water.', 'उन्होंने दो बाल्टी पानी जमा किया था, इसलिए उनके पास पानी था।'),
        1,
      ),
    ),
  ],
};

const vessels: Lesson = {
  id: 'c3-evs-ch7-vessels',
  section: 'store',
  title: cap('Vessels for water', 'पानी के बर्तन'),
  steps: [
    step(
      'clay-metal',
      cap('We store water in vessels made of different materials: clay, copper, brass and steel.', 'हम अलग-अलग पदार्थों से बने बर्तनों में पानी रखते हैं: मिट्टी, ताँबा, पीतल और स्टील।'),
      d => {
        ground(d, 176);
        [0, 2, 3, 4].forEach((k, i) => {
          const v = VESSELS[k];
          if (v) vesselAt(d, v, 60 + i * 70, i * 0.4, i % 2 === 1);
        });
      },
      ['copper', 'steel'],
    ),
    step(
      'more',
      cap('We also use aluminium pots, glass bottles, plastic bottles and plastic buckets.', 'हम एल्यूमीनियम के बर्तन, काँच की बोतलें, प्लास्टिक की बोतलें और प्लास्टिक की बाल्टियाँ भी काम में लेते हैं।'),
      d => {
        ground(d, 176);
        [5, 6, 7, 8].forEach((k, i) => {
          const v = VESSELS[k];
          if (v) vesselAt(d, v, 60 + i * 70, i * 0.4, i % 2 === 1);
        });
      },
      ['glass', 'plastic', 'bottle', 'bucket'],
      ask(
        cap('What is a surahi made of?', 'सुराही किससे बनती है?'),
        cap('Clay', 'मिट्टी'),
        [cap('Glass', 'काँच'), cap('Plastic', 'प्लास्टिक')],
        cap('The surahi in the book is made of clay.', 'किताब में दिखाई सुराही मिट्टी की बनी है।'),
        0,
      ),
    ),
  ],
};

const reuse: Lesson = {
  id: 'c3-evs-ch7-reuse',
  section: 'care',
  title: cap('Used water', 'इस्तेमाल किया पानी'),
  steps: [
    step(
      'path',
      cap('Rain fills streams, rivers, ponds, lakes and wells. We bring water home, store it and use it.', 'बारिश से धाराएँ, नदियाँ, तालाब, झीलें और कुएँ भरते हैं। हम पानी घर लाते हैं, जमा करते हैं और उपयोग करते हैं।'),
      d => {
        cloud(d, [50, 60], 30);
        rainLines(d, 30, 70, 76, 120, { at: 0.2 });
        puddle(d, [130, 110], 30, 0.6);
        glyph(d, vesselOf('clay'), { at: [210, 130], size: 24, standing: true, start: 1 });
        thing(d, 'glass', { at: [280, 110], size: 18, start: 1.4 });
        [[78, 100], [166, 112], [236, 112]].forEach(([x = 0, y = 0], i) => {
          d.line([x, y], [x + 16, y], { stroke: 2, at: 0.5 + i * 0.4 });
          d.poly([[x + 16, y - 4], [x + 22, y], [x + 16, y + 4]], { stroke: 2, fill: 'ink', at: 0.5 + i * 0.4 });
        });
        label(d, [50, 160], cap('Rain', 'बारिश'), { at: 0.3, size: 13 });
        label(d, [130, 160], cap('Pond', 'तालाब'), { at: 0.7, size: 13 });
        label(d, [210, 160], cap('Store', 'जमा'), { at: 1.1, size: 13 });
        label(d, [280, 160], cap('Use', 'उपयोग'), { at: 1.5, size: 13 });
      },
      ['rain', 'pond', 'water'],
    ),
    step(
      'dirty',
      cap('We use water to clean things, and then it is dirty. Dirty water is not safe for drinking or cooking.', 'हम चीजें साफ करने में पानी लगाते हैं, फिर वह गंदा हो जाता है। गंदा पानी पीने या खाना पकाने लायक नहीं रहता।'),
      d => {
        ground(d);
        glyph(d, vesselOf('bucket'), { at: [110, 196], size: 34, standing: true });
        d.line([86, 172], [134, 172], { role: 'ink', stroke: 3, at: 0.4 });
        ([[96, 176], [118, 180], [106, 186]] as Pt[]).forEach(c => d.circle(c, 3, { fill: 'ink', stroke: 1, at: 0.5 }));
        label(d, [110, 222], cap('Used water', 'इस्तेमाल किया पानी'), { at: 0.6, size: 13 });
        thing(d, 'glass', { at: [240, 150], size: 22, start: 0.8 });
        d.line([214, 124], [266, 176], { role: 'accent', stroke: 4, at: 1.2 });
        d.line([266, 124], [214, 176], { role: 'accent', stroke: 4, at: 1.2 });
        label(d, [240, 222], cap('Not for drinking', 'पीने के लिए नहीं'), { at: 1.3, size: 13 });
      },
      ['drink', 'water'],
    ),
    step(
      'reuse',
      cap('We can reuse waste water to water plants or flush toilets. Use less soap. Let us waste less water.', 'इस्तेमाल किया पानी पौधों में या शौचालय में फिर से काम आ सकता है। साबुन कम डालो। पानी कम बर्बाद करो।'),
      d => {
        ground(d);
        glyph(d, vesselOf('bucket'), { at: [80, 196], size: 30, standing: true });
        d.path([[110, 160], [150, 150], [176, 168]], { role: 'primary', stroke: 3, dash: true, at: 0.5 });
        glyph(d, pottedPlant, { at: [200, 196], size: 32, standing: true, start: 0.6 });
        label(d, [80, 222], cap('Used water', 'इस्तेमाल किया पानी'), { at: 0.3, size: 12 });
        label(d, [200, 222], cap('Water plants', 'पौधों को पानी'), { at: 0.9, size: 12 });
        label(d, [282, 120], cap('Less soap', 'कम साबुन'), { at: 1.3, size: 12, role: 'accent' });
      },
      ['waste', 'soap', 'water'],
      ask(
        cap('What can we do with used water?', 'इस्तेमाल किए पानी से क्या कर सकते हैं?'),
        cap('Water plants', 'पौधों को पानी देना'),
        [cap('Drink it', 'उसे पीना'), cap('Cook with it', 'उससे खाना बनाना')],
        cap('Used water is dirty, but it can water plants or flush toilets.', 'इस्तेमाल किया पानी गंदा है, पर पौधों या शौचालय में काम आता है।'),
        0,
      ),
    ),
  ],
};

const everyDrop: Lesson = {
  id: 'c3-evs-ch7-every-drop',
  section: 'care',
  title: cap('Every drop counts', 'हर बूँद कीमती है'),
  steps: [
    step(
      'walk',
      cap('In some places it rains very little. There are no big water bodies. People walk a long way to get water.', 'कुछ जगहों पर बहुत कम बारिश होती है और बड़े जलाशय नहीं होते। लोग पानी के लिए बहुत दूर तक पैदल जाते हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 50], size: 24 });
        person(d, { at: [80, 196], look: 'woman', height: 90, pose: 'walk', move: { at: 0.3, dur: 2, translate: [120, 0] } });
        glyph(d, vesselOf('clay'), { at: [80, 82], size: 12, move: { at: 0.3, dur: 2, translate: [120, 0] } });
        d.line([60, 216], [280, 216], { stroke: 2, dash: true, at: 0.5 });
        label(d, [170, 234], cap('A long way', 'बहुत दूर'), { at: 0.8, size: 12 });
      },
      ['water', 'hot'],
    ),
    step(
      'share',
      cap('Offer clean water to anyone at your door. In hot summers, some people keep pots of water outside for all.', 'दरवाजे पर आए हर व्यक्ति को साफ पानी दो। गर्मियों में कुछ लोग घर के बाहर सबके लिए पानी के घड़े रखते हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [60, 196], size: 44 });
        glyph(d, vesselOf('clay'), { at: [130, 196], size: 20, standing: true, start: 0.4 });
        glyph(d, vesselOf('clay'), { at: [166, 196], size: 20, standing: true, start: 0.5 });
        d.rect([200, 176], [256, 196], { stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at: 0.8 });
        animal(d, 'dog', { at: [290, 196], scale: 0.5, start: 1, facing: 'left' });
        label(d, [148, 222], cap('For people', 'लोगों के लिए'), { at: 0.6, size: 12 });
        label(d, [244, 222], cap('For animals', 'जानवरों के लिए'), { at: 1.1, size: 12 });
      },
      ['share', 'thirsty', 'summer'],
      ask(
        cap('Why do people keep pots of water outside in summer?', 'गर्मियों में लोग बाहर पानी के घड़े क्यों रखते हैं?'),
        cap('So anyone thirsty can drink', 'ताकि प्यासा पानी पी सके'),
        [cap('To grow plants', 'पौधे उगाने के लिए'), cap('To wash clothes', 'कपड़े धोने के लिए')],
        cap('Anybody feeling thirsty can have water from these pots.', 'कोई भी प्यासा इन घड़ों से पानी पी सकता है।'),
        0,
      ),
    ),
  ],
};

const birdbathLesson: Lesson = {
  id: 'c3-evs-ch7-birdbath',
  section: 'birdbath',
  title: cap('Make a birdbath', 'बर्डबाथ बनाओ'),
  steps: [
    step(
      'container',
      cap(`A birdbath is a shallow plate of water. Birds drink and cool down. Take a wide container less than ${BIRDBATH_MAX_CM} cm deep.`, `बर्डबाथ पानी का कम गहरा बर्तन है। पक्षी पानी पीते हैं और ठंडक पाते हैं। ${BIRDBATH_MAX_CM} से.मी. से कम गहरा चौड़ा बर्तन लो।`),
      d => {
        ground(d);
        birdbath(d, 160);
        d.line([246, 170], [246, 196], { stroke: 2, role: 'accent', at: 0.6 });
        d.line([240, 170], [252, 170], { stroke: 2, role: 'accent', at: 0.6 });
        d.line([240, 196], [252, 196], { stroke: 2, role: 'accent', at: 0.6 });
        label(d, [280, 160], cap(`< ${BIRDBATH_MAX_CM} cm`, `< ${BIRDBATH_MAX_CM} से.मी.`), { at: 0.8, size: 13, role: 'accent' });
        label(d, [160, 222], cap('Shallow and wide', 'कम गहरा और चौड़ा'), { at: 0.4, size: 13 });
      },
      ['bowl', 'birds'],
    ),
    step(
      'stones',
      cap('Add a few stones so birds have a place to stand. Pebbles near the edge let insects reach the water as well.', 'कुछ पत्थर रखो ताकि पक्षी उन पर खड़े हो सकें। किनारे के पास कंकड़ हों तो कीट भी पानी तक पहुँच पाते हैं।'),
      d => {
        ground(d);
        birdbath(d, 160);
        ([[130, 168, 10], [180, 166, 12]] as [number, number, number][]).forEach(([x, y, r], i) => d.circle([x, y], r, { stroke: 2.5, fill: 'ink', fillOpacity: 0.25, at: 0.3 + i * 0.2 }));
        ([[96, 172], [104, 170], [216, 172], [224, 170]] as Pt[]).forEach((c, i) => d.circle(c, 4, { stroke: 1.5, fill: 'ink', fillOpacity: 0.25, at: 0.8 + i * 0.1 }));
        label(d, [155, 130], cap('Stones', 'कंकड़'), { at: 0.6, size: 13 });
        label(d, [260, 150], cap('Pebbles', 'छोटे कंकड़'), { at: 1.2, size: 13 });
      },
      ['stone', 'insect'],
    ),
    step(
      'water',
      cap('Fill it with clean water and set it in a yard, on a balcony or on the roof. Put in fresh water often.', 'इसमें साफ पानी भरो और आँगन, बालकनी या छत पर रख दो। पानी अक्सर बदलते रहो।'),
      d => {
        ground(d);
        birdbath(d, 160);
        d.line([100, 176], [220, 176], { role: 'primary', stroke: 4, at: 0.3 });
        animal(d, 'bird', { at: [130, 160], scale: 0.8, start: 0.6 });
        animal(d, 'bird', { at: [200, 160], scale: 0.8, start: 0.9, facing: 'left' });
        label(d, [160, 222], cap('Fresh water', 'साफ पानी'), { at: 0.4, size: 13 });
      },
      ['water', 'birds'],
    ),
    step(
      'clean',
      cap('Clean the birdbath twice a week with a scrubber. Keep that scrubber only for the garden.', 'बर्डबाथ को हफ्ते में दो बार स्क्रबर से साफ करो। वह स्क्रबर केवल बगीचे के लिए रखो।'),
      d => {
        ground(d);
        birdbath(d, 160);
        d.rect([120, 158], [160, 170], { stroke: 2.5, role: 'primary', fill: 'primary', fillOpacity: 0.4, at: 0.3, move: { at: 0.5, dur: 1.2, translate: [30, 0] } });
        label(d, [160, 60], cap('2 times a week', 'हफ्ते में 2 बार'), { at: 0.8, role: 'accent' });
        label(d, [160, 222], cap('Scrubber', 'स्क्रबर'), { at: 0.4, size: 13 });
      },
      ['birds', 'water'],
      ask(
        cap('How deep should a birdbath be?', 'बर्डबाथ कितना गहरा होना चाहिए?'),
        cap(`Less than ${BIRDBATH_MAX_CM} cm`, `${BIRDBATH_MAX_CM} से.मी. से कम`),
        [cap('1 metre', '1 मीटर'), cap('As deep as a bucket', 'बाल्टी जितना')],
        cap('A birdbath is shallow so birds can stand and drink safely.', 'बर्डबाथ कम गहरा होता है ताकि पक्षी खड़े होकर पानी पी सकें।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 7,
  topicId: 'class3.world.7',
  title: chapterTitle(3, 'evs', 7),
  sections: SECTIONS,
  lessons: [riddle, lookAtRain, whereRain, taps, wells, storing, vessels, reuse, everyDrop, birdbathLesson],
};
