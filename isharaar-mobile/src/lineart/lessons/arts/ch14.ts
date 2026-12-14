/**
 * Class 6 Arts, chapter 14: Harmony in Movement (संचलन में सामंजस्य). Book: Class_6_Books/Arts/fhkr114.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch14-`. Test: __tests__/lineart/arts/chapter14.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, thing } from '@/lineart/gen/figures';
import { arrow, c, face, lbl, note } from '@/lineart/gen/arts/ch11-14-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The five story themes the book suggests for a dance-drama (activity 5). */
export const THEMES = ['avoid plastic', 'protect water sources', 'too much mobile use', 'chemical-free grain', 'equality in education'] as const;

/** Facts the book gives (the chapter test checks them). */
export const FACTS = { activities: 6, drumOfBihu: 'dhol', windOfBihu: 'pepa', danceOfGujarat: 'Siddi Dhamal' } as const;

/** A curved horn (pepa), our own drawing: a bent tube that widens at the mouth. */
function horn(d: Draw, at: Pt, s: number, o: { at?: number } = {}): void {
  const [x, y] = at;
  const t = o.at ?? d.t;
  d.path([[x - s, y + s * 0.4], [x - s * 0.4, y + s * 0.1], [x + s * 0.2, y - s * 0.3], [x + s * 0.8, y - s * 0.9]], { at: t, dur: 0.5, stroke: 4 });
  d.path([[x + s * 0.55, y - s * 1.0], [x + s * 1.1, y - s * 0.6]], { at: t + 0.5, dur: 0.2, stroke: 4 });
}

const tradition: Lesson = {
  id: 'arts-ch14-traditional-dance',
  section: 'tradition',
  title: c('Our traditional dances', 'हमारे पारंपरिक नृत्य'),
  steps: [
    step(
      'meaning',
      c('India has a rich tradition of dances. They tell stories and show feelings and spiritual ideas, not just movement.', 'भारत में पारंपरिक नृत्यों की समृद्ध परंपरा है। ये कहानियाँ, भावनाएँ और आध्यात्मिकता व्यक्त करते हैं, केवल संचलन नहीं।'),
      d => {
        front(d, { at: [160, 205], pose: 'armsUp', height: 115 });
        lbl(d, [60, 80], 'stories', 'कहानियाँ', { at: 0.6, size: 16 });
        lbl(d, [260, 80], 'feelings', 'भावनाएँ', { at: 1, size: 16 });
        lbl(d, [60, 150], 'spirit', 'आध्यात्मिकता', { at: 1.4, size: 14 });
        note(d, [255, 150], 24, { at: 1.8 });
      },
      ['traditional', 'dance', 'rich'],
    ),
    step(
      'kinds',
      c('A traditional dance can be a classical dance or a folk dance. Each kind has its own special flavour.', 'पारंपरिक नृत्य शास्त्रीय या लोक नृत्य हो सकता है। हर नृत्य की अपनी अनूठी सुगंध है।'),
      d => {
        d.rect([40, 60], [145, 130], { stroke: 3 });
        lbl(d, [92, 100], 'classical', 'शास्त्रीय', { at: 0.4, size: 16 });
        d.rect([175, 60], [280, 130], { stroke: 3, at: 0.8 });
        lbl(d, [227, 100], 'folk', 'लोक', { at: 1.2, size: 16 });
        lbl(d, [160, 180], 'all are special', 'सभी अनूठे हैं', { at: 1.8, size: 16 });
      },
      ['traditional', 'dance', 'diverse'],
      {
        question: c('A traditional dance can be...', 'पारंपरिक नृत्य क्या हो सकता है?'),
        options: [c('Classical or folk', 'शास्त्रीय या लोक'), c('Only a game', 'केवल खेल')],
        answer: 0,
        why: c('The book says classical or folk.', 'पुस्तक में शास्त्रीय या लोक बताया है।'),
      },
    ),
    step(
      'heritage',
      c('We have many instruments, dresses, languages and beliefs. These dances lift our national and moral unity.', 'हमारे पास असंख्य वाद्ययंत्र, वेशभूषाएँ, भाषाएँ और मान्यताएँ हैं। ऐसे नृत्य हमारी राष्ट्रीय और नैतिक अखंडता को ऊपर उठाते हैं।'),
      d => {
        thing(d, 'drum', { at: [70, 110], size: 28 });
        thing(d, 'flute', { at: [150, 110], size: 28, start: 0.5 });
        thing(d, 'mask', { at: [230, 110], size: 24, start: 1 });
        lbl(d, [160, 175], 'many, but one nation', 'अनेक, पर एक राष्ट्र', { at: 1.6, size: 16 });
      },
      ['cultural heritage', 'diverse', 'moral values'],
    ),
    step(
      'duty',
      c('It is your duty to keep and protect this rich culture of dance.', 'नृत्य की समृद्ध संस्कृति को सुरक्षित और संरक्षित करना आपका दायित्व है।'),
      d => {
        front(d, { at: [100, 205], pose: 'namaste', height: 115 });
        d.circle([230, 120], 40, { stroke: 3, at: 0.8 });
        d.text([230, 128], { en: 'culture', hi: 'संस्कृति' }, { size: 16, at: 1.2 });
        arrow(d, [150, 120], [185, 120], { at: 1.4, dur: 0.3 });
      },
      ['cultural heritage', 'traditional'],
    ),
    step(
      'activity',
      c('Activity: choose a traditional dance and its song from your area. Dance in one rhythm with the main instruments of your area.', 'गतिविधि: अपने क्षेत्र का पारंपरिक नृत्य और उसका गीत चुनो। अपने क्षेत्र के मुख्य वाद्ययंत्रों के साथ एक लय में नृत्य करो।'),
      d => {
        front(d, { at: [90, 205], pose: 'clap', height: 105 });
        note(d, [150, 90], 22, { at: 0.8 });
        thing(d, 'drum', { at: [230, 150], size: 26, start: 1.2 });
        lbl(d, [230, 195], 'one rhythm', 'एक लय', { at: 1.8, size: 14 });
      },
      ['dance', 'practice', 'perform'],
    ),
  ],
};

