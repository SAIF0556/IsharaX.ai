/**
 * Class 6 Hindi, chapter 5: Rahim's Couplets (रहीम के दोहे). Book: Class_6_Books/Hindi/fhml105.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch5-`. Test: __tests__/lineart/hindi/chapter5.test.ts.
 * Each couplet is retold in simple words (at most a line of the poem is quoted); every picture is drawn here.
 */
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { BULB, NEEDLE, SHEET, SWORD, thread } from '@/lineart/gen/hindi/ch567-glyphs';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const c = (en: string, hi: string): Bi => ({ en, hi });

/** The three meanings of 'paani' in the couplet, as the book lists them. */
export const PAANI_MEANINGS = ['सम्मान', 'जल', 'चमक'] as const;
/** The six couplets the lesson teaches, in the book's order. */
export const COUPLET_TOPICS = ['सुई-तलवार', 'तरुवर-सरवर', 'प्रेम का धागा', 'पानी', 'विपदा', 'जीभ'] as const;

const poet: Lesson = {
  id: 'hindi-ch5-poet',
  section: 'poet',
  title: c('Rahim, the poet', 'कवि रहीम'),
  steps: [
    step(
      'who',
      c('Rahim was a famous poet of the Bhakti period. He was born in the 16th century.', 'रहीम भक्तिकाल के प्रसिद्ध कवि थे। उनका जन्म 16वीं शताब्दी में हुआ था।'),
      d => {
        person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 120, holding: 'book' });
        ground(d);
        thing(d, 'sun', { at: [250, 60], size: 20 });
        d.at(0.8).text([250, 110], c('16th century', '16वीं सदी'), { size: 14, role: 'accent' });
      },
      ['century'],
    ),
    step(
      'wrote',
      c('He wrote about good conduct, love and God. He wrote in Awadhi and Braj languages.', 'उन्होंने नीति, प्रेम और भक्ति पर लिखा। उन्होंने अवधी और ब्रजभाषा में कविताएँ लिखीं।'),
      d => {
        thing(d, 'book', { at: [160, 80], size: 30 });
        d.at(0.6).text([70, 160], c('conduct', 'नीति'), { size: 15, role: 'primary' });
        d.at(1.0).text([160, 160], c('love', 'प्रेम'), { size: 15, role: 'primary' });
        d.at(1.4).text([250, 160], c('God', 'भक्ति'), { size: 15, role: 'primary' });
        d.at(1.8).text([110, 200], c('Awadhi', 'अवधी'), { size: 15, role: 'accent' });
        d.at(2.2).text([215, 200], c('Braj', 'ब्रजभाषा'), { size: 15, role: 'accent' });
      },
      ['love'],
      {
        question: c('In which period was Rahim a poet?', 'रहीम किस काल के कवि थे?'),
        options: [c('Bhakti period', 'भक्तिकाल'), c('Today', 'आज का समय')],
        answer: 0,
        why: c('Rahim was a poet of the Bhakti period.', 'रहीम भक्तिकाल के कवि थे।'),
      },
    ),
    step(
      'doha',
      c('A couplet (doha) has two lines. It says one big idea in a few words.', 'दोहा दो पंक्तियों का होता है। यह कम शब्दों में एक बड़ी बात कहता है।'),
      d => {
        d.line([50, 90], [270, 90], { role: 'primary', stroke: 4 });
        d.at(0.8).line([50, 130], [270, 130], { role: 'primary', stroke: 4 });
        d.at(1.4).text([160, 80], c('line 1', 'पहली पंक्ति'), { size: 14 });
        d.at(1.8).text([160, 160], c('line 2', 'दूसरी पंक्ति'), { size: 14 });
        d.at(2.2).text([160, 200], c('doha = 2 lines', 'दोहा = 2 पंक्तियाँ'), { size: 16, role: 'accent' });
      },
    ),
  ],
};

