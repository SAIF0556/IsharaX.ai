/**
 * Class 6 Vocational Education, chapter 2: Biodiversity Register (जैव विविधता विवरणिका). Book: Class_6_Books/vocational/fhkb102.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `vocational-ch2-`. Test: __tests__/lineart/vocational/chapter2.test.ts.
 */
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { LENS, NOTEBOOK, arrow, badge, cross, lab, soil, tick } from '@/lineart/gen/vocational/ch1-common';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });
const check = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The five parts of the register (tables 2.3 to 2.7) and the one example the book gives for each. */
export const REGISTER_PARTS = [
  { id: 'crops', en: 'Crop plants', hi: 'फसल पौधे', exEn: 'Onion', exHi: 'प्याज' },
  { id: 'fruit', en: 'Fruit plants', hi: 'फलदार पौधे', exEn: 'Mango', exHi: 'आम' },
  { id: 'fodder', en: 'Fodder plants', hi: 'चारा पौधे', exEn: 'Napier grass', exHi: 'नेपियर घास' },
  { id: 'weeds', en: 'Weeds', hi: 'खरपतवार', exEn: 'Bermuda grass', exHi: 'बरमूडा घास' },
  { id: 'insects', en: 'Insects', hi: 'कीट', exEn: 'Aphid', exHi: 'एफिड' },
] as const;

const what: Lesson = {
  id: 'vocational-ch2-what-is-biodiversity',
  section: 'meaning',
  title: b('What is biodiversity', 'जैव विविधता क्या है'),
  steps: [
    step(
      'life',
      b('Biodiversity is the variety of living things on Earth: plants, animals, birds, fish and insects.', 'जैव विविधता पृथ्वी पर सजीव वस्तुओं की विविधता है: पौधे, पशु, पक्षी, मछली और कीड़े।'),
      d => {
        thing(d, 'tree', { at: [55, 150], size: 24 });
        animal(d, 'bird', { at: [112, 120], scale: 0.7 });
        animal(d, 'fish', { at: [170, 120], scale: 0.7 });
        animal(d, 'butterfly', { at: [225, 110], scale: 0.7 });
        animal(d, 'cow', { at: [265, 150], scale: 0.45, facing: 'left' });
        d.after(0.4);
        lab(d, [55, 175], 'Plant', 'पौधा', { size: 13 });
        lab(d, [112, 175], 'Bird', 'पक्षी', { size: 13 });
        lab(d, [170, 175], 'Fish', 'मछली', { size: 13 });
        lab(d, [225, 175], 'Insect', 'कीट', { size: 13 });
        lab(d, [270, 175], 'Animal', 'पशु', { size: 13 });
      },
      ['biodiversity', 'living', 'animals', 'birds'],
    ),
    step(
      'micro',
      b('Tiny living things too, which we cannot see, live everywhere, even in the soil.', 'बहुत छोटे सूक्ष्मजीव भी हर जगह रहते हैं, मिट्टी में भी। उन्हें हम देख नहीं पाते।'),
      d => {
        soil(d, 40, 280, 150);
        d.after(0.3);
        [[80, 172], [130, 180], [190, 170], [240, 178]].forEach(([x, y]) => d.circle([x!, y!], 3, { role: 'accent', fill: 'accent', fillOpacity: 1 }));
        d.after(0.4);
        glyph(d, LENS, { at: [160, 85], size: 34 });
        lab(d, [160, 215], 'Tiny living things', 'सूक्ष्मजीव', { size: 16 });
      },
      ['living', 'life'],
      check(
        b('What does biodiversity mean?', 'जैव विविधता का क्या अर्थ है?'),
        [b('Variety of living things', 'सजीव वस्तुओं की विविधता'), b('Only one kind of plant', 'केवल एक प्रकार का पौधा'), b('Rocks and sand', 'चट्टान और रेत')],
        0,
        b('Many kinds of living things live together.', 'कई प्रकार के जीव साथ रहते हैं।'),
      ),
    ),
  ],
};

