/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 2: Exploring Our Neighbourhood (अपने परिवेश को जानना).
 * Book: Our Wondrous World, deev102.pdf / dhev102.pdf. Lesson ids start with `c4-evs-ch2-`.
 * Test: __tests__/lineart/class4/evs/chapter2.test.ts.
 *
 * Book order: Navya's bus ride home with Dada ji, the postbox and the post office, letters then and messages now,
 * how communication changed (drums and carvings to the internet), the metro and flyovers (and keeping a balance with
 * nature), the hospital's eye check-up camp, the bank and the ATM, saving money, barter, public places and their
 * services, directions on a map (Navya's neighbourhood), and landmarks on a route.
 */
import type { Draw } from '@/lineart/draw';
import { train } from '@/lineart/gen/social/ch7-9-kit';
import { bus } from '@/lineart/gen/science/ch11-treasures';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  atm,
  banner,
  building,
  busStop,
  cap,
  carvedRock,
  coin,
  computer,
  cross,
  DIRECTIONS,
  directionCross,
  envelope,
  eye,
  flyover,
  grainStalk,
  label,
  labelled,
  letterBox,
  milkCan,
  mobile,
  named,
  panel,
  piggyBank,
  radio,
  sapling,
  speech,
  stall,
  tick,
  tv,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** How communication changed (the "Do you know?" box, page 19), in time order. */
export const COMMUNICATION = [
  cap('Drums and rock carvings', 'नगाड़े और पत्थरों पर चित्र'),
  cap('Messengers and pigeons', 'संदेशवाहक और कबूतर'),
  cap('Postal service', 'डाक सेवा'),
  cap('Telephone, radio and TV', 'टेलीफोन, रेडियो और टेलीविजन'),
  cap('Mobile phones and internet', 'मोबाइल फोन और इंटरनेट'),
] as const;

/** A letter's journey (page 18), in order. */
export const LETTER_PATH = [
  cap('Write a letter', 'पत्र लिखो'),
  cap('Drop it in the postbox', 'डाकपेटी में डालो'),
  cap('Postman takes it', 'डाकिया ले जाता है'),
  cap('Sorted at the post office', 'डाकघर में छँटाई'),
  cap('Sent to its place', 'गंतव्य पर भेजा जाता है'),
] as const;

/** ATM, as Dada ji explains it (page 24). */
export const ATM_FULL = 'Automated Teller Machine';

/** Public places that give services (page 27). */
export const PUBLIC_PLACES = [
  cap('Hospital', 'चिकित्सालय'),
  cap('Bank', 'बैंक'),
  cap('Post office', 'डाकघर'),
  cap('Police station', 'पुलिस थाना'),
  cap('Library', 'पुस्तकालय'),
  cap('Bus station', 'बस स्टैंड'),
] as const;

/** The book's example for the police station (page 32). */
export const POLICE_STATION = [cap('Police officers', 'पुलिस अधिकारी'), cap('Constables', 'सिपाही'), cap('Patrolling jeep', 'गश्ती जीप')] as const;

/** What Navya's neighbourhood picture shows around her home (page 28; read from the picture). */
export const NAVYA_MAP = {
  N: cap('Hospital', 'चिकित्सालय'),
  E: cap('Chemist', 'दवा की दुकान'),
  S: cap('Post office', 'डाकघर'),
  W: cap('Bakery', 'बेकरी'),
} as const;

/** Our own example of a ₹100 plan (the book asks the learner to make one). */
export const BUDGET = { total: 100, save: 40 } as const;
export const BUDGET_SPEND = BUDGET.total - BUDGET.save;

const SECTIONS: Section[] = [
  { id: 'way-home', title: cap('On our way back home', 'घर लौटते हुए'), ref: '2' },
  { id: 'messages', title: cap('Sending messages', 'संदेश भेजना'), ref: '2' },
  { id: 'travel', title: cap('Faster travel', 'तेज़ यात्रा'), ref: '2' },
  { id: 'hospital', title: cap('The hospital', 'चिकित्सालय'), ref: '2' },
  { id: 'savings', title: cap('Savings for the future', 'भविष्य के लिए बचत'), ref: '2' },
  { id: 'map', title: cap('Looking around the neighbourhood', 'आस-पड़ोस का अवलोकन'), ref: '2' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A small house icon (Navya's home) centred on c. */
function home(d: Draw, c: Pt, at = d.t): void {
  thing(d, 'house', { at: [c[0], c[1] + 16], size: 16, start: at });
}

/** A map tile: a box with a word in it. */
function tile(d: Draw, c: Pt, text: Bi, at = d.t, w = 84): void {
  d.rect([c[0] - w / 2, c[1] - 14], [c[0] + w / 2, c[1] + 14], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.5, at });
  d.text([c[0], c[1] + 5], text, { size: 13, at: at + 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const busRide: Lesson = {
  id: 'c4-evs-ch2-bus-ride',
  section: 'way-home',
  title: cap('Going home with Dada ji', 'दादाजी के साथ घर'),
  steps: [
    step(
      'gate',
      cap('School is over. Navya sees her grandfather at the school gate. She wants to go home by the market road.', 'विद्यालय की छुट्टी हुई। नव्या दादाजी को द्वार पर देखती है। वह बाज़ार वाले रास्ते से घर जाना चाहती है।'),
      d => {
        ground(d);
        thing(d, 'school', { at: [70, 196], size: 46 });
        named(d, 170, cap('Navya', 'नव्या'), { look: 'girl', pose: 'run', height: 74, at: 0.5 });
        named(d, 250, cap('Dada ji', 'दादाजी'), { look: 'adult', facing: 'left', at: 0.8 });
      },
      ['school', 'grandfather'],
    ),
    step(
      'board',
      cap('They walk to the bus stop. People wait there. When the bus comes, everyone gets on one by one.', 'वे बस स्टैंड तक जाते हैं। वहाँ लोग प्रतीक्षा कर रहे हैं। बस आने पर सब एक-एक करके चढ़ते हैं।'),
      d => {
        ground(d);
        busStop(d, 84);
        [128, 156, 184].forEach((x, i) => person(d, { at: [x, 196], look: i === 1 ? 'girl' : 'adult', height: i === 1 ? 62 : 80, start: 0.4 + i * 0.15 }));
        glyph(d, bus, { at: [268, 172], size: 40, start: 1, move: { at: 1.2, dur: 1, translate: [-6, 0] } });
      },
      ['bus stop', 'bus'],
      ask(
        cap('How do Navya and Dada ji go home?', 'नव्या और दादाजी घर कैसे जाते हैं?'),
        cap('By bus', 'बस से'),
        [cap('By metro', 'मेट्रो से'), cap('By boat', 'नाव से')],
        cap('They walk to the bus stop and get on a bus.', 'वे बस स्टैंड तक चलकर बस में चढ़ते हैं।'),
        0,
      ),
    ),
  ],
};

const postbox: Lesson = {
  id: 'c4-evs-ch2-postbox',
  section: 'way-home',
  title: cap('The postbox and the post office', 'डाकपेटी और डाकघर'),
  steps: [
    step(
      'postbox',
      cap('From the bus window, Navya sees a red postbox. You can write a letter and drop it in.', 'बस की खिड़की से नव्या एक लाल डाकपेटी देखती है। तुम पत्र लिखकर इसमें डाल सकते हो।'),
      d => {
        ground(d);
        labelled(d, letterBox, [130, 196], 56, cap('Postbox', 'डाकपेटी'), { standing: true, gap: 22 });
        glyph(d, envelope, { at: [240, 90], size: 22, start: 0.6, move: { at: 1, dur: 1, translate: [-110, 20] } });
      },
      ['post', 'letter'],
    ),
    step(
      'postman',
      cap('The postman takes the letters from the postbox to the post office.', 'डाकिया डाकपेटी से पत्र निकालकर डाकघर ले जाता है।'),
      d => {
        ground(d);
        glyph(d, letterBox, { at: [50, 196], size: 40, standing: true });
        person(d, { at: [120, 196], look: 'adult', height: 92, pose: 'walk', holding: 'bag', start: 0.4, move: { at: 0.8, dur: 1.4, translate: [60, 0] } });
        building(d, 262, 76, 70, cap('Post office', 'डाकघर'), { at: 0.2 });
        label(d, [150, 222], cap('Postman', 'डाकिया'), { at: 0.6 });
      },
      ['post office', 'postman'],
    ),
    step(
      'sort',
      cap('The post office sorts the letters by region. Then it sends each letter on to its place.', 'डाकघर में पत्रों को क्षेत्र के अनुसार छाँटा जाता है। फिर हर पत्र अपनी जगह भेजा जाता है।'),
      d => {
        const bins: Pt[] = [
          [70, 160],
          [160, 160],
          [250, 160],
        ];
        bins.forEach((c, i) => {
          d.rect([c[0] - 36, c[1] - 20], [c[0] + 36, c[1] + 20], { stroke: 2.5, at: i * 0.2 });
          label(d, [c[0], c[1] + 40], cap(`Region ${i + 1}`, `क्षेत्र ${i + 1}`), { size: 13, at: i * 0.2 });
        });
        [0, 1, 2, 0, 2].forEach((k, i) => {
          const c = bins[k] ?? [160, 160];
          glyph(d, envelope, { at: [160, 60], size: 14, start: 0.8 + i * 0.5, move: { at: 1 + i * 0.5, dur: 0.5, translate: [c[0] - 160 + (i > 2 ? 10 : -10), c[1] - 64] } });
        });
      },
      ['letter', 'post office'],
      ask(
        cap('Who takes letters from the postbox to the post office?', 'डाकपेटी से पत्र डाकघर तक कौन ले जाता है?'),
        cap('The postman', 'डाकिया'),
        [cap('The bus driver', 'बस चालक'), cap('The doctor', 'चिकित्सक')],
        cap('Dada ji says the postman takes the letters to the post office.', 'दादाजी बताते हैं कि डाकिया पत्र डाकघर ले जाता है।'),
        1,
      ),
    ),
  ],
};

const letters: Lesson = {
  id: 'c4-evs-ch2-letters',
  section: 'messages',
  title: cap('Letters then, messages now', 'तब पत्र, अब संदेश'),
  steps: [
    step(
      'brother',
      cap('When Dada ji was young, he wrote letters to his brother, who studied in another city.', 'जब दादाजी छोटे थे, वे अपने भाई को पत्र लिखते थे, जो दूसरे शहर में पढ़ता था।'),
      d => {
        ground(d);
        named(d, 60, cap('Dada ji (young)', 'युवा दादाजी'), { look: 'boy', pose: 'hold', height: 80 });
        glyph(d, envelope, { at: [110, 120], size: 16, start: 0.5, move: { at: 0.9, dur: 1.6, translate: [130, 0] } });
        thing(d, 'house', { at: [262, 196], size: 30, start: 0.2 });
        label(d, [262, 222], cap('Another city', 'दूसरा शहर'), { at: 0.3 });
      },
      ['letter', 'sibling'],
    ),
    step(
      'weeks',
      cap('A reply could take weeks. Now mobile phones and emails carry messages much faster.', 'उत्तर आने में कई सप्ताह लग जाते थे। अब मोबाइल फोन और ईमेल से संदेश बहुत जल्दी पहुँचते हैं।'),
      d => {
        panel(d, [24, 40], [150, 190]);
        panel(d, [170, 40], [296, 190]);
        glyph(d, envelope, { at: [87, 90], size: 28, start: 0.3 });
        label(d, [87, 160], cap('Weeks', 'कई सप्ताह'), { size: 16, at: 0.6 });
        glyph(d, mobile, { at: [233, 92], size: 30, start: 0.9 });
        label(d, [233, 160], cap('Seconds', 'कुछ सेकंड'), { size: 16, at: 1.2 });
        label(d, [87, 214], cap('Then', 'तब'), { at: 0.4 });
        label(d, [233, 214], cap('Now', 'अब'), { at: 1 });
      },
      ['letter', 'phone', 'fast'],
    ),
    step(
      'true-news',
      cap('Quick messages share news fast. Wrong news can spread fast too, so check before you share.', 'तेज़ संदेशों से समाचार जल्दी फैलते हैं। गलत समाचार भी जल्दी फैलते हैं, इसलिए भेजने से पहले जाँचो।'),
      d => {
        glyph(d, mobile, { at: [70, 110], size: 40 });
        [150, 200, 250].forEach((x, i) => {
          arrow(d, [104, 110], [x - 14, 60 + i * 50], { at: 0.4 + i * 0.2, role: 'grid' });
          glyph(d, mobile, { at: [x + 10, 60 + i * 50], size: 16, start: 0.5 + i * 0.2 });
        });
        speech(d, [160, 214], 200, cap('Is it true? Check first!', 'क्या यह सच है? पहले जाँचो!'), [80, 160], { at: 1.4 });
      },
      ['message', 'true'],
      ask(
        cap('Which one reaches the other person faster?', 'दूसरे व्यक्ति तक कौन जल्दी पहुँचता है?'),
        cap('A phone message', 'फोन का संदेश'),
        [cap('A posted letter', 'डाक से भेजा पत्र')],
        cap('A letter could take weeks. A phone message takes seconds.', 'पत्र में कई सप्ताह लगते थे। फोन का संदेश कुछ सेकंड में पहुँचता है।'),
        1,
      ),
    ),
  ],
};

const communication: Lesson = {
  id: 'c4-evs-ch2-communication',
  section: 'messages',
  title: cap('How messages travelled', 'संदेश कैसे पहुँचते थे'),
  steps: [
    step(
      'long-ago',
      cap('Long ago, people sent messages with drums and with pictures carved on rocks.', 'बहुत पहले लोग नगाड़ों से और पत्थरों पर चित्र उकेरकर संदेश देते थे।'),
      d => {
        thing(d, 'drum', { at: [90, 120], size: 40 });
        glyph(d, carvedRock, { at: [230, 120], size: 52, start: 0.6 });
        label(d, [90, 196], cap('Drum', 'नगाड़ा'), { at: 0.3 });
        label(d, [230, 196], cap('Rock carving', 'पत्थर पर चित्र'), { at: 0.9 });
      },
      ['drum', 'stone'],
    ),
    step(
      'pigeons',
      cap('Later, messengers and pigeons carried letters.', 'बाद में संदेशवाहक और कबूतर पत्र ले जाने लगे।'),
      d => {
        ground(d);
        animal(d, 'horse', { at: [100, 196], scale: 1.1 });
        person(d, { at: [96, 150], look: 'adult', height: 64, pose: 'sit', start: 0.3 });
        animal(d, 'bird', { at: [230, 90], scale: 1.4, start: 0.8, move: { at: 1.2, dur: 1.2, translate: [40, -20] } });
        glyph(d, envelope, { at: [226, 108], size: 9, start: 0.9, move: { at: 1.2, dur: 1.2, translate: [40, -20] } });
        label(d, [100, 222], cap('Messenger', 'संदेशवाहक'), { at: 0.5 });
        label(d, [240, 160], cap('Pigeon', 'कबूतर'), { at: 1 });
      },
      ['horse', 'birds', 'letter'],
    ),
    step(
      'post',
      cap('Much later, the postal service began. It sent letters, parcels and important papers.', 'बहुत समय बाद डाक सेवा शुरू हुई। इससे पत्र, पार्सल और ज़रूरी कागज़ भेजे जाने लगे।'),
      d => {
        ground(d);
        glyph(d, letterBox, { at: [80, 196], size: 50, standing: true });
        glyph(d, envelope, { at: [190, 110], size: 24, start: 0.5 });
        d.rect([230, 140], [290, 190], { stroke: 2.5, at: 0.8 });
        d.line([230, 165], [290, 165], { stroke: 1.5, at: 0.9 });
        d.line([260, 140], [260, 190], { stroke: 1.5, at: 0.9 });
        label(d, [190, 150], cap('Letter', 'पत्र'), { size: 13, at: 0.6 });
        label(d, [260, 216], cap('Parcel', 'पार्सल'), { size: 13, at: 1 });
      },
      ['post', 'letter'],
    ),
    step(
      'inventions',
      cap('Then new inventions came: the telephone, radio and television. Sharing news became easier.', 'फिर नई खोजें आईं: टेलीफोन, रेडियो और टेलीविजन। समाचार बाँटना आसान हो गया।'),
      d => {
        const xs = [60, 160, 260];
        glyph(d, radio, { at: [160, 110], size: 34, start: 0.5 });
        glyph(d, tv, { at: [260, 110], size: 36, start: 1 });
        d.path([[30, 130], [40, 96], [80, 96], [90, 130]], { stroke: 3 });
        d.rect([26, 130], [94, 150], { stroke: 3 });
        d.circle([60, 140], 6, { stroke: 2 });
        [cap('Telephone', 'टेलीफोन'), cap('Radio', 'रेडियो'), cap('Television', 'टेलीविजन')].forEach((t, i) => label(d, [xs[i] ?? 0, 186], t, { size: 13, at: i * 0.5 }));
      },
      ['phone', 'radio', 'television'],
    ),
    step(
      'internet',
      cap('Today we have mobile phones and computers with internet. We can reach anyone, anywhere, in seconds.', 'आज मोबाइल फोन और इंटरनेट वाले कंप्यूटर हैं। हम कुछ ही सेकंड में कहीं भी किसी से जुड़ सकते हैं।'),
      d => {
        glyph(d, mobile, { at: [80, 110], size: 40 });
        glyph(d, computer, { at: [230, 110], size: 50, start: 0.5 });
        arrow(d, [112, 100], [174, 100], { at: 1, role: 'primary' });
        arrow(d, [174, 120], [112, 120], { at: 1.2, role: 'primary' });
        label(d, [80, 186], cap('Mobile phone', 'मोबाइल फोन'), { size: 13, at: 0.3 });
        label(d, [230, 186], cap('Computer', 'कंप्यूटर'), { size: 13, at: 0.8 });
      },
      ['internet', 'computer', 'phone'],
      ask(
        cap('How did people send letters before the postal service?', 'डाक सेवा से पहले लोग पत्र कैसे भेजते थे?'),
        cap('By messengers and pigeons', 'संदेशवाहक और कबूतर से'),
        [cap('By email', 'ईमेल से'), cap('By television', 'टेलीविजन से')],
        cap('Messengers and pigeons came before the postal service.', 'संदेशवाहक और कबूतर डाक सेवा से पहले थे।'),
        2,
      ),
    ),
  ],
};

const metro: Lesson = {
  id: 'c4-evs-ch2-metro',
  section: 'travel',
  title: cap('Metro trains and flyovers', 'मेट्रो और उपरिगामी सेतु'),
  steps: [
    step(
      'metro',
      cap('The bus turns, and Navya sees a metro train. Metro trains travel very fast.', 'बस मुड़ती है और नव्या एक मेट्रो रेल देखती है। मेट्रो रेल बहुत तेज़ चलती है।'),
      d => {
        d.line([16, 150], [304, 150], { stroke: 2.5 });
        [40, 120, 200, 280].forEach(x => d.rect([x - 5, 150], [x + 5, 200], { stroke: 2 }));
        ground(d, 200);
        train(d, 120, 146, 2, { at: 0.3, move: { at: 0.6, dur: 1.6, translate: [130, 0] } });
        label(d, [160, 60], cap('Metro train', 'मेट्रो रेल'), { size: 16, at: 0.4 });
      },
      ['metro', 'train', 'fast'],
    ),
    step(
      'flyover',
      cap('Flyovers are high roads. Vehicles move over the busy roads and crossings, so people save time.', 'उपरिगामी सेतु ऊँची सड़कें हैं। वाहन भीड़ वाली सड़कों के ऊपर से जाते हैं, इससे समय बचता है।'),
      d => {
        flyover(d, 100, 220, 100, 210);
        glyph(d, bus, { at: [116, 88], size: 18, start: 0.8, move: { at: 1, dur: 2, translate: [88, 0] } });
        [70, 140, 210].forEach((x, i) => glyph(d, bus, { at: [x, 198], size: 12, start: 0.6 + i * 0.1 }));
        label(d, [160, 60], cap('Flyover', 'उपरिगामी सेतु'), { size: 16, at: 0.4 });
      },
      ['road', 'fast'],
    ),
    step(
      'balance',
      cap('Dada ji says many birds, animals and trees are gone because of these changes. Planting trees keeps a balance.', 'दादाजी कहते हैं कि इन बदलावों से कई पक्षी, जानवर और पेड़ नहीं रहे। पेड़ लगाकर संतुलन बनाया जा सकता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [70, 196], size: 30, dash: true });
        animal(d, 'bird', { at: [70, 90], scale: 0.7, start: 0.2, dash: true });
        cross(d, [70, 140], { at: 0.6 });
        arrow(d, [116, 150], [166, 150], { at: 1 });
        [196, 240, 284].forEach((x, i) => sapling(d, x, 36, { at: 1.3 + i * 0.2 }));
        tick(d, [240, 100], { at: 2 });
      },
      ['tree', 'environment', 'balance'],
      ask(
        cap('How do flyovers help people?', 'उपरिगामी सेतु लोगों की कैसे मदद करते हैं?'),
        cap('They save time', 'समय बचाते हैं'),
        [cap('They plant trees', 'पेड़ लगाते हैं'), cap('They carry letters', 'पत्र ले जाते हैं')],
        cap('Vehicles go over busy roads and crossings, so travel is faster.', 'वाहन भीड़ वाली सड़कों के ऊपर से जाते हैं, इसलिए यात्रा तेज़ होती है।'),
        0,
      ),
    ),
  ],
};

const hospital: Lesson = {
  id: 'c4-evs-ch2-hospital',
  section: 'hospital',
  title: cap('The eye check-up camp', 'नेत्र जाँच शिविर'),
  steps: [
    step(
      'banner',
      cap('Some people get down near a hospital. A banner says Eye Check-up Camp. Many people are going in.', 'कुछ लोग चिकित्सालय के पास उतरते हैं। बैनर पर लिखा है: नेत्र जाँच शिविर। बहुत लोग अंदर जा रहे हैं।'),
      d => {
        ground(d);
        building(d, 90, 120, 90, cap('Hospital', 'चिकित्सालय'), { mark: 'plus' });
        banner(d, 236, 70, 132, cap('Eye Check-up Camp', 'नेत्र जाँच शिविर'), { at: 0.6, ground: 196 });
        [200, 236, 270].forEach((x, i) => person(d, { at: [x, 196], look: i === 1 ? 'woman' : 'adult', height: 70, facing: 'left', start: 1 + i * 0.15 }));
      },
      ['hospital', 'eye'],
    ),
    step(
      'grandmother',
      cap("Dada ji says the doctors operated on grandmother's eyes. Now she sees better.", 'दादाजी बताते हैं कि चिकित्सकों ने दादी की आँखों का ऑपरेशन किया। अब वह बेहतर देखती हैं।'),
      d => {
        ground(d);
        named(d, 80, cap('Doctor', 'चिकित्सक'), { look: 'adult', pose: 'point' });
        named(d, 200, cap('Grandmother', 'दादी'), { look: 'woman', facing: 'left', at: 0.4 });
        glyph(d, eye, { at: [270, 80], size: 26, start: 0.9 });
        tick(d, [270, 126], { at: 1.3 });
      },
      ['doctor', 'eye', 'grandmother'],
    ),
    step(
      'doctor',
      cap('People go to a hospital when they are unwell. A doctor treats patients and gives medicines.', 'लोग बीमार होने पर चिकित्सालय जाते हैं। चिकित्सक रोगियों का उपचार करते हैं और दवाइयाँ लिखते हैं।'),
      d => {
        ground(d);
        named(d, 90, cap('Doctor', 'चिकित्सक'), { look: 'woman', pose: 'hold' });
        thing(d, 'bottle', { at: [120, 130], size: 12, start: 0.5 });
        named(d, 220, cap('Patient', 'रोगी'), { look: 'boy', facing: 'left', height: 76, at: 0.7 });
      },
      ['doctor', 'medicine', 'patient'],
      ask(
        cap('What was the camp at the hospital for?', 'चिकित्सालय में शिविर किसलिए था?'),
        cap('Eyes', 'आँखें'),
        [cap('Teeth', 'दाँत'), cap('Hair', 'बाल')],
        cap('The banner said Eye Check-up Camp.', 'बैनर पर नेत्र जाँच शिविर लिखा था।'),
        1,
      ),
    ),
  ],
};

const bank: Lesson = {
  id: 'c4-evs-ch2-bank',
  section: 'savings',
  title: cap('The bank and the ATM', 'बैंक और ए.टी.एम.'),
  steps: [
    step(
      'atm',
      cap('Near home, they pass a bank with an ATM. ATM stands for Automated Teller Machine. We can take out money any time.', 'घर के पास ए.टी.एम. वाला बैंक है। ए.टी.एम. का पूरा नाम ऑटोमेटेड टेलर मशीन है। इससे कभी भी पैसे निकाल सकते हैं।'),
      d => {
        ground(d);
        labelled(d, atm, [110, 196], 60, cap('ATM', 'ए.टी.एम.'), { standing: true, gap: 22 });
        named(d, 200, cap('Navya', 'नव्या'), { look: 'girl', facing: 'left', height: 72, at: 0.6 });
        glyph(d, coin, { at: [110, 164], size: 10, start: 1, move: { at: 1.2, dur: 0.8, translate: [50, -10] } });
      },
      ['bank', 'machine', 'coin'],
    ),
    step(
      'safe',
      cap('Money kept in a bank is safe. A bank also helps us put money aside for later needs.', 'बैंक में रखा पैसा सुरक्षित रहता है। बैंक आगे की ज़रूरतों के लिए पैसे बचाने में भी मदद करता है।'),
      d => {
        ground(d);
        building(d, 120, 150, 100, cap('Bank', 'बैंक'));
        [230, 250, 270].forEach((x, i) => glyph(d, coin, { at: [x, 186 - i * 4], size: 10, start: 0.6 + i * 0.2 }));
        tick(d, [250, 140], { at: 1.4 });
      },
      ['bank', 'safe', 'future'],
    ),
    step(
      'then',
      cap('When Dada ji was young, there were no ATMs. People waited in long queues. Money went by money order from the post office.', 'दादाजी के समय ए.टी.एम. नहीं थे। लोग लंबी कतारों में खड़े रहते थे। डाकघर से मनीऑर्डर द्वारा पैसे भेजे जाते थे।'),
      d => {
        ground(d);
        d.rect([20, 110], [60, 196], { stroke: 2.5 });
        label(d, [40, 100], cap('Bank', 'बैंक'), { size: 13 });
        [84, 118, 152, 186, 220].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'woman' : 'adult', height: 72, facing: 'left', start: 0.3 + i * 0.15 }));
        label(d, [150, 222], cap('A long queue', 'लंबी कतार'), { at: 1.2 });
        glyph(d, envelope, { at: [276, 120], size: 20, start: 1.4 });
        label(d, [276, 156], cap('Money order', 'मनीऑर्डर'), { size: 12, at: 1.5 });
      },
      ['bank', 'post office'],
    ),
    step(
      'now',
      cap('Now money can go by mobile phone in seconds. Mama sent money this way for Raksha Bandhan gifts.', 'अब मोबाइल फोन से कुछ सेकंड में पैसे जाते हैं। मामा जी ने रक्षाबंधन के उपहारों के लिए ऐसे ही पैसे भेजे।'),
      d => {
        glyph(d, mobile, { at: [70, 110], size: 40 });
        glyph(d, mobile, { at: [250, 110], size: 40, start: 0.3 });
        glyph(d, coin, { at: [110, 100], size: 12, start: 0.6, move: { at: 0.9, dur: 1, translate: [100, 0] } });
        label(d, [70, 186], cap('Mama', 'मामा जी'), { at: 0.2 });
        label(d, [250, 186], cap('Mother', 'माँ'), { at: 0.5 });
      },
      ['phone', 'pay'],
      ask(
        cap('What does an ATM help us do?', 'ए.टी.एम. हमारी क्या मदद करता है?'),
        cap('Take out money any time', 'कभी भी पैसे निकालना'),
        [cap('Post a letter', 'पत्र डालना'), cap('Check our eyes', 'आँखों की जाँच')],
        cap('An ATM lets us take out money whenever we need it.', 'ए.टी.एम. से हम जब चाहें पैसे निकाल सकते हैं।'),
        2,
      ),
    ),
  ],
};

const saving: Lesson = {
  id: 'c4-evs-ch2-saving',
  section: 'savings',
  title: cap('Saving money', 'पैसों की बचत'),
  steps: [
    step(
      'piggy',
      cap('If you get pocket money, you can save some of it in a piggy bank.', 'अगर तुम्हें जेब खर्च मिलता है, तो उसका कुछ भाग गुल्लक में बचा सकते हो।'),
      d => {
        glyph(d, piggyBank, { at: [160, 140], size: 60 });
        [0, 1, 2].forEach(i => glyph(d, coin, { at: [150, 40], size: 10, start: 0.4 + i * 0.6, move: { at: 0.6 + i * 0.6, dur: 0.4, translate: [0, 50] }, hideAt: 1.1 + i * 0.6 }));
        label(d, [160, 222], cap('Piggy bank', 'गुल्लक'), { at: 0.2 });
      },
      ['coin', 'keep'],
    ),
    step(
      'plan',
      cap(`Plan your money. Say you have ₹${BUDGET.total}. Save ₹${BUDGET.save}, and ₹${BUDGET_SPEND} is left to spend.`, `अपने पैसों की योजना बनाओ। मान लो तुम्हारे पास ₹${BUDGET.total} हैं। ₹${BUDGET.save} बचाओ, तो खर्च के लिए ₹${BUDGET_SPEND} बचते हैं।`),
      d => {
        const x0 = 40;
        const w = 240;
        const sw = (w * BUDGET.save) / BUDGET.total;
        d.rect([x0, 90], [x0 + w, 130], { stroke: 2.5 });
        d.rect([x0, 90], [x0 + sw, 130], { stroke: 2.5, role: 'primary', fill: 'primary', fillOpacity: 0.3, at: 0.5 });
        d.rect([x0 + sw, 90], [x0 + w, 130], { stroke: 2.5, role: 'accent', fill: 'accent', fillOpacity: 0.2, dash: true, at: 1 });
        label(d, [160, 70], `₹${BUDGET.total}`, { size: 18 });
        label(d, [x0 + sw / 2, 116], `₹${BUDGET.save}`, { size: 16, at: 0.6 });
        label(d, [x0 + sw + (w - sw) / 2, 116], `₹${BUDGET_SPEND}`, { size: 16, at: 1.1 });
        label(d, [x0 + sw / 2, 156], cap('Savings', 'बचत'), { size: 14, at: 0.7 });
        label(d, [x0 + sw + (w - sw) / 2, 156], cap('Spending', 'व्यय'), { size: 14, at: 1.2 });
        glyph(d, piggyBank, { at: [x0 + sw / 2, 196], size: 18, start: 0.8 });
      },
      ['coin', 'keep'],
      ask(
        cap(`You have ₹${BUDGET.total} and save ₹${BUDGET.save}. How much is left to spend?`, `तुम्हारे पास ₹${BUDGET.total} हैं और तुम ₹${BUDGET.save} बचाते हो। खर्च के लिए कितने बचे?`),
        cap(`₹${BUDGET_SPEND}`, `₹${BUDGET_SPEND}`),
        [cap(`₹${BUDGET.total + BUDGET.save}`, `₹${BUDGET.total + BUDGET.save}`), cap(`₹${BUDGET.save}`, `₹${BUDGET.save}`)],
        cap(`${BUDGET.total} take away ${BUDGET.save} is ${BUDGET_SPEND}.`, `${BUDGET.total} में से ${BUDGET.save} घटाने पर ${BUDGET_SPEND} बचते हैं।`),
        1,
      ),
    ),
  ],
};

const barter: Lesson = {
  id: 'c4-evs-ch2-barter',
  section: 'savings',
  title: cap('Before money: barter', 'मुद्रा से पहले: वस्तु विनिमय'),
  steps: [
    step(
      'trade',
      cap('Long ago, people swapped goods. A farmer could give wheat to a shepherd and get milk. This is barter.', 'बहुत पहले लोग चीज़ों की अदला-बदली करते थे। किसान चरवाहे को गेहूँ देकर दूध ले सकता था। यह वस्तु विनिमय है।'),
      d => {
        ground(d);
        named(d, 60, cap('Farmer', 'किसान'), { look: 'adult' });
        named(d, 260, cap('Shepherd', 'चरवाहा'), { look: 'woman', facing: 'left', at: 0.2 });
        glyph(d, grainStalk, { at: [110, 140], size: 20, start: 0.5, move: { at: 1, dur: 1, translate: [90, 0] } });
        glyph(d, milkCan, { at: [210, 160], size: 18, start: 0.5, move: { at: 1, dur: 1, translate: [-90, 0] } });
        label(d, [160, 80], cap('Wheat ⇄ Milk', 'गेहूँ ⇄ दूध'), { size: 16, at: 2 });
      },
      ['farmer', 'milk'],
    ),
    step(
      'hard',
      cap('But it was not easy to find the right person to swap with, or to agree on a fair swap.', 'पर अदला-बदली के लिए सही व्यक्ति ढूँढ़ना और सही मूल्य तय करना हमेशा आसान नहीं था।'),
      d => {
        ground(d);
        named(d, 60, cap('Farmer', 'किसान'), { look: 'adult' });
        glyph(d, grainStalk, { at: [110, 140], size: 20 });
        speech(d, [180, 70], 150, cap('Who has milk?', 'दूध किसके पास है?'), [80, 100], { at: 0.5 });
        d.text([250, 160], '?', { size: 40, role: 'accent', at: 1.2 });
      },
      ['hard'],
    ),
    step(
      'money',
      cap('To make swapping simple, money was invented.', 'अदला-बदली को सरल बनाने के लिए मुद्रा का आविष्कार हुआ।'),
      d => {
        d.circle([110, 110], 32, { stroke: 3, role: 'accent' });
        d.text([110, 121], '₹', { size: 30 });
        d.rect([180, 84], [270, 136], { stroke: 2.5, role: 'primary', fill: 'primary', fillOpacity: 0.15, at: 0.5 });
        d.text([225, 118], '₹', { size: 24, at: 0.6 });
        label(d, [160, 190], cap('Money', 'मुद्रा'), { size: 18, at: 1 });
      },
      ['coin', 'pay'],
      ask(
        cap('What did the farmer give to get milk in barter?', 'वस्तु विनिमय में किसान ने दूध के बदले क्या दिया?'),
        cap('Wheat', 'गेहूँ'),
        [cap('Money', 'मुद्रा'), cap('A letter', 'पत्र')],
        cap('In barter, goods were swapped: wheat for milk, with no money.', 'वस्तु विनिमय में बिना पैसों के चीज़ें बदली जाती थीं: गेहूँ के बदले दूध।'),
        1,
      ),
    ),
  ],
};

const publicPlaces: Lesson = {
  id: 'c4-evs-ch2-public-places',
  section: 'map',
  title: cap('Public places help us', 'सार्वजनिक स्थल हमारी मदद करते हैं'),
  steps: [
    step(
      'places',
      cap('Public places give us services for health, safety, cleanliness and the environment.', 'सार्वजनिक स्थल हमें स्वास्थ्य, सुरक्षा, स्वच्छता और पर्यावरण से जुड़ी सेवाएँ देते हैं।'),
      d => {
        const spots: Pt[] = [
          [60, 60],
          [160, 60],
          [260, 60],
          [60, 140],
          [160, 140],
          [260, 140],
        ];
        PUBLIC_PLACES.forEach((p, i) => tile(d, spots[i] ?? [160, 200], p, i * 0.3, 92));
      },
      ['hospital', 'bank', 'post office', 'police'],
    ),
    step(
      'police',
      cap('At a police station, there are police officers and constables. They use a patrolling jeep.', 'पुलिस थाने में पुलिस अधिकारी और सिपाही होते हैं। वे गश्ती जीप का उपयोग करते हैं।'),
      d => {
        ground(d);
        building(d, 70, 100, 80, cap('Police station', 'पुलिस थाना'), { mark: 'star' });
        person(d, { at: [150, 196], look: 'adult', height: 84, start: 0.5 });
        person(d, { at: [180, 196], look: 'woman', height: 84, start: 0.6 });
        d.rect([214, 156], [296, 186], { stroke: 2.5, at: 0.9 });
        d.path([[226, 156], [236, 138], [276, 138], [284, 156]], { stroke: 2.5, at: 0.9 });
        d.circle([234, 188], 8, { stroke: 2.5, at: 0.9 });
        d.circle([278, 188], 8, { stroke: 2.5, at: 0.9 });
        label(d, [165, 222], cap('Police', 'पुलिस'), { size: 13, at: 0.7 });
        label(d, [255, 222], cap('Jeep', 'जीप'), { size: 13, at: 1 });
      },
      ['police', 'station'],
      ask(
        cap('Which public place keeps our money safe?', 'कौन-सा सार्वजनिक स्थल हमारा धन सुरक्षित रखता है?'),
        cap('Bank', 'बैंक'),
        [cap('Library', 'पुस्तकालय'), cap('Bus station', 'बस स्टैंड')],
        cap('Banks keep money safe and help us save.', 'बैंक धन सुरक्षित रखते हैं और बचत में मदद करते हैं।'),
        0,
      ),
    ),
  ],
};

const directions: Lesson = {
  id: 'c4-evs-ch2-directions',
  section: 'map',
  title: cap('Directions on a map', 'मानचित्र पर दिशाएँ'),
  steps: [
    step(
      'sunrise',
      cap('Navya draws her neighbourhood. The sun rises in the east, so she finds east first.', 'नव्या अपने पास-पड़ोस का मानचित्र बनाती है। सूरज पूर्व में उगता है, इसलिए वह पहले पूर्व दिशा पहचानती है।'),
      d => {
        ground(d, 170);
        thing(d, 'sun', { at: [270, 150], size: 22, start: 0.3, move: { at: 0.6, dur: 1.4, translate: [0, -60] } });
        person(d, { at: [120, 170], look: 'girl', height: 80, pose: 'point' });
        label(d, [270, 196], DIRECTIONS.E, { size: 16, at: 1.4 });
      },
      ['east', 'sun'],
    ),
    step(
      'rule',
      cap('On a map, north is at the top and south at the bottom. East is on the right and west on the left.', 'मानचित्र पर ऊपर उत्तर और नीचे दक्षिण होता है। दाईं ओर पूर्व और बाईं ओर पश्चिम होता है।'),
      d => {
        directionCross(d, [160, 116], 60, { size: 15 });
      },
      ['north', 'south', 'east', 'west'],
    ),
    step(
      'navya-map',
      cap(`On Navya's map: the ${NAVYA_MAP.N.en.toLowerCase()} is north of her home and the ${NAVYA_MAP.S.en.toLowerCase()} is south.`, `नव्या के मानचित्र पर घर के उत्तर में ${NAVYA_MAP.N.hi} और दक्षिण में ${NAVYA_MAP.S.hi} है।`),
      d => {
        home(d, [160, 116]);
        tile(d, [160, 36], NAVYA_MAP.N, 0.3, 110);
        tile(d, [258, 116], NAVYA_MAP.E, 0.6, 104);
        tile(d, [160, 196], NAVYA_MAP.S, 0.9, 110);
        tile(d, [62, 116], NAVYA_MAP.W, 1.2, 104);
        label(d, [160, 158], cap('Home', 'घर'), { size: 13 });
        d.text([300, 30], cap('N ↑', 'उ ↑'), { size: 14, anchor: 'end', at: 1.5 });
      },
      ['map', 'north'],
      ask(
        cap(`What is to the east of Navya's home?`, 'नव्या के घर के पूर्व में क्या है?'),
        NAVYA_MAP.E,
        [NAVYA_MAP.W, NAVYA_MAP.N],
        cap('East is on the right side of a map. The chemist is on the right.', 'मानचित्र पर पूर्व दाईं ओर होता है। दवा की दुकान दाईं ओर है।'),
        1,
      ),
    ),
  ],
};

const landmarks: Lesson = {
  id: 'c4-evs-ch2-landmarks',
  section: 'map',
  title: cap('Landmarks show the way', 'पहचान चिह्न रास्ता बताते हैं'),
  steps: [
    step(
      'landmarks',
      cap('A landmark is a place that is easy to spot, like a park, a shop, a hospital or a bus stop.', 'पहचान चिह्न ऐसी जगह है जो आसानी से दिखे, जैसे उद्यान, दुकान, चिकित्सालय या बस स्टैंड।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [50, 196], size: 26 });
        stall(d, 130, 196, 70, { at: 0.3, goods: 'fruit' });
        building(d, 220, 60, 60, cap('Hospital', 'चिकित्सालय'), { mark: 'plus', at: 0.6, size: 12 });
        d.line([286, 196], [286, 110], { stroke: 2.5, at: 0.9 });
        d.circle([286, 96], 17, { stroke: 2.5, role: 'accent', at: 0.9 });
        d.text([286, 101], cap('BUS', 'बस'), { size: 12, at: 1 });
        label(d, [50, 222], cap('Park', 'उद्यान'), { size: 13, at: 0.2 });
        label(d, [130, 222], cap('Shop', 'दुकान'), { size: 13, at: 0.5 });
      },
      ['landmark'],
    ),
    step(
      'route',
      cap('To reach the library from school: go straight past the shop, then turn right at the park.', 'विद्यालय से पुस्तकालय जाने के लिए: दुकान के आगे सीधे चलो, फिर उद्यान पर दाएँ मुड़ो।'),
      d => {
        tile(d, [70, 200], cap('School', 'विद्यालय'), 0, 90);
        tile(d, [70, 60], cap('Park', 'उद्यान'), 0.2, 90);
        tile(d, [258, 60], cap('Library', 'पुस्तकालय'), 0.4, 90);
        tile(d, [196, 130], cap('Shop', 'दुकान'), 0.6, 70);
        d.path([[115, 200], [140, 200], [140, 60], [213, 60]], { stroke: 2.5, role: 'accent', dash: true, at: 1, dur: 1.6 });
        arrow(d, [190, 60], [210, 60], { at: 2.6, role: 'accent' });
      },
      ['landmark', 'library', 'right'],
      ask(
        cap('Where do you turn right on the way to the library?', 'पुस्तकालय जाते हुए कहाँ दाएँ मुड़ना है?'),
        cap('At the park', 'उद्यान पर'),
        [cap('At the shop', 'दुकान पर'), cap('At the school', 'विद्यालय पर')],
        cap('The park is the landmark where we turn right.', 'उद्यान वह पहचान चिह्न है जहाँ हम दाएँ मुड़ते हैं।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 2,
  topicId: 'class4.world.2',
  title: chapterTitle(4, 'evs', 2),
  sections: SECTIONS,
  lessons: [busRide, postbox, letters, communication, metro, hospital, bank, saving, barter, publicPlaces, directions, landmarks],
};