const needleSword: Lesson = {
  id: 'hindi-ch5-needle-sword',
  section: 'couplets',
  title: c('The needle and the sword', 'सुई और तलवार'),
  steps: [
    step(
      'big-small',
      c('A sword is big. A needle is small. Rahim says: do not throw away the small thing.', 'तलवार बड़ी है। सुई छोटी है। रहीम कहते हैं: छोटी चीज़ को फेंको मत।'),
      d => {
        glyph(d, SWORD, { at: [100, 105], size: 60 });
        d.at(0.8);
        glyph(d, NEEDLE, { at: [230, 105], size: 24 });
        d.at(1.4).text([100, 195], c('sword', 'तलवार'), { size: 16 });
        d.at(1.6).text([230, 195], c('needle', 'सुई'), { size: 16 });
      },
      ['needle'],
    ),
    step(
      'sew',
      c('A needle sews cloth. It joins. A sword cannot do this work.', 'सुई कपड़ा सिलती है। वह जोड़ती है। तलवार यह काम नहीं कर सकती।'),
      d => {
        d.line([70, 120], [250, 120], { role: 'grid', stroke: 3 });
        glyph(d, NEEDLE, { at: [100, 100], size: 22, role: 'primary' });
        d.at(0.6);
        for (let i = 0; i < 6; i++) {
          d.line([90 + i * 28, 112], [104 + i * 28, 128], { role: 'primary', stroke: 3, at: 0.6 + i * 0.3, dur: 0.3 });
        }
        d.at(2.6).text([160, 175], c('needle: joins', 'सुई: जोड़ती है'), { size: 16, role: 'primary' });
      },
      ['needle', 'work'],
    ),
    step(
      'cut',
      c('A sword cuts. A needle cannot cut a thing in two. Each one has its own work.', 'तलवार काटती है। सुई चीज़ को दो भाग नहीं कर सकती। सबका अपना काम है।'),
      d => {
        d.line([70, 120], [250, 120], { role: 'ink', stroke: 6 });
        glyph(d, SWORD, { at: [160, 80], size: 36, role: 'accent', move: { at: 0.6, dur: 0.8, translate: [0, 28] } });
        d.at(1.8).line([160, 110], [160, 140], { role: 'accent', stroke: 3, dash: true });
        d.at(2.0).text([160, 185], c('sword: cuts', 'तलवार: काटती है'), { size: 16, role: 'accent' });
      },
      ['work'],
    ),
    step(
      'meaning',
      c('The message: every thing, big or small, has its own use. Respect all.', 'भाव: हर छोटी-बड़ी चीज़ का अपना महत्व है। सबका सम्मान करो।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [100, 196], scale: 1.2 });
        d.at(0.8);
        animal(d, 'ant', { at: [235, 196], scale: 0.9 });
        d.at(1.4).text([100, 222], c('big', 'बड़ा'), { size: 15 });
        d.at(1.6).text([235, 222], c('small', 'छोटा'), { size: 15 });
        d.at(2.0).text([165, 60], c('both matter', 'दोनों ज़रूरी'), { size: 18, role: 'accent' });
      },
      ['respect'],
      {
        question: c('What does the needle-and-sword couplet teach?', 'सुई-तलवार वाला दोहा क्या सिखाता है?'),
        options: [
          c('Every thing has its own use', 'हर चीज़ का अपना महत्व है'),
          c('A sword is better than a needle', 'तलवार सुई से अच्छी है'),
          c('Small things are useless', 'छोटी चीज़ें बेकार हैं'),
        ],
        answer: 0,
        why: c('Sewing needs a needle, cutting needs a sword.', 'सिलाई सुई से होती है, काटना तलवार से।'),
      },
    ),
  ],
};