const register: Lesson = {
  id: 'vocational-ch2-register',
  section: 'meaning',
  title: b('The biodiversity register', 'जैव विविधता विवरणिका'),
  steps: [
    step(
      'record',
      b('A biodiversity register is a notebook. It records the living things of one place.', 'जैव विविधता विवरणिका एक पुस्तिका है। उसमें किसी स्थान के जीवों का विवरण लिखा जाता है।'),
      d => {
        glyph(d, NOTEBOOK, { at: [90, 110], size: 52 });
        d.after(0.4);
        thing(d, 'tree', { at: [215, 150], size: 22 });
        animal(d, 'bird', { at: [270, 120], scale: 0.6 });
        arrow(d, [170, 110], [200, 110]);
        lab(d, [160, 205], 'Register of one place', 'एक स्थान की विवरणिका', { size: 16 });
      },
      ['biodiversity', 'report', 'list'],
    ),
    step(
      'holds',
      b('It tells the habitat, the soil, the local and scientific names, what animals eat, and which living things can harm.', 'इसमें निवास स्थान, मिट्टी, स्थानीय और वैज्ञानिक नाम, पशुओं का भोजन और हानिकारक जीवों की जानकारी होती है।'),
      d => {
        const rows: [string, string][] = [['Habitat', 'निवास स्थान'], ['Soil type', 'मिट्टी का प्रकार'], ['Names', 'नाम'], ['Food of animals', 'पशुओं का भोजन'], ['Harmful things', 'हानिकारक जीव']];
        d.rect([60, 30], [260, 195], { role: 'ink', stroke: 3 });
        rows.forEach(([en, hi], i) => {
          badge(d, [84, 54 + i * 31], i + 1, { at: d.t + i * 0.6 });
          lab(d, [106, 59 + i * 31], en, hi, { size: 15, anchor: 'start', at: d.t + i * 0.6 });
        });
      },
      ['habitat', 'name', 'insect'],
    ),
    step(
      'why',
      b('If land is cleared or the climate changes, a living thing loses its home. Then many kinds can disappear.', 'भूमि साफ करने या जलवायु बदलने से जीवों का आवास बदलता है। तब कई प्रजातियाँ विलुप्त होने लगती हैं।'),
      d => {
        thing(d, 'tree', { at: [90, 175], size: 30 });
        animal(d, 'bird', { at: [90, 80], scale: 0.7 });
        d.after(0.5);
        arrow(d, [140, 120], [190, 120]);
        d.line([210, 175], [270, 175], { stroke: 3 });
        d.circle([240, 130], 12, { role: 'accent', stroke: 2.5, dash: true });
        cross(d, [240, 130]);
        lab(d, [90, 205], 'Home', 'घर', { size: 15 });
        lab(d, [240, 205], 'Home lost', 'घर खोया', { size: 15 });
      },
      ['habitat', 'forest'],
      check(
        b('Why do species disappear?', 'प्रजातियाँ विलुप्त क्यों होती हैं?'),
        [b('Their habitat changes', 'उनका आवास बदल जाता है'), b('They are written in a book', 'उन्हें पुस्तक में लिखा गया'), b('It is a holiday', 'छुट्टी हो गई')],
        0,
        b('Clearing land or climate change takes away their home.', 'भूमि साफ होने या जलवायु बदलने से उनका घर चला जाता है।'),
      ),
    ),
    step(
      'use',
      b('The register also gives useful local knowledge: medicine plants, pests of crops, and the right time to sow.', 'विवरणिका से उपयोगी स्थानीय ज्ञान भी मिलता है: औषधीय पौधे, फसल के कीट और बुवाई का सही समय।'),
      d => {
        thing(d, 'plant', { at: [70, 150], size: 26 });
        animal(d, 'ant', { at: [160, 150], scale: 0.8 });
        thing(d, 'seed', { at: [250, 150], size: 20 });
        d.after(0.4);
        lab(d, [70, 185], 'Medicine plant', 'औषधीय पौधा', { size: 13 });
        lab(d, [160, 185], 'Pest', 'कीट', { size: 13 });
        lab(d, [250, 185], 'Time to sow', 'बुवाई का समय', { size: 13 });
      },
      ['knowledge', 'local', 'crops'],
    ),
  ],
};

