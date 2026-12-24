/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 2: Going to the Mela (मेले में हम).
 * Book: Our Wondrous World, ceev102.pdf / chev102.pdf. Lesson ids start with `c3-evs-ch2-`.
 * Test: __tests__/lineart/class3/evs/chapter2.test.ts.
 *
 * Book order: Preparing for the Mela (Nita, Radha, Dadiji, the neighbours, Mohan Chacha), On the way (the bus stop,
 * bus 401, tickets, safety), At the Mela (the gate and its helpers, toys and rides, washing hands, food, the dustbin,
 * the police dog, the Kumbh Mela box), Reading a Sketch (our own sketch map), and the mela's workers (Let us reflect).
 */
import type { Draw } from '@/lineart/draw';
import { BIN } from '@/lineart/gen/vocational/ch1-common';
import { bangles } from '@/lineart/gen/social/ch4-history-kit';
import { train } from '@/lineart/gen/social/ch7-9-kit';
import { bus, firkiBlades, tap } from '@/lineart/gen/science/ch11-treasures';
import { merryGoRound } from '@/lineart/gen/science/ch5-measure';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, ask, cross, tick } from '@/lineart/gen/science/ch1-3-common';
import { cap, doll, giantWheel, label, named, puppet, spinningTop, stall, ticket, vehicle, wheelchair } from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 23: bus 401, and "five full and four half tickets" (Hindi: five for adults, four for children). */
export const BUS_NUMBER = 401;
export const TICKETS = { full: 5, half: 4 } as const;
export const TICKET_TOTAL = TICKETS.full + TICKETS.half;

/** The Kumbh Mela box (page 28): every 12 years, in four cities on four rivers. */
export const KUMBH = {
  years: 12,
  cities: [cap('Haridwar', 'हरिद्वार'), cap('Prayagraj', 'प्रयागराज'), cap('Nashik', 'नासिक'), cap('Ujjain', 'उज्जैन')],
  rivers: [cap('Ganga', 'गंगा'), cap('Yamuna', 'यमुना'), cap('Godavari', 'गोदावरी'), cap('Shipra', 'शिप्रा')],
} as const;

/**
 * Our own sketch map (not the book's): places along one road, x in picture units. The parade ground is at the
 * road's right end; "closer" is the distance along the road.
 */
export const SKETCH = {
  road: { y: 112, x0: 24, x1: 252 },
  parade: 252,
  above: [
    { name: cap('Rohit, Sneha', 'रोहित, स्नेहा'), x: 52, house: true },
    { name: cap('Library', 'पुस्तकालय'), x: 140, house: false },
    { name: cap('Nita, Radha', 'नीता, राधा'), x: 222, house: true },
  ],
  below: [
    { name: cap('Police', 'पुलिस थाना'), x: 52 },
    { name: cap('School', 'विद्यालय'), x: 140 },
    { name: cap('Bank', 'बैंक'), x: 222 },
  ],
} as const;

/** Distance along the road from a place at `x` to the parade ground. */
export const toParade = (x: number): number => Math.abs(SKETCH.parade - x);

/** The house closer to the parade ground (index into SKETCH.above). */
export const CLOSER_HOUSE = toParade(SKETCH.above[2].x) < toParade(SKETCH.above[0].x) ? 2 : 0;