const treePond: Lesson = {
  id: 'hindi-ch5-tree-pond',
  section: 'couplets',
  title: c('The tree and the pond', 'पेड़ और तालाब'),
  steps: [
    step(
      'tree',
      c('A tree gives fruit. The tree does not eat its own fruit. The fruit is for others.', 'पेड़ फल देता है। पेड़ अपना फल खुद नहीं खाता। फल दूसरों के लिए है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [100, 196], size: 55 });
        d.at(0.8);
        thing(d, 'apple', { at: [100, 100], size: 12, move: { at: 0.8, dur: 1.2, translate: [70, 78] } });
        person(d, { at: [255, 196], pose: 'eat', look: 'girl', height: 100, start: 2.2 });
      },
      ['work'],
    ),
    step(
      'pond',
      c('A pond holds water. The pond does not drink its own water. People and animals drink it.', 'तालाब में पानी होता है। तालाब अपना पानी खुद नहीं पीता। लोग और जानवर उसे पीते हैं।'),
      d => {
        ground(d);
        thing(d, 'water', { at: [95, 150], size: 50 });
        d.at(0.8);
        person(d, { at: [225, 196], pose: 'bend', look: 'boy', height: 100 });
        animal(d, 'cow', { at: [285, 196], scale: 0.6, facing: 'left', start: 1.4 });
      },
    ),
    step(
      'wise',
      c('Wise people (sujan) are like this. They keep their wealth to help other people.', 'समझदार लोग (सुजान) ऐसे ही होते हैं। वे दूसरों की भलाई के लिए संपत्ति जोड़ते हैं।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'hold', look: 'adult', height: 115, holding: 'basket' });
        d.at(1.0);
        thing(d, 'food', { at: [160, 150], size: 14, move: { at: 1.0, dur: 1.0, translate: [50, 0] } });
        person(d, { at: [255, 196], pose: 'catch', look: 'boy', height: 95, start: 1.4, facing: 'left' });
        d.at(2.4).text([165, 60], c('for others', 'दूसरों के लिए'), { size: 18, role: 'accent' });
      },
      ['property'],
      {
        question: c('What does the tree teach?', 'पेड़ हमें क्या सिखाता है?'),
        options: [c('Give to others', 'दूसरों को देना'), c('Keep everything', 'सब अपने पास रखना'), c('Eat quickly', 'जल्दी खाना')],
        answer: 0,
        why: c('The tree does not eat its own fruit.', 'पेड़ अपना फल खुद नहीं खाता।'),
      },
    ),
  ],
};

const threadLove: Lesson = {
  id: 'hindi-ch5-thread',
  section: 'couplets',
  title: c('The thread of love', 'प्रेम का धागा'),
  steps: [
    step(
      'whole',
      c('Love is like a fine thread. A whole thread joins two things together.', 'प्रेम एक महीन धागे जैसा है। पूरा धागा दो चीज़ों को जोड़े रखता है।'),
      d => {
        d.circle([60, 120], 18, { role: 'ink', stroke: 3 });
        d.circle([260, 120], 18, { role: 'ink', stroke: 3 });
        thread(d, [78, 120], [242, 120], { at: 0.5, dur: 1 });
        d.at(1.6).text([160, 175], c('love = thread', 'प्रेम = धागा'), { size: 18, role: 'primary' });
      },
      ['thread', 'love'],
    ),
    step(
      'break',
      c('Do not pull the thread hard. It will snap. A snapped thread is hard to join.', 'धागे को झटके से मत खींचो। वह टूट जाएगा। टूटा धागा जोड़ना कठिन है।'),
      d => {
        d.circle([60, 120], 18, { role: 'ink', stroke: 3 });
        d.circle([260, 120], 18, { role: 'ink', stroke: 3 });
        thread(d, [78, 120], [158, 120], { at: 0, dur: 0.3 });
        thread(d, [162, 120], [242, 120], { at: 0, dur: 0.3 });
        d.at(0.8).line([140, 90], [180, 150], { role: 'accent', stroke: 3 });
        d.at(1.0).line([150, 150], [170, 90], { role: 'accent', stroke: 3 });
        d.at(1.6).text([160, 185], c('snapped', 'टूट गया'), { size: 18, role: 'accent' });
      },
      ['break', 'thread'],
    ),
    step(
      'knot',
      c('If we tie it again, a knot (gaanth) stays. A hurt in love stays like a knot.', 'अगर जोड़ें, तो गाँठ पड़ जाती है। रिश्ते में चोट गाँठ की तरह रह जाती है।'),
      d => {
        d.circle([60, 120], 18, { role: 'ink', stroke: 3 });
        d.circle([260, 120], 18, { role: 'ink', stroke: 3 });
        thread(d, [78, 120], [145, 120], { at: 0, dur: 0.3 });
        thread(d, [175, 120], [242, 120], { at: 0, dur: 0.3 });
        d.at(0.8).circle([160, 120], 14, { role: 'accent', stroke: 4, dur: 0.6 });
        d.at(1.6).text([160, 175], c('knot', 'गाँठ'), { size: 18, role: 'accent' });
      },
      ['thread'],
      {
        question: c('What stays when a broken thread is tied?', 'टूटा धागा जोड़ने पर क्या रह जाता है?'),
        options: [c('A knot', 'गाँठ'), c('Nothing', 'कुछ नहीं')],
        answer: 0,
        why: c('A knot stays, so care for love and friends.', 'गाँठ रह जाती है, इसलिए रिश्तों को सहेजकर रखो।'),
      },
    ),
    step(
      'care',
      c('The message: keep love and relations safe. Do not break them in anger.', 'भाव: प्रेम और रिश्तों को सहेजकर रखो। गुस्से में उन्हें मत तोड़ो।'),
      d => {
        front(d, { at: [100, 196], pose: 'namaste', height: 110 });
        front(d, { at: [220, 196], pose: 'namaste', height: 110, start: 0.6 });
        thread(d, [130, 120], [190, 120], { at: 1.2, dur: 0.8 });
      },
      ['love'],
    ),
  ],
};