const words: Lesson = {
  id: 'vocational-ch2-words',
  section: 'words',
  title: b('Words in the register', 'विवरणिका के शब्द'),
  steps: [
    step(
      'names',
      b('A scientific name is the same in every language. Local names differ: onion is कांदा in Marathi.', 'वैज्ञानिक नाम सभी भाषाओं में समान होता है। स्थानीय नाम अलग होते हैं: प्याज को मराठी में कांदा कहते हैं।'),
      d => {
        thing(d, 'plant', { at: [160, 105], size: 26 });
        d.after(0.4);
        lab(d, [60, 165], 'Hindi: प्याज', 'हिंदी: प्याज', { size: 14 });
        lab(d, [160, 165], 'Marathi: कांदा', 'मराठी: कांदा', { size: 14 });
        lab(d, [262, 165], 'Local names', 'स्थानीय नाम', { size: 14 });
        d.after(0.4);
        lab(d, [160, 205], 'Allium cepa', 'एलियम सेपा', { size: 18, role: 'primary' });
        lab(d, [160, 40], 'Scientific name', 'वैज्ञानिक नाम', { size: 16 });
      },
      ['name', 'scientist', 'local'],
      check(
        b('Which name is the same in all languages?', 'कौन-सा नाम सभी भाषाओं में समान है?'),
        [b('Scientific name', 'वैज्ञानिक नाम'), b('Local name', 'स्थानीय नाम')],
        0,
        b('Scientists everywhere use the same name.', 'सभी वैज्ञानिक एक ही नाम का उपयोग करते हैं।'),
      ),
    ),
    step(
      'variety',
      b('Variety means different kinds of the same plant. The mango has many varieties: Alphonso, Kesar, Dashehari.', 'विविधता का अर्थ एक ही पौधे की भिन्न किस्में हैं। आम की कई किस्में हैं: अल्फांसो, केसर, दशहरी।'),
      d => {
        [70, 160, 250].forEach((x, i) => {
          thing(d, 'apple', { at: [x, 100], size: 22, start: d.t + i * 0.5 });
        });
        d.after(0.4);
        lab(d, [70, 150], 'Alphonso', 'अल्फांसो', { size: 14 });
        lab(d, [160, 150], 'Kesar', 'केसर', { size: 14 });
        lab(d, [250, 150], 'Dashehari', 'दशहरी', { size: 14 });
        lab(d, [160, 200], 'One mango, many varieties', 'एक आम, कई किस्में', { size: 16, role: 'primary' });
      },
      ['variety diversity', 'fruits', 'example'],
    ),
    step(
      'season',
      b('Every crop has a crop season, when it is grown. A tree has a fruiting season, when it bears fruit.', 'हर फसल का एक फसल का मौसम होता है। पेड़ का फल आने का मौसम वह है जब उस पर फल लगते हैं।'),
      d => {
        d.line([40, 120], [280, 120], { stroke: 3 });
        ['Sow', 'Grow', 'Harvest'].forEach((en, i) => {
          const hi = ['बुवाई', 'वृद्धि', 'कटाई'][i]!;
          d.circle([70 + i * 90, 120], 5, { role: 'primary', fill: 'primary', fillOpacity: 1, at: d.t + i * 0.6 });
          lab(d, [70 + i * 90, 95], en, hi, { size: 15, at: d.t + i * 0.6 });
        });
        d.after(0.4);
        lab(d, [160, 170], 'Crop season', 'फसल का मौसम', { size: 16, role: 'primary' });
      },
      ['season', 'crop'],
    ),
    step(
      'source',
      b('Source of plants: new plants come from seeds, seedlings, tubers or parts of the stem.', 'पौधों का स्रोत: नए पौधे बीज, अंकुर, कंद या तने के भागों से आते हैं।'),
      d => {
        const src: [string, string, string][] = [['seed', 'Seed', 'बीज'], ['plant', 'Seedling', 'अंकुर'], ['carrot', 'Tuber', 'कंद'], ['leaf', 'Stem part', 'तने का भाग']];
        src.forEach(([t, en, hi], i) => {
          const x = 52 + i * 72;
          thing(d, t as 'seed', { at: [x, 100], size: 20, start: d.t + i * 0.5 });
          lab(d, [x, 150], en, hi, { size: 13, at: d.t + i * 0.5 });
        });
        d.after(0.3);
        lab(d, [160, 195], 'Where new plants come from', 'नए पौधे कहाँ से आते हैं', { size: 16 });
      },
      ['seed', 'seeds'],
    ),
    step(
      'harm',
      b('Pests harm plants. A pesticide controls pests. A weedicide controls weeds. A host plant feeds an insect.', 'कीट पौधों को हानि पहुँचाते हैं। कीटनाशक कीटों को और खरपतवारनाशक खरपतवारों को रोकता है।'),
      d => {
        thing(d, 'plant', { at: [90, 150], size: 22 });
        animal(d, 'ant', { at: [140, 120], scale: 0.7 });
        d.after(0.5);
        cross(d, [140, 95]);
        lab(d, [90, 185], 'Plant', 'पौधा', { size: 14 });
        lab(d, [140, 185], 'Pest', 'कीट', { size: 14 });
        d.after(0.3);
        lab(d, [235, 100], 'Pesticide: pests', 'कीटनाशक: कीट', { size: 14 });
        lab(d, [235, 135], 'Weedicide: weeds', 'खरपतवारनाशक', { size: 14 });
      },
      ['insect', 'weed', 'pesticide'],
    ),
    step(
      'gi',
      b('A GI tag is given by the government. It shows that a plant grows in one special area and has high quality, like Basmati rice.', 'जीआई टैग सरकार देती है। वह बताता है कि पौधा एक विशेष क्षेत्र में उगता है और उसकी उपज उच्च स्तर की है।'),
      d => {
        d.rect([100, 60], [220, 120], { role: 'accent', stroke: 3 });
        lab(d, [160, 98], 'GI tag', 'जीआई टैग', { size: 22, role: 'accent' });
        d.after(0.5);
        lab(d, [90, 160], 'Alphonso: Ratnagiri', 'अल्फांसो: रत्नागिरी', { size: 14 });
        lab(d, [235, 160], 'Basmati: Uttarakhand', 'बासमती: उत्तराखंड', { size: 14 });
        lab(d, [160, 200], 'Special place, high quality', 'विशेष स्थान, उच्च गुणवत्ता', { size: 15 });
      },
      ['special', 'area'],
      check(
        b('Who gives a GI tag?', 'जीआई टैग कौन देता है?'),
        [b('The government', 'सरकार'), b('A neighbour', 'पड़ोसी'), b('A shopkeeper', 'दुकानदार')],
        0,
        b('The government gives it to a plant of a special area.', 'सरकार विशेष क्षेत्र के पौधे को देती है।'),
      ),
    ),
  ],
};

