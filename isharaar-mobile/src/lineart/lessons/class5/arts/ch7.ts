/**
 * Picture lessons for Class 5 Arts, chapter 7: Stitch it for a Story (इसे एक कहानी का रूप दें). Book: Bansuri,
 * eebu107.pdf / ehbu107.pdf. Lesson ids start with `c5-arts-ch7-`. Test: __tests__/lineart/class5/arts/chapter7.test.ts.
 *
 * Book order: what stitching is (joining with loops of thread, by hand or machine; sewing, mending, decorating), a story
 * stitches situations together, three unconnected pictures (vegetable market, breakfast at home, mother at her laptop)
 * reordered into Raju's story, the added pictures that bring 'flow', the embroidery storyboard (flowers = situations,
 * thread = flow), and Activity 7.1 Story Through Drawing (basic and advanced levels, storyboard vs comic).
 *
 * Never assumes the child can hear: Raju's mother 'called' the teacher becomes 'messaged' the teacher; groups 'narrate'
 * their story becomes 'tell it in signs, with feeling, action and expression'. The book's orange boxes for added
 * pictures are drawn as dashed frames marked 'Added', never by colour alone.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  bubble,
  cap,
  chit,
  clock,
  cloth,
  faceOn,
  label,
  laptop,
  needle,
  panel,
  scooter,
  stitches,
  tick,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** What stitching is used for (page 63). */
export const STITCH_USES = [cap('Sewing', 'सिलाई'), cap('Mending', 'मरम्मत'), cap('Decoration', 'सजावट')] as const;

/** The three unconnected pictures, in the book's first order (page 64). */
export const THREE_PICTURES = [cap('Vegetable market', 'सब्ज़ी बाज़ार'), cap('Breakfast at home', 'घर पर नाश्ता'), cap('Mother at her laptop', 'लैपटॉप पर माँ')] as const;

/** Raju's storyboard (page 65), in order; `added` marks the new pictures that bring flow. */
export const RAJU_STORYBOARD = [
  { scene: cap('Raju eats breakfast and sees the clock', 'राजू नाश्ता करते हुए घड़ी देखता है'), added: false },
  { scene: cap('Raju runs to the market', 'राजू बाज़ार की ओर दौड़ता है'), added: true },
  { scene: cap('He finds only 2 vegetables', 'उसे केवल 2 सब्ज़ियाँ मिलती हैं'), added: false },
  { scene: cap('He walks sadly to school', 'वह उदास होकर विद्यालय जाता है'), added: true },
  { scene: cap('Mother orders online', 'माँ ऑनलाइन ऑर्डर देती है'), added: false },
  { scene: cap('Vegetables reach school in time', 'सब्ज़ियाँ समय पर विद्यालय पहुँचती हैं'), added: true },
] as const;

/** Raju needed four vegetables for his health and nutrition project but found only two (page 64). */
export const VEGETABLES_NEEDED = 4;
export const VEGETABLES_FOUND = 2;

/** Where the chits in the advanced level can come from (page 66). */
export const CHIT_SOURCES = [cap('History', 'इतिहास'), cap('Everyday life', 'दैनिक जीवन'), cap('Imagination', 'कल्पना'), cap('Stories read before', 'पहले पढ़ी कहानियाँ')] as const;

const SECTIONS: Section[] = [
  { id: 'stitch', title: cap('Stitching a story', 'कहानी की सिलाई'), ref: '7' },
  { id: 'flow', title: cap('Flow and the storyboard', 'प्रवाह और कथापट्ट'), ref: '7' },
  { id: 'activity', title: cap('Story through drawing', 'चित्रांकन के माध्यम से कहानी'), ref: '7.1' },
];

/** A basket of vegetables on the ground at `foot`. */
function vegBasket(d: Draw, foot: Pt, s: number, at: number): void {
  thing(d, 'basket', { at: foot, size: s, start: at });
  thing(d, 'carrot', { at: [foot[0] - s * 0.3, foot[1] - s * 1.2], size: s * 0.45, start: at + 0.2 });
  d.circle([foot[0] + s * 0.4, foot[1] - s * 1.1], s * 0.3, { role: 'accent', stroke: 2, at: at + 0.3 });
}