const instruments: Lesson = {
  id: 'arts-ch14-dance-instruments',
  section: 'tradition',
  title: c('Bihu and Siddi Dhamal', 'बिहू और सिदी धमाल'),
  steps: [
    step(
      'bihu',
      c('Bihu of Assam uses the dhol, a drum, and the pepa. The pepa is a special wind instrument made from buffalo horn.', 'असम के बिहू नृत्य में ढोल और भैंस के सींग से बना अनोखा सुषिर वाद्ययंत्र पेपा उपयोग होता है।'),
      d => {
        thing(d, 'drum', { at: [90, 120], size: 40 });
        lbl(d, [90, 180], 'dhol', 'ढोल', { at: 0.6, size: 18 });
        horn(d, [225, 130], 40, { at: 1 });
        lbl(d, [225, 180], 'pepa (horn)', 'पेपा (सींग)', { at: 1.8, size: 16 });
        lbl(d, [160, 40], 'Bihu, Assam', 'बिहू, असम', { at: 0.2, size: 16 });
      },
      ['dance', 'traditional'],
      {
        question: c('The pepa is made from...', 'पेपा किससे बना होता है?'),
        options: [c('Buffalo horn', 'भैंस का सींग'), c('Paper', 'कागज'), c('Glass', 'काँच')],
        answer: 0,
        why: c('The pepa is a wind instrument from buffalo horn.', 'पेपा भैंस के सींग से बना सुषिर वाद्य है।'),
      },
    ),
    step(
      'siddi',
      c('Siddi Dhamal of Gujarat uses drums that have a skin stretched over them (avanaddha instruments).', 'गुजरात के सिदी धमाल नृत्य में अवनद्ध वाद्यों का प्रयोग होता है, जिन पर खाल मढ़ी होती है।'),
      d => {
        thing(d, 'drum', { at: [80, 120], size: 32 });
        thing(d, 'tabla', { at: [160, 120], size: 32, start: 0.5 });
        thing(d, 'drum', { at: [240, 120], size: 32, start: 1 });
        lbl(d, [160, 40], 'Siddi Dhamal, Gujarat', 'सिदी धमाल, गुजरात', { at: 0.2, size: 16 });
        lbl(d, [160, 180], 'skin drums', 'खाल मढ़े वाद्य', { at: 1.6, size: 16 });
      },
      ['gujarat', 'dance'],
    ),
  ],
};