const find: Lesson = {
  id: 'vocational-ch2-find-out',
  section: 'words',
  title: b('Finding out about a living thing', 'अनजाने जीव की जानकारी'),
  steps: [
    step(
      'ways',
      b('You meet a plant or insect you do not know. Ask a teacher or elder, read a book, or use the internet or an app.', 'कोई अनजाना पौधा या कीट मिले तो शिक्षक या बुजुर्ग से पूछिए, पुस्तक पढ़िए, अंतर्जाल या ऐप का उपयोग कीजिए।'),
      d => {
        lab(d, [160, 40], 'How to find out?', 'जानकारी कैसे पाएँ?', { size: 16 });
        const w: [string, string][] = [['Ask a teacher or elder', 'शिक्षक या बुजुर्ग से पूछना'], ['Read a book', 'पुस्तक पढ़ना'], ['Use the internet', 'अंतर्जाल देखना'], ['Use a phone app', 'मोबाइल ऐप']];
        w.forEach(([en, hi], i) => {
          badge(d, [44, 80 + i * 38], i + 1, { at: d.t + i * 0.6 });
          lab(d, [66, 85 + i * 38], en, hi, { size: 15, anchor: 'start', at: d.t + i * 0.6 });
        });
      },
      ['knowledge', 'help', 'assistant'],
    ),
    step(
      'lens',
      b('Google Lens: 1 open the app. 2 point the camera at the plant. 3 press the button. It shows the name.', 'गूगल लेंस: 1 ऐप खोलिए। 2 कैमरा पौधे की ओर कीजिए। 3 बटन दबाइए। उसका नाम दिखेगा।'),
      d => {
        d.rect([100, 40], [190, 150], { role: 'ink', stroke: 3 });
        thing(d, 'plant', { at: [145, 130], size: 22 });
        d.after(0.4);
        glyph(d, LENS, { at: [235, 90], size: 30 });
        badge(d, [50, 60], 1);
        badge(d, [50, 100], 2, { at: d.t + 0.4 });
        badge(d, [50, 140], 3, { at: d.t + 0.8 });
        lab(d, [160, 195], 'Google Lens', 'गूगल लेंस', { size: 16, role: 'primary' });
      },
      ['google', 'lens'],
    ),
  ],
};

