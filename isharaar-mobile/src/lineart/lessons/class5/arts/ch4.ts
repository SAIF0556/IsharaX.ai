/**
 * Picture lessons for Class 5 Arts, chapter 4: Imaginary Beings (काल्पनिक जीव). Book: Bansuri, eebu104.pdf / ehbu104.pdf.
 * Lesson ids start with `c5-arts-ch4-`. Test: __tests__/lineart/class5/arts/chapter4.test.ts.
 *
 * Book order: imagination and inventions (the dream of flying led to the aeroplane), imaginary beings in Indian art,
 * Activity 4.1 the nine parts of Navagunjara, Activity 4.2 My Ideal Being (a table of qualities and body parts),
 * Activity 4.3 Creating My Imaginary Being (combine parts, dress it, name it), Activity 4.4 The World of My Imaginary
 * Being (friends' questions, its habitat, in action, with shadows). Friends' questions are shown as written cards.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, thing } from '@/lineart/gen/figures';
import {
  aeroplane,
  arrow,
  ask,
  box,
  cap,
  earthworm,
  label,
  navagunjara,
  navagunjaraAt,
  rootLion,
  spiderWeb,
  type NavagunjaraPart,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Navagunjara (page 34): the part and the being it comes from, in the book's numbering. */
export const NAVAGUNJARA = [
  { part: 'crown', name: cap('Crown', 'मुकुट'), being: cap('Rooster', 'मुर्गा') },
  { part: 'beak', name: cap('Beak', 'चोंच'), being: cap('Parrot', 'तोता') },
  { part: 'neck', name: cap('Neck', 'गर्दन'), being: cap('Peacock', 'मोर') },
  { part: 'hump', name: cap('Hump', 'कूबड़'), being: cap('Bull', 'बैल') },
  { part: 'belly', name: cap('Belly', 'पेट'), being: cap('Lion', 'सिंह') },
  { part: 'frontLeg', name: cap('Front leg', 'अगला पैर'), being: cap('Elephant', 'हाथी') },
  { part: 'leftHind', name: cap('Left back leg', 'पिछला बायाँ पैर'), being: cap('Tiger', 'बाघ') },
  { part: 'rightHind', name: cap('Right back leg', 'पिछला दायाँ पैर'), being: cap('Deer or horse', 'हिरण या घोड़ा') },
  { part: 'tail', name: cap('Tail', 'पूँछ'), being: cap('Snake', 'साँप') },
] as const satisfies ReadonlyArray<{ part: NavagunjaraPart; name: Bi; being: Bi }>;

/** Navagunjara stands on three legs and has one human hand holding a flower (page 33). */
export const NAVAGUNJARA_LEGS = 3;

/** Dreams of doing what animals do, and the inventions they led to (page 33; only the aeroplane is the book's answer). */
export const INVENTIONS = [
  { like: cap('Fly like a bird', 'पक्षी की तरह उड़ना'), made: cap('Aeroplane', 'हवाई जहाज़') },
  { like: cap('Swim like a fish', 'मछली की तरह तैरना'), made: cap('Submarine', 'पनडुब्बी') },
  { like: cap('Weave like a spider', 'मकड़ी की तरह बुनना'), made: cap('Fishing net', 'मछली का जाल') },
  { like: cap('Dig like an earthworm', 'केंचुए की तरह खोदना'), made: cap('Tunnel machine', 'सुरंग मशीन') },
] as const;

/** The columns and rows of the ideal-being table (page 35). */
export const IDEAL_COLUMNS = [cap('Person', 'व्यक्ति'), cap('Animal', 'पशु'), cap('Plant', 'पौधा'), cap('Object', 'वस्तु')] as const;
export const IDEAL_ROWS = [cap('Qualities', 'विशेषताएँ'), cap('Upper body', 'ऊपरी शरीर'), cap('Middle body', 'मध्य शरीर'), cap('Lower body', 'निचला शरीर')] as const;

/** The questions friends ask about your imaginary being (page 38). */
export const BEING_QUESTIONS = [
  cap('What does it like to eat?', 'इसे खाने में क्या पसंद है?'),
  cap('Does it sleep?', 'क्या यह सोता है?'),
  cap('Where is its heart?', 'इसका हृदय कहाँ है?'),
  cap('Where does it live?', 'यह कहाँ रहता है?'),
  cap('How does it move?', 'यह कैसे चलता है?'),
  cap('What is its shadow like?', 'इसकी परछाईं कैसी है?'),
] as const;