const ready: Lesson = {
  id: 'arts-ch14-get-ready',
  section: 'getting-ready',
  title: c('Ready to perform', 'प्रदर्शन की तैयारी'),
  steps: [
    step(
      'parts',
      c('A dance is not only steps, beat and music. It also has dress, props, make-up and stage decoration.', 'नृत्य में केवल गति, ताल और संगीत नहीं, वेशभूषा, सहायक सामग्री, सौंदर्य प्रसाधन और मंच सज्जा भी होती है।'),
      d => {
        [['dress', 'वेशभूषा'], ['props', 'सामग्री'], ['make-up', 'शृंगार'], ['stage', 'मंच सज्जा']].forEach(([en, hi], i) => {
          const x = 60 + (i % 2) * 120;
          const y = 70 + Math.floor(i / 2) * 80;
          d.rect([x - 45, y - 25], [x + 45, y + 25], { at: i * 0.5, dur: 0.3 });
          lbl(d, [x, y + 5], en, hi, { at: i * 0.5 + 0.3, size: 14 });
        });
        note(d, [270, 110], 28, { at: 2.4 });
      },
      ['decoration', 'appearance', 'dance'],
    ),
    step(
      'props',
      c('Talk in your group: which things does your dance need? Pots, sticks, rings? What will the dress be?', 'अपने समूह में बात करो: आपके नृत्य में कौन-सी सामग्री चाहिए? बर्तन, छड़ी, अँगूठियाँ? वेशभूषा कैसी होगी?'),
      d => {
        thing(d, 'pot', { at: [70, 120], size: 26 });
        d.line([135, 85], [135, 155], { at: 0.6, stroke: 5 });
        d.circle([210, 120], 20, { at: 1.2, stroke: 4 });
        d.text([275, 130], '?', { size: 44, at: 1.8, stroke: 3 });
        lbl(d, [70, 175], 'pot', 'बर्तन', { at: 0.5, size: 14 });
        lbl(d, [135, 175], 'stick', 'छड़ी', { at: 1, size: 14 });
        lbl(d, [210, 175], 'ring', 'अँगूठी', { at: 1.5, size: 14 });
      },
      ['dance', 'practice'],
    ),
  ],
};

const jewel: Lesson = {
  id: 'arts-ch14-make-jewellery',
  section: 'getting-ready',
  title: c('Make dance jewellery', 'नृत्य के आभूषण बनाओ'),
  steps: [
    step(
      'make',
      c('Make dance jewellery and props yourself. Use cardboard, coloured paper and decorative ribbon.', 'नृत्य के आभूषण और सामग्री स्वयं बनाओ। गत्ता, रंगीन कागज और सजावटी रिबन का उपयोग करो।'),
      d => {
        d.rect([45, 80], [115, 130], { stroke: 3 });
        lbl(d, [80, 108], 'card', 'गत्ता', { at: 0.4, size: 14 });
        d.rect([125, 80], [195, 130], { stroke: 3, at: 0.6 });
        lbl(d, [160, 108], 'paper', 'कागज', { at: 1, size: 14 });
        d.path([[205, 105], [225, 85], [245, 125], [265, 85], [285, 105]], { at: 1.2, dur: 0.6 });
        lbl(d, [245, 150], 'ribbon', 'रिबन', { at: 1.8, size: 14 });
        arrow(d, [160, 160], [160, 190], { at: 2.2, dur: 0.3 });
        lbl(d, [160, 210], 'jewellery', 'आभूषण', { at: 2.5, size: 16 });
      },
      ['decoration', 'necklace'],
    ),
    step(
      'examples',
      c('Examples: a necklace, ear rings, a forehead piece (mangtika), ghungroo bells, a crown or turban.', 'उदाहरण: गले का हार, कान की बाली, मांगटीका, घुँघरू, सिर पर मुकुट या पगड़ी।'),
      d => {
        d.path([[40, 70], [70, 120], [100, 70]], { stroke: 3 });
        ([[50, 85], [60, 105], [70, 120], [80, 105], [90, 85]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 4, { at: 0.2 + i * 0.15, dur: 0.1, fill: 'ink', fillOpacity: 1 }));
        lbl(d, [70, 150], 'necklace', 'हार', { at: 1, size: 14 });
        d.circle([160, 85], 12, { stroke: 3, at: 1.2 });
        d.circle([160, 108], 6, { stroke: 3, at: 1.4 });
        lbl(d, [160, 150], 'ear ring', 'बाली', { at: 1.6, size: 14 });
        d.path([[215, 120], [225, 80], [245, 105], [265, 80], [275, 120], [215, 120]], { stroke: 3, at: 1.8 });
        lbl(d, [245, 150], 'crown', 'मुकुट', { at: 2.2, size: 14 });
        ([[100, 195], [130, 195], [160, 195]] as Pt[]).forEach(([x, y], i) => d.circle([x + 20, y], 8, { at: 2.6 + i * 0.15, dur: 0.1, stroke: 3 }));
        lbl(d, [235, 200], 'ghungroo', 'घुँघरू', { at: 3.2, size: 14 });
      },
      ['necklace', 'decoration', 'appearance'],
      {
        question: c('Which one is worn round the neck?', 'गले में कौन-सा आभूषण पहना जाता है?'),
        options: [c('Necklace', 'हार'), c('Crown', 'मुकुट')],
        answer: 0,
        why: c('A necklace goes round the neck.', 'हार गले में पहना जाता है।'),
      },
    ),
    step(
      'mask',
      c('You can also make a Hanuman face mask or a queen’s crown. Draw or make a model of your favourite piece.', 'तुम हनुमान का मुख-मुखौटा या रानी का मुकुट भी बना सकते हो। अपनी पसंद का आभूषण बनाओ या उसका चित्र बनाओ।'),
      d => {
        thing(d, 'mask', { at: [100, 120], size: 40 });
        lbl(d, [100, 180], 'mask', 'मुखौटा', { at: 0.8, size: 16 });
        d.path([[190, 130], [200, 80], [225, 110], [250, 80], [260, 130], [190, 130]], { stroke: 3, at: 1.2 });
        lbl(d, [225, 160], "queen's crown", 'रानी का मुकुट', { at: 1.8, size: 14 });
      },
      ['decoration', 'appearance'],
    ),
  ],
};