const safety: Lesson = {
  id: 'vocational-ch2-safety',
  section: 'ready',
  title: b('Stay safe on a field trip', 'क्षेत्र भ्रमण में सुरक्षा'),
  steps: [
    step(
      'wear',
      b('Wear shoes. Cover your hands and legs so mosquitoes do not bite. Take things for the trip.', 'जूते पहनिए। मच्छरों से बचने के लिए हाथ और पैर ढकिए।'),
      d => {
        const k: [string, string][] = [['Shoes', 'जूते'], ['Cover arms, legs', 'हाथ-पैर ढकना']];
        k.forEach(([en, hi], i) => {
          tick(d, [60, 80 + i * 55], { at: d.t + i * 0.6 });
          lab(d, [85, 86 + i * 55], en, hi, { size: 16, anchor: 'start', at: d.t + i * 0.6 });
        });
        thing(d, 'bag', { at: [250, 120], size: 24 });
        lab(d, [250, 165], 'Take a bag', 'थैला लें', { size: 14 });
      },
      ['safe', 'area'],
    ),
    step(
      'care',
      b('Do not disturb any animal, bird or insect. Do not harm any plant. Do not leave rubbish behind.', 'किसी जानवर, पक्षी या कीड़े को परेशान मत कीजिए। किसी पौधे को नुकसान मत पहुँचाइए। कूड़ा मत छोड़िए।'),
      d => {
        const k: [string, string][] = [['Disturb animals', 'जीव को परेशान करना'], ['Harm plants', 'पौधे को नुकसान'], ['Leave rubbish', 'कूड़ा छोड़ना']];
        k.forEach(([en, hi], i) => {
          cross(d, [60, 70 + i * 45], { at: d.t + i * 0.6 });
          lab(d, [85, 76 + i * 45], en, hi, { size: 16, anchor: 'start', at: d.t + i * 0.6 });
        });
        animal(d, 'butterfly', { at: [255, 95], scale: 0.7 });
        thing(d, 'flower', { at: [255, 170], size: 16 });
      },
      ['safe', 'animals'],
      check(
        b('What should we do with an insect we find?', 'मिले हुए कीड़े का क्या करें?'),
        [b('Watch it, do not disturb it', 'देखें, परेशान न करें'), b('Catch and harm it', 'पकड़कर नुकसान पहुँचाएँ')],
        0,
        b('Never disturb living things.', 'किसी जीव को परेशान न करें।'),
      ),
    ),
    step(
      'kit',
      b('Take a notebook, pencil, ruler and hand lens. A camera or phone helps, but draw a sketch too.', 'नोटबुक, पेंसिल, पैमाना और आवर्धक लेंस लीजिए। कैमरा सहायक है, पर रेखाचित्र भी बनाइए।'),
      d => {
        glyph(d, NOTEBOOK, { at: [70, 105], size: 30 });
        thing(d, 'pencil', { at: [130, 105], size: 28 });
        thing(d, 'ruler', { at: [190, 105], size: 28 });
        glyph(d, LENS, { at: [255, 105], size: 28 });
        d.after(0.4);
        lab(d, [70, 160], 'Notebook', 'नोटबुक', { size: 13 });
        lab(d, [130, 160], 'Pencil', 'पेंसिल', { size: 13 });
        lab(d, [190, 160], 'Scale', 'पैमाना', { size: 13 });
        lab(d, [255, 160], 'Lens', 'लेंस', { size: 13 });
      },
      ['lens', 'material'],
    ),
  ],
};