const SECTIONS: Section[] = [
  { id: 'imagine', title: cap('The power to imagine', 'कल्पना की शक्ति'), ref: '4' },
  { id: 'nava', title: cap('Navagunjara', 'नवगुंजर'), ref: '4.1' },
  { id: 'ideal', title: cap('My ideal being', 'मेरा आदर्श जीव'), ref: '4.2' },
  { id: 'create', title: cap('Creating my imaginary being', 'काल्पनिक जीव का निर्माण'), ref: '4.3' },
  { id: 'world', title: cap('The world of my being', 'मेरे काल्पनिक जीव का संसार'), ref: '4.4' },
];

/** The Navagunjara drawing used by every step of the Navagunjara lessons: centre and size. */
const NC: Pt = [130, 140];
const NS = 46;

/** The being that gives one part of Navagunjara. */
const beingOf = (part: NavagunjaraPart): Bi => NAVAGUNJARA.find(n => n.part === part)?.being ?? cap('', '');

/** A label at `from` with an arrow to one part of the Navagunjara drawing; `gap` is half the label's width. */
function point(d: Draw, part: NavagunjaraPart | 'hand', from: Pt, text: Bi, at: number, gap = 30): void {
  const to = navagunjaraAt(part, NC, NS);
  label(d, from, text, { at, size: 13 });
  const dir = to[0] > from[0] ? 1 : -1;
  arrow(d, [from[0] + dir * gap, from[1] - 4], [to[0] - dir * 5, to[1]], { at: at + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// The power to imagine (chapter opening)

const imagine: Lesson = {
  id: 'c5-arts-ch4-imagine',
  section: 'imagine',
  title: cap('Dreams become inventions', 'सपने बने आविष्कार'),
  steps: [
    step(
      'power',
      cap('Imagination lets us picture things nobody has made yet. With hard work, many such ideas have come true.', 'कल्पना से हम वे चीज़ें देख पाते हैं जो अभी बनी ही नहीं। मेहनत से ऐसे कई विचार सच हुए हैं।'),
      d => {
        front(d, { at: [80, 210], pose: 'stand', look: 'girl', height: 110, start: 0.2 });
        [[110, 92, 4], [128, 76, 6], [150, 58, 9]].forEach(([x, y, r], i) => d.circle([x ?? 0, y ?? 0], r ?? 4, { stroke: 2, at: 0.6 + i * 0.2 }));
        box(d, [160, 14], [300, 96], { at: 1.2 });
        glyph(d, aeroplane, { at: [230, 56], size: 30, start: 1.5 });
      },
      ['dream', 'power'],
    ),
    step(
      'fly',
      cap('People watched birds and dreamed of flying. That dream led to the aeroplane.', 'लोगों ने पक्षियों को देखकर उड़ने का सपना देखा। उसी सपने से हवाई जहाज़ बना।'),
      d => {
        animal(d, 'bird', { at: [70, 110], scale: 1.4, start: 0.2 });
        arrow(d, [120, 110], [180, 110], { at: 1 });
        glyph(d, aeroplane, { at: [250, 110], size: 46, start: 1.3 });
        label(d, [70, 190], INVENTIONS[0].like, { at: 0.6, size: 13 });
        label(d, [250, 190], INVENTIONS[0].made, { at: 1.8, size: 13 });
      },
      ['aeroplane', 'dream'],
    ),
    step(
      'more',
      cap('What could help us swim like fish, weave like spiders or dig like earthworms? Think of inventions.', 'कौन-सी चीज़ें हमें मछली की तरह तैरने, मकड़ी की तरह बुनने या केंचुए की तरह खोदने में मदद करती हैं?'),
      d => {
        animal(d, 'fish', { at: [60, 70], scale: 0.9, start: 0.2 });
        spiderWeb(d, [160, 70], 34, { at: 0.6 });
        d.line([20, 170], [300, 170], { role: 'grid', stroke: 1.5, at: 1 });
        earthworm(d, [260, 196], 30, { at: 1.2 });
        label(d, [60, 130], cap('Swim', 'तैरना'), { at: 0.4, size: 13 });
        label(d, [160, 130], cap('Weave', 'बुनना'), { at: 0.9, size: 13 });
        label(d, [260, 150], cap('Dig', 'खोदना'), { at: 1.4, size: 13 });
      },
      ['swim', 'weave', 'fish', 'spider'],
      ask(
        cap('Which dream led to the aeroplane?', 'किस सपने से हवाई जहाज़ बना?'),
        cap('Flying like a bird', 'पक्षी की तरह उड़ना'),
        [cap('Swimming like a fish', 'मछली की तरह तैरना'), cap('Digging like a worm', 'केंचुए की तरह खोदना')],
        cap('People wished to fly like birds. Their hard work turned that wish into the aeroplane.', 'लोग पक्षियों की तरह उड़ना चाहते थे। उनकी मेहनत ने यह इच्छा हवाई जहाज़ में बदल दी।'),
        0,
      ),
    ),
    step(
      'indian',
      cap('An artist can draw anything they dream of. Indian art has beings made from parts of many animals, each with stories.', 'कलाकार जो सपना देखे वह बना सकता है। भारतीय कला में कई जीवों के अंगों से बने प्राणी हैं, जिनकी कहानियाँ हैं।'),
      d => {
        navagunjara(d, [150, 140], 50, { at: 0.2, every: 0.15 });
        label(d, [160, 226], cap('Many beings in one', 'एक में कई जीव'), { at: 2, size: 14 });
      },
      ['dream', 'person'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Navagunjara (Activity 4.1)

const navaHead: Lesson = {
  id: 'c5-arts-ch4-navagunjara',
  section: 'nava',
  title: cap('Navagunjara: nine beings in one', 'नवगुंजर: एक में नौ जीव'),
  steps: [
    step(
      'whole',
      cap('Meet Navagunjara. It has parts of nine different beings. It stands on three legs and one human hand holds a flower.', 'यह नवगुंजर है। इसमें नौ अलग जीवों के अंग हैं। यह तीन पैरों पर खड़ा है और एक मानव हाथ में फूल है।'),
      d => {
        ground(d, NC[1] + 58 * (NS / 50));
        navagunjara(d, NC, NS, { at: 0.2, every: 0.2 });
        point(d, 'hand', [272, 150], cap('Human hand', 'मानव हाथ'), 2.2, 40);
      },
      ['flower', 'body'],
    ),
    step(
      'head',
      cap('Look at the top. It has the crown of a rooster, the beak of a parrot and the neck of a peacock.', 'ऊपर देखो। इसका मुकुट मुर्गे का, चोंच तोते की और गर्दन मोर की है।'),
      d => {
        navagunjara(d, NC, NS, { at: 0, every: 0.02 });
        point(d, 'crown', [272, 26], beingOf('crown'), 0.6);
        point(d, 'beak', [280, 70], beingOf('beak'), 1.2);
        point(d, 'neck', [96, 34], beingOf('neck'), 1.8);
      },
      ['crown', 'parrot', 'peacock', 'neck'],
    ),
    step(
      'body',
      cap('In the middle, it has the hump of a bull and the belly of a lion. Its tail is a snake.', 'बीच में इसका कूबड़ बैल का और पेट सिंह का है। इसकी पूँछ एक साँप है।'),
      d => {
        navagunjara(d, NC, NS, { at: 0, every: 0.02 });
        const hump = navagunjaraAt('hump', NC, NS);
        const belly = navagunjaraAt('belly', NC, NS);
        label(d, [hump[0] - 8, hump[1] - 14], beingOf('hump'), { at: 0.6, size: 13 });
        label(d, [belly[0], belly[1] + 2], beingOf('belly'), { at: 1.2, size: 13 });
        label(d, [36, 124], beingOf('tail'), { at: 1.8, size: 13 });
      },
      ['bull', 'lion', 'snake'],
      ask(
        cap('Which being gives Navagunjara its tail?', 'नवगुंजर की पूँछ किस जीव की है?'),
        cap('A snake', 'साँप'),
        [cap('A peacock', 'मोर'), cap('A bull', 'बैल')],
        cap('The tail is in the shape of a snake. The peacock gives the neck and the bull the hump.', 'पूँछ साँप के आकार की है। मोर से गर्दन और बैल से कूबड़ मिला है।'),
        0,
      ),
    ),
  ],
};

const navaLegs: Lesson = {
  id: 'c5-arts-ch4-navagunjara-legs',
  section: 'nava',
  title: cap('Navagunjara’s legs and hand', 'नवगुंजर के पैर और हाथ'),
  steps: [
    step(
      'legs',
      cap('It stands on three legs: the front leg of an elephant, the left back leg of a tiger and the right back leg of a deer.', 'यह तीन पैरों पर खड़ा है: अगला पैर हाथी का, पिछला बायाँ बाघ का और पिछला दायाँ हिरण का।'),
      d => {
        navagunjara(d, NC, NS, { at: 0, every: 0.02 });
        const legs: Array<[NavagunjaraPart, number, Bi]> = [
          ['frontLeg', 34, beingOf('frontLeg')],
          ['leftHind', -30, beingOf('leftHind')],
          ['rightHind', 14, cap('Deer', 'हिरण')],
        ];
        legs.forEach(([part, dx, text], i) => {
          const p = navagunjaraAt(part, NC, NS);
          label(d, [p[0] + dx, p[1] + 42 + (i === 2 ? 14 : 0)], text, { at: 0.6 + i * 0.6, size: 13 });
        });
      },
      ['elephant', 'deer'],
    ),
    step(
      'hand',
      cap('Instead of a fourth leg, it lifts a human hand that holds a flower. Ask an adult to tell you its story.', 'चौथे पैर की जगह यह एक मानव हाथ उठाता है जिसमें फूल है। किसी बड़े से इसकी कहानी पूछो।'),
      d => {
        navagunjara(d, NC, NS, { at: 0, every: 0.02 });
        point(d, 'hand', [262, 160], cap('Hand with a flower', 'फूल वाला हाथ'), 0.6, 56);
        [0, 1, 2].forEach(i => {
          const p = navagunjaraAt((['frontLeg', 'leftHind', 'rightHind'] as const)[i] ?? 'frontLeg', NC, NS);
          label(d, [p[0], p[1] + 40], String(i + 1), { at: 1.2 + i * 0.3, size: 16 });
        });
      },
      ['flower', 'person'],
      ask(
        cap('On how many legs does Navagunjara stand?', 'नवगुंजर कितने पैरों पर खड़ा है?'),
        cap('Three', 'तीन'),
        [cap('Four', 'चार'), cap('Two', 'दो')],
        cap('It stands on three animal legs. The fourth limb is a human hand holding a flower.', 'यह जानवरों के तीन पैरों पर खड़ा है। चौथा अंग फूल पकड़े मानव हाथ है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// My ideal being (Activity 4.2)

const idealBeing: Lesson = {
  id: 'c5-arts-ch4-ideal-being',
  section: 'ideal',
  title: cap('My ideal being', 'मेरा आदर्श जीव'),
  steps: [
    step(
      'choose',
      cap('Think of a person, an animal and a plant whose qualities you like most. A kind teacher? A fast horse? A shady tree?', 'ऐसे व्यक्ति, पशु और पौधे के बारे में सोचो जिनके गुण तुम्हें सबसे अच्छे लगते हैं। दयालु शिक्षक? तेज़ घोड़ा? छायादार पेड़?'),
      d => {
        ground(d, 190);
        front(d, { at: [60, 190], pose: 'wave', look: 'woman', height: 110, start: 0.2 });
        animal(d, 'horse', { at: [160, 190], scale: 0.8, start: 0.6 });
        thing(d, 'tree', { at: [274, 190], size: 40, start: 1 });
        label(d, [60, 220], cap('Kind', 'दयालु'), { at: 0.5, size: 13 });
        label(d, [170, 220], cap('Fast', 'तेज़'), { at: 0.9, size: 13 });
        label(d, [270, 220], cap('Gives shade', 'छाया देता है'), { at: 1.3, size: 13 });
      },
      ['person', 'quality', 'horse', 'tree'],
    ),
    step(
      'table',
      cap('Make a table. For each one, write its qualities, then draw its upper, middle and lower body.', 'एक तालिका बनाओ। हर एक के गुण लिखो, फिर उसका ऊपरी, मध्य और निचला शरीर बनाओ।'),
      d => {
        const x0 = 84;
        const w = 58;
        const y0 = 30;
        const h = 44;
        IDEAL_COLUMNS.forEach((c, i) => label(d, [x0 + w * i + w / 2, y0 - 8], c, { at: 0.2 + i * 0.1, size: 12 }));
        IDEAL_ROWS.forEach((r, j) => label(d, [x0 - 4, y0 + h * j + h / 2 + 4], r, { at: 0.6 + j * 0.1, size: 12, anchor: 'end' }));
        for (let i = 0; i <= 4; i++) d.line([x0 + w * i, y0], [x0 + w * i, y0 + h * 4], { stroke: 1.5, at: 0.1 });
        for (let j = 0; j <= 4; j++) d.line([x0, y0 + h * j], [x0 + w * 4, y0 + h * j], { stroke: 1.5, at: 0.1 });
        d.circle([x0 + w / 2, y0 + h * 1.5], 10, { stroke: 2, at: 1.2 });
        d.line([x0 + w / 2, y0 + h * 2 + 6], [x0 + w / 2, y0 + h * 3 - 6], { stroke: 2.5, at: 1.4 });
        d.path([[x0 + w / 2 - 10, y0 + h * 4 - 6], [x0 + w / 2, y0 + h * 3 + 6], [x0 + w / 2 + 10, y0 + h * 4 - 6]], { stroke: 2.5, at: 1.6 });
        d.circle([x0 + w * 2.5, y0 + h * 1.5], 14, { role: 'primary', stroke: 2, at: 1.8 });
        d.line([x0 + w * 2.5, y0 + h * 2 + 6], [x0 + w * 2.5, y0 + h * 3 - 6], { stroke: 3, at: 2 });
        d.path([[x0 + w * 2.5 - 14, y0 + h * 4 - 6], [x0 + w * 2.5, y0 + h * 3 + 6], [x0 + w * 2.5 + 14, y0 + h * 4 - 6]], { role: 'primary', stroke: 2, at: 2.2 });
      },
      ['quality', 'body', 'head'],
    ),
    step(
      'combine',
      cap('Close your eyes. Join their best qualities into one being. It may not exist, but art can bring it to life.', 'आँखें बंद करो। उनके सबसे अच्छे गुण एक जीव में जोड़ो। वह असल में न हो, पर कला उसे जीवित कर सकती है।'),
      d => {
        label(d, [60, 60], cap('Kind', 'दयालु'), { at: 0.2, size: 14 });
        label(d, [60, 120], cap('Fast', 'तेज़'), { at: 0.4, size: 14 });
        label(d, [60, 180], cap('Gives shade', 'छाया देता है'), { at: 0.6, size: 14 });
        [60, 120, 180].forEach((y, i) => arrow(d, [104, y - 4], [176, 120], { at: 0.8 + i * 0.1 }));
        rootLion(d, [240, 214], 180, { at: 1.2 });
      },
      ['ideal', 'quality'],
      ask(
        cap('What does an ideal being join together?', 'आदर्श जीव में क्या जुड़ता है?'),
        cap('The qualities you like most', 'तुम्हें सबसे अच्छे लगने वाले गुण'),
        [cap('Only one animal', 'केवल एक जानवर'), cap('Things you dislike', 'नापसंद चीज़ें')],
        cap('You join the best qualities of a person, an animal and a plant into one being.', 'तुम व्यक्ति, पशु और पौधे के सबसे अच्छे गुण एक जीव में जोड़ते हो।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Creating my imaginary being (Activity 4.3)

const myBeing: Lesson = {
  id: 'c5-arts-ch4-my-being',
  section: 'create',
  title: cap('Create your imaginary being', 'अपना काल्पनिक जीव बनाओ'),
  steps: [
    step(
      'mix',
      cap('Mix the parts. Try an animal’s head, a person’s body, and roots of a plant for feet.', 'अंगों को मिलाओ। जानवर का सिर, व्यक्ति का शरीर और पैरों की जगह पौधे की जड़ें आज़माओ।'),
      d => {
        label(d, [60, 50], cap('Animal head', 'पशु का सिर'), { at: 0.2, size: 13 });
        label(d, [60, 120], cap('Person body', 'व्यक्ति का शरीर'), { at: 0.4, size: 13 });
        label(d, [60, 190], cap('Plant roots', 'पौधे की जड़ें'), { at: 0.6, size: 13 });
        rootLion(d, [210, 214], 190, { at: 0.8 });
        arrow(d, [114, 46], [176, 46], { at: 1.6 });
        arrow(d, [124, 116], [176, 116], { at: 1.7 });
        arrow(d, [114, 186], [176, 200], { at: 1.8 });
      },
      ['head', 'body', 'lion'],
    ),
    step(
      'many',
      cap('Try other mixes too. Your being can have two heads, many legs, or wheels for feet.', 'दूसरे मेल भी आज़माओ। तुम्हारे जीव के दो सिर, कई पैर या पैरों की जगह पहिए हो सकते हैं।'),
      d => {
        d.poly([[40, 120], [130, 120], [130, 160], [40, 160]], { stroke: 2.5, at: 0.2 });
        d.circle([60, 96], 14, { stroke: 2.5, at: 0.4 });
        d.circle([110, 96], 14, { stroke: 2.5, at: 0.5 });
        [46, 62, 78, 94, 110, 126].forEach((x, i) => d.line([x, 160], [x - 4, 196], { stroke: 2.5, at: 0.7 + i * 0.05 }));
        label(d, [85, 224], cap('Two heads, six legs', 'दो सिर, छह पैर'), { at: 1.1, size: 13 });
        d.poly([[190, 100], [270, 100], [270, 160], [190, 160]], { stroke: 2.5, at: 1.3 });
        d.circle([230, 76], 18, { stroke: 2.5, at: 1.5 });
        d.circle([205, 180], 16, { stroke: 2.5, at: 1.7 });
        d.circle([255, 180], 16, { stroke: 2.5, at: 1.8 });
        label(d, [230, 224], cap('Wheels for feet', 'पैरों की जगह पहिए'), { at: 2, size: 13 });
      },
      ['head', 'body'],
    ),
    step(
      'dress',
      cap('Add clothes, ornaments and things it carries. Colour it in an interesting way.', 'कपड़े, गहने और उसके साथ की चीज़ें जोड़ो। उसमें रोचक ढंग से रंग भरो।'),
      d => {
        rootLion(d, [160, 214], 190, { at: 0 });
        const s = 190 / 160;
        d.poly([[160 - 16 * s, 214 - 98 * s], [160 + 16 * s, 214 - 98 * s], [160 + 12 * s, 214 - 70 * s], [160 - 12 * s, 214 - 70 * s]], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.25, at: 0.8 });
        [-8, 0, 8].forEach((dx, i) => d.circle([160 + dx * s, 214 - 106 * s], 2.5, { role: 'accent', stroke: 2, at: 1 + i * 0.1 }));
        thing(d, 'bag', { at: [214, 140], size: 16, start: 1.4 });
        label(d, [270, 60], cap('Necklace', 'हार'), { at: 1.2, size: 13 });
        label(d, [60, 120], cap('Clothes', 'कपड़े'), { at: 1, size: 13 });
      },
      ['body', 'name'],
    ),
    step(
      'name',
      cap('Give it a name that tells what it is like, and write the name in a creative way.', 'इसे ऐसा नाम दो जो बताए कि यह कैसा है, और नाम को रचनात्मक ढंग से लिखो।'),
      d => {
        rootLion(d, [90, 214], 170, { at: 0 });
        box(d, [170, 70], [300, 140], { at: 0.6 });
        label(d, [235, 112], cap('Root-Lion', 'जड़-सिंह'), { at: 1, size: 22 });
        d.path([[180, 124], [200, 130], [220, 124], [240, 130], [260, 124], [280, 130], [290, 124]], { role: 'primary', stroke: 2, at: 1.4 });
      },
      ['name', 'lion'],
      ask(
        cap('What makes a good name for your being?', 'तुम्हारे जीव का अच्छा नाम कैसा हो?'),
        cap('One that tells what it is like', 'जो बताए कि वह कैसा है'),
        [cap('Any random number', 'कोई भी संख्या'), cap('The name of your school', 'तुम्हारे विद्यालय का नाम')],
        cap('A describing name, like Root-Lion, helps others picture your being.', 'जड़-सिंह जैसा वर्णन वाला नाम दूसरों को तुम्हारे जीव की कल्पना करने में मदद करता है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The world of my imaginary being (Activity 4.4)

const beingWorld: Lesson = {
  id: 'c5-arts-ch4-being-world',
  section: 'world',
  title: cap('A world for your being', 'तुम्हारे जीव का संसार'),
  steps: [
    step(
      'ours',
      cap('Our world has air, sun, water, rivers, earth and trees. We build houses, roads and tools to live well.', 'हमारे संसार में हवा, सूरज, पानी, नदियाँ, धरती और पेड़ हैं। अच्छे जीवन के लिए हम घर, सड़कें और औज़ार बनाते हैं।'),
      d => {
        ground(d, 170);
        thing(d, 'sun', { at: [40, 36], size: 20, start: 0.2 });
        thing(d, 'cloud', { at: [140, 36], size: 18, start: 0.3 });
        thing(d, 'river', { at: [80, 196], size: 34, start: 0.6 });
        thing(d, 'tree', { at: [150, 170], size: 50, start: 0.9 });
        thing(d, 'house', { at: [250, 170], size: 40, start: 1.2 });
        d.path([[200, 236], [230, 172]], { role: 'grid', stroke: 2, at: 1.4 });
        d.path([[290, 236], [266, 172]], { role: 'grid', stroke: 2, at: 1.4 });
      },
      ['air', 'water', 'river', 'tree', 'road'],
    ),
    step(
      'questions',
      cap('Show your being to friends. They ask about it, in signs or on cards, and your answers build its world.', 'अपना जीव मित्रों को दिखाओ। वे संकेतों या कार्डों से प्रश्न पूछते हैं, और तुम्हारे उत्तरों से उसका संसार बनता है।'),
      d => {
        BEING_QUESTIONS.forEach((q, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const a: Pt = [6 + col * 158, 16 + row * 72];
          box(d, a, [a[0] + 150, a[1] + 58], { at: 0.2 + i * 0.3 });
          label(d, [a[0] + 75, a[1] + 34], q, { at: 0.3 + i * 0.3, size: 12 });
        });
      },
      ['food', 'sleep', 'heart', 'move'],
    ),
    step(
      'habitat',
      cap('Draw your being in its own world, doing something. Add its shadow, many details, and colour.', 'अपने जीव को उसके अपने संसार में कुछ करते हुए बनाओ। उसकी परछाईं, ढेर सारे विवरण और रंग जोड़ो।'),
      d => {
        ground(d, 200);
        thing(d, 'sun', { at: [290, 30], size: 18, start: 0 });
        d.path([[20, 120], [60, 70], [96, 110], [140, 60], [190, 120]], { role: 'grid', stroke: 2, at: 0.2 });
        thing(d, 'tree', { at: [270, 200], size: 60, start: 0.4 });
        rootLion(d, [140, 200], 140, { at: 0.8 });
        d.poly(Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2;
          return [100 + 40 * Math.cos(a), 204 + 4 * Math.sin(a)] as Pt;
        }), { stroke: 1, fill: 'ink', fillOpacity: 0.55, at: 2 });
        thing(d, 'water', { at: [56, 214], size: 22, start: 2.2 });
        arrow(d, [176, 120], [226, 120], { role: 'accent', at: 2.4 });
        label(d, [200, 104], cap('Walks', 'चलता है'), { at: 2.5, size: 12 });
      },
      ['habitat', 'move', 'tree'],
      ask(
        cap('What should the final picture show?', 'अंतिम चित्र में क्या दिखना चाहिए?'),
        cap('The being in its world, in action', 'अपने संसार में काम करता जीव'),
        [cap('Only the being’s name', 'केवल जीव का नाम'), cap('An empty page', 'खाली पन्ना')],
        cap('Show it in its habitat, doing something, with shadows, details and colour.', 'उसे उसके आवास में, कुछ करते हुए, परछाईं, विवरण और रंगों के साथ दिखाओ।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 4,
  topicId: 'class5.arts.4',
  title: chapterTitle(5, 'arts', 4),
  sections: SECTIONS,
  lessons: [imagine, navaHead, navaLegs, idealBeing, myBeing, beingWorld],
};