const stage: Lesson = {
  id: 'arts-ch14-stage',
  section: 'stage',
  title: c('Know the stage', 'प्रदर्शन स्थल का ज्ञान'),
  steps: [
    step(
      'entry',
      c('A stage has two sides. Dancers come in from one side and go out on the other, so they do not block each other.', 'मंच के दोनों ओर प्रवेश और निकास होता है। नर्तक एक ओर से आते हैं और दूसरी ओर से जाते हैं।'),
      d => {
        d.rect([50, 50], [270, 150], { stroke: 3 });
        lbl(d, [160, 100], 'stage', 'मंच', { at: 0.4, size: 20 });
        arrow(d, [20, 175], [60, 135], { at: 0.8, dur: 0.4 });
        lbl(d, [45, 200], 'in', 'प्रवेश', { at: 1.2, size: 14 });
        arrow(d, [260, 135], [300, 175], { at: 1.6, dur: 0.4 });
        lbl(d, [275, 200], 'out', 'निकास', { at: 2, size: 14 });
      },
      ['stage', 'perform'],
      {
        question: c('How do dancers use the two sides of the stage?', 'नर्तक मंच के दोनों ओर का उपयोग कैसे करते हैं?'),
        options: [c('In on one side, out on the other', 'एक ओर से आना, दूसरी ओर से जाना'), c('Everyone stays on stage', 'सब मंच पर रहते हैं')],
        answer: 0,
        why: c('Entry and exit are from both sides of the stage.', 'प्रवेश और निकास मंच के दोनों ओर से होता है।'),
      },
    ),
    step(
      'props',
      c('Place the needed props on the stage without disturbing the performance. Practise with them.', 'आवश्यक सामग्री मंच पर बिना प्रदर्शन में बाधा डाले रखो। उनके साथ अभ्यास करो।'),
      d => {
        d.rect([40, 60], [280, 160], { stroke: 3 });
        thing(d, 'pot', { at: [70, 140], size: 14, start: 0.4 });
        thing(d, 'pot', { at: [250, 140], size: 14, start: 0.6 });
        front(d, { at: [160, 160], pose: 'armsOut', height: 80, start: 1 });
        lbl(d, [160, 195], 'props at the edges', 'सामग्री किनारों पर', { at: 1.6, size: 14 });
      },
      ['stage', 'practice'],
    ),
    step(
      'dress',
      c('Design a dress that is easy to dance in. You must be able to lift arms and feet, jump and leap.', 'ऐसा परिधान बनाओ जो नृत्य में सुविधाजनक हो। हाथ और पैर उठाना, कूदना और उछलना आसान हो।'),
      d => {
        front(d, { at: [80, 205], pose: 'armsUp', height: 115 });
        front(d, { at: [240, 205], pose: 'oneLeg', height: 115, start: 0.8 });
        lbl(d, [160, 40], 'easy to move', 'चलने में आसान', { at: 1.6, size: 16 });
        thing(d, 'star', { at: [160, 110], size: 14, start: 2 });
      },
      ['appearance', 'dance'],
    ),
  ],
};