const places: Lesson = {
  id: 'vocational-ch2-places',
  section: 'survey',
  title: b('Where to look', 'कहाँ देखें'),
  steps: [
    step(
      'around',
      b('Look around you. Every place is full of insects, spiders, squirrels and birds. Note where you saw each one.', 'अपने आस-पास देखिए। हर जगह कीट, मकड़ी, गिलहरी और पक्षी मिलते हैं। लिखिए कि कौन कहाँ दिखा।'),
      d => {
        d.rect([40, 40], [280, 170], { role: 'ink', stroke: 2 });
        d.line([40, 80], [280, 80], { stroke: 2 });
        lab(d, [90, 66], 'Living thing', 'जीव', { size: 14 });
        lab(d, [210, 66], 'Place', 'स्थान', { size: 14 });
        const r: [string, string, string, string][] = [['Insect', 'कीट', 'Garden', 'बगीचा'], ['Bird', 'पक्षी', 'Pond', 'तालाब'], ['Animal', 'पशु', 'Field', 'खेत']];
        r.forEach(([a, ah, c, ch], i) => {
          lab(d, [90, 108 + i * 28], a, ah, { size: 14, at: d.t + i * 0.5 });
          lab(d, [210, 108 + i * 28], c, ch, { size: 14, at: d.t + i * 0.5 });
        });
      },
      ['insect', 'birds', 'place', 'list'],
    ),
    step(
      'where',
      b('Choose places to visit: a pond, a forest, a field, a garden, a nursery, near your home or school.', 'देखने के स्थान चुनिए: तालाब, वन, खेत, उद्यान, नर्सरी, घर या विद्यालय के पास।'),
      d => {
        const p: [string, string, number, number][] = [['river', 'Pond', 55, 100], ['tree', 'Forest', 125, 130], ['plant', 'Field', 195, 130], ['flower', 'Garden', 262, 110]];
        const hi = ['तालाब', 'वन', 'खेत', 'उद्यान'];
        p.forEach(([t, en, x, y], i) => {
          thing(d, t as 'river', { at: [x, y], size: 22, start: d.t + i * 0.5 });
          lab(d, [x, 170], en, hi[i]!, { size: 14, at: d.t + i * 0.5 });
        });
      },
      ['forest', 'place', 'visit'],
      check(
        b('Which is a place to look at living things?', 'जीव देखने का स्थान कौन-सा है?'),
        [b('A pond or a garden', 'तालाब या बगीचा'), b('A closed cupboard', 'बंद अलमारी')],
        0,
        b('Ponds and gardens are full of life.', 'तालाब और बगीचे जीवन से भरे होते हैं।'),
      ),
    ),
    step(
      'plan',
      b('Make groups of at most 5 students. Visit in different seasons to see what changes. Make a time table.', 'अधिकतम 5 विद्यार्थियों के समूह बनाइए। मौसम के बदलाव देखने के लिए अलग-अलग समय पर जाइए। समय-सारणी बनाइए।'),
      d => {
        [0, 1, 2, 3, 4].forEach(i => {
          d.circle([70 + i * 20, 90], 8, { role: 'primary', stroke: 2.5, at: d.t + i * 0.3 });
          d.line([70 + i * 20, 98], [70 + i * 20, 118], { role: 'primary', stroke: 2.5, at: d.t + i * 0.3 });
        });
        lab(d, [120, 145], '5 students', '5 विद्यार्थी', { size: 15 });
        d.after(0.3);
        thing(d, 'sun', { at: [235, 70], size: 14 });
        thing(d, 'cloud', { at: [260, 100], size: 16 });
        thing(d, 'rain', { at: [230, 118], size: 14 });
        lab(d, [245, 160], 'Seasons', 'मौसम', { size: 14 });
      },
      ['season', 'seasons', 'visit'],
    ),
  ],
};

