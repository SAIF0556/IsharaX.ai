/**
 * Class 6 Hindi, chapter 10: The Test (परीक्षा), a story by Premchand. Book: Class_6_Books/Hindi/fhml110.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch10-`. Test: __tests__/lineart/hindi/chapter10.test.ts.
 *
 * The story has five numbered parts in the book; the lessons follow them, then the book's language pages
 * (feelings as nouns, opposites, proverbs, problem and solution).
 */
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, b, bubble, card, cart, lab, stick } from '@/lineart/gen/hindi/ch8-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Facts of the story and the language pages that the pictures, the checks and the test share. */
export const FACTS = {
  /** Premchand: real name Dhanpatrai, 1880 to 1936. */
  author: { born: 1880, died: 1936, name: b('Dhanpatrai', 'धनपतराय') },
  /** The dewan served the king for forty years; candidates were watched for one month. */
  serviceYears: 40,
  watchMonths: 1,
  /** The five numbered parts of the story. */
  parts: 5,
  /** Opposites (विपरीतार्थक शब्द) in the book's two columns, matched. */
  opposites: [
    ['आना', 'जाना'],
    ['गुण', 'अवगुण'],
    ['आदर', 'अनादर'],
    ['स्वस्थ', 'अस्वस्थ'],
    ['कम', 'अधिक'],
    ['दयालु', 'निर्दयी'],
    ['योग्य', 'अयोग्य'],
    ['हार', 'जीत'],
    ['आशा', 'निराशा'],
  ] as Array<[string, string]>,
  /** Proverbs and their meanings, as the book lists them. */
  proverbs: [
    { say: 'अधजल गगरी छलकत जाए', meaning: b('A person with little knowledge shows off', 'थोड़ा ज्ञान रखने वाला दिखावा करता है') },
    { say: 'अब पछताए होत क्या जब चिड़ियाँ चुग गई खेत', meaning: b('Regret is useless after the time has gone', 'समय निकलने के बाद पछताना व्यर्थ है') },
    { say: 'एक अनार सौ बीमार', meaning: b('One thing, hundreds want it', 'एक चीज़ को चाहने वाले अनेक') },
    { say: 'जो गरजते हैं वे बरसते नहीं हैं', meaning: b('Those who boast do not do the work', 'जो बढ़-चढ़कर बोलते हैं, वे काम नहीं करते') },
    { say: 'जहाँ चाह, वहाँ राह', meaning: b('Where there is a will, there is a way', 'इच्छा हो तो साधन भी मिल जाता है') },
  ],
};

const SEC = {
  author: { id: 'author', title: b('The writer', 'लेखक से परिचय'), ref: '10' },
  one: { id: 'one', title: b('The old dewan', 'बूढ़े दीवान का निर्णय'), ref: '10' },
  two: { id: 'two', title: b('The candidates come', 'उम्मीदवारों का आना'), ref: '10' },
  three: { id: 'three', title: b('The hockey match', 'हॉकी का खेल'), ref: '10' },
  four: { id: 'four', title: b('The farmer’s cart', 'किसान की गाड़ी'), ref: '10' },
  five: { id: 'five', title: b('The result', 'चुनाव का दिन'), ref: '10' },
  language: { id: 'language', title: b('Language of the story', 'कहानी की भाषा'), ref: '10' },
};

const premchand: Lesson = {
  id: 'hindi-ch10-premchand',
  section: 'author',
  title: b('Premchand, the story writer', 'कथा-सम्राट प्रेमचंद'),
  steps: [
    step(
      'name',
      b(`Premchand was a great Hindi writer. His real name was Dhanpatrai. He lived from ${FACTS.author.born} to ${FACTS.author.died}.`, `प्रेमचंद हिंदी के महान लेखक थे। उनका असली नाम धनपतराय था। वे ${FACTS.author.born} से ${FACTS.author.died} तक जिए।`),
      d => {
        card(d, [160, 60], 170, 40, b('Premchand', 'प्रेमचंद'), { size: 20, role: 'accent' });
        d.line([160, 82], [160, 108], { stroke: 3 });
        card(d, [160, 130], 170, 36, FACTS.author.name, { size: 16 });
        lab(d, [160, 185], b(`${FACTS.author.born} - ${FACTS.author.died}`, `${FACTS.author.born} - ${FACTS.author.died}`), { size: 18 });
      },
      [],
      {
        question: b('What was Premchand’s real name?', 'प्रेमचंद का असली नाम क्या था?'),
        options: [b('Dhanpatrai', 'धनपतराय'), b('Sujan Singh', 'सुजानसिंह'), b('Janakinath', 'जानकीनाथ')],
        answer: 0,
        why: b('Dhanpatrai took the pen name Premchand.', 'धनपतराय ने प्रेमचंद नाम से लिखा।'),
      },
    ),
    step(
      'books',
      b('He wrote many stories: Idgah, Bade Bhaisahab, Gulli Danda and Do Bailon Ki Katha.', 'उन्होंने अनेक कहानियाँ लिखीं: ईदगाह, बड़े भाईसाहब, गुल्ली डंडा और दो बैलों की कथा।'),
      d => {
        const names: Array<[string, string]> = [['Idgah', 'ईदगाह'], ['Bade Bhaisahab', 'बड़े भाईसाहब'], ['Gulli Danda', 'गुल्ली डंडा'], ['Do Bailon Ki Katha', 'दो बैलों की कथा']];
        names.forEach(([en, hi], i) => {
          card(d, [160, 45 + i * 42], 200, 32, b(en, hi), { size: 14, at: i * 0.5 });
        });
      },
      [],
    ),
  ],
};