const drama: Lesson = {
  id: 'arts-ch14-dance-drama',
  section: 'drama',
  title: c('Dance-drama', 'नृत्य-नाट्य'),
  steps: [
    step(
      'meaning',
      c('Dance-drama joins dance and drama. Dancers use dance to tell a story or give a message.', 'नृत्य-नाट्य में नृत्य और नाटक का संयोजन होता है। नृत्य के माध्यम से कहानी कही जाती है या संदेश दिया जाता है।'),
      d => {
        lbl(d, [80, 90], 'dance', 'नृत्य', { size: 20, at: 0.3 });
        d.text([160, 95], '+', { size: 28, at: 0.7 });
        lbl(d, [240, 90], 'drama', 'नाटक', { size: 20, at: 1 });
        arrow(d, [160, 115], [160, 150], { at: 1.5, dur: 0.3 });
        lbl(d, [160, 185], 'dance-drama: story or message', 'नृत्य-नाट्य: कहानी या संदेश', { at: 1.9, size: 15 });
      },
      ['dance', 'drama', 'message'],
      {
        question: c('Dance-drama tells a story using...', 'नृत्य-नाट्य किसके माध्यम से कहानी कहता है?'),
        options: [c('Dance', 'नृत्य'), c('Only a book', 'केवल पुस्तक')],
        answer: 0,
        why: c('Dance is the way the story is told.', 'नृत्य ही कहानी कहने का माध्यम है।'),
      },
    ),
    step(
      'tools',
      c('It uses feet, body and hand signs (mudras), with songs and music.', 'इसमें गाने और संगीत के साथ पैरों, शरीर और हस्त मुद्राओं का उपयोग होता है।'),
      d => {
        front(d, { at: [100, 205], pose: 'namaste', height: 115 });
        note(d, [190, 90], 24, { at: 0.8 });
        note(d, [225, 70], 22, { at: 1 });
        lbl(d, [210, 150], 'feet, body, hands', 'पैर, शरीर, हाथ', { at: 1.4, size: 14 });
      },
      ['dance', 'gesture'],
    ),
    step(
      'three',
      c('Dance-drama needs three things: working together (coordination), expression, and help among the artists.', 'नृत्य-नाट्य में समन्वय, अभिव्यक्ति और कलाकारों के बीच सहयोग की आवश्यकता होती है।'),
      d => {
        [['together', 'समन्वय'], ['expression', 'अभिव्यक्ति'], ['help', 'सहयोग']].forEach(([en, hi], i) => {
          const x = 60 + i * 100;
          if (i === 1) face(d, [x, 100], 24, 'smile', { at: i * 0.6 });
          else front(d, { at: [x, 130], pose: i === 0 ? 'clap' : 'armsUp', height: 70, start: i * 0.6 });
          lbl(d, [x, 170], en, hi, { at: i * 0.6 + 0.3, size: 14 });
        });
      },
      ['dance', 'drama', 'group'],
    ),
    step(
      'themes',
      c('A dance-drama can be inspired by many themes, cultures or events from history.', 'नृत्य-नाट्य विभिन्न विषयों, संस्कृतियों या ऐतिहासिक घटनाओं से प्रेरित हो सकते हैं।'),
      d => {
        [['themes', 'विषय'], ['cultures', 'संस्कृतियाँ'], ['history', 'इतिहास']].forEach(([en, hi], i) => {
          d.circle([60 + i * 100, 90], 32, { at: i * 0.5, stroke: 3 });
          lbl(d, [60 + i * 100, 95], en, hi, { at: i * 0.5 + 0.3, size: 13 });
          arrow(d, [60 + i * 100, 125], [160, 165], { at: 1.8 + i * 0.2, dur: 0.3 });
        });
        lbl(d, [160, 200], 'dance-drama', 'नृत्य-नाट्य', { at: 2.8, size: 16 });
      },
      ['drama', 'dance'],
    ),
  ],
};