const fill: Lesson = {
  id: 'vocational-ch2-fill-register',
  section: 'register',
  title: b('Filling the register', 'विवरणिका भरना'),
  steps: [
    step(
      'head',
      b('For each visit write the date, the place, the habitat type, the weather and your notes.', 'हर भ्रमण में तारीख, स्थान, आवास का प्रकार, मौसम की स्थिति और टिप्पणियाँ लिखिए।'),
      d => {
        const h: [string, string][] = [['Date', 'तारीख'], ['Place', 'स्थान'], ['Habitat', 'आवास'], ['Weather', 'मौसम'], ['Notes', 'टिप्पणियाँ']];
        h.forEach(([en, hi], i) => {
          badge(d, [70, 50 + i * 33], i + 1, { at: d.t + i * 0.5 });
          lab(d, [95, 55 + i * 33], en, hi, { size: 16, anchor: 'start', at: d.t + i * 0.5 });
        });
        glyph(d, NOTEBOOK, { at: [240, 115], size: 40 });
      },
      ['date', 'place', 'habitat', 'report'],
    ),
    step(
      'five',
      b('The register has five parts: crop plants, fruit plants, fodder plants, weeds and insects.', 'विवरणिका के पाँच भाग हैं: फसल पौधे, फलदार पौधे, चारा पौधे, खरपतवार और कीट।'),
      d => {
        REGISTER_PARTS.forEach((p, i) => {
          badge(d, [52, 45 + i * 35], i + 1, { at: d.t + i * 0.5 });
          lab(d, [76, 51 + i * 35], p.en, p.hi, { size: 16, anchor: 'start', at: d.t + i * 0.5 });
        });
        thing(d, 'plant', { at: [250, 150], size: 24 });
        animal(d, 'ant', { at: [250, 80], scale: 0.9 });
      },
      ['crops', 'fruits', 'weed', 'insect'],
      check(
        b('How many parts does the register have?', 'विवरणिका के कितने भाग हैं?'),
        [b('5', '5'), b('2', '2'), b('9', '9')],
        REGISTER_PARTS.length === 5 ? 0 : 1,
        b('Crops, fruit, fodder, weeds and insects.', 'फसल, फल, चारा, खरपतवार और कीट।'),
      ),
    ),
    step(
      'table',
      b('Each plant has a row of facts: name, local name, scientific name, variety, planting method, special quality, use.', 'हर पौधे की एक पंक्ति होती है: नाम, स्थानीय नाम, वैज्ञानिक नाम, किस्म, रोपण विधि, विशेष गुण, उपयोग।'),
      d => {
        const r: [string, string][] = [['Name: Onion', 'नाम: प्याज'], ['Local name', 'स्थानीय नाम'], ['Scientific name', 'वैज्ञानिक नाम'], ['Variety', 'किस्म'], ['Planting method', 'रोपण विधि'], ['Use', 'उपयोग']];
        d.rect([40, 30], [280, 205], { role: 'ink', stroke: 2.5 });
        r.forEach(([en, hi], i) => {
          if (i > 0) d.line([40, 30 + i * 29], [280, 30 + i * 29], { role: 'grid', stroke: 1.5 });
          lab(d, [55, 52 + i * 29], en, hi, { size: 15, anchor: 'start', at: d.t + i * 0.4 });
        });
      },
      ['name', 'local', 'example'],
    ),
    step(
      'examples',
      b('The book gives one example for each part: onion, mango, napier grass, bermuda grass, and the aphid on potato.', 'पुस्तक हर भाग का एक उदाहरण देती है: प्याज, आम, नेपियर घास, बरमूडा घास और आलू पर एफिड।'),
      d => {
        REGISTER_PARTS.forEach((p, i) => {
          const x = 50 + i * 55;
          badge(d, [x, 70], i + 1, { at: d.t + i * 0.4 });
          lab(d, [x, 120], p.exEn.split(' ')[0]!, p.exHi.split(' ')[0]!, { size: 13, at: d.t + i * 0.4 });
        });
        lab(d, [160, 185], 'One example for each part', 'हर भाग का एक उदाहरण', { size: 16 });
      },
      ['example', 'crop'],
    ),
  ],
};