const oldDewan: Lesson = {
  id: 'hindi-ch10-old-dewan',
  section: 'one',
  title: b('The dewan wants to rest', 'दीवान की प्रार्थना'),
  steps: [
    step(
      'ask',
      b(`Sardar Sujan Singh was the dewan of Devgarh. After ${FACTS.serviceYears} years of service he grew old. He asked the king to let him go.`, `सरदार सुजानसिंह देवगढ़ के दीवान थे। ${FACTS.serviceYears} साल की सेवा के बाद वे बूढ़े हो गए। उन्होंने राजा से छुट्टी माँगी।`),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'say', look: 'adult', height: 100 });
        person(d, { at: [230, 196], pose: 'stand', look: 'adult', height: 110, facing: 'left' });
        card(d, [160, 50], 130, 32, b(`${FACTS.serviceYears} years`, `${FACTS.serviceYears} साल`), { size: 16 });
        lab(d, [90, 224], b('Dewan', 'दीवान'), { size: 13 });
        lab(d, [230, 224], b('King', 'राजा'), { size: 13 });
      },
      ['king'],
    ),
    step(
      'fear',
      b('He feared: “A mistake in old age could spoil my good name of a whole life.” His strength to run the state was gone.', 'उन्हें डर था: “बुढ़ापे में भूल हुई तो सारी ज़िंदगी की नेकनामी मिट जाएगी।” राज-काज सँभालने की शक्ति नहीं रही थी।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 100 });
        d.line([145, 125], [150, 196], { stroke: 3 });
        d.circle([220, 100], 38, { dash: true, stroke: 2 });
        lab(d, [220, 96], b('Good name', 'नेकनामी'), { size: 13 });
        lab(d, [220, 114], b('in danger', 'खतरे में'), { size: 13 });
      },
      [],
    ),
    step(
      'condition',
      b('The king respected him and tried to stop him. At last he agreed, but set a condition: “You must find the new dewan yourself.”', 'राजा उनका आदर करते थे और बहुत समझाया। अंत में मान गए, पर शर्त रखी: “नया दीवान आप ही खोजिए।”'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'stand', look: 'adult', height: 100 });
        person(d, { at: [230, 196], pose: 'point', look: 'adult', height: 110, facing: 'left' });
        bubble(d, [160, 55], 210, 34, b('Find the new dewan yourself', 'नया दीवान आप ही खोजिए'), [215, 100]);
      },
      [],
      {
        question: b('What condition did the king set?', 'राजा ने क्या शर्त रखी?'),
        options: [b('The dewan must find the new dewan', 'नया दीवान दीवान साहब खोजें'), b('The dewan must stay forever', 'दीवान हमेशा रहें'), b('The king will choose', 'राजा स्वयं चुनेंगे')],
        answer: 0,
        why: b('The old dewan had to find his successor.', 'उत्तराधिकारी दीवान साहब को ही खोजना था।'),
      },
    ),
  ],
};

const ad: Lesson = {
  id: 'hindi-ch10-advertisement',
  section: 'one',
  title: b('The advertisement', 'विज्ञापन'),
  steps: [
    step(
      'paper',
      b('Next day famous newspapers carried an advertisement: Devgarh needs a capable dewan.', 'अगले दिन प्रसिद्ध अख़बारों में विज्ञापन निकला: देवगढ़ को एक सुयोग्य दीवान चाहिए।'),
      d => {
        d.rect([80, 35], [240, 185], { stroke: 3 });
        d.line([95, 55], [225, 55], { stroke: 3 });
        lab(d, [160, 78], b('Dewan needed', 'दीवान चाहिए'), { size: 16 });
        lab(d, [160, 100], b('Devgarh', 'देवगढ़'), { size: 14 });
        d.line([95, 118], [225, 118], { role: 'grid', stroke: 2 });
        d.line([95, 135], [225, 135], { role: 'grid', stroke: 2 });
        d.line([95, 152], [200, 152], { role: 'grid', stroke: 2 });
      },
      ['advertisement'],
    ),
    step(
      'rules',
      b('It said: a graduate is not needed, but a healthy body is. For one month, conduct and habits will be watched.', 'उसमें लिखा था: ग्रेजुएट होना ज़रूरी नहीं, पर हृष्ट-पुष्ट होना ज़रूरी है। एक महीने आचार-विचार देखे जाएँगे।'),
      d => {
        card(d, [100, 70], 150, 38, b('Graduate: not needed', 'ग्रेजुएट: ज़रूरी नहीं'), { size: 13, dash: true });
        card(d, [100, 125], 150, 38, b('Healthy: needed', 'हृष्ट-पुष्ट: ज़रूरी'), { size: 13, role: 'accent' });
        card(d, [250, 98], 90, 66, b(`${FACTS.watchMonths} month`, `${FACTS.watchMonths} महीना`), { size: 16 });
        lab(d, [160, 185], b('Conduct is watched', 'आचरण देखा जाएगा'), { size: 14 });
      },
      ['candidate', 'discipline'],
    ),
    step(
      'duty',
      b('“Less for learning, more for duty.” Duty will be weighed more than education.', '“विद्या का कम, कर्तव्य का अधिक विचार किया जाएगा।” पढ़ाई से अधिक कर्तव्य देखा जाएगा।'),
      d => {
        d.line([160, 60], [160, 160], { stroke: 3 });
        d.line([70, 100], [250, 100], { stroke: 3 });
        card(d, [100, 135], 80, 36, b('Learning', 'विद्या'), { size: 14 });
        card(d, [220, 100 + 30], 80, 36, b('Duty', 'कर्तव्य'), { size: 14, role: 'accent' });
        d.path([[70, 100], [100, 118]], { stroke: 2 });
      },
      [],
      {
        question: b('What matters more in the test?', 'परीक्षा में क्या अधिक देखा जाएगा?'),
        options: [b('Duty', 'कर्तव्य'), b('Learning', 'विद्या'), b('Fashion', 'फ़ैशन')],
        answer: 0,
        why: b('The advert said duty counts more than learning.', 'विज्ञापन में कर्तव्य को विद्या से अधिक महत्व दिया गया।'),
      },
    ),
  ],
};