const story: Lesson = {
  id: 'arts-ch14-nature-story',
  section: 'story',
  title: c('A story for society', 'समाज के लिए कहानी'),
  steps: [
    step(
      'find',
      c('Activity: find a story about nature, the environment or the freedom movement. It should give a message of good values.', 'गतिविधि: प्रकृति, पर्यावरण या स्वतंत्रता आंदोलन की ऐसी कहानी ढूँढ़ो जो नैतिकता का संदेश दे।'),
      d => {
        thing(d, 'book', { at: [90, 120], size: 34 });
        thing(d, 'leaf', { at: [170, 120], size: 28, start: 0.6 });
        thing(d, 'star', { at: [245, 120], size: 20, start: 1.2 });
        lbl(d, [160, 185], 'a story with a message', 'संदेश देती कहानी', { at: 1.8, size: 16 });
      },
      ['message', 'moral values', 'drama'],
    ),
    step(
      'ideas',
      c('Ideas: avoid plastic, protect water sources, too much mobile use, grow chemical-free grain, equality in education.', 'विचार: प्लास्टिक से बचना, जल स्रोतों की रक्षा, मोबाइल का अधिक प्रयोग, रसायन मुक्त अनाज उगाना, शिक्षा में समानता।'),
      d => {
        thing(d, 'bottle', { at: [50, 90], size: 18 });
        thing(d, 'drop', { at: [115, 90], size: 18, start: 0.4 });
        d.rect([160, 70], [185, 112], { stroke: 3, at: 0.8 });
        thing(d, 'plant', { at: [230, 95], size: 22, start: 1.2 });
        thing(d, 'book', { at: [280, 95], size: 16, start: 1.6 });
        ['plastic', 'water', 'mobile', 'grain', 'school'].forEach((en, i) => {
          const hi = ['प्लास्टिक', 'जल', 'मोबाइल', 'अनाज', 'शिक्षा'][i];
          lbl(d, [50 + i * 56, 150], en, hi, { at: 0.5 + i * 0.4, size: 12 });
        });
      },
      ['organic farming', 'moral values', 'message'],
      {
        question: c('Which is one of the story ideas in the book?', 'पुस्तक में कहानी का कौन-सा विचार है?'),
        options: [c('Protect water sources', 'जल स्रोतों की रक्षा'), c('Win a race', 'दौड़ जीतना')],
        answer: 0,
        why: c('Protecting water sources is one of the five ideas.', 'जल स्रोतों की रक्षा पाँच विचारों में एक है।'),
      },
    ),
    step(
      'share',
      c('Choose a story from any textbook. Share it in class and link it to your own area.', 'किसी भी भाषा की पाठ्यपुस्तक से एक कहानी चुनो। उसे कक्षा में साझा करो और अपने क्षेत्र से जोड़ो।'),
      d => {
        thing(d, 'book', { at: [85, 125], size: 36 });
        arrow(d, [130, 125], [185, 125], { at: 0.8, dur: 0.4 });
        front(d, { at: [235, 205], pose: 'wave', height: 110, start: 1.2 });
      },
      ['message', 'group'],
    ),
  ],
};

const script: Lesson = {
  id: 'arts-ch14-script',
  section: 'story',
  title: c('Writing the script', 'पटकथा लिखना'),
  steps: [
    step(
      'meaning',
      c('A written story for a dance-drama is a script (patkatha). It has dialogue, song lines, actions and directions.', 'नृत्य-नाट्य के लिए लिखित कथा को पटकथा कहते हैं। इसमें संवाद, गीत वाक्यांश, क्रियाएँ और निर्देश होते हैं।'),
      d => {
        d.rect([100, 45], [220, 185], { stroke: 3 });
        ['dialogue', 'song', 'actions', 'directions'].forEach((en, i) => {
          const hi = ['संवाद', 'गीत', 'क्रियाएँ', 'निर्देश'][i];
          lbl(d, [160, 80 + i * 28], en, hi, { at: 0.4 + i * 0.4, size: 14 });
        });
      },
      ['scripts', 'dialogue', 'structure'],
      {
        question: c('A written story for a dance-drama is called a...', 'नृत्य-नाट्य की लिखित कथा को क्या कहते हैं?'),
        options: [c('Script (patkatha)', 'पटकथा'), c('Costume', 'वेशभूषा')],
        answer: 0,
        why: c('A script holds dialogue, songs, actions and directions.', 'पटकथा में संवाद, गीत, क्रियाएँ और निर्देश होते हैं।'),
      },
    ),
    step(
      'dialogue',
      c('In dance, talk is mostly with hand signs and face expression. Words can also be used.', 'नृत्य में संवाद अधिकतर हस्त मुद्राओं और मुखाभिनय से होता है। शब्दों का प्रयोग भी हो सकता है।'),
      d => {
        front(d, { at: [90, 205], pose: 'namaste', height: 105 });
        face(d, [210, 100], 30, 'wonder', { at: 0.8 });
        lbl(d, [90, 50], 'hand signs', 'हस्त मुद्राएँ', { at: 1.2, size: 14 });
        lbl(d, [210, 155], 'face', 'मुख के भाव', { at: 1.6, size: 14 });
      },
      ['dialogue', 'gesture', 'dance'],
    ),
    step(
      'write',
      c('When you write the script, think about hand signs, characters, dress, props, the stage and dialogue.', 'पटकथा लिखते समय हस्त मुद्राओं, पात्रों, वेशभूषा, सामग्री, मंच और संवाद पर ध्यान दो।'),
      d => {
        ['hand signs', 'characters', 'dress', 'props', 'stage', 'dialogue'].forEach((en, i) => {
          const hi = ['हस्त मुद्राएँ', 'पात्र', 'वेशभूषा', 'सामग्री', 'मंच', 'संवाद'][i];
          const x = 70 + (i % 3) * 90;
          const y = 80 + Math.floor(i / 3) * 70;
          d.rect([x - 40, y - 22], [x + 40, y + 22], { at: i * 0.35, dur: 0.2 });
          lbl(d, [x, y + 5], en, hi, { at: i * 0.35 + 0.2, size: 12 });
        });
      },
      ['scripts', 'dialogue', 'structure'],
    ),
  ],
};