/** A small picture for one of Raju's storyboard moments, drawn inside a frame from `a` to `b`. */
function rajuMoment(d: Draw, i: number, a: Pt, b: Pt, at: number): void {
  const cx = (a[0] + b[0]) / 2;
  const g = b[1] - 6;
  const h = (b[1] - a[1]) * 0.7;
  if (i === 0) {
    clock(d, [a[0] + 14, a[1] + 14], 9, 8, 30, { at });
    person(d, { at: [cx, g], pose: 'eat', look: 'boy', height: h, start: at + 0.2 });
  } else if (i === 1) {
    person(d, { at: [cx, g], pose: 'run', look: 'boy', height: h, start: at });
  } else if (i === 2) {
    thing(d, 'basket', { at: [cx - 14, g - h * 0.25], size: h * 0.2, start: at });
    thing(d, 'basket', { at: [cx + 14, g - h * 0.25], size: h * 0.2, start: at + 0.1 });
    label(d, [cx, a[1] + 18], '2/4', { at: at + 0.3, size: 12 });
  } else if (i === 3) {
    front(d, { at: [cx, g], pose: 'stand', look: 'boy', height: h, start: at });
    faceOn(d, [cx, g], h, 'sad', { at: at + 0.3 });
  } else if (i === 4) {
    laptop(d, [cx, g - 6], h * 0.25, { at });
    d.line([a[0] + 6, g - 6], [b[0] - 6, g - 6], { stroke: 2, at: at + 0.1 });
  } else {
    scooter(d, [cx, g], h * 0.5, { at });
  }
}