const paani: Lesson = {
  id: 'hindi-ch5-paani',
  section: 'couplets',
  title: c('Three meanings of paani', 'पानी के तीन अर्थ'),
  steps: [
    step(
      'honour',
      c('"Paani" can mean honour (samman). Keep your honour. Without it a person is empty.', '"पानी" का एक अर्थ है सम्मान। अपना सम्मान बनाए रखो। उसके बिना मनुष्य सूना है।'),
      d => {
        front(d, { at: [160, 196], pose: 'namaste', height: 120 });
        d.at(0.8).text([160, 50], c('paani = honour', 'पानी = सम्मान'), { size: 18, role: 'accent' });
      },
      ['respect'],
    ),
    step(
      'water',
      c('"Paani" can mean water (jal). Without water, flour (chun) cannot become dough.', '"पानी" का दूसरा अर्थ है जल। पानी के बिना चून (आटा) गूँधा नहीं जा सकता।'),
      d => {
        thing(d, 'drop', { at: [90, 110], size: 26 });
        d.at(0.8);
        thing(d, 'bowl', { at: [225, 120], size: 30 });
        d.at(1.4).text([90, 175], c('paani = water', 'पानी = जल'), { size: 16, role: 'primary' });
        d.at(1.6).text([225, 175], c('flour', 'चून'), { size: 16 });
      },
      ['water'],
    ),
    step(
      'shine',
      c('"Paani" can mean shine (chamak). A pearl (moti) without shine is worth nothing.', '"पानी" का तीसरा अर्थ है चमक। बिना चमक के मोती का कोई मूल्य नहीं।'),
      d => {
        d.circle([160, 115], 30, { role: 'ink', stroke: 3 });
        d.text([160, 121], c('pearl', 'मोती'), { size: 15 });
        d.at(0.6);
        [[0, -52], [37, -37], [52, 0], [-37, -37], [-52, 0]].forEach(([x = 0, y = 0], i) => {
          d.line([160 + x * 0.75, 115 + y * 0.75], [160 + x, 115 + y], { role: 'accent', stroke: 3, at: 0.6 + i * 0.2, dur: 0.2 });
        });
        d.at(2).text([160, 195], c('paani = shine', 'पानी = चमक'), { size: 18, role: 'accent' });
      },
    ),
    step(
      'three',
      c('One word, three meanings: honour, water, shine. Moti, manush and chun all need their paani.', 'एक शब्द, तीन अर्थ: सम्मान, जल, चमक। मोती, मनुष्य और चून तीनों को पानी चाहिए।'),
      d => {
        d.text([60, 80], c('moti', 'मोती'), { size: 16 });
        d.at(0.5).text([160, 80], c('manush', 'मनुष्य'), { size: 16 });
        d.at(1.0).text([260, 80], c('chun', 'चून'), { size: 16 });
        d.at(1.5).text([60, 130], c('shine', 'चमक'), { size: 16, role: 'accent' });
        d.at(2.0).text([160, 130], c('honour', 'सम्मान'), { size: 16, role: 'accent' });
        d.at(2.5).text([260, 130], c('water', 'जल'), { size: 16, role: 'accent' });
      },
      ['respect'],
      {
        question: c('How many meanings of "paani" are in this couplet?', 'इस दोहे में "पानी" के कितने अर्थ हैं?'),
        options: [c('3', '3'), c('1', '1'), c('2', '2')],
        answer: 0,
        why: c('Honour, water and shine: three meanings.', 'सम्मान, जल और चमक: तीन अर्थ।'),
      },
    ),
  ],
};

