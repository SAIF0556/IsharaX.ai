/**
 * Picture lessons for Class 3 English, chapter 11: Chanda Mama Counts the Stars (चंदा मामा तारे गिनते हैं).
 * Book: Santoor, cesa111.pdf. The story is retold in our own words. The listening task (sort items the teacher
 * reads out) becomes a picture sort. Wind chimes make a sound, so the craft shows them swaying in the wind.
 * `hereOrThere` and `canCount` hold the rules behind the pictures and are checked in the tests.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { bi, card, draw, say, spread, w } from '@/lineart/gen/class3/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** A round moon with a face: open, sleepy, sad or smiling. */
function moonFace(d: Draw, c: Pt, r: number, mood: 'open' | 'asleep' | 'sad' | 'smile', at: number): void {
  d.circle(c, r, { stroke: 3, fill: 'tint', at });
  const e = r * 0.35;
  [-1, 1].forEach(s => {
    if (mood === 'asleep') {
      d.line([c[0] + s * e - 5, c[1] - e * 0.4], [c[0] + s * e + 5, c[1] - e * 0.4], { stroke: 2.5, at: at + 0.2 });
    } else {
      d.circle([c[0] + s * e, c[1] - e * 0.4], 3, { fill: 'ink', fillOpacity: 1, stroke: 1, at: at + 0.2 });
    }
  });
  const m = r * 0.4;
  const y = c[1] + r * 0.35;
  const curve = mood === 'sad' ? -8 : mood === 'smile' ? 8 : 0;
  d.path([[c[0] - m, y], [c[0], y + curve], [c[0] + m, y]], { stroke: 2.5, at: at + 0.3 });
}

/** `n` stars scattered (without randomness) inside the box [x0, y0, x1, y1]. */
function starField(d: Draw, n: number, at: number, every = 0.08, box: readonly [number, number, number, number] = [20, 18, 300, 108]): void {
  const [x0, y0, x1, y1] = box;
  for (let i = 0; i < n; i++) {
    const x = x0 + (((i * 0.618034) % 1) * (x1 - x0));
    const y = y0 + (((i * i * 0.381966 + i * 0.13 + 0.37) % 1) * (y1 - y0));
    thing(d, 'star', { at: [x, y], size: 6, start: at + i * every });
  }
}

// ---------------------------------------------------------------------------------------------------
// The story.

export const COUNT_SHOWN = ['1', '2', '3', '10', '45', '100', '516', '999'] as const;

const counting: Lesson = {
  id: 'c3-english-ch11-counting',
  section: 'story',
  title: bi('Chanda Mama counts', 'चंदा मामा गिनते हैं'),
  steps: [
    step('start', bi('Chanda Mama is the Moon. One night he decides to count all the stars in the sky.', 'चंदा मामा यानी चाँद। एक रात वे आसमान के सारे तारे गिनने का फ़ैसला करते हैं।'), d => {
      moonFace(d, [80, 150], 46, 'open', 0);
      starField(d, 12, 0.6);
    }, ['moon', 'star']),
    step(
      'asleep',
      bi(`He counts on and on: ${COUNT_SHOWN.slice(0, 3).join(', ')} ... ${COUNT_SHOWN[COUNT_SHOWN.length - 1]}. He yawns, and he falls asleep!`, `वे गिनते जाते हैं: ${COUNT_SHOWN.slice(0, 3).join(', ')} ... ${COUNT_SHOWN[COUNT_SHOWN.length - 1]}। उन्हें जम्हाई आती है और वे सो जाते हैं!`),
      d => {
        COUNT_SHOWN.forEach((n, i) => d.text([30 + i * 38, 40], n, { size: 15, role: 'accent', at: i * 0.35, hideAt: 3.4 }));
        moonFace(d, [160, 150], 50, 'open', 0);
        moonFace(d, [160, 150], 50, 'asleep', 3);
        d.text([240, 100], 'z z z', { size: 18, at: 3.4 });
      },
      ['yawn', 'sleep'],
      q(bi('Why did Chanda Mama fall asleep?', 'चंदा मामा क्यों सो गए?'), [w('He was tired of counting.'), w('The Sun told him to.'), w('He was ill.')], 0, bi('There were too many stars to count.', 'गिनने के लिए बहुत सारे तारे थे।')),
    ),
  ],
};