const candidates: Lesson = {
  id: 'hindi-ch10-candidates',
  section: 'two',
  title: b('Candidates fill the town', 'उम्मीदवारों की भीड़'),
  steps: [
    step(
      'crowd',
      b('The advert shook the whole country. A fair of candidates got down from every train, from Punjab, Madras and everywhere.', 'विज्ञापन ने सारे मुल्क में तहलका मचा दिया। हर रेलगाड़ी से उम्मीदवारों का मेला-सा उतरता, पंजाब से, मद्रास से, हर जगह से।'),
      d => {
        d.rect([30, 120], [290, 150], { stroke: 3 });
        d.circle([70, 160], 8, { stroke: 3 });
        d.circle([130, 160], 8, { stroke: 3 });
        d.circle([190, 160], 8, { stroke: 3 });
        d.circle([250, 160], 8, { stroke: 3 });
        lab(d, [160, 108], b('Train', 'रेलगाड़ी'), { size: 14 });
        [80, 130, 180, 230].forEach((x, i) => person(d, { at: [x, 120], pose: 'walk', look: i % 2 ? 'adult' : 'boy', height: 60, start: i * 0.2 }));
      },
      ['candidate'],
    ),
    step(
      'one-for-many',
      b('The post was one, but hundreds came. This is the saying: “एक अनार सौ बीमार.”', 'पद एक था, पर सैकड़ों आ गए। इसी को कहते हैं: “एक अनार सौ बीमार।”'),
      d => {
        thing(d, 'apple', { at: [160, 95], size: 30 });
        for (let i = 0; i < 8; i += 1) {
          person(d, { at: [30 + i * 36, 196], pose: 'armsUp', look: 'adult', height: 60, start: i * 0.2 });
        }
        lab(d, [160, 40], b('1 post, 100s of people', '1 पद, सैकड़ों लोग'), { size: 15 });
      },
      [],
      {
        question: b('What does “एक अनार सौ बीमार” fit here?', '“एक अनार सौ बीमार” यहाँ कैसे ठीक बैठता है?'),
        options: [b('One post, hundreds want it', 'एक पद, चाहने वाले सैकड़ों'), b('Apples are costly', 'अनार महँगे हैं'), b('Many people are ill', 'बहुत लोग बीमार हैं')],
        answer: 0,
        why: b('One post and hundreds of candidates.', 'पद एक था और उम्मीदवार सैकड़ों।'),
      },
    ),
    step(
      'show',
      b('Everyone tried to look good. One who slept till nine now walked in the garden at dawn. One who hated books now read big books.', 'हर कोई अच्छा दिखना चाहता था। नौ बजे तक सोने वाला अब सुबह बगीचे में टहलता। किताबों से चिढ़ने वाला अब मोटी किताबें पढ़ता।'),
      d => {
        card(d, [90, 60], 130, 34, b('Before: sleeps till 9', 'पहले: 9 बजे तक सोना'), { size: 12, dash: true });
        card(d, [90, 120], 130, 34, b('Now: walks at dawn', 'अब: भोर में टहलना'), { size: 12, role: 'accent' });
        card(d, [235, 60], 130, 34, b('Before: hates books', 'पहले: किताब से चिढ़'), { size: 12, dash: true });
        card(d, [235, 120], 130, 34, b('Now: reads big books', 'अब: मोटी किताबें'), { size: 12, role: 'accent' });
        lab(d, [160, 175], b('It was only a show', 'यह सिर्फ़ दिखावा था'), { size: 15 });
      },
      [],
    ),
    step(
      'watcher',
      b('But the old dewan, “the jeweller of men”, sat watching from behind. He was looking for the swan among the herons.', 'पर मनुष्यों का वह बूढ़ा जौहरी आड़ में बैठा देख रहा था कि बगुलों में हंस कहाँ छिपा है।'),
      d => {
        d.line([150, 40], [150, 190], { stroke: 4 });
        ground(d);
        person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 100 });
        animal(d, 'bird', { at: [230, 196], scale: 1.1 });
        animal(d, 'bird', { at: [275, 196], scale: 1.1 });
        lab(d, [250, 224], b('Which one is a swan?', 'हंस कौन-सा है?'), { size: 13 });
      },
      [],
    ),
  ],
};