const trouble: Lesson = {
  id: 'hindi-ch5-trouble',
  section: 'couplets',
  title: c('Trouble and true friends', 'विपदा और सच्चे मित्र'),
  steps: [
    step(
      'short',
      c('Trouble for a few days is good. It shows who is ours and who is not.', 'थोड़े दिन की विपदा भी अच्छी है। उससे पता चलता है कि कौन अपना है, कौन नहीं।'),
      d => {
        thing(d, 'cloud', { at: [160, 55], size: 30 });
        thing(d, 'rain', { at: [160, 100], size: 22, start: 0.6 });
        d.at(1.4).text([160, 200], c('trouble', 'विपदा'), { size: 18, role: 'accent' });
      },
      ['crisis'],
    ),
    step(
      'friend',
      c('One friend stays beside you in trouble. Another walks away. The one who stays is true.', 'विपदा में एक मित्र साथ रहता है। दूसरा चला जाता है। जो साथ रहे, वही सच्चा मित्र है।'),
      d => {
        ground(d);
        thing(d, 'cloud', { at: [110, 40], size: 24 });
        person(d, { at: [95, 196], pose: 'stand', look: 'boy', height: 100 });
        person(d, { at: [135, 196], pose: 'stand', look: 'girl', height: 100, start: 0.6, facing: 'left' });
        person(d, { at: [270, 196], pose: 'walk', look: 'boy', height: 100, start: 1.2, move: { at: 1.2, dur: 1.5, translate: [20, 0] } });
        d.at(2.4).text([115, 225], c('true friends', 'सच्चे मित्र'), { size: 14, role: 'primary' });
      },
      ['love'],
      {
        question: c('Who is a true friend?', 'सच्चा मित्र कौन है?'),
        options: [c('One who stays in trouble', 'जो विपदा में साथ रहे'), c('One who leaves in trouble', 'जो विपदा में छोड़ दे'), c('One who only plays with us', 'जो बस साथ खेले')],
        answer: 0,
        why: c('Trouble is the test (kasauti) of friends.', 'विपदा मित्रों की कसौटी है।'),
      },
    ),
    step(
      'test',
      c('A touchstone (kasauti) tests gold. Trouble tests friends. True friends pass the test.', 'कसौटी पर सोना परखा जाता है। विपदा में मित्र परखे जाते हैं। सच्चे मित्र खरे उतरते हैं।'),
      d => {
        d.rect([80, 120], [160, 150], { role: 'ink', stroke: 3 });
        d.at(0.6).line([95, 135], [145, 135], { role: 'accent', stroke: 5 });
        d.at(1.2).text([120, 100], c('kasauti', 'कसौटी'), { size: 16 });
        d.at(1.6).text([120, 175], c('gold', 'सोना'), { size: 15, role: 'accent' });
        front(d, { at: [240, 196], pose: 'wave', height: 100, start: 1.8 });
      },
    ),
  ],
};