const rhythm: Lesson = {
  id: 'arts-ch14-rhythm-face',
  section: 'story',
  title: c('Rhythm and faces in the drama', 'नाट्य में लय और भाव'),
  steps: [
    step(
      'bol',
      c('Practise hand signs, face, steps and walk in the poem. Use spoken beats like ta-ka-dhi-mi and sargam to set the rhythm.', 'मुख, चरण, चाल और हस्त मुद्रा के तत्वों का अभ्यास करो। त-क-धी-मी जैसे बोल और सरगम से लय बनाओ।'),
      d => {
        ['ta', 'ka', 'dhi', 'mi'].forEach((t, i) => {
          d.circle([70 + i * 60, 110], 24, { at: i * 0.5, stroke: 3 });
          d.text([70 + i * 60, 117], { en: t, hi: ['त', 'क', 'धी', 'मी'][i] ?? t }, { size: 20, at: i * 0.5 + 0.2 });
        });
        lbl(d, [160, 175], 'speak the beats', 'बोल बोलो', { at: 2.4, size: 16 });
      },
      ['beat', 'practice', 'element'],
      {
        question: c('Which one is a spoken beat?', 'इनमें कौन-सा बोल है?'),
        options: [c('ta-ka-dhi-mi', 'त-क-धी-मी'), c('one-two-red', 'एक-दो-लाल')],
        answer: 0,
        why: c('Ta-ka-dhi-mi is a set of spoken beats.', 'त-क-धी-मी लय के बोल हैं।'),
      },
    ),
    step(
      'face',
      c('Practise the faces too. Face expression is the main part of a dance-drama.', 'मुख के भावों का अभ्यास करो। यह नाट्य का प्रमुख तत्व है।'),
      d => {
        (['smile', 'sad', 'angry', 'wonder'] as const).forEach((k, i) => face(d, [60 + i * 68, 110], 26, k, { at: i * 0.5 }));
        lbl(d, [160, 175], 'practise every face', 'हर भाव का अभ्यास', { at: 2.4, size: 16 });
      },
      ['dance', 'practice', 'drama'],
    ),
    step(
      'team',
      c('For a good drama, everyone must work together.', 'नाट्य के अच्छे परिणाम के लिए सबको मिलकर काम करना होगा।'),
      d => {
        [60, 110, 160, 210, 260].forEach((x, i) => front(d, { at: [x, 190], pose: i % 2 ? 'armsUp' : 'clap', height: 90, start: i * 0.3 }));
        lbl(d, [160, 50], 'together', 'मिलकर', { at: 1.8, size: 20 });
      },
      ['group', 'drama'],
    ),
  ],
};