const hockey: Lesson = {
  id: 'hindi-ch10-hockey',
  section: 'three',
  title: b('The hockey match', 'हॉकी का खेल'),
  steps: [
    step(
      'idea',
      b('One day the new-fashion candidates thought of a hockey match. In Devgarh this was a new thing. Educated people played chess and cards.', 'एक दिन नए फ़ैशन वालों को हॉकी खेलना सूझा। देवगढ़ में यह नई बात थी। पढ़े-लिखे लोग शतरंज और ताश खेलते थे।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'kick', look: 'adult', height: 100 });
        glyph(d, stick, { at: [140, 160], size: 28, standing: false });
        thing(d, 'ball', { at: [185, 188], size: 8 });
        thing(d, 'goal', { at: [265, 196], size: 30 });
        lab(d, [160, 224], b('Hockey', 'हॉकी'), { size: 14 });
      },
      ['hockey'],
    ),
    step(
      'play',
      b('The match went on with great spirit till evening. The players were wet with sweat and out of breath, but nobody won.', 'खेल बड़े उत्साह से शाम तक चला। लोग पसीने से तर और हाँफ गए, पर हार-जीत का फ़ैसला न हुआ।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'run', look: 'adult', height: 95 });
        person(d, { at: [160, 196], pose: 'run', look: 'boy', height: 95, facing: 'left' });
        person(d, { at: [250, 196], pose: 'run', look: 'adult', height: 95 });
        thing(d, 'moon', { at: [160, 45], size: 14 });
        thing(d, 'drop', { at: [85, 90], size: 7 });
        thing(d, 'drop', { at: [245, 90], size: 7 });
      },
      ['hockey'],
      {
        question: b('How did the match end?', 'खेल का अंत कैसे हुआ?'),
        options: [b('No result by evening', 'शाम तक फ़ैसला नहीं हुआ'), b('One team won', 'एक टीम जीती'), b('It rained', 'बारिश हो गई')],
        answer: 0,
        why: b('Nobody won or lost; it grew dark.', 'हार-जीत का निर्णय न हो सका; अँधेरा हो गया।'),
      },
    ),
  ],
};

const cartStuck: Lesson = {
  id: 'hindi-ch10-cart',
  section: 'four',
  title: b('The stuck cart', 'नाले में फँसी गाड़ी'),
  steps: [
    step(
      'nala',
      b('It was dark. Near the field was a stream with no bridge. A farmer came with a cart full of grain. The mud was deep and the slope was steep.', 'अँधेरा हो गया था। मैदान के पास पुल-रहित नाला था। एक किसान अनाज से भरी गाड़ी लिए आया। कीचड़ गहरा था और चढ़ाई ऊँची।'),
      d => {
        ground(d);
        d.path([[20, 200], [60, 212], [100, 200], [140, 212], [180, 200], [220, 212], [260, 200], [300, 212]], { stroke: 3 });
        glyph(d, cart, { at: [150, 170], size: 36, standing: false });
        animal(d, 'cow', { at: [245, 190], scale: 1, facing: 'left' });
        person(d, { at: [95, 190], pose: 'push', look: 'adult', height: 80 });
        lab(d, [160, 40], b('Mud and a steep slope', 'कीचड़ और ऊँची चढ़ाई'), { size: 14 });
      },
      ['farmer'],
    ),
    step(
      'try',
      b('He pulled and pushed again and again. The bullocks were weak, the load was heavy. The cart slid back. He looked around, but no one came to help.', 'उसने बार-बार ज़ोर लगाया। बैल कमज़ोर थे, बोझ भारी था। गाड़ी खिसककर नीचे आ जाती। कोई सहायक नज़र न आया।'),
      d => {
        ground(d);
        glyph(d, cart, { at: [170, 170], size: 36, standing: false });
        arrow(d, [200, 130], [150, 150], { dash: true, stroke: 3 });
        person(d, { at: [95, 196], pose: 'push', look: 'adult', height: 80 });
        lab(d, [250, 110], b('Nobody helps', 'कोई सहायक नहीं'), { size: 14 });
      },
      [],
    ),
    step(
      'pass',
      b('The players walked by with sticks in hand. They saw him, but with closed eyes. They had selfishness and pride, not kindness.', 'खिलाड़ी हाथ में डंडे लिए पास से निकले। उन्होंने देखा, पर बंद आँखों से। उनमें स्वार्थ और घमंड था, दया नहीं।'),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'walk', look: 'adult', height: 90 });
        person(d, { at: [130, 196], pose: 'walk', look: 'adult', height: 90 });
        glyph(d, cart, { at: [255, 170], size: 28, standing: false });
        lab(d, [95, 70], b('Players walk by', 'खिलाड़ी आगे बढ़ गए'), { size: 14 });
        lab(d, [255, 110], b('Farmer waits', 'किसान इंतज़ार में'), { size: 13 });
      },
      [],
      {
        question: b('Why did the players not help?', 'खिलाड़ियों ने सहायता क्यों नहीं की?'),
        options: [b('They had selfishness, not kindness', 'उनमें स्वार्थ था, दया नहीं'), b('They did not see him', 'उन्होंने किसान को देखा नहीं'), b('They had no sticks', 'उनके पास डंडे नहीं थे')],
        answer: 0,
        why: b('They saw him but cared only for themselves.', 'उन्होंने देखा, पर केवल अपनी सोची।'),
      },
    ),
  ],
};