const tongue: Lesson = {
  id: 'hindi-ch5-tongue',
  section: 'couplets',
  title: c('Think before you speak', 'सोच-समझकर बोलो'),
  steps: [
    step(
      'say',
      c('The tongue is careless (bavri). It says anything. Its words fly far, to the sky and the earth below.', 'जीभ बावरी है। वह कुछ भी कह देती है। उसकी बातें आकाश और पाताल तक पहुँच जाती हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'boy', height: 105 });
        d.at(0.8).line([125, 110], [200, 80], { role: 'accent', stroke: 3 });
        d.at(1.1).line([125, 120], [210, 120], { role: 'accent', stroke: 3 });
        d.at(1.4).line([125, 130], [200, 165], { role: 'accent', stroke: 3 });
        d.at(1.8).text([270, 78], c('sky', 'सरग'), { size: 15 });
        d.at(2.0).text([270, 178], c('below', 'पताल'), { size: 15 });
      },
      ['tongue', 'speak speech'],
    ),
    step(
      'stays',
      c('The tongue says it and goes back inside the mouth. It stays safe.', 'जीभ बोलकर मुँह के अंदर लौट जाती है। वह सुरक्षित रहती है।'),
      d => {
        d.circle([160, 105], 58, { role: 'ink', stroke: 3 });
        d.at(0.4).path([[125, 125], [160, 145], [195, 125]], { role: 'ink', stroke: 3 });
        d.at(0.8).path([[145, 128], [160, 112], [175, 128]], { role: 'accent', stroke: 4 });
        d.at(1.6).text([160, 215], c('tongue stays inside', 'जीभ अंदर रहती है'), { size: 16, role: 'accent' });
      },
      ['tongue'],
    ),
    step(
      'head',
      c('But the head gets the blame for a bad word. Careless words bring trouble.', 'पर बुरी बात की सज़ा सिर को मिलती है। बिना सोचे शब्द मुसीबत लाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 105 });
        d.at(0.8);
        thing(d, 'arrow', { at: [160, 50], size: 14, rotate: 90 });
        d.at(1.4).text([160, 28], c('trouble', 'मुसीबत'), { size: 16, role: 'accent' });
      },
      ['skull'],
    ),
    step(
      'think',
      c('The message: think first, then speak. Careful words keep us safe.', 'भाव: पहले सोचो, फिर बोलो। सोच-समझकर बोलना हमें बचाता है।'),
      d => {
        front(d, { at: [110, 196], pose: 'stand', height: 115 });
        d.at(0.8).text([220, 90], c('think', 'सोचो'), { size: 20, role: 'primary' });
        d.at(1.6).text([220, 140], c('then speak', 'फिर बोलो'), { size: 20, role: 'accent' });
      },
      ['speak speech'],
      {
        question: c('What is the message of the tongue couplet?', 'जीभ वाले दोहे का भाव क्या है?'),
        options: [
          c('Think before speaking', 'सोच-समझकर बोलना चाहिए'),
          c('Speak very softly', 'धीरे-धीरे बोलना चाहिए'),
          c('Always speak loudly', 'हमेशा ज़ोर से बोलना चाहिए'),
        ],
        answer: 0,
        why: c('Words cannot be taken back, so think first.', 'बोली हुई बात लौटती नहीं, इसलिए पहले सोचो।'),
      },
    ),
  ],
};