/** Raju's six-picture storyboard in two rows, the added pictures in dashed frames marked 'Added'. */
function rajuBoard(d: Draw, at: number, gap = 0.4): void {
  RAJU_STORYBOARD.forEach((m, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const a: Pt = [12 + col * 102, 12 + row * 112];
    const b: Pt = [a[0] + 92, a[1] + 80];
    const t = at + i * gap;
    if (m.added) d.rect(a, b, { stroke: 2.5, dash: true, at: t });
    else panel(d, a, b, null, { at: t });
    badge(d, [a[0] + 80, a[1] + 12], i + 1, { at: t + 0.1 });
    rajuMoment(d, i, a, b, t + 0.1);
    if (m.added) label(d, [a[0] + 46, b[1] + 16], cap('Added', 'जोड़ा गया'), { at: t + 0.2, size: 12 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Stitching a story

const stitching: Lesson = {
  id: 'c5-arts-ch7-stitching',
  section: 'stitch',
  title: cap('What is stitching?', 'सिलाई क्या है?'),
  steps: [
    step(
      'join',
      cap('Stitching joins things, mostly pieces of cloth, with stitches: small loops or turns of thread.', 'सिलाई चीज़ों को, ख़ासकर कपड़े के टुकड़ों को, टाँकों से जोड़ती है: धागे के छोटे फंदे या मोड़।'),
      d => {
        cloth(d, [30, 50], [160, 170], { at: 0 });
        cloth(d, [160, 50], [290, 170], { at: 0.3 });
        stitches(d, [[160, 56], [160, 164]], { at: 0.8 });
        needle(d, [176, 196], [206, 176], [[170, 190], [160, 170]], { at: 1.3 });
        label(d, [96, 200], cap('Two pieces', 'दो टुकड़े'), { at: 0.5, size: 13 });
        label(d, [250, 206], cap('Stitches', 'टाँके'), { at: 1.5, size: 13 });
      },
      ['cloth', 'thread', 'needle'],
    ),
    step(
      'uses',
      cap('We stitch by hand or with a machine. Stitching is used for sewing, for mending, and for decoration.', 'हम हाथ से या मशीन से सिलाई करते हैं। सिलाई कपड़े सिलने, मरम्मत करने और सजाने के काम आती है।'),
      d => {
        [10, 114, 218].forEach((x, i) => panel(d, [x, 30], [x + 92, 150], null, { at: i * 0.5 }));
        d.path([[30, 70], [56, 60], [80, 70], [82, 130], [28, 130], [30, 70]], { stroke: 2.5, at: 0.2 });
        stitches(d, [[56, 62], [56, 128]], { at: 0.4 });
        cloth(d, [128, 60], [194, 130], { at: 0.6 });
        stitches(d, [[150, 80], [170, 100], [152, 112]], { at: 0.8 });
        cloth(d, [232, 60], [298, 130], { at: 1.1 });
        thing(d, 'flower', { at: [265, 100], size: 18, start: 1.3 });
        STITCH_USES.forEach((u, i) => label(d, [56 + i * 104, 176], u, { at: 0.3 + i * 0.5, size: 14 }));
      },
      ['sew', 'machine', 'embroidery'],
    ),
    step(
      'story',
      cap('A needle joins points, and a tailor joins pieces of cloth. In the same way, you can join situations to make a story.', 'सुई बिंदुओं को जोड़ती है, और दर्ज़ी कपड़े के टुकड़ों को। इसी तरह तुम परिस्थितियों को जोड़कर कहानी बना सकते हो।'),
      d => {
        [20, 120, 220].forEach((x, i) => panel(d, [x, 60], [x + 80, 150], i + 1, { at: i * 0.4 }));
        front(d, { at: [60, 144], pose: 'wave', look: 'boy', height: 60, start: 0.2 });
        thing(d, 'house', { at: [160, 144], size: 30, start: 0.6 });
        thing(d, 'school', { at: [260, 144], size: 30, start: 1 });
        stitches(d, [[100, 105], [120, 105]], { at: 1.4 });
        stitches(d, [[200, 105], [220, 105]], { at: 1.6 });
        needle(d, [270, 40], [300, 30], [[250, 46], [230, 60]], { at: 1.8 });
        label(d, [160, 190], cap('Situations joined into a story', 'कहानी में जुड़ी परिस्थितियाँ'), { at: 2, size: 14 });
      },
      ['tailor', 'situation', 'join'],
      ask(
        cap('In this chapter, what do we stitch together?', 'इस अध्याय में हम क्या सिलते हैं?'),
        cap('Situations, to make a story', 'परिस्थितियाँ, कहानी बनाने को'),
        [cap('Only school uniforms', 'केवल विद्यालय की वर्दी'), cap('Pieces of paper', 'काग़ज़ के टुकड़े')],
        cap('Like a tailor joins cloth, we join situations so they become one story.', 'जैसे दर्ज़ी कपड़ा जोड़ता है, वैसे हम परिस्थितियाँ जोड़कर एक कहानी बनाते हैं।'),
        1,
      ),
    ),
  ],
};

const threePictures: Lesson = {
  id: 'c5-arts-ch7-three-pictures',
  section: 'stitch',
  title: cap('Three pictures, one story', 'तीन चित्र, एक कहानी'),
  steps: [
    step(
      'apart',
      cap('Here are three scenes: a vegetable market, breakfast at home, and a mother at her laptop. They seem to have nothing to do with each other.', 'ये तीन दृश्य हैं: सब्ज़ी बाज़ार, घर पर नाश्ता, और लैपटॉप पर माँ। ये आपस में बिल्कुल असंबद्ध लगते हैं।'),
      d => {
        [10, 114, 218].forEach((x, i) => panel(d, [x, 40], [x + 92, 150], null, { at: i * 0.5 }));
        vegBasket(d, [36, 124], 15, 0.2);
        vegBasket(d, [78, 124], 15, 0.3);
        clock(d, [130, 58], 10, 8, 30, { at: 0.6 });
        person(d, { at: [160, 144], pose: 'eat', look: 'boy', height: 80, start: 0.7 });
        d.line([226, 128], [304, 128], { stroke: 2, at: 1.1 });
        laptop(d, [256, 128], 14, { at: 1.2 });
        front(d, { at: [288, 144], pose: 'stand', look: 'woman', height: 80, start: 1.3 });
        THREE_PICTURES.forEach((t, i) => label(d, [56 + i * 104, 176 + (i % 2) * 22], t, { at: 0.3 + i * 0.5, size: 12 }));
      },
      ['market', 'breakfast', 'mother'],
    ),
    step(
      'reorder',
      cap('Change their order to make sense: breakfast first, then the market, then the mother. Joining them with ideas is creative stitching!', 'अर्थ लाने के लिए क्रम बदलो: पहले नाश्ता, फिर बाज़ार, फिर माँ। इन्हें विचारों से जोड़ना रचनात्मक सिलाई है!'),
      d => {
        [10, 114, 218].forEach((x, i) => panel(d, [x, 40], [x + 92, 150], i + 1, { at: i * 0.5 }));
        clock(d, [90, 58], 10, 8, 30, { at: 0.1 });
        person(d, { at: [56, 144], pose: 'eat', look: 'boy', height: 80, start: 0.2 });
        vegBasket(d, [140, 124], 15, 0.6);
        vegBasket(d, [182, 124], 15, 0.7);
        d.line([226, 128], [304, 128], { stroke: 2, at: 1.1 });
        laptop(d, [256, 128], 14, { at: 1.2 });
        front(d, { at: [288, 144], pose: 'stand', look: 'woman', height: 80, start: 1.3 });
        stitches(d, [[102, 95], [114, 95]], { at: 1.6 });
        stitches(d, [[206, 95], [218, 95]], { at: 1.7 });
        label(d, [160, 186], cap('Creative stitching', 'रचनात्मक सिलाई'), { at: 1.9, size: 15 });
      },
      ['order', 'join'],
      ask(
        cap('What is creative stitching?', 'रचनात्मक सिलाई क्या है?'),
        cap('Joining scenes into a story', 'दृश्यों को जोड़कर कहानी बनाना'),
        [cap('Sewing very fast', 'बहुत तेज़ सिलाई करना'), cap('Drawing one big picture', 'एक बड़ा चित्र बनाना')],
        cap('With some imagination, unconnected scenes can be joined into one story.', 'थोड़ी कल्पना से असंबद्ध दृश्य एक कहानी में जुड़ सकते हैं।'),
        2,
      ),
    ),
  ],
};

const raju: Lesson = {
  id: 'c5-arts-ch7-raju',
  section: 'stitch',
  title: cap('Raju’s busy morning', 'राजू की व्यस्त सुबह'),
  steps: [
    step(
      'breakfast',
      cap('At breakfast, Raju remembers he must take four vegetables to school for a health and nutrition project. The clock shows he is late!', 'नाश्ते के समय राजू को याद आता है कि स्वास्थ्य और पोषण की परियोजना के लिए चार सब्ज़ियाँ ले जानी हैं। घड़ी बताती है कि देर हो गई!'),
      d => {
        ground(d, 210);
        person(d, { at: [70, 210], pose: 'eat', look: 'boy', height: 130, start: 0 });
        clock(d, [40, 40], 22, 8, 40, { at: 0.4 });
        bubble(d, [220, 70], 150, 70, [110, 100], { thought: true, at: 0.8 });
        [0, 1, 2, 3].forEach(i => thing(d, 'carrot', { at: [172 + i * 32, 70], size: 12, start: 1 + i * 0.15 }));
        label(d, [220, 128], cap('4 vegetables', '4 सब्ज़ियाँ'), { at: 1.6, size: 14 });
      },
      ['breakfast', 'clock', 'late'],
    ),
    step(
      'market',
      cap('He eats fast and runs to the market. But he finds only two of the four vegetables.', 'वह जल्दी खाकर बाज़ार की ओर दौड़ता है। पर उसे चार में से केवल दो सब्ज़ियाँ मिलती हैं।'),
      d => {
        ground(d, 200);
        person(d, { at: [70, 200], pose: 'run', look: 'boy', height: 120, start: 0 });
        vegBasket(d, [190, 200], 24, 0.5);
        vegBasket(d, [250, 200], 24, 0.7);
        bubble(d, [220, 60], 90, 40, [210, 120], { at: 1.1 });
        label(d, [220, 66], cap('Only 2', 'केवल 2'), { at: 1.3, size: 16 });
      },
      ['run', 'market'],
    ),
    step(
      'mother',
      cap('Raju goes to school sadly with two vegetables. His mother messages the teacher, learns two more are needed, and orders them online.', 'राजू उदास होकर दो सब्ज़ियाँ लेकर विद्यालय जाता है। माँ शिक्षक को संदेश भेजकर जानती हैं कि दो और चाहिए, और ऑनलाइन मँगाती हैं।'),
      d => {
        ground(d, 200);
        front(d, { at: [60, 200], pose: 'stand', look: 'boy', height: 120, start: 0 });
        faceOn(d, [60, 200], 120, 'sad', { at: 0.3 });
        d.line([150, 30], [150, 200], { role: 'grid', stroke: 1.5, dash: true, at: 0.5 });
        d.line([170, 160], [250, 160], { stroke: 3, at: 0.7 });
        laptop(d, [204, 160], 16, { at: 0.8 });
        front(d, { at: [280, 200], pose: 'stand', look: 'woman', height: 130, start: 1 });
        bubble(d, [200, 46], 110, 40, [214, 110], { at: 1.4 });
        label(d, [200, 52], cap('Order: 2 more', 'ऑर्डर: 2 और'), { at: 1.6, size: 14 });
      },
      ['mother', 'teacher', 'online', 'order'],
    ),
    step(
      'delivered',
      cap('The vegetables are delivered straight to school, just in time. Raju finishes his project and does very well!', 'सब्ज़ियाँ सीधे विद्यालय पहुँच जाती हैं, ठीक समय पर। राजू अपनी परियोजना पूरी करता है और बहुत अच्छा करता है!'),
      d => {
        ground(d, 200);
        thing(d, 'school', { at: [270, 200], size: 42, start: 0 });
        scooter(d, [110, 200], 50, { at: 0.4 });
        front(d, { at: [182, 200], pose: 'armsUp', look: 'boy', height: 110, start: 1 });
        faceOn(d, [182, 200], 110, 'laugh', { at: 1.3 });
        tick(d, [182, 60], { at: 1.6 });
      },
      ['delivery', 'school', 'happy'],
      ask(
        cap('How many vegetables did Raju find at the market?', 'राजू को बाज़ार में कितनी सब्ज़ियाँ मिलीं?'),
        cap('Two', 'दो'),
        [cap('Four', 'चार'), cap('None', 'एक भी नहीं')],
        cap('He needed four but found only two, so his mother ordered two more.', 'उसे चार चाहिए थीं पर दो ही मिलीं, इसलिए माँ ने दो और मँगाईं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Flow and the storyboard

const flow: Lesson = {
  id: 'c5-arts-ch7-flow',
  section: 'flow',
  title: cap('Flow: no loose pieces', 'प्रवाह: कोई टुकड़ा अलग नहीं'),
  steps: [
    step(
      'added',
      cap('We added a few pictures between the main scenes: Raju running, Raju walking sadly, and the delivery. The dashed frames show them.', 'हमने मुख्य दृश्यों के बीच कुछ चित्र जोड़े: राजू का दौड़ना, उदास चलना, और सब्ज़ियाँ पहुँचना। बिंदुदार फ़्रेम उन्हें दिखाते हैं।'),
      d => rajuBoard(d, 0),
      ['picture', 'order'],
    ),
    step(
      'meaning',
      cap('These added parts bring flow. Flow means the situations carry on one into the next, so they do not look like loose pieces.', 'ये जोड़े गए भाग प्रवाह लाते हैं। प्रवाह का अर्थ है परिस्थितियाँ एक-दूसरे में आगे बढ़ती रहें, ताकि वे अलग टुकड़े न लगें।'),
      d => {
        rajuBoard(d, 0, 0);
        stitches(d, [[104, 52], [114, 52]], { at: 0.3 });
        stitches(d, [[206, 52], [216, 52]], { at: 0.5 });
        stitches(d, [[262, 92], [262, 116], [58, 116], [58, 124]], { at: 0.7 });
        stitches(d, [[104, 164], [114, 164]], { at: 0.9 });
        stitches(d, [[206, 164], [216, 164]], { at: 1.1 });
      },
      ['order', 'join'],
      ask(
        cap('What does flow in a story mean?', 'कहानी में प्रवाह का क्या अर्थ है?'),
        cap('Situations carry on smoothly', 'परिस्थितियाँ लगातार आगे बढ़ें'),
        [cap('The story is very short', 'कहानी बहुत छोटी हो'), cap('Every scene is the same', 'हर दृश्य एक जैसा हो')],
        cap('Flow joins the situations so the story does not feel broken.', 'प्रवाह परिस्थितियों को जोड़ता है ताकि कहानी टूटी न लगे।'),
        1,
      ),
    ),
  ],
};

const embroidery: Lesson = {
  id: 'c5-arts-ch7-embroidery',
  section: 'flow',
  title: cap('The embroidery storyboard', 'कढ़ाई कथापट्ट'),
  steps: [
    step(
      'flowers',
      cap('Think of each flower stitched on a cloth as one situation. The thread runs from flower to flower and keeps the flow.', 'कपड़े पर कढ़े हर फूल को एक परिस्थिति समझो। धागा एक फूल से दूसरे तक जाता है और प्रवाह बनाए रखता है।'),
      d => {
        cloth(d, [20, 30], [240, 200], { at: 0 });
        const fl: Pt[] = [[70, 80], [130, 150], [200, 90]];
        fl.forEach((p, i) => thing(d, 'flower', { at: p, size: 22, start: 0.3 + i * 0.4 }));
        stitches(d, [[78, 96], [100, 130], [122, 148]], { at: 1.5 });
        stitches(d, [[140, 148], [170, 120], [194, 104]], { at: 1.8 });
        needle(d, [214, 112], [236, 140], [[194, 104], [214, 112]], { at: 2.1 });
        label(d, [280, 80], cap('Situation', 'परिस्थिति'), { at: 1, size: 13 });
        arrow(d, [256, 86], [226, 90], { at: 1.1 });
        label(d, [280, 170], cap('Flow', 'प्रवाह'), { at: 2.2, size: 13 });
        arrow(d, [262, 166], [178, 124], { at: 2.3 });
      },
      ['embroidery', 'flower', 'thread'],
    ),
    step(
      'storyboard',
      cap('This is how a storyboard joins many pictures. You have learnt to stitch stories! Professionals and film makers use storyboards too.', 'कथापट्ट ऐसे ही कई चित्रों को जोड़ता है। तुमने कहानियाँ सिलना सीख लिया! पेशेवर लोग और फ़िल्म निर्माता भी कथापट्ट बनाते हैं।'),
      d => {
        [0, 1, 2, 3].forEach(i => panel(d, [14 + i * 76, 50], [80 + i * 76, 120], i + 1, { at: i * 0.3 }));
        [0, 1, 2].forEach(i => stitches(d, [[80 + i * 76, 85], [90 + i * 76, 85]], { at: 1.3 + i * 0.1 }));
        thing(d, 'flower', { at: [47, 92], size: 14, start: 0.2 });
        thing(d, 'flower', { at: [123, 92], size: 14, start: 0.5 });
        thing(d, 'flower', { at: [199, 92], size: 14, start: 0.8 });
        thing(d, 'flower', { at: [275, 92], size: 14, start: 1.1 });
        label(d, [160, 160], cap('A storyboard', 'एक कथापट्ट'), { at: 1.7, size: 16 });
      },
      ['storyboard', 'picture'],
      ask(
        cap('In the embroidery storyboard, what does the thread stand for?', 'कढ़ाई कथापट्ट में धागा किसका प्रतीक है?'),
        cap('The flow between situations', 'परिस्थितियों के बीच प्रवाह'),
        [cap('The end of the story', 'कहानी का अंत'), cap('The main character', 'मुख्य पात्र')],
        cap('Each flower is a situation; the thread that joins them is the flow.', 'हर फूल एक परिस्थिति है; उन्हें जोड़ने वाला धागा प्रवाह है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 7.1 Story Through Drawing

const storyDrawing: Lesson = {
  id: 'c5-arts-ch7-story-drawing',
  section: 'activity',
  title: cap('Activity: Story through drawing', 'गतिविधि: चित्रांकन से कहानी'),
  steps: [
    step(
      'basic',
      cap('Basic level: in your groups, make up situations and join them with flow. Tell the story in signs, with feeling, action and expression.', 'आधारभूत स्तर: अपने समूहों में परिस्थितियाँ सोचो और प्रवाह से जोड़ो। कहानी संकेतों में, भावना, कार्य और हाव-भाव के साथ बताओ।'),
      d => {
        ground(d, 200);
        front(d, { at: [80, 200], pose: 'armsOut', look: 'girl', height: 120, start: 0 });
        faceOn(d, [80, 200], 120, 'wonder', { at: 0.4 });
        [0, 1, 2].forEach(i => front(d, { at: [180 + i * 44, 200], pose: 'sitCrossed', look: i % 2 ? 'girl' : 'boy', height: 80, start: 0.6 + i * 0.2 }));
        bubble(d, [90, 40], 100, 30, [86, 66], { at: 1.3 });
        label(d, [90, 46], cap('And then…', 'और फिर…'), { at: 1.5, size: 14 });
      },
      ['group', 'situation', 'join'],
    ),
    step(
      'draw',
      cap('Make simple drawings for a storyboard. When the story feels good, give out roles and act it, like the role-play of Classes 3 and 4.', 'कथापट्ट के लिए सरल चित्र बनाओ। जब कहानी रोचक लगे, भूमिकाएँ बाँटो और उसका अभिनय करो, कक्षा 3 और 4 के रोल-प्ले जैसा।'),
      d => {
        [0, 1, 2].forEach(i => panel(d, [14 + i * 70, 30], [78 + i * 70, 90], i + 1, { at: i * 0.3 }));
        thing(d, 'pencil', { at: [250, 60], size: 24, start: 1 });
        arrow(d, [160, 104], [160, 132], { at: 1.3 });
        ground(d, 220);
        front(d, { at: [110, 220], pose: 'wave', look: 'boy', height: 80, start: 1.5 });
        front(d, { at: [160, 220], pose: 'armsUp', look: 'girl', height: 80, start: 1.6 });
        front(d, { at: [210, 220], pose: 'handsOnHips', look: 'boy', height: 80, start: 1.7 });
      },
      ['draw', 'storyboard', 'role'],
    ),
    step(
      'advanced',
      cap('Advanced level: pick chits from a bowl. Each holds a situation from history, daily life, imagination or a story. Join them, however odd!', 'विकसित स्तर: कटोरे से पर्चियाँ चुनो। हर एक पर इतिहास, दैनिक जीवन, कल्पना या किसी कहानी की परिस्थिति है। उन्हें जोड़ो, चाहे जितनी अनोखी हों!'),
      d => {
        thing(d, 'bowl', { at: [80, 120], size: 50, start: 0 });
        chit(d, [62, 96], { at: 0.4 });
        chit(d, [92, 92], { at: 0.5 });
        chit(d, [78, 80], { at: 0.6 });
        CHIT_SOURCES.forEach((c, i) => {
          chit(d, [180, 44 + i * 40], { at: 0.9 + i * 0.3 });
          label(d, [200, 50 + i * 40], c, { at: 1 + i * 0.3, size: 13, anchor: 'start' });
        });
      },
      ['bowl', 'history', 'group'],
      ask(
        cap('At the advanced level, what do the groups join?', 'विकसित स्तर पर समूह क्या जोड़ते हैं?'),
        cap('Situations picked from chits', 'पर्चियों से चुनी परिस्थितियाँ'),
        [cap('Only their own names', 'केवल अपने नाम'), cap('Pieces of real cloth', 'असली कपड़े के टुकड़े')],
        cap('Each group picks chits and finds a way to link them into one story.', 'हर समूह पर्चियाँ चुनकर उन्हें एक कहानी में जोड़ने का रास्ता ढूँढता है।'),
        1,
      ),
    ),
  ],
};

const storyboardComic: Lesson = {
  id: 'c5-arts-ch7-storyboard-comic',
  section: 'activity',
  title: cap('Storyboard or comic?', 'कथापट्ट या कॉमिक?'),
  steps: [
    step(
      'same',
      cap('A storyboard and a comic both tell a story in pictures, in boxes, in order.', 'कथापट्ट और कॉमिक दोनों चित्रों में, खानों में, क्रम से कहानी बताते हैं।'),
      d => {
        [0, 1, 2].forEach(i => panel(d, [14 + i * 50, 60], [58 + i * 50, 120], i + 1, { at: i * 0.2 }));
        [0, 1, 2].forEach(i => panel(d, [170 + i * 50, 60], [214 + i * 50, 120], i + 1, { at: 0.8 + i * 0.2 }));
        label(d, [88, 150], cap('Storyboard', 'कथापट्ट'), { at: 1.5, size: 14 });
        label(d, [242, 150], cap('Comic', 'कॉमिक'), { at: 1.6, size: 14 });
      },
      ['storyboard', 'picture'],
    ),
    step(
      'different',
      cap('But a storyboard is a quick plan for acting or filming, with rough sketches and notes. A comic is a finished story to read.', 'पर कथापट्ट अभिनय या फ़िल्म की एक जल्दी बनी योजना है, कच्चे चित्रों और टिप्पणियों के साथ। कॉमिक पढ़ने के लिए पूरी बनी कहानी है।'),
      d => {
        panel(d, [20, 40], [140, 140], null, { at: 0 });
        front(d, { at: [60, 130], pose: 'wave', look: 'boy', height: 70, start: 0.2 });
        arrow(d, [90, 100], [130, 100], { at: 0.5 });
        d.line([20, 160], [130, 160], { role: 'grid', stroke: 2, at: 0.6 });
        d.line([20, 172], [110, 172], { role: 'grid', stroke: 2, at: 0.6 });
        label(d, [80, 200], cap('Plan to act', 'अभिनय की योजना'), { at: 0.8, size: 13 });
        panel(d, [180, 40], [300, 140], null, { at: 1 });
        front(d, { at: [210, 130], pose: 'wave', look: 'boy', height: 70, start: 1.2 });
        faceOn(d, [210, 130], 70, 'smile', { at: 1.4 });
        bubble(d, [262, 66], 60, 28, [222, 80], { at: 1.5 });
        label(d, [262, 72], cap('Hi!', 'नमस्ते!'), { at: 1.6, size: 13 });
        label(d, [240, 200], cap('Story to read', 'पढ़ने की कहानी'), { at: 1.8, size: 13 });
      },
      ['storyboard', 'draw'],
      ask(
        cap('What is a storyboard mainly for?', 'कथापट्ट मुख्य रूप से किसलिए है?'),
        cap('Planning a play or film', 'नाटक या फ़िल्म की योजना'),
        [cap('Selling in a shop', 'दुकान में बेचने को'), cap('Keeping in a museum', 'संग्रहालय में रखने को')],
        cap('Film makers and actors use storyboards to plan each scene before they act.', 'फ़िल्म निर्माता और कलाकार अभिनय से पहले हर दृश्य की योजना कथापट्ट से बनाते हैं।'),
        2,
      ),
    ),
    step(
      'think',
      cap('Think back: what was the hardest part? Which visual arts lessons from Classes 3 and 4 helped you draw your storyboard?', 'सोचो: सबसे कठिन क्या था? कक्षा 3 और 4 के दृश्य कला के कौन-से पाठों ने कथापट्ट बनाने में मदद की?'),
      d => {
        ground(d, 210);
        front(d, { at: [90, 210], pose: 'stand', look: 'girl', height: 130, start: 0 });
        bubble(d, [220, 80], 140, 80, [120, 90], { thought: true, at: 0.5 });
        [0, 1, 2].forEach(i => panel(d, [166 + i * 38, 56], [196 + i * 38, 100], null, { at: 0.9 + i * 0.2 }));
        label(d, [220, 140], '?', { at: 1.6, size: 18 });
      },
      ['draw', 'picture'],
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 7,
  topicId: 'class5.arts.7',
  title: chapterTitle(5, 'arts', 7),
  sections: SECTIONS,
  lessons: [stitching, threePictures, raju, flow, embroidery, storyDrawing, storyboardComic],
};

/** The book's two words for the idea of this chapter, used by the games. */
export const FLOW: Bi = cap('Flow', 'प्रवाह');
export const STORYBOARD: Bi = cap('Storyboard', 'कथापट्ट');