const forgets: Lesson = {
  id: 'c3-english-ch11-forgets',
  section: 'story',
  title: bi('Where did I stop?', 'मैं कहाँ रुका था?'),
  steps: [
    step('morning', bi('The Sun peeps out from behind the clouds. It is morning, and the Moon sleeps all day.', 'सूरज बादलों के पीछे से झाँकता है। सुबह हो गई, और चाँद दिन भर सोता है।'), d => {
      thing(d, 'cloud', { at: [150, 110], size: 40, start: 0 });
      thing(d, 'sun', { at: [150, 110], size: 26, start: 0.2, move: { at: 0.4, dur: 1.4, translate: [70, -40] } });
      moonFace(d, [60, 180], 28, 'asleep', 0.4);
    }, ['sun', 'cloud', 'morning']),
    step(
      'forgot',
      bi('He wakes in the evening and starts again, but he has forgotten where he stopped. Night after night he loses count.', 'शाम को वे जागते हैं और फिर गिनना शुरू करते हैं, पर भूल गए कि कहाँ रुके थे। हर रात गिनती भूल जाते हैं।'),
      d => {
        moonFace(d, [100, 150], 46, 'open', 0);
        say(d, [230, 60], ['Where did', 'I stop?'], [190, 110], { at: 0.6, size: 15 });
        starField(d, 6, 1.2, 0.08, [16, 16, 160, 90]);
      },
      ['forget', 'remember', 'evening'],
      q(bi('What did Chanda Mama forget?', 'चंदा मामा क्या भूल गए?'), [w('where he stopped counting'), w('his name'), w('the way home')], 0, bi('He forgot the number he had reached.', 'वे भूल गए कि किस गिनती तक पहुँचे थे।')),
    ),
  ],
};