const helper: Lesson = {
  id: 'hindi-ch10-helper',
  section: 'four',
  title: b('The young man who helped', 'सहायता करने वाला युवक'),
  steps: [
    step(
      'limp',
      b('One man in the group was kind and brave. His foot was hurt in the game, and he limped slowly. Then he saw the cart.', 'उसी समूह में एक आदमी दयालु और साहसी था। खेल में उसके पैर में चोट लगी थी और वह लँगड़ाकर चल रहा था। तभी उसने गाड़ी देखी।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'walk', look: 'adult', height: 100 });
        d.line([100, 178], [115, 190], { role: 'accent', stroke: 4 });
        glyph(d, cart, { at: [240, 170], size: 30, standing: false });
        lab(d, [90, 224], b('Hurt foot', 'पैर में चोट'), { size: 13 });
      },
      [],
    ),
    step(
      'offer',
      b('He put his stick aside and took off his coat. He asked the farmer: “Shall I get your cart out?”', 'उसने डंडा एक किनारे रखा और कोट उतार दिया। किसान से पूछा: “मैं तुम्हारी गाड़ी निकाल दूँ?”'),
      d => {
        ground(d);
        glyph(d, stick, { at: [60, 165], size: 28, standing: false });
        person(d, { at: [130, 196], pose: 'point', look: 'adult', height: 100 });
        glyph(d, cart, { at: [250, 170], size: 28, standing: false });
        bubble(d, [160, 52], 200, 34, b('Shall I get your cart out?', 'मैं गाड़ी निकाल दूँ?'), [130, 100]);
      },
      [],
    ),
    step(
      'push',
      b('The farmer took the reins. The young man pushed the wheel with all his strength. He sank knee-deep in mud but did not give up.', 'किसान बैलों को साधने बैठा। युवक ने पहिये को पूरा ज़ोर लगाकर धकेला। वह घुटने तक कीचड़ में धँस गया, पर हिम्मत न हारी।'),
      d => {
        ground(d);
        d.path([[40, 200], [100, 212], [160, 200], [220, 212], [280, 200]], { stroke: 3 });
        person(d, { at: [95, 190], pose: 'push', look: 'adult', height: 100 });
        glyph(d, cart, { at: [175, 165], size: 34, standing: false });
        animal(d, 'cow', { at: [265, 190], scale: 1, facing: 'left' });
      },
      [],
    ),
    step(
      'out',
      b('The bullocks felt the help, bent their shoulders, and pulled. The cart rose out of the stream.', 'बैलों को सहारा मिला। उन्होंने कंधे झुकाकर ज़ोर किया और गाड़ी नाले के ऊपर आ गई।'),
      d => {
        ground(d, 170);
        glyph(d, cart, { at: [170, 135], size: 34, standing: false });
        animal(d, 'cow', { at: [255, 170], scale: 1, facing: 'left' });
        person(d, { at: [80, 170], pose: 'stand', look: 'adult', height: 90 });
        arrow(d, [150, 200], [150, 185], { stroke: 3 });
        lab(d, [160, 222], b('Out of the stream', 'नाले से बाहर'), { size: 14 });
      },
      [],
      {
        question: b('How did the cart come out?', 'गाड़ी बाहर कैसे निकली?'),
        options: [b('Young man pushed, bullocks pulled', 'युवक ने धकेला, बैलों ने खींचा'), b('A bridge was built', 'पुल बनाया गया'), b('The players pulled it', 'खिलाड़ियों ने खींचा')],
        answer: 0,
        why: b('Together they got the cart out.', 'दोनों के ज़ोर से गाड़ी निकल आई।'),
      },
    ),
    step(
      'talk',
      b('The farmer thanked him with folded hands. The young man asked, smiling, “Do you give a reward?” The farmer said: “God willing, the dewan post will be yours.”', 'किसान ने हाथ जोड़े। युवक ने हँसकर पूछा, “कुछ इनाम दोगे?” किसान बोला: “नारायण चाहेंगे तो दीवानी आपको ही मिलेगी।”'),
      d => {
        ground(d);
        talkPair(d);
        bubble(d, [90, 55], 150, 34, b('A reward?', 'कुछ इनाम?'), [100, 105]);
        bubble(d, [235, 55], 150, 34, b('Dewan post is yours', 'दीवानी आपको मिलेगी'), [225, 105]);
      },
      [],
    ),
    step(
      'pearl',
      b('The farmer said: “Only by diving into deep water do we find the pearl.” The young man looked closely. Was this Sujan Singh?', 'किसान बोला: “गहरे पानी में पैठने से ही मोती मिलता है।” युवक ने गौर से देखा। क्या ये सुजानसिंह हैं?'),
      d => {
        thing(d, 'water', { at: [160, 160], size: 70 });
        d.circle([160, 175], 10, { role: 'accent', stroke: 3 });
        lab(d, [160, 130], b('Pearl in deep water', 'गहरे पानी में मोती'), { size: 15 });
        lab(d, [160, 60], b('Effort brings success', 'कोशिश से सफलता'), { size: 16 });
      },
      [],
      {
        question: b('What does the farmer’s saying mean?', 'किसान की कहावत का अर्थ क्या है?'),
        options: [b('Effort brings success', 'कोशिश करने पर ही सफलता मिलती है'), b('Pearls are costly', 'मोती महँगे होते हैं'), b('Water is deep', 'पानी गहरा होता है')],
        answer: 0,
        why: b('Only those who try deeply find the pearl.', 'जो गहराई तक कोशिश करता है, उसे मोती मिलता है।'),
      },
    ),
  ],
};