const words: Lesson = {
  id: 'hindi-ch5-words',
  section: 'words',
  title: c('Words of the couplets', 'दोहों के शब्द'),
  steps: [
    step(
      'tarvar',
      c('Taruvar means tree (ped). Sarvar means pond (talaab).', 'तरुवर का अर्थ पेड़ है। सरवर का अर्थ तालाब है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [90, 196], size: 45 });
        thing(d, 'water', { at: [235, 165], size: 40 });
        d.at(0.8).text([90, 222], c('taruvar = tree', 'तरुवर = पेड़'), { size: 14 });
        d.at(1.2).text([235, 222], c('sarvar = pond', 'सरवर = तालाब'), { size: 14 });
      },
      ['water'],
    ),
    step(
      'bipati',
      c('Bipati means trouble (musibat). Sujan means a wise person (samajhdar).', 'बिपति का अर्थ मुसीबत है। सुजान का अर्थ समझदार व्यक्ति है।'),
      d => {
        ground(d);
        thing(d, 'cloud', { at: [90, 60], size: 28 });
        thing(d, 'rain', { at: [90, 105], size: 20, start: 0.4 });
        glyph(d, BULB, { at: [235, 52], size: 22, start: 0.8, role: 'accent' });
        person(d, { at: [235, 196], pose: 'stand', look: 'adult', height: 90, start: 0.8 });
        d.at(1.4).text([90, 222], c('bipati = trouble', 'बिपति = मुसीबत'), { size: 14 });
        d.at(1.6).text([235, 225], c('sujan = wise', 'सुजान = समझदार'), { size: 14 });
      },
    ),
    step(
      'saanche',
      c('Saanche means true (sachche). Kapaal means forehead (maatha).', 'साँचे का अर्थ सच्चे है। कपाल का अर्थ माथा है।'),
      d => {
        d.circle([95, 105], 40, { role: 'ink', stroke: 3 });
        d.at(0.5).line([75, 80], [115, 80], { role: 'accent', stroke: 5 });
        d.at(1.0).text([95, 190], c('kapaal = forehead', 'कपाल = माथा'), { size: 14 });
        d.at(1.3).path([[205, 110], [225, 135], [265, 85]], { role: 'primary', stroke: 6 });
        d.at(1.8).text([235, 190], c('saanche = true', 'साँचे = सच्चे'), { size: 14 });
      },
      ['skull'],
      {
        question: c('What does "sujan" mean?', '"सुजान" का क्या अर्थ है?'),
        options: [c('A wise person', 'समझदार व्यक्ति'), c('A pond', 'तालाब'), c('Trouble', 'मुसीबत')],
        answer: 0,
        why: c('Sujan is a wise person.', 'सुजान समझदार व्यक्ति को कहते हैं।'),
      },
    ),
  ],
};

const manyMeanings: Lesson = {
  id: 'hindi-ch5-many-meanings',
  section: 'words',
  title: c('One word, many meanings', 'शब्द एक, अर्थ अनेक'),
  steps: [
    step(
      'phal',
      c('"Phal" can be a fruit that we eat. It can also be a result of work.', '"फल" खाने वाला फल हो सकता है। वह मेहनत का परिणाम भी हो सकता है।'),
      d => {
        thing(d, 'apple', { at: [90, 110], size: 28 });
        d.at(0.8).text([90, 170], c('fruit', 'खाने का फल'), { size: 15 });
        d.at(1.2).path([[205, 120], [225, 145], [265, 95]], { role: 'primary', stroke: 6 });
        d.at(1.8).text([235, 170], c('result', 'परिणाम'), { size: 15 });
      },
    ),
    step(
      'patr',
      c('"Patra" can be a leaf. It can also be a letter.', '"पत्र" पत्ता हो सकता है। वह चिट्ठी भी हो सकता है।'),
      d => {
        thing(d, 'leaf', { at: [90, 110], size: 28 });
        d.at(0.8).text([90, 170], c('leaf', 'पत्ता'), { size: 15 });
        glyph(d, SHEET, { at: [235, 110], size: 30, start: 1.0 });
        d.at(1.8).text([235, 170], c('letter', 'चिट्ठी'), { size: 15 });
      },
      [],
      {
        question: c('"Patra" can mean a leaf or a...', '"पत्र" का अर्थ पत्ता या ... हो सकता है।'),
        options: [c('letter', 'चिट्ठी'), c('water', 'जल')],
        answer: 0,
        why: c('A letter is also called patra.', 'चिट्ठी को भी पत्र कहते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  subject: 'hindi',
  number: 5,
  topicId: 'class6.hindi.5',
  title: { en: "Rahim's Couplets", hi: 'रहीम के दोहे' },
  sections: [
    { id: 'poet', title: c('The poet', 'कवि परिचय'), ref: '5' },
    { id: 'couplets', title: c('The couplets', 'दोहे'), ref: '5' },
    { id: 'words', title: c('Words', 'शब्दों की बात'), ref: '5' },
  ],
  lessons: [poet, needleSword, treePond, threadLove, paani, trouble, tongue, words, manyMeanings],
};