const SECTIONS: Section[] = [
  { id: 'preparing', title: cap('Preparing for the mela', 'मेले में जाने की तैयारी'), ref: '2' },
  { id: 'on-the-way', title: cap('On the way to the mela', 'मेले की ओर'), ref: '2' },
  { id: 'at-the-mela', title: cap('At the mela', 'मेले में'), ref: '2' },
  { id: 'sketch', title: cap('Reading a sketch', 'नक्शा पढ़िए'), ref: '2' },
  { id: 'people', title: cap('People at the mela', 'मेले के लोग'), ref: '2' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A road seen from the side with lane marks, at y. */
function road(d: Draw, y: number, at = d.t): void {
  d.line([16, y], [304, y], { stroke: 2.5, at });
  for (let x = 30; x < 300; x += 40) {
    d.line([x, y + 12], [x + 20, y + 12], { role: 'grid', stroke: 2, at });
  }
  d.line([16, y + 24], [304, y + 24], { stroke: 2.5, at });
}

// ---------------------------------------------------------------------------------------------------
// Preparing for the mela

const gettingReady: Lesson = {
  id: 'c3-evs-ch2-getting-ready',
  section: 'preparing',
  title: cap('Getting ready for the mela', 'मेले की तैयारी'),
  steps: [
    step(
      'mela',
      cap('A mela has come to town! Nita and Radha are excited. The mela is a little far, so they will take a bus.', 'शहर में मेला लगा है! नीता और राधा बहुत खुश हैं। मेला थोड़ा दूर है, इसलिए वे बस से जाएँगी।'),
      d => {
        ground(d);
        named(d, 60, cap('Nita', 'नीता'), { look: 'girl', height: 88, pose: 'jump' });
        named(d, 130, cap('Radha', 'राधा'), { look: 'girl', height: 84, pose: 'jump', at: 0.4 });
        giantWheel(d, [250, 196], 38, { at: 1 });
      },
      ['festival', 'bus'],
    ),
    step(
      'dadiji',
      cap('Dadiji\'s legs hurt, so she is not sure. Father says, "We will take care of you." Dadiji agrees to come.', 'दादीजी की टाँगें दुखती हैं। पिताजी कहते हैं, "हम आपका ध्यान रखेंगे।" दादीजी साथ चलने को मान जाती हैं।'),
      d => {
        ground(d);
        named(d, 100, cap('Dadiji', 'दादीजी'), { look: 'woman', height: 100, stick: true });
        named(d, 200, cap('Father', 'पिताजी'), { look: 'adult', height: 104, facing: 'left', at: 0.6 });
        tick(d, [100, 70], { at: 2 });
      },
      ['grandmother', 'father'],
      ask(
        cap('Why is Dadiji not sure about going?', 'दादीजी जाने से क्यों हिचकती हैं?'),
        cap('Her legs hurt', 'उनकी टाँगें दुखती हैं'),
        [cap('She is cooking', 'वे खाना बना रही हैं'), cap('She does not like melas', 'उन्हें मेले पसंद नहीं')],
        cap('She would love to go, but her legs hurt.', 'उन्हें जाना अच्छा लगता है, पर टाँगें दुखती हैं।'),
        0,
      ),
    ),
    step(
      'friends',
      cap('Neighbours Sneha and Rohit come too. Mohan Chacha, father\'s brother, comes by train with his family.', 'पड़ोसी स्नेहा और रोहित भी जाते हैं। मोहन चाचा अपने परिवार के साथ ट्रेन से आते हैं।'),
      d => {
        ground(d, 120);
        named(d, 50, cap('Sneha', 'स्नेहा'), { look: 'girl', height: 70, y: 120 });
        named(d, 110, cap('Rohit', 'रोहित'), { look: 'boy', height: 74, y: 120, at: 0.3 });
        train(d, 246, 200, 2, { at: 1 });
        label(d, [200, 224], cap('Mohan Chacha by train', 'ट्रेन से मोहन चाचा'), { at: 1.6, size: 13 });
      },
      ['train', 'friend'],
    ),
    step(
      'pack',
      cap('They fill their water bottles and pack a bag for the trip.', 'वे पानी की बोतलें भरते हैं और यात्रा के लिए बैग तैयार करते हैं।'),
      d => {
        thing(d, 'bottle', { at: [90, 110], size: 34 });
        thing(d, 'bottle', { at: [140, 110], size: 34, start: 0.3 });
        thing(d, 'bag', { at: [230, 112], size: 40, start: 0.8 });
        label(d, [115, 172], cap('Water bottles', 'पानी की बोतलें'), { at: 1.2, size: 13 });
        label(d, [230, 172], cap('Bag', 'बैग'), { at: 1.2, size: 13 });
      },
      ['water'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// On the way

const busStop: Lesson = {
  id: 'c3-evs-ch2-bus-stop',
  section: 'on-the-way',
  title: cap('To the bus stop', 'बस स्टैंड की ओर'),
  steps: [
    step(
      'walk',
      cap('Nita holds Dadiji\'s hand. They walk slowly. They watch the vehicles coming from both sides.', 'नीता दादीजी का हाथ पकड़ती है। वे धीरे-धीरे चलते हैं। वे दोनों ओर से आते वाहनों पर ध्यान देते हैं।'),
      d => {
        ground(d, 150);
        person(d, { at: [130, 150], look: 'woman', height: 96, pose: 'walk' });
        person(d, { at: [172, 150], look: 'girl', height: 76, pose: 'walk', start: 0.2 });
        road(d, 166, 0.6);
        arrow(d, [40, 172], [110, 172], { at: 1.2, role: 'accent' });
        arrow(d, [280, 184], [210, 184], { at: 1.6, role: 'accent' });
        label(d, [160, 226], cap('Look both ways', 'दोनों ओर देखो'), { at: 2.2 });
      },
      ['road', 'grandmother'],
    ),
    step(
      'board',
      cap(`Bus number ${BUS_NUMBER} stops. The conductor and Nita's father help Dadiji get on.`, `${BUS_NUMBER} नंबर की बस रुकती है। कंडक्टर और नीता के पिता दादीजी को बस में चढ़ने में मदद करते हैं।`),
      d => {
        ground(d);
        glyph(d, bus, { at: [140, 150], size: 100, move: { at: 0, dur: 1.2, translate: [0, 0] } });
        d.rect([100, 92], [150, 112], { stroke: 2, role: 'accent', at: 0.8 });
        d.text([125, 108], String(BUS_NUMBER), { size: 16, at: 1 });
        person(d, { at: [268, 196], look: 'woman', height: 90, pose: 'walk', facing: 'left', start: 1.4 });
      },
      ['bus'],
    ),
    step(
      'seat',
      cap('Some bus seats are kept for older people. Dadiji sits in one, and everyone sits around her.', 'बस में बड़े-बूढ़ों के लिए सीटें रखी होती हैं। दादीजी उस पर बैठती हैं और सब उनके आस-पास बैठते हैं।'),
      d => {
        d.rect([30, 60], [290, 190], { stroke: 2.5 });
        [70, 160, 250].forEach((x, i) => {
          d.rect([x - 26, 140], [x + 26, 150], { stroke: 2.5, at: 0.3 + i * 0.2 });
          d.line([x - 26, 150], [x - 26, 190], { stroke: 2, at: 0.3 + i * 0.2 });
        });
        person(d, { at: [160, 190], look: 'woman', height: 96, pose: 'sit', start: 1 });
        d.rect([132, 68], [188, 90], { role: 'accent', stroke: 2, at: 1.4 });
        label(d, [160, 84], cap('Elders', 'वृद्ध'), { at: 1.6, size: 13 });
      },
      ['bus', 'grandmother'],
      ask(
        cap('Which bus do they take?', 'वे कौन-सी बस लेते हैं?'),
        cap(String(BUS_NUMBER), String(BUS_NUMBER)),
        [cap('104', '104'), cap('410', '410')],
        cap(`They take bus number ${BUS_NUMBER}.`, `वे ${BUS_NUMBER} नंबर की बस लेते हैं।`),
        1,
      ),
    ),
  ],
};

const tickets: Lesson = {
  id: 'c3-evs-ch2-tickets',
  section: 'on-the-way',
  title: cap('Buying the tickets', 'टिकट लेना'),
  steps: [
    step(
      'full-half',
      cap(`Rohit's father asks for ${TICKETS.full} full tickets for the grown-ups and ${TICKETS.half} half tickets for the children.`, `रोहित के पिता ${TICKETS.full} बड़ों की और ${TICKETS.half} बच्चों की टिकट माँगते हैं।`),
      d => {
        for (let i = 0; i < TICKETS.full; i++) {
          glyph(d, ticket, { at: [52 + i * 54, 70], size: 22, start: 0.2 + i * 0.3 });
        }
        for (let i = 0; i < TICKETS.half; i++) {
          glyph(d, ticket, { at: [79 + i * 54, 140], size: 14, start: 2 + i * 0.3 });
        }
        label(d, [160, 112], cap(`${TICKETS.full} full`, `${TICKETS.full} बड़ों की`), { at: 1.8 });
        label(d, [160, 178], cap(`${TICKETS.half} half`, `${TICKETS.half} बच्चों की`), { at: 3.4 });
      },
      ['ticket', 'bus'],
    ),
    step(
      'total',
      cap(`${TICKETS.full} + ${TICKETS.half} = ${TICKET_TOTAL}. There is one ticket for each person.`, `${TICKETS.full} + ${TICKETS.half} = ${TICKET_TOTAL}। हर व्यक्ति के लिए एक टिकट है।`),
      d => {
        ground(d);
        for (let i = 0; i < TICKET_TOTAL; i++) {
          const child = i >= TICKETS.full;
          person(d, { at: [30 + i * 32, 196], look: child ? (i % 2 ? 'girl' : 'boy') : i % 2 ? 'woman' : 'adult', height: child ? 62 : 90, start: i * 0.25 });
        }
        d.text([160, 50], `${TICKETS.full} + ${TICKETS.half} = ${TICKET_TOTAL}`, { size: 20, at: 2.6 });
      },
      ['ticket'],
      ask(
        cap('How many tickets in all?', 'कुल कितनी टिकटें?'),
        cap(String(TICKET_TOTAL), String(TICKET_TOTAL)),
        [cap(String(TICKETS.full), String(TICKETS.full)), cap(String(TICKETS.half), String(TICKETS.half))],
        cap(`${TICKETS.full} full and ${TICKETS.half} half make ${TICKET_TOTAL}.`, `${TICKETS.full} और ${TICKETS.half} मिलकर ${TICKET_TOTAL} होती हैं।`),
        2,
      ),
    ),
  ],
};

const busSafety: Lesson = {
  id: 'c3-evs-ch2-bus-safety',
  section: 'on-the-way',
  title: cap('Safe in the bus', 'बस में सुरक्षा'),
  steps: [
    step(
      'sit',
      cap('Sit on your seat. Do not jump around in a moving bus.', 'अपनी सीट पर बैठो। चलती बस में इधर-उधर मत कूदो।'),
      d => {
        d.rect([40, 150], [130, 160], { stroke: 2.5 });
        person(d, { at: [85, 196], look: 'girl', height: 84, pose: 'sit' });
        tick(d, [85, 70], { at: 1 });
        person(d, { at: [230, 196], look: 'boy', height: 84, pose: 'jump', start: 0.6 });
        cross(d, [230, 50], { at: 1.4 });
        ground(d);
      },
      ['bus'],
    ),
    step(
      'window',
      cap('Never put your hands or head out of the window.', 'खिड़की से कभी अपना हाथ या सिर बाहर मत निकालो।'),
      d => {
        d.rect([60, 50], [260, 170], { stroke: 3 });
        d.rect([90, 70], [230, 130], { stroke: 2.5, role: 'primary' });
        d.path([[150, 115], [200, 112], [250, 108], [284, 104]], { stroke: 4, at: 0.6 });
        d.circle([290, 102], 7, { stroke: 3, at: 0.8 });
        cross(d, [276, 80], { at: 1.4 });
        label(d, [160, 200], cap('Hands and head inside', 'हाथ और सिर अंदर'), { at: 1.8 });
      },
      ['bus', 'hand'],
      ask(
        cap('What is safe in a bus?', 'बस में क्या सुरक्षित है?'),
        cap('Sitting on your seat', 'अपनी सीट पर बैठना'),
        [cap('Putting your head out', 'सिर बाहर निकालना'), cap('Jumping around', 'इधर-उधर कूदना')],
        cap('Sitting keeps you safe when the bus moves.', 'बैठे रहने से चलती बस में तुम सुरक्षित रहते हो।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// At the mela

const gate: Lesson = {
  id: 'c3-evs-ch2-gate',
  section: 'at-the-mela',
  title: cap('Help at the mela gate', 'मेले के द्वार पर मदद'),
  steps: [
    step(
      'map',
      cap('At the entrance is a map of the mela ground. It shows where each stall is.', 'प्रवेश द्वार पर मेले के मैदान का नक्शा है। उसमें हर स्टॉल की जगह दिखाई गई है।'),
      d => {
        d.rect([80, 40], [240, 150], { stroke: 3 });
        d.line([110, 150], [110, 196], { stroke: 3 });
        d.line([210, 150], [210, 196], { stroke: 3 });
        ([[110, 70], [160, 70], [210, 70], [110, 115], [210, 115]] as Pt[]).forEach((c, i) => d.rect([c[0] - 16, c[1] - 12], [c[0] + 16, c[1] + 12], { stroke: 2, role: 'accent', at: 0.5 + i * 0.2 }));
        d.circle([160, 118], 12, { stroke: 2, role: 'primary', at: 1.6 });
        label(d, [160, 220], cap('Map of the mela', 'मेले का नक्शा'), { at: 2 });
        ground(d);
      },
      ['festival'],
    ),
    step(
      'vehicles',
      cap('An ambulance, a police jeep and a fire engine are parked near the gate, ready to help.', 'द्वार के पास एंबुलेंस, पुलिस जीप और आग बुझाने वाली गाड़ी खड़ी हैं, मदद के लिए तैयार।'),
      d => {
        ground(d);
        vehicle(d, 'ambulance', [60, 196], 80, { at: 0.2 });
        vehicle(d, 'police', [160, 196], 76, { at: 0.8 });
        vehicle(d, 'fire', [262, 196], 84, { at: 1.4 });
        label(d, [60, 218], cap('Ambulance', 'एंबुलेंस'), { at: 2, size: 13 });
        label(d, [160, 218], cap('Police jeep', 'पुलिस जीप'), { at: 2, size: 13 });
        label(d, [262, 218], cap('Fire engine', 'दमकल'), { at: 2, size: 13 });
      },
      ['police', 'fire', 'doctor'],
    ),
    step(
      'lost-found',
      cap('Volunteers sit at the Lost and Found booth. They help people find lost children and things.', 'खोया-पाया बूथ पर स्वयंसेवी बैठे हैं। वे खोए बच्चों और चीज़ों को ढूँढने में मदद करते हैं।'),
      d => {
        ground(d);
        stall(d, 84, 196, 100, cap('Lost and Found', 'खोया-पाया'));
        person(d, { at: [158, 196], look: 'woman', height: 90, pose: 'point', facing: 'left', start: 0.6 });
        person(d, { at: [192, 196], look: 'boy', height: 52, facing: 'left', start: 0.9 });
        d.text([192, 126], '?', { size: 26, role: 'accent', at: 1 });
        glyph(d, wheelchair, { at: [264, 168], size: 28, start: 1.6 });
        label(d, [264, 218], cap('Wheelchair', 'पहिया कुर्सी'), { at: 2, size: 13 });
      },
      ['help'],
      ask(
        cap('What do Mohan Chacha and Rohit get for Dadiji?', 'मोहन चाचा और रोहित दादीजी के लिए क्या लाते हैं?'),
        cap('A wheelchair', 'पहिया कुर्सी'),
        [cap('A bus ticket', 'बस का टिकट'), cap('A map', 'नक्शा')],
        cap('Her legs hurt, so a wheelchair helps her move around.', 'उनकी टाँगें दुखती हैं, इसलिए पहिया कुर्सी से घूमना आसान है।'),
        0,
      ),
    ),
  ],
};

const fun: Lesson = {
  id: 'c3-evs-ch2-fun',
  section: 'at-the-mela',
  title: cap('Toys, rides and a magic show', 'खिलौने, झूले और जादू'),
  steps: [
    step(
      'toys',
      cap('At the toy stall, the children buy spinning tops, puppets, phirkis and dolls.', 'खिलौनों के स्टॉल से बच्चे लट्टू, कठपुतली, फिरकी और गुड़िया खरीदते हैं।'),
      d => {
        const toys = [
          { g: spinningTop, text: cap('Top', 'लट्टू') },
          { g: puppet, text: cap('Puppet', 'कठपुतली') },
          { g: firkiBlades, text: cap('Phirki', 'फिरकी') },
          { g: doll, text: cap('Doll', 'गुड़िया') },
        ];
        toys.forEach((t, i) => {
          const x = 50 + i * 73;
          glyph(d, t.g, { at: [x, 110], size: 28, start: 0.3 + i * 0.5 });
          label(d, [x, 168], t.text, { at: 0.6 + i * 0.5, size: 13 });
        });
      },
      ['play'],
    ),
    step(
      'rides',
      cap('The giant wheel and the merry-go-round are fun rides for them.', 'बड़ा झूला और मेरी-गो-राउंड उन्हें बहुत मजेदार लगते हैं।'),
      d => {
        ground(d);
        merryGoRound(d, [90, 140], 44, { at: 0.2, turnAt: 0.8, turns: 1 });
        giantWheel(d, [228, 196], 56, { at: 0.4, turnAt: 1 });
        label(d, [90, 216], cap('Merry-go-round', 'मेरी-गो-राउंड'), { at: 0.6, size: 13 });
        label(d, [228, 216], cap('Giant wheel', 'बड़ा झूला'), { at: 0.8, size: 13 });
      },
      ['play'],
    ),
    step(
      'bangles',
      cap('Sneha and Radha buy bangles. Then everyone watches a magic show.', 'स्नेहा और राधा चूड़ियाँ खरीदती हैं। फिर सब जादू का खेल देखते हैं।'),
      d => {
        glyph(d, bangles, { at: [90, 100], size: 40 });
        label(d, [90, 160], cap('Bangles', 'चूड़ियाँ'), { at: 0.6 });
        ground(d);
        stall(d, 228, 196, 100, cap('Magic show', 'जादू का खेल'), { at: 1 });
        thing(d, 'star', { at: [228, 164], size: 12, start: 1.8 });
      },
      ['festival'],
      ask(
        cap('Which ride goes round and up high?', 'कौन-सा झूला गोल घूमकर ऊपर तक जाता है?'),
        cap('Giant wheel', 'बड़ा झूला'),
        [cap('Spinning top', 'लट्टू'), cap('Bus', 'बस')],
        cap('The giant wheel turns in a big circle, up high.', 'बड़ा झूला ऊँचा, बड़े गोले में घूमता है।'),
        1,
      ),
    ),
  ],
};

const eating: Lesson = {
  id: 'c3-evs-ch2-eating',
  section: 'at-the-mela',
  title: cap('Food, clean hands and a police dog', 'खाना, साफ हाथ और खोजी कुत्ता'),
  steps: [
    step(
      'wash',
      cap('Before eating, the children wash their hands at the water point.', 'खाने से पहले बच्चे पानी वाली जगह पर हाथ धोते हैं।'),
      d => {
        ground(d);
        d.line([96, 196], [96, 96], { stroke: 3 });
        glyph(d, tap, { at: [118, 96], size: 30 });
        for (let i = 0; i < 4; i++) {
          d.line([132, 108 + i * 10], [132, 114 + i * 10], { role: 'primary', stroke: 2.5, at: 0.6 + i * 0.15 });
        }
        person(d, { at: [164, 196], look: 'girl', height: 84, pose: 'hold', facing: 'left', start: 0.8 });
        label(d, [160, 218], cap('Wash your hands', 'हाथ धोओ'), { at: 1.6 });
      },
      ['water', 'hand', 'soap'],
    ),
    step(
      'food',
      cap('Snack time: chaat, kulfi, gol gappas, chhole kulche, and hot jalebis served with rabri.', 'खाने की बारी: चाट, कुल्फी, गोलगप्पे, छोले-कुलचे और रबड़ी वाली गरम जलेबी।'),
      d => {
        ground(d);
        stall(d, 90, 196, 100, cap('Chaat', 'चाट'));
        stall(d, 230, 196, 100, cap('Kulfi', 'कुल्फी'), { at: 0.8 });
        d.path(arc([90, 164], 22, 0, 180, 10, 0.35), { stroke: 2.5, at: 1.4 });
        [-12, 0, 12].forEach((dx, i) => d.circle([90 + dx, 158], 5, { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, at: 1.5 + i * 0.1 }));
        [214, 246].forEach((x, i) => {
          d.path([[x - 7, 168], [x - 7, 152], [x, 145], [x + 7, 152], [x + 7, 168]], { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2.5, at: 1.7 + i * 0.2 });
          d.line([x, 168], [x, 182], { stroke: 2.5, at: 1.7 + i * 0.2 });
        });
      },
      ['food'],
    ),
    step(
      'waste',
      cap('When they finish eating, every scrap goes into the dustbin.', 'खाना खत्म होने पर हर कचरा कूड़ेदान में जाता है।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], look: 'boy', height: 90, pose: 'push' });
        glyph(d, BIN, { at: [200, 160], size: 32, start: 0.4 });
        d.rect([150, 96], [160, 106], { stroke: 2, at: 0.8, move: { at: 1, dur: 0.8, translate: [45, 30] }, hideAt: 1.9 });
        label(d, [200, 216], cap('Dustbin', 'कूड़ेदान'), { at: 2 });
      },
      ['dustbin', 'waste'],
    ),
    step(
      'police-dog',
      cap('As they leave, they see a police officer with a dog. It is a police dog! It works with the police.', 'लौटते समय वे पुलिस वाली के साथ एक कुत्ता देखते हैं। यह खोजी कुत्ता है! यह पुलिस के साथ काम करता है।'),
      d => {
        ground(d);
        person(d, { at: [120, 196], look: 'woman', height: 104, pose: 'walk' });
        d.path([[112, 70], [114, 58], [132, 58], [134, 70]], { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.5, at: 0.4 });
        d.line([110, 70], [142, 70], { stroke: 3, role: 'accent', at: 0.4 });
        animal(d, 'dog', { at: [196, 196], scale: 0.8, action: 'walk', start: 0.6 });
        d.path([[138, 140], [170, 160], [182, 168]], { stroke: 1.5, at: 1 });
        label(d, [196, 218], cap('Police dog', 'खोजी कुत्ता'), { at: 1.4 });
      },
      ['police', 'dog'],
      ask(
        cap('What must you do before eating?', 'खाने से पहले क्या करना चाहिए?'),
        cap('Wash your hands', 'हाथ धोना'),
        [cap('Buy a toy', 'खिलौना खरीदना'), cap('Ride the giant wheel', 'बड़े झूले पर बैठना')],
        cap('Clean hands keep germs out of our food.', 'साफ हाथों से खाने में गंदगी नहीं जाती।'),
        2,
      ),
    ),
  ],
};

const kumbh: Lesson = {
  id: 'c3-evs-ch2-kumbh',
  section: 'at-the-mela',
  title: cap('The Kumbh Mela', 'कुंभ मेला'),
  steps: [
    step(
      'biggest',
      cap('No festival in the world is bigger than the Kumbh Mela. It takes place beside rivers.', 'दुनिया में कुंभ मेले से बड़ा कोई पर्व नहीं है। यह नदियों के किनारे होता है।'),
      d => {
        thing(d, 'river', { at: [160, 170], size: 60 });
        for (let i = 0; i < 14; i++) {
          d.circle([40 + (i % 7) * 40, 70 + Math.floor(i / 7) * 34], 8, { stroke: 2, at: 0.6 + i * 0.08 });
        }
      },
      ['festival', 'river'],
    ),
    step(
      'cities',
      cap(`Haridwar, Prayagraj, Nashik and Ujjain each host it once in ${KUMBH.years} years.`, `हरिद्वार, प्रयागराज, नासिक और उज्जैन, हर जगह यह ${KUMBH.years} साल में एक बार होता है।`),
      d => {
        KUMBH.cities.forEach((c, i) => {
          const x = 50 + i * 73;
          d.circle([x, 90], 8, { role: 'accent', fill: 'accent', fillOpacity: 0.7, at: 0.3 + i * 0.4 });
          label(d, [x, 124], c, { at: 0.5 + i * 0.4, size: 13 });
          label(d, [x, 146], KUMBH.rivers[i] ?? c, { at: 0.7 + i * 0.4, size: 12, role: 'primary' });
        });
        label(d, [160, 196], cap(`Once every ${KUMBH.years} years`, `${KUMBH.years} वर्ष में एक बार`), { at: 2.4, size: 16, role: 'accent' });
      },
      ['river', 'festival'],
      ask(
        cap('How often is the Kumbh Mela held?', 'कुंभ मेला कितने समय में एक बार लगता है?'),
        cap(`Once every ${KUMBH.years} years`, `${KUMBH.years} वर्ष में एक बार`),
        [cap('Every year', 'हर वर्ष'), cap('Every month', 'हर महीने')],
        cap(`It is held once in ${KUMBH.years} years.`, `यह ${KUMBH.years} वर्ष में एक बार लगता है।`),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Reading a sketch (our own map)

function sketchMap(d: Draw, at = d.t): void {
  const { road: r } = SKETCH;
  d.rect([r.x0, r.y - 8], [r.x1, r.y + 8], { stroke: 2, role: 'grid', at });
  d.rect([r.x1, r.y - 34], [r.x1 + 52, r.y + 34], { stroke: 2.5, role: 'primary', at: at + 0.2 });
  label(d, [r.x1 + 26, r.y + 54], cap('Parade', 'परेड'), { at: at + 0.4, size: 12 });
  label(d, [r.x1 + 26, r.y + 68], cap('ground', 'मैदान'), { at: at + 0.4, size: 12 });
  SKETCH.above.forEach((p, i) => {
    if (p.house) {
      thing(d, 'house', { at: [p.x, r.y - 14], size: 16, start: at + 0.4 + i * 0.2 });
    } else {
      d.rect([p.x - 16, r.y - 44], [p.x + 16, r.y - 14], { stroke: 2, at: at + 0.4 + i * 0.2 });
    }
    label(d, [p.x, r.y - 54], p.name, { at: at + 0.5 + i * 0.2, size: 12 });
  });
  SKETCH.below.forEach((p, i) => {
    d.rect([p.x - 16, r.y + 14], [p.x + 16, r.y + 42], { stroke: 2, at: at + 0.8 + i * 0.2 });
    label(d, [p.x, r.y + 60], p.name, { at: at + 0.9 + i * 0.2, size: 12 });
  });
}

const sketch: Lesson = {
  id: 'c3-evs-ch2-sketch',
  section: 'sketch',
  title: cap('Reading a sketch map', 'नक्शा पढ़ना'),
  steps: [
    step(
      'map',
      cap('A sketch map shows places as if seen from above. Look at the road, the houses and the parade ground.', 'नक्शा जगहों को ऊपर से देखने जैसा दिखाता है। सड़क, घर और परेड मैदान देखो।'),
      d => sketchMap(d, 0),
      ['road', 'school'],
    ),
    step(
      'closer',
      cap('Follow the road from each house to the parade ground. Which house is closer?', 'हर घर से सड़क पर चलते हुए परेड मैदान तक जाओ। कौन-सा घर पास है?'),
      d => {
        sketchMap(d, 0);
        const y = SKETCH.road.y;
        d.dot([[SKETCH.above[0].x, y], [SKETCH.parade, y]], { role: 'accent', at: 1.6, dur: 2.4 });
        d.dot([[SKETCH.above[2].x, y + 3], [SKETCH.parade, y + 3]], { role: 'primary', at: 4.2, dur: 0.8 });
      },
      ['road'],
      ask(
        cap('Which house is nearer the parade ground?', 'परेड मैदान के ज्यादा पास कौन-सा घर है?'),
        cap("Nita and Radha's", 'नीता और राधा का'),
        [cap("Rohit and Sneha's", 'रोहित और स्नेहा का')],
        cap("Nita and Radha's house is near the end of the road, by the ground.", 'नीता और राधा का घर सड़क के उस छोर के पास है, जहाँ मैदान है।'),
        CLOSER_HOUSE === 2 ? 0 : 1,
      ),
    ),
    step(
      'route',
      cap('Walk from the police station towards the parade ground. The school and the bank are on this side of the road.', 'पुलिस थाने से परेड मैदान की ओर चलो। विद्यालय और बैंक सड़क के इसी ओर हैं।'),
      d => {
        sketchMap(d, 0);
        const y = SKETCH.road.y + 4;
        d.dot([[SKETCH.below[0].x, y], [SKETCH.parade, y]], { role: 'accent', at: 1.6, dur: 3 });
        SKETCH.below.slice(1).forEach((p, i) => d.rect([p.x - 20, SKETCH.road.y + 10], [p.x + 20, SKETCH.road.y + 46], { role: 'accent', stroke: 2.5, dash: true, at: 2.4 + i * 1 }));
      },
      ['road', 'police'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// People at the mela

const people: Lesson = {
  id: 'c3-evs-ch2-people',
  section: 'people',
  title: cap('People who work at a mela', 'मेले में काम करने वाले लोग'),
  steps: [
    step(
      'helpers',
      cap('Some people keep the mela safe: a firefighter, a police officer, a medical attendant and volunteers.', 'कुछ लोग मेले को सुरक्षित रखते हैं: अग्निशमन कर्मी, पुलिस वाले, चिकित्सा सहायक और स्वयंसेवी।'),
      d => {
        ground(d);
        const helpers = [cap('Firefighter', 'अग्निशमन'), cap('Police', 'पुलिस'), cap('Medical', 'चिकित्सा'), cap('Volunteer', 'स्वयंसेवी')];
        helpers.forEach((h, i) => named(d, 46 + i * 76, h, { look: i % 2 ? 'woman' : 'adult', height: 96, at: 0.2 + i * 0.5 }));
        d.path(arc([48, 77], 14, 180, 360, 10), { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2.5, at: 0.4 });
        d.line([30, 77], [66, 77], { role: 'accent', stroke: 3, at: 0.4 });
        d.path([[112, 76], [114, 65], [132, 65], [134, 76]], { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2.5, at: 0.9 });
        d.line([110, 76], [140, 76], { role: 'accent', stroke: 3, at: 0.9 });
        d.line([198, 120], [198, 136], { role: 'accent', stroke: 3, at: 1.4 });
        d.line([190, 128], [206, 128], { role: 'accent', stroke: 3, at: 1.4 });
      },
      ['police', 'fire', 'doctor'],
    ),
    step(
      'sellers',
      cap('Others sell things or show their skill: a halwai, a toy seller, a bangle seller, a puppeteer, a mehendi artist.', 'कुछ लोग चीजें बेचते या कला दिखाते हैं: हलवाई, खिलौने वाला, चूड़ी वाला, कठपुतली वाला, मेंहदी वाली।'),
      d => {
        ground(d);
        stall(d, 62, 196, 90, cap('Sweets', 'मिठाई'), { at: 0.2 });
        stall(d, 160, 196, 90, cap('Toys', 'खिलौने'), { at: 0.6 });
        stall(d, 258, 196, 90, cap('Bangles', 'चूड़ियाँ'), { at: 1 });
        [-16, 0, 16].forEach((dx, i) => d.circle([62 + dx, 163], 5, { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, at: 1.4 + i * 0.1 }));
        glyph(d, doll, { at: [148, 163], size: 9, start: 1.6 });
        glyph(d, spinningTop, { at: [172, 163], size: 9, start: 1.7 });
        [-16, 0, 16].forEach((dx, i) => d.circle([258 + dx, 163], 7, { role: 'accent', stroke: 2.5, at: 1.8 + i * 0.1 }));
      },
      ['festival'],
      ask(
        cap('Who makes and sells sweets at the mela?', 'मेले में मिठाई कौन बनाता और बेचता है?'),
        cap('The halwai', 'हलवाई'),
        [cap('The puppeteer', 'कठपुतली वाला'), cap('The volunteer', 'स्वयंसेवी')],
        cap('A halwai is a sweet maker.', 'हलवाई मिठाई बनाने वाला होता है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 2,
  topicId: 'class3.world.2',
  title: chapterTitle(3, 'evs', 2),
  sections: SECTIONS,
  lessons: [gettingReady, busStop, tickets, busSafety, gate, fun, eating, kumbh, sketch, people],
};