/** Two standing men facing each other (the farmer on the left of the page and the young man on the right is not drawn: kept simple). */
function talkPair(d: Parameters<typeof person>[0]): void {
  person(d, { at: [90, 196], pose: 'say', look: 'adult', height: 100 });
  person(d, { at: [235, 196], pose: 'stand', look: 'adult', height: 100, facing: 'left' });
}

const result: Lesson = {
  id: 'hindi-ch10-result',
  section: 'five',
  title: b('The day of the choice', 'चुनाव का दिन'),
  steps: [
    step(
      'court',
      b('After a month came the day of choice. In the evening the king’s court was set. Candidates’ hearts beat fast.', 'महीना पूरा हुआ और चुनाव का दिन आ गया। शाम को राजा का दरबार सजा। उम्मीदवारों के दिल धड़क रहे थे।'),
      d => {
        d.rect([100, 55], [220, 85], { stroke: 3 });
        lab(d, [160, 75], b('Court', 'दरबार'), { size: 14 });
        ground(d);
        for (let i = 0; i < 5; i += 1) {
          person(d, { at: [40 + i * 60, 196], pose: 'stand', look: i % 2 ? 'boy' : 'adult', height: 80, start: i * 0.2 });
        }
      },
      [],
    ),
    step(
      'speech',
      b('Sujan Singh stood up: “We needed a man with a kind heart and strength of mind. Our state is lucky; we have found him.”', 'सुजानसिंह खड़े हुए: “हमें ऐसा पुरुष चाहिए था जिसके हृदय में दया हो और आत्मबल हो। रियासत के सौभाग्य से वह मिल गया।”'),
      d => {
        ground(d);
        person(d, { at: [85, 196], pose: 'say', look: 'adult', height: 105 });
        card(d, [235, 85], 110, 36, b('Kind heart', 'दयालु हृदय'), { size: 14, role: 'accent' });
        card(d, [235, 135], 110, 36, b('Strength of mind', 'आत्मबल'), { size: 14, role: 'accent' });
        lab(d, [85, 224], b('Sujan Singh', 'सुजानसिंह'), { size: 13 });
      },
      [],
    ),
    step(
      'name',
      b('He congratulated Pandit Janakinath on getting the post. The officers looked at him with respect, but the other candidates with envy.', 'उन्होंने पंडित जानकीनाथ को दीवानी पाने पर बधाई दी। कर्मचारियों की आँखों में सत्कार था, उम्मीदवारों की आँखों में ईर्ष्या।'),
      d => {
        ground(d);
        person(d, { at: [160, 196], pose: 'armsUp', look: 'adult', height: 105 });
        lab(d, [160, 224], b('Janakinath', 'जानकीनाथ'), { size: 13 });
        card(d, [55, 100], 80, 34, b('Respect', 'सत्कार'), { size: 14 });
        card(d, [265, 100], 80, 34, b('Envy', 'ईर्ष्या'), { size: 14, dash: true });
      },
      [],
      {
        question: b('Who was chosen as the new dewan?', 'नया दीवान कौन चुना गया?'),
        options: [b('Pandit Janakinath', 'पंडित जानकीनाथ'), b('Mr A', 'मिस्टर ‘अ’'), b('The farmer', 'किसान')],
        answer: 0,
        why: b('He was the one who helped the farmer.', 'उसी ने किसान की सहायता की थी।'),
      },
    ),
    step(
      'why',
      b('Why him? A man who helps a poor farmer even when hurt has courage, strength of mind and generosity. He will never trouble the poor.', 'उसे क्यों? जो घायल होकर भी गरीब किसान की मदद करे, उसमें साहस, आत्मबल और उदारता है। वह गरीबों को कभी न सताएगा।'),
      d => {
        ['Courage|साहस', 'Strength of mind|आत्मबल', 'Generosity|उदारता'].forEach((s, i) => {
          const [en, hi] = s.split('|');
          card(d, [160, 50 + i * 50], 170, 36, b(en ?? '', hi ?? ''), { size: 16, role: 'accent', at: i * 0.6 });
        });
        lab(d, [160, 200], b('The real test was the cart', 'असली परीक्षा गाड़ी थी'), { size: 15 });
      },
      [],
    ),
    step(
      'title',
      b('So the title is “Pariksha”, the test. The real test was kindness to a stranger in need, not a hockey game or a show.', 'इसलिए शीर्षक ‘परीक्षा’ है। असली परीक्षा ज़रूरतमंद अनजान की मदद थी, न कि हॉकी या दिखावा।'),
      d => {
        card(d, [160, 60], 150, 40, b('Test', 'परीक्षा'), { size: 20 });
        arrow(d, [160, 85], [160, 112]);
        card(d, [160, 135], 220, 40, b('Help a person in trouble', 'संकट में पड़े की सहायता'), { size: 14, role: 'accent' });
      },
      [],
      {
        question: b('What was the real test?', 'असली परीक्षा क्या थी?'),
        options: [b('Helping the farmer', 'किसान की मदद करना'), b('Winning at hockey', 'हॉकी जीतना'), b('Reading big books', 'मोटी किताबें पढ़ना')],
        answer: 0,
        why: b('The farmer was a test of kindness.', 'किसान की मदद दया की परीक्षा थी।'),
      },
    ),
  ],
};