const present: Lesson = {
  id: 'vocational-ch2-present',
  section: 'present',
  title: b('Show what you found', 'अपनी खोज प्रस्तुत कीजिए'),
  steps: [
    step(
      'summary',
      b('Join the facts from all tables into a summary for a visitor. Which plants grow? Which are seasonal? Which are useful?', 'सभी तालिकाओं की जानकारी जोड़कर आगंतुक के लिए सारांश बनाइए। कौन-से पौधे उगते हैं? कौन-से मौसमी हैं? कौन-से उपयोगी हैं?'),
      d => {
        d.rect([90, 40], [230, 150], { role: 'ink', stroke: 3 });
        lab(d, [160, 70], 'Summary', 'सारांश', { size: 18, role: 'primary' });
        ['Crops', 'Fruit', 'Insects'].forEach((en, i) => {
          const hi = ['फसल', 'फल', 'कीट'][i]!;
          lab(d, [160, 100 + i * 20], en, hi, { size: 14, at: d.t + i * 0.5 });
          arrow(d, [50, 95 + i * 20], [88, 95 + i * 20], { at: d.t + i * 0.5 });
        });
        d.circle([262, 95], 12, { stroke: 2.5 });
        d.line([262, 107], [262, 135], { stroke: 2.5 });
        lab(d, [262, 160], 'Visitor', 'आगंतुक', { size: 14 });
      },
      ['report', 'list'],
    ),
    step(
      'show',
      b('Make a chart, a diagram or a model. Show that places and living things differ. That is biodiversity.', 'चार्ट, आरेख या मॉडल बनाइए। दिखाइए कि स्थान और जीवों में भिन्नताएँ हैं। यही जैव विविधता है।'),
      d => {
        d.rect([50, 50], [150, 150], { role: 'ink', stroke: 3 });
        thing(d, 'tree', { at: [100, 140], size: 22 });
        d.after(0.4);
        [0, 1, 2].forEach(i => d.rect([180 + i * 30, 150 - (i + 1) * 28], [205 + i * 30, 150], { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2.5, at: d.t + i * 0.4 }));
        lab(d, [100, 185], 'Picture', 'चित्र', { size: 14 });
        lab(d, [210, 185], 'Chart', 'चार्ट', { size: 14 });
      },
      ['biodiversity', 'different'],
      check(
        b('What is shown by many different living things?', 'अनेक भिन्न जीव क्या दिखाते हैं?'),
        [b('Biodiversity', 'जैव विविधता'), b('A machine', 'मशीन')],
        0,
        b('Differences among living things are biodiversity.', 'जीवों की भिन्नता ही जैव विविधता है।'),
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  subject: 'vocational',
  number: 2,
  topicId: 'class6.vocational.2',
  title: { en: 'Biodiversity Register', hi: 'जैव विविधता विवरणिका' },
  sections: [
    { id: 'meaning', title: b('What is biodiversity', 'जैव विविधता क्या है'), ref: '2' },
    { id: 'words', title: b('Words and finding out', 'शब्द और जानकारी'), ref: '2' },
    { id: 'ready', title: b('Staying safe', 'सुरक्षा'), ref: '2' },
    { id: 'survey', title: b('Where and when to look', 'कहाँ और कब देखें'), ref: '2' },
    { id: 'register', title: b('Filling the register', 'विवरणिका भरना'), ref: '2' },
    { id: 'present', title: b('Showing what you found', 'खोज प्रस्तुत करना'), ref: '2' },
  ],
  lessons: [what, register, words, find, safety, places, fill, present],
};