const perform: Lesson = {
  id: 'arts-ch14-practise-perform',
  section: 'perform',
  title: c('Compose, practise, perform', 'संरचना, अभ्यास, प्रदर्शन'),
  steps: [
    step(
      'compose',
      c('Sit together as a class group and plan the drama with dialogue, rhythmic music, dance rhythm and movement.', 'कक्षा में एक समूह में बैठकर नाट्य की संरचना करो, जिसमें संवाद, लयबद्ध संगीत, नृत्य की लय और संचलन हों।'),
      d => {
        [60, 110, 160, 210, 260].forEach((x, i) => front(d, { at: [x, 170], pose: 'sitCrossed', height: 70, start: i * 0.3 }));
        ['dialogue', 'music', 'rhythm', 'movement'].forEach((en, i) => lbl(d, [55 + i * 70, 60], en, ['संवाद', 'संगीत', 'लय', 'संचलन'][i], { at: 1.6 + i * 0.3, size: 12 }));
      },
      ['structure', 'group', 'drama'],
    ),
    step(
      'props',
      c('At this step look at props, dress, jewellery and stage decoration. Practise with the props on stage.', 'इस चरण में सामग्री, वेशभूषा, आभूषण और मंच सज्जा पर ध्यान दो। मंच पर सामग्री के साथ अभ्यास करो।'),
      d => {
        d.rect([40, 60], [280, 160], { stroke: 3 });
        front(d, { at: [110, 160], pose: 'star', height: 85, start: 0.5 });
        thing(d, 'pot', { at: [210, 140], size: 16, start: 1 });
        lbl(d, [160, 195], 'practise with props', 'सामग्री के साथ अभ्यास', { at: 1.6, size: 14 });
      },
      ['stage', 'practice', 'decoration'],
    ),
    step(
      'practise',
      c('Practice, practice, practice! Practice is the key to success.', 'अभ्यास! अभ्यास! अभ्यास! अभ्यास सफलता की कुंजी है।'),
      d => {
        thing(d, 'star', { at: [160, 45], size: 18 });
        ['1', '2', '3'].forEach((n, i) => {
          front(d, { at: [80 + i * 80, 200], pose: i === 1 ? 'tree' : 'armsUp', height: 90, start: 0.6 + i * 0.5 });
          d.text([80 + i * 80, 100], n, { size: 20, at: 0.6 + i * 0.5 });
        });
      },
      ['practice', 'perform'],
      {
        question: c('What is the key to success?', 'सफलता की कुंजी क्या है?'),
        options: [c('Practice', 'अभ्यास'), c('Luck only', 'केवल भाग्य')],
        answer: 0,
        why: c('The book says practice is the key to success.', 'पुस्तक में अभ्यास को सफलता की कुंजी बताया है।'),
      },
    ),
    step(
      'show',
      c('Then rehearse on the stage. Perform your drama to the audience in your class or other places.', 'फिर मंच पर पूर्व अभ्यास करो। अपना नाटक कक्षा या अन्य स्थानों पर दर्शकों के सामने प्रस्तुत करो।'),
      d => {
        d.rect([50, 50], [270, 120], { stroke: 3 });
        front(d, { at: [160, 120], pose: 'armsUp', height: 62, start: 0.4 });
        [70, 115, 160, 205, 250].forEach((x, i) => d.circle([x, 175], 11, { at: 1 + i * 0.2, dur: 0.2, stroke: 3 }));
        lbl(d, [160, 210], 'audience', 'दर्शक', { at: 2.4, size: 14 });
        lbl(d, [160, 38], 'stage', 'मंच', { at: 0.2, size: 14 });
      },
      ['perform', 'stage'],
    ),
  ],
};


export const CHAPTER_14: Chapter = {
  subject: 'arts',
  number: 14,
  topicId: 'class6.arts.14',
  title: { en: 'Harmony in Movement', hi: 'संचलन में सामंजस्य' },
  sections: [
    { id: 'tradition', title: c('Traditional dances', 'पारंपरिक नृत्य'), ref: '14' },
    { id: 'getting-ready', title: c('Dress and props', 'वेशभूषा और सामग्री'), ref: '14' },
    { id: 'stage', title: c('The stage', 'मंच'), ref: '14' },
    { id: 'drama', title: c('Dance-drama', 'नृत्य-नाट्य'), ref: '14' },
    { id: 'story', title: c('Story and script', 'कहानी और पटकथा'), ref: '14' },
    { id: 'perform', title: c('Practise and perform', 'अभ्यास और प्रदर्शन'), ref: '14' },
  ],
  lessons: [tradition, instruments, ready, jewel, stage, drama, story, script, rhythm, perform],
};