const feelings: Lesson = {
  id: 'hindi-ch10-feelings',
  section: 'language',
  title: b('Names of feelings', 'मन के भावों के नाम'),
  steps: [
    step(
      'nouns',
      b('Some nouns are not things you can see. They name feelings: दया, साहस, आत्मबल, उदारता, स्वार्थ, मद, ईर्ष्या, वात्सल्य.', 'कुछ नाम दिखाई देने वाली चीज़ों के नहीं, मन के भावों के होते हैं: दया, साहस, आत्मबल, उदारता, स्वार्थ, मद, ईर्ष्या, वात्सल्य।'),
      d => {
        const w = ['दया', 'साहस', 'आत्मबल', 'उदारता', 'स्वार्थ', 'मद', 'ईर्ष्या', 'वात्सल्य'];
        w.forEach((x, i) => {
          card(d, [90 + (i % 2) * 140, 45 + Math.floor(i / 2) * 42], 120, 32, b(x, x), { size: 15, at: i * 0.3, role: i < 4 ? 'accent' : 'tint', dash: i >= 4 });
        });
      },
      [],
    ),
    step(
      'line',
      b('“स्वार्थ था, मद था, मगर उदारता और वात्सल्य का नाम भी न था।” All these words name feelings in the players’ hearts.', '“स्वार्थ था, मद था, मगर उदारता और वात्सल्य का नाम भी न था।” ये सब खिलाड़ियों के मन के भावों के नाम हैं।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'walk', look: 'adult', height: 95 });
        card(d, [215, 80], 110, 32, b('Selfishness', 'स्वार्थ'), { size: 14, dash: true });
        card(d, [215, 125], 110, 32, b('Pride', 'मद'), { size: 14, dash: true });
        lab(d, [215, 170], b('no kindness', 'दया नहीं'), { size: 14 });
      },
      [],
      {
        question: b('Which word names a feeling?', 'कौन-सा शब्द मन के भाव का नाम है?'),
        options: [b('उदारता', 'उदारता'), b('गाड़ी', 'गाड़ी'), b('बैल', 'बैल')],
        answer: 0,
        why: b('Generosity is a feeling; a cart and a bull are things.', 'उदारता भाव है; गाड़ी और बैल वस्तुएँ हैं।'),
      },
    ),
  ],
};

const opposites: Lesson = {
  id: 'hindi-ch10-opposites',
  section: 'language',
  title: b('Opposite words', 'विपरीतार्थक शब्द'),
  steps: [
    step(
      'first',
      b('“कम” and “अधिक” are opposites. Here are more pairs from the book.', '‘कम’ का विपरीत ‘अधिक’ है। पाठ से और जोड़े देखो।'),
      d => {
        FACTS.opposites.slice(0, 5).forEach(([x, y], i) => {
          const yy = 40 + i * 33;
          card(d, [90, yy], 110, 28, b(x, x), { size: 15, at: i * 0.4 });
          lab(d, [160, yy + 5], b('<->', '↔'), { size: 15, at: i * 0.4 });
          card(d, [230, yy], 110, 28, b(y, y), { size: 15, role: 'accent', at: i * 0.4 });
        });
      },
      [],
    ),
    step(
      'second',
      b('More pairs: दयालु and निर्दयी, योग्य and अयोग्य, हार and जीत, आशा and निराशा.', 'और जोड़े: दयालु और निर्दयी, योग्य और अयोग्य, हार और जीत, आशा और निराशा।'),
      d => {
        FACTS.opposites.slice(5).forEach(([x, y], i) => {
          const yy = 50 + i * 40;
          card(d, [90, yy], 110, 30, b(x, x), { size: 15, at: i * 0.4 });
          lab(d, [160, yy + 5], b('<->', '↔'), { size: 15, at: i * 0.4 });
          card(d, [230, yy], 110, 30, b(y, y), { size: 15, role: 'accent', at: i * 0.4 });
        });
      },
      [],
      {
        question: b('What is the opposite of “आदर”?', '‘आदर’ का विपरीत शब्द क्या है?'),
        options: [b('अनादर', 'अनादर'), b('सत्कार', 'सत्कार'), b('आशा', 'आशा')],
        answer: 0,
        why: b('“अ-” in front gives the opposite: आदर, अनादर.', 'आगे ‘अन’ लगाने से विपरीत बनता है: आदर, अनादर।'),
      },
    ),
  ],
};