const tears: Lesson = {
  id: 'c3-english-ch11-tears',
  section: 'story',
  title: bi('The Sun helps', 'सूरज मदद करता है'),
  steps: [
    step('cry', bi('One night he is so upset that he cries. "I can never finish my counting!"', 'एक रात वे इतने दुखी होते हैं कि रोने लगते हैं। "मैं कभी अपनी गिनती पूरी नहीं कर पाता!"'), d => {
      moonFace(d, [160, 110], 56, 'sad', 0);
      [[-20, 0], [20, 0.3], [-20, 0.6]].forEach(([dx, t]) => d.circle([160 + (dx ?? 0), 116], 3, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.6 + (t ?? 0), move: { at: 0.8 + (t ?? 0), dur: 0.8, translate: [0, 90] }, hideAt: 1.8 + (t ?? 0) }));
      d.text([160, 226], 'tears', { size: 15, role: 'accent', at: 1 });
    }, ['tears']),
    step('sun', bi('The Sun smiles. "Do not cry! There are as many stars in the sky as there are lovely children."', 'सूरज मुस्कुराता है। "रोओ मत! आसमान में उतने ही तारे हैं जितने प्यारे बच्चे हैं।"'), d => {
      thing(d, 'sun', { at: [250, 60], size: 30, start: 0 });
      moonFace(d, [70, 70], 36, 'open', 0.2);
      say(d, [200, 140], ['stars = children'], [240, 100], { at: 0.8, size: 16 });
    }, ['sun', 'smile', 'children']),
    step(
      'happy',
      bi('Chanda Mama is happy. Now he comes out every night, looks at the stars and the children, and smiles.', 'चंदा मामा ख़ुश हैं। अब वे हर रात आते हैं, तारों और बच्चों को देखते हैं और मुस्कुराते हैं।'),
      d => {
        ground(d);
        moonFace(d, [260, 56], 36, 'smile', 0);
        starField(d, 8, 0.4, 0.08, [16, 16, 200, 100]);
        spread(4, 70).forEach((x, i) => front(d, { at: [x, 196], pose: 'wave', look: i % 2 ? 'girl' : 'boy', height: 70, start: 1 + i * 0.2 }));
      },
      ['happy', 'night'],
      q(bi('Who helped Chanda Mama?', 'चंदा मामा की मदद किसने की?'), [w('the Sun'), w('a cloud'), w('a child')], 0, bi('The Sun told him the stars are as many as the children.', 'सूरज ने बताया कि तारे बच्चों जितने हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Moon changes shape.

const moonShapes: Lesson = {
  id: 'c3-english-ch11-moon-shapes',
  section: 'story',
  title: bi('The Moon changes shape', 'चाँद का आकार बदलता है'),
  steps: [
    step('phases', bi('The Moon does not look the same every night. Sometimes it is thin, sometimes half, sometimes round as a circle.', 'चाँद हर रात एक जैसा नहीं दिखता। कभी पतला, कभी आधा, कभी गोल घेरे जैसा।'), d => {
      draw(d, 'crescent', { at: [50, 100], size: 26, start: 0 });
      d.path([[150, 74], ...Array.from({ length: 9 }, (_, k) => [150 - 26 * Math.sin((k / 8) * Math.PI), 100 - 26 * Math.cos((k / 8) * Math.PI)] as Pt)], { stroke: 3, fill: 'tint', at: 0.6 });
      d.line([150, 74], [150, 126], { stroke: 3, at: 0.6 });
      d.circle([260, 100], 28, { stroke: 3, fill: 'tint', at: 1.2 });
      d.text([50, 170], 'thin', { size: 15, at: 0.3 });
      d.text([150, 170], 'half', { size: 15, at: 0.9 });
      d.text([260, 170], 'full', { size: 15, at: 1.5 });
    }, ['moon', 'round', 'circle']),
    step(
      'full',
      bi('When the Moon is a full circle, we call it a full moon. A thin curved moon is called a crescent.', 'जब चाँद पूरा गोल होता है, उसे full moon (पूर्णिमा) कहते हैं। पतले मुड़े चाँद को crescent कहते हैं।'),
      d => {
        d.circle([90, 100], 50, { stroke: 3, fill: 'tint', at: 0 });
        draw(d, 'crescent', { at: [240, 100], size: 50, start: 0.6 });
        card(d, [90, 196], 'full moon', { size: 15, role: 'accent', at: 0.4 });
        card(d, [240, 196], 'crescent', { size: 15, role: 'accent', at: 1 });
      },
      ['full moon'],
      q(bi('What do we call the Moon when it is a full circle?', 'जब चाँद पूरा गोल हो, उसे क्या कहते हैं?'), [w('full moon'), w('crescent'), w('half moon')], 0, bi('A round, bright Moon is a full moon.', 'गोल, चमकदार चाँद full moon है।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c3-english-ch11-new-words',
  section: 'words',
  title: bi('New words: round, count, tears', 'नए शब्द: round, count, tears'),
  steps: [
    step('round-count', bi('round: shaped like a circle, like a ball or a full moon. count: say numbers in order, 1, 2, 3, to find how many.', 'round: गोल, जैसे गेंद या पूरा चाँद। count: क्रम से गिनना, 1, 2, 3, यह जानने के लिए कि कितने हैं।'), d => {
      thing(d, 'ball', { at: [70, 80], size: 30, start: 0 });
      d.circle([150, 80], 30, { stroke: 3, fill: 'tint', at: 0.3 });
      card(d, [110, 150], 'round', { size: 16, role: 'accent', at: 0.6 });
      [0, 1, 2].forEach(i => {
        thing(d, 'star', { at: [230 + i * 30, 70], size: 10, start: 1 + i * 0.4 });
        d.text([230 + i * 30, 100], String(i + 1), { size: 14, at: 1.2 + i * 0.4 });
      });
      card(d, [260, 150], 'count', { size: 16, role: 'accent', at: 2.4 });
    }, ['round', 'circle']),
    step(
      'tears',
      bi('tears: drops of water that come from our eyes when we cry.', 'tears: रोने पर आँखों से निकलने वाली पानी की बूँदें।'),
      d => {
        moonFace(d, [160, 100], 50, 'sad', 0);
        d.circle([142, 120], 3, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.6, move: { at: 0.8, dur: 0.8, translate: [0, 40] } });
        card(d, [160, 210], 'tears', { size: 16, role: 'accent', at: 1 });
      },
      ['tears'],
      q(bi('To find how many stars, we ___ them.', 'कितने तारे हैं, यह जानने के लिए हम उन्हें ___ हैं।'), [w('count'), w('cry'), w('cut')], 0, bi('count means find how many.', 'count यानी गिनना।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// here and there.

/** near things are here, far things are there. */
export const hereOrThere = (near: boolean): 'here' | 'there' => (near ? 'here' : 'there');

const hereThere: Lesson = {
  id: 'c3-english-ch11-here-there',
  section: 'grammar',
  title: bi('here and there', 'here और there'),
  steps: [
    step('earth-moon', bi(`We are ${hereOrThere(true)} on the Earth. The Moon is ${hereOrThere(false)} in the sky, far away.`, `हम ${hereOrThere(true)} (यहाँ) धरती पर हैं। चाँद ${hereOrThere(false)} (वहाँ) आसमान में है, बहुत दूर।`), d => {
      ground(d);
      front(d, { at: [80, 196], pose: 'stand', look: 'girl', height: 100, start: 0 });
      d.line([80, 200], [80, 214], { role: 'accent', stroke: 3, at: 0.5 });
      d.text([80, 232], 'here', { size: 16, role: 'accent', at: 0.6 });
      draw(d, 'crescent', { at: [260, 50], size: 26, start: 0.8 });
      d.text([260, 100], 'there', { size: 16, role: 'accent', at: 1.2 });
      d.line([110, 120], [230, 64], { role: 'grid', stroke: 2, dash: true, at: 1 });
    }, ['here', 'there', 'earth', 'moon']),
    step('box', bi('My sharpener is here, in the pencil box next to me. The crayons are there, in a big box across the room.', 'शार्पनर here (यहाँ) मेरे पेंसिल बॉक्स में है, मेरे पास। क्रेयॉन there (वहाँ) बड़े डिब्बे में हैं, मुझसे दूर।'), d => {
      front(d, { at: [60, 200], pose: 'stand', look: 'boy', height: 100, start: 0 });
      draw(d, 'pencilBox', { at: [120, 160], size: 26, start: 0.3 });
      draw(d, 'sharpener', { at: [120, 128], size: 10, start: 0.5 });
      d.text([120, 200], 'here', { size: 15, role: 'accent', at: 0.7 });
      draw(d, 'crayonPack', { at: [270, 120], size: 30, start: 1 });
      d.text([270, 170], 'there', { size: 15, role: 'accent', at: 1.3 });
    }, ['sharpener', 'pencil box', 'crayon']),
    step(
      'rule',
      bi('Near you: here. Far from you: there. The children playing kabaddi across the field are there.', 'तुम्हारे पास: here। तुमसे दूर: there। मैदान के उस पार कबड्डी खेलते बच्चे there हैं।'),
      d => {
        ground(d);
        front(d, { at: [50, 196], pose: 'stand', look: 'girl', height: 100, start: 0 });
        thing(d, 'ball', { at: [90, 186], size: 10, start: 0.3 });
        d.text([90, 226], 'here', { size: 15, role: 'accent', at: 0.5 });
        spread(3, 30, 250).forEach((x, i) => front(d, { at: [x, 196], pose: 'armsOut', look: i % 2 ? 'girl' : 'boy', height: 46, start: 0.8 + i * 0.2 }));
        d.text([250, 226], 'there', { size: 15, role: 'accent', at: 1.4 });
      },
      ['kabaddi', 'here', 'there'],
      q(bi('The Moon is far away in the sky. The Moon is ___.', 'चाँद आसमान में दूर है। The Moon is ___.'), [w('there'), w('here')], 0, bi('Far things are there.', 'दूर की चीज़ों के लिए there।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Can be counted, or too many?

export const COUNT_ITEMS: ReadonlyArray<{ item: string; easy: boolean }> = [
  { item: 'fingers on your right hand', easy: true },
  { item: 'pencils in your pencil box', easy: true },
  { item: 'children in your classroom', easy: true },
  { item: 'pages in your notebook', easy: true },
  { item: 'hairs on your head', easy: false },
  { item: 'children in your city', easy: false },
  { item: 'stars in the sky', easy: false },
  { item: 'flowers in a big garden', easy: false },
];
export const canCount = (item: string): boolean => COUNT_ITEMS.find(x => x.item === item)?.easy ?? false;

const countOrNot: Lesson = {
  id: 'c3-english-ch11-count-or-not',
  section: 'grammar',
  title: bi('Easy to count, or too many?', 'गिनना आसान या बहुत ज़्यादा?'),
  steps: [
    step('easy', bi('Some things are easy to count, like the fingers on one hand: 1, 2, 3, 4, 5.', 'कुछ चीज़ें गिनना आसान है, जैसे एक हाथ की उँगलियाँ: 1, 2, 3, 4, 5।'), d => {
      d.path([[120, 220], [120, 140], [200, 140], [200, 220]], { stroke: 3, at: 0 });
      [128, 146, 164, 182].forEach((x, i) => {
        d.path([[x, 140], [x, 70 + Math.abs(i - 1.5) * 10], [x + 14, 70 + Math.abs(i - 1.5) * 10], [x + 14, 140]], { stroke: 3, at: 0.3 + i * 0.4 });
        d.text([x + 7, 56 + Math.abs(i - 1.5) * 10], String(i + 2), { size: 14, role: 'accent', at: 0.5 + i * 0.4 });
      });
      d.path([[120, 170], [86, 140], [96, 128], [120, 150]], { stroke: 3, at: 0.2 });
      d.text([80, 120], '1', { size: 14, role: 'accent', at: 0.3 });
    }, ['hand']),
    step(
      'too-many',
      bi('Some things are too many to count, like the stars in the sky or the hairs on your head.', 'कुछ चीज़ें गिनने के लिए बहुत ज़्यादा हैं, जैसे आसमान के तारे या सिर के बाल।'),
      d => {
        starField(d, 30, 0, 0.04);
        d.circle([160, 190], 30, { stroke: 3, at: 1 });
        for (let i = 0; i < 16; i++) {
          const a = Math.PI + (i / 15) * Math.PI;
          d.line([160 + 30 * Math.cos(a), 190 + 30 * Math.sin(a)], [160 + 40 * Math.cos(a), 190 + 40 * Math.sin(a)], { stroke: 1.5, at: 1.2 + i * 0.03 });
        }
        d.text([260, 200], 'too many!', { size: 15, role: 'accent', at: 2 });
      },
      ['star', 'hair'],
      q(bi('Which is easy to count?', 'किसे गिनना आसान है?'), [w('pencils in my box'), w('stars in the sky'), w('hairs on my head')], 0, bi('A pencil box has only a few pencils.', 'पेंसिल बॉक्स में थोड़ी-सी पेंसिलें होती हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us write: a full moon night.

const fullMoonNight: Lesson = {
  id: 'c3-english-ch11-full-moon-night',
  section: 'writing',
  title: bi('A full moon night', 'पूर्णिमा की रात'),
  steps: [
    step('look', bi('Four friends come out to see the full moon. Govind says, "Wow, look!" Safura says it is big and bright.', 'चार दोस्त पूरा चाँद देखने बाहर आते हैं। गोविंद कहता है, "वाह, देखो!" सफ़ूरा कहती है, चाँद बड़ा और चमकदार है।'), d => {
      ground(d);
      d.circle([250, 50], 30, { stroke: 3, fill: 'tint', at: 0 });
      spread(4, 56, 120).forEach((x, i) => front(d, { at: [x, 196], pose: i === 0 ? 'wave' : 'stand', look: i % 2 ? 'girl' : 'boy', height: 80, start: 0.3 + i * 0.2 }));
      say(d, [56, 30], ['Wow, look!'], [40, 100], { at: 1.2, size: 14 });
      say(d, [160, 74], ['Big and bright!'], [100, 108], { at: 1.8, size: 13 });
    }, ['full moon', 'big', 'bright']),
    step(
      'picture',
      bi('Sukanya says the full moon is very beautiful. Ramani says, "Let us take a picture with the camera."', 'सुकन्या कहती है, पूरा चाँद बहुत सुंदर है। रमणी कहती है, "चलो कैमरे से फ़ोटो लेते हैं।"'),
      d => {
        ground(d);
        d.circle([250, 50], 30, { stroke: 3, fill: 'tint', at: 0 });
        front(d, { at: [100, 196], pose: 'stand', look: 'girl', height: 90, start: 0.2 });
        draw(d, 'camera', { at: [140, 120], size: 18, start: 0.6 });
        d.line([160, 110], [220, 66], { role: 'grid', stroke: 2, dash: true, at: 1 });
        say(d, [80, 40], ['So beautiful!'], [92, 84], { at: 1.2, size: 14 });
      },
      ['camera', 'beautiful'],
      q(bi('What do the friends use to take a picture?', 'दोस्त फ़ोटो किससे लेते हैं?'), [w('a camera'), w('a pencil'), w('a kite')], 0, bi('A camera takes pictures.', 'कैमरा फ़ोटो लेता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us do: wind chimes (shown swaying, not ringing).

function chime(d: Draw, at: number, sway: boolean): void {
  const mv = sway ? { at: at + 1, dur: 2, rotate: { c: [160, 40] as Pt, deg: 8 } } : undefined;
  d.line([80, 40], [240, 40], { stroke: 4, at, move: mv });
  ([[100, 120, 'moon'], [140, 150, 'star'], [180, 130, 'star'], [220, 110, 'sun']] as const).forEach(([x, y, kind], i) => {
    d.line([x, 40], [x, y - 16], { stroke: 1.5, at: at + 0.2 + i * 0.2, move: mv });
    if (kind === 'moon') {
      draw(d, 'crescent', { at: [x, y], size: 16, start: at + 0.3 + i * 0.2, move: mv });
    } else {
      thing(d, kind, { at: [x, y], size: 14, start: at + 0.3 + i * 0.2, move: mv });
    }
  });
}

const windChimes: Lesson = {
  id: 'c3-english-ch11-wind-chimes',
  section: 'craft',
  title: bi('Make wind chimes', 'विंड चाइम बनाओ'),
  steps: [
    step('cut', bi('Cut a crescent moon and some stars from cardboard. Decorate a sun with coloured paper. Ask an adult to help with the scissors.', 'गत्ते से एक पतला चाँद और कुछ तारे काटो। रंगीन काग़ज़ से सूरज सजाओ। कैंची के लिए किसी बड़े की मदद लो।'), d => {
      thing(d, 'scissors', { at: [60, 60], size: 26, start: 0 });
      draw(d, 'crescent', { at: [130, 150], size: 34, start: 0.4 });
      thing(d, 'star', { at: [210, 150], size: 26, start: 0.8 });
      thing(d, 'sun', { at: [280, 150], size: 22, start: 1.2 });
    }, ['scissors', 'moon', 'star']),
    step(
      'hang',
      bi('Tie the shapes to a stick with thread and glue. Hang it up. When the wind blows, the shapes swing and touch.', 'आकारों को धागे और गोंद से एक डंडी पर बाँधो। टाँग दो। हवा चलने पर आकार झूलते हैं और टकराते हैं।'),
      d => {
        chime(d, 0, true);
        [0, 1, 2].forEach(i => d.path([[20, 190 + i * 14], [60, 184 + i * 14], [100, 190 + i * 14]], { role: 'grid', stroke: 2, at: 1 + i * 0.2 }));
        d.text([200, 214], 'wind', { size: 15, role: 'accent', at: 1.4 });
      },
      ['thread', 'glue', 'wind'],
      q(bi('What makes the wind chimes swing?', 'विंड चाइम को कौन झुलाता है?'), [w('the wind'), w('the Moon'), w('the glue')], 0, bi('Moving air, the wind, pushes the shapes.', 'चलती हवा आकारों को धकेलती है।')),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 3,
  subject: 'english',
  number: 11,
  topicId: 'class3.english.11',
  title: chapterTitle(3, 'english', 11),
  sections: [
    { id: 'story', title: bi('The story: Chanda Mama Counts the Stars', 'कहानी: चंदा मामा तारे गिनते हैं'), ref: '11' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '11' },
    { id: 'grammar', title: bi('here and there; counting', 'here और there; गिनती'), ref: '11' },
    { id: 'writing', title: bi('A full moon night', 'पूर्णिमा की रात'), ref: '11' },
    { id: 'craft', title: bi('Let us do: wind chimes', 'आओ करें: विंड चाइम'), ref: '11' },
  ],
  lessons: [counting, forgets, tears, moonShapes, newWords, hereThere, countOrNot, fullMoonNight, windChimes],
};