const proverbs: Lesson = {
  id: 'hindi-ch10-proverbs',
  section: 'language',
  title: b('Sayings (kahavatein)', 'कहावतें'),
  steps: [
    step(
      'what',
      b('A kahavat is a saying people use to make their words strong. The story has one: “गहरे पानी में पैठने से ही मोती मिलता है।”', 'कहावत ऐसा वाक्य है जिसे लोग अपनी बात प्रभावशाली बनाने के लिए बोलते हैं। कहानी में भी एक है: “गहरे पानी में पैठने से ही मोती मिलता है।”'),
      d => {
        card(d, [160, 70], 250, 40, b('Kahavat = a saying', 'कहावत = लोकोक्ति'), { size: 16 });
        arrow(d, [160, 95], [160, 125]);
        card(d, [160, 150], 270, 40, b('Effort brings success', 'कोशिश से सफलता मिलती है'), { size: 15, role: 'accent' });
      },
      [],
    ),
    step(
      'list',
      b('Two more: “जहाँ चाह, वहाँ राह” (where there is a will, there is a way) and “एक अनार सौ बीमार”.', 'दो और: “जहाँ चाह, वहाँ राह” (इच्छा हो तो उपाय मिलता है) और “एक अनार सौ बीमार”।'),
      d => {
        const p = [FACTS.proverbs[4], FACTS.proverbs[2]];
        p.forEach((x, i) => {
          if (!x) {
            return;
          }
          card(d, [160, 60 + i * 80], 250, 34, b(x.say, x.say), { size: 15, at: i * 0.8 });
          lab(d, [160, 100 + i * 80], x.meaning, { size: 12, at: i * 0.8 + 0.3 });
        });
      },
      [],
      {
        question: b('“जहाँ चाह, वहाँ राह” means...', '“जहाँ चाह, वहाँ राह” का अर्थ है...'),
        options: [b('With a will, a way is found', 'इच्छा हो तो उपाय मिल जाता है'), b('Roads are long', 'रास्ते लंबे होते हैं'), b('Wishes are costly', 'इच्छाएँ महँगी हैं')],
        answer: 0,
        why: b('If you really want to do it, you find a way.', 'सच्ची इच्छा हो तो रास्ता मिल जाता है।'),
      },
    ),
  ],
};

const problems: Lesson = {
  id: 'hindi-ch10-problem-solution',
  section: 'language',
  title: b('Problem and solution', 'समस्या और समाधान'),
  steps: [
    step(
      'three',
      b('Each person had a problem. The king: his dewan was leaving. The dewan: how to find the right man. The candidates: how to win the post.', 'सबके सामने समस्या थी। राजा: दीवान जा रहे थे। दीवान: योग्य व्यक्ति कैसे खोजें। उम्मीदवार: पद कैसे पाएँ।'),
      d => {
        card(d, [160, 50], 280, 34, b('King: dewan is leaving', 'राजा: दीवान जा रहे हैं'), { size: 13 });
        card(d, [160, 100], 280, 34, b('Dewan: find the right man', 'दीवान: योग्य व्यक्ति खोजना'), { size: 13, at: 0.6 });
        card(d, [160, 150], 280, 34, b('Candidates: win the post', 'उम्मीदवार: पद पाना'), { size: 13, at: 1.2 });
      },
      [],
    ),
    step(
      'solve',
      b('Solutions: the king asked the dewan to choose. The dewan made a test of conduct. The candidates showed off, but only one acted truly.', 'समाधान: राजा ने दीवान से चुनने को कहा। दीवान ने आचरण की परीक्षा रखी। उम्मीदवारों ने दिखावा किया, पर सच्चा व्यवहार एक ने किया।'),
      d => {
        card(d, [160, 50], 280, 34, b('King: dewan will choose', 'राजा: दीवान ही चुनें'), { size: 13, role: 'accent' });
        card(d, [160, 100], 280, 34, b('Dewan: a test of conduct', 'दीवान: आचरण की परीक्षा'), { size: 13, role: 'accent', at: 0.6 });
        card(d, [160, 150], 280, 34, b('Candidates: most showed off', 'उम्मीदवार: ज़्यादातर दिखावा'), { size: 13, role: 'accent', at: 1.2 });
      },
      [],
      {
        question: b('How did the dewan solve his problem?', 'दीवान ने अपनी समस्या कैसे सुलझाई?'),
        options: [b('By a test of conduct', 'आचरण की परीक्षा लेकर'), b('By an exam in books', 'किताबों की परीक्षा से'), b('By drawing lots', 'पर्ची निकालकर')],
        answer: 0,
        why: b('He watched everyone for a month and set a secret test.', 'उसने एक महीने सबको देखा और गुप्त परीक्षा रखी।'),
      },
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  subject: 'hindi',
  number: 10,
  topicId: 'class6.hindi.10',
  title: { en: 'The Test', hi: 'परीक्षा' },
  sections: [SEC.author, SEC.one, SEC.two, SEC.three, SEC.four, SEC.five, SEC.language],
  lessons: [premchand, oldDewan, ad, candidates, hockey, cartStuck, helper, result, feelings, opposites, proverbs, problems],
};
