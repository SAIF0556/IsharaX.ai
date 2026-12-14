/**
 * Class 6 Social Science, chapter 12: Grassroots Democracy – Part 3: Local Government in Urban Areas (आधारभूत लोकतंत्र — भाग 3: नगरीय क्षेत्रों में स्थानीय सरकार). Book: Class_6_Books/SST/fhes112.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch12-`. Test: __tests__/lineart/social/chapter12.test.ts.
 *
 * The book has no numbered sections, so every section's `ref` is the chapter number. Years and the
 * population limits come from `FACTS`, which the chapter test checks against the book.
 */
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { markValue, numberLine } from '@/lineart/gen/numberline';
import { G, arrow, bi, box, crowd, iconLabel, label, mark, pyramid } from '@/lineart/gen/social/ch10-civics';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** Facts printed in the book, used in the pictures and captions. */
export const FACTS = {
  /** Madras Corporation: set up in 1688, the oldest municipal corporation in India. */
  madras: 1688,
  /** Parliament's Act gave Madras the power to levy local taxes. */
  act: 1792,
  /** Bombay (now Brihanmumbai) Municipal Corporation. */
  bombay: 1865,
  /** Indore: cleanest city for seven years in a row. */
  indoreYears: 7,
  /** Population limits in lakh (1 lakh = 100,000). */
  lakh: { corporationAbove: 10, councilFrom: 1, councilTo: 10 },
  /** Levels of government in the pyramid. */
  levels: 4,
};

/** Which urban local body a city of `lakh` lakh people has at the top. */
export function bodyFor(lakh: number): 'corporation' | 'council' | 'panchayat' {
  if (lakh > FACTS.lakh.corporationAbove) {
    return 'corporation';
  }
  return lakh >= FACTS.lakh.councilFrom ? 'council' : 'panchayat';
}

const cap = bi;
const chk = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

const SECTIONS: Section[] = [
  { id: 'city', title: cap('Cities are busy and varied', 'नगर: व्यस्त और विविध'), ref: '12' },
  { id: 'pyramid', title: cap('Levels of government', 'शासन के स्तर'), ref: '12' },
  { id: 'urban-body', title: cap('Urban local bodies', 'नगरीय स्थानीय निकाय'), ref: '12' },
  { id: 'work', title: cap('What they do', 'ये क्या करते हैं'), ref: '12' },
  { id: 'history', title: cap('Old corporations', 'पुराने नगर निगम'), ref: '12' },
  { id: 'indore', title: cap('Services in Indore', 'इंदौर की सेवाएँ'), ref: '12' },
  { id: 'kinds', title: cap('Kinds of urban bodies', 'नगरीय निकायों के प्रकार'), ref: '12' },
  { id: 'talk', title: cap('Village and city', 'गाँव और नगर'), ref: '12' },
  { id: 'summary', title: cap('Before moving on', 'आगे बढ़ने से पहले'), ref: '12' },
];

// ---------------------------------------------------------------------------------------------------
// The city and its levels.

const cityBusy: Lesson = {
  id: 'social-ch12-busy-city',
  section: 'city',
  title: cap('A busy, varied city', 'व्यस्त और विविध नगर'),
  steps: [
    step(
      'busy',
      cap('A big city is busy and crowded. It has tall buildings and many people moving about.', 'बड़ा नगर व्यस्त और भीड़-भाड़ वाला होता है। वहाँ ऊँचे भवन और आते-जाते बहुत लोग होते हैं।'),
      d => {
        glyph(d, G.city, { at: [80, 80], size: 46, start: 0 });
        glyph(d, G.city, { at: [220, 80], size: 46, start: 0.3 });
        ground(d);
        crowd(d, [50, 90, 130, 170, 210, 250], { y: 196, height: 62, at: 0.8, every: 0.2 });
      },
      ['city', 'population'],
    ),
    step(
      'varied',
      cap('A city has many different communities. So city government is more complex than a village’s.', 'नगर में कई अलग-अलग समुदाय रहते हैं। इसलिए नगर का शासन गाँव से अधिक जटिल होता है।'),
      d => {
        label(d, [90, 40], cap('Village', 'गाँव'), { size: 16, at: 0 });
        crowd(d, [70, 110], { y: 150, height: 56, at: 0.2 });
        label(d, [225, 40], cap('City', 'नगर'), { size: 16, at: 1, role: 'primary' });
        crowd(d, [170, 205, 240, 275], { y: 128, height: 50, at: 1.2, every: 0.2 });
        crowd(d, [185, 220, 255], { y: 200, height: 56, at: 2.2, every: 0.2, looks: ['woman', 'boy', 'adult'] });
      },
      ['city', 'urban'],
      chk(
        cap('Why is city government more complex?', 'नगर का शासन अधिक जटिल क्यों है?'),
        [cap('More people, more communities', 'अधिक लोग, अधिक समुदाय'), cap('There are no roads', 'वहाँ सड़कें नहीं हैं'), cap('Nobody lives there', 'वहाँ कोई नहीं रहता')],
        0,
        cap('A city is usually bigger and more varied than a village.', 'नगर सामान्यतः गाँव से बड़ा और अधिक विविध होता है।'),
      ),
    ),
  ],
};

const levels: Lesson = {
  id: 'social-ch12-pyramid',
  section: 'pyramid',
  title: cap('The pyramid of governance', 'शासन का पिरामिड'),
  steps: [
    step(
      'pyramid',
      cap('Government works at levels, like a pyramid. The local level is the base, close to the people.', 'शासन पिरामिड की तरह स्तरों में चलता है। स्थानीय स्तर आधार है, जो जनता के निकट है।'),
      d => {
        pyramid(d, [cap('Union', 'संघ सरकार'), cap('State', 'राज्य सरकार'), cap('Local', 'स्थानीय सरकार')], { top: 28, base: 200, baseW: 270, topW: 90, every: 0.6, mark: 2 });
      },
      ['government', 'state government'],
    ),
    step(
      'two-sides',
      cap('Local government has two sides. Rural: the Panchayati Raj bodies. Urban: the urban local bodies.', 'स्थानीय सरकार की दो शाखाएँ हैं। ग्रामीण: पंचायती राज संस्थाएँ। नगरीय: नगरीय स्थानीय निकाय।'),
      d => {
        label(d, [90, 36], cap('Rural', 'ग्रामीण'), { size: 16, at: 0, role: 'primary' });
        label(d, [230, 36], cap('Urban', 'नगरीय'), { size: 16, at: 0.3, role: 'primary' });
        box(d, [90, 80], 130, 30, cap('Zila Panchayat', 'जिला पंचायत'), { at: 0.6, size: 14 });
        box(d, [90, 125], 130, 30, cap('Panchayat Samiti', 'पंचायत समिति'), { at: 1, size: 14 });
        box(d, [90, 170], 130, 30, cap('Gram Panchayat', 'ग्राम पंचायत'), { at: 1.4, size: 14 });
        box(d, [230, 80], 130, 30, cap('Municipal Corporation', 'नगर निगम'), { at: 1.8, size: 14 });
        box(d, [230, 125], 130, 30, cap('Ward committee', 'वार्ड समिति'), { at: 2.2, size: 14 });
        box(d, [230, 170], 130, 30, cap('People of the ward', 'वार्ड के लोग'), { at: 2.6, size: 14 });
      },
      ['urban', 'panchayat', 'ward'],
      chk(
        cap('Which of these is on the urban side?', 'इनमें से कौन नगरीय शाखा में है?'),
        [cap('Ward committee', 'वार्ड समिति'), cap('Gram Panchayat', 'ग्राम पंचायत'), cap('Panchayat Samiti', 'पंचायत समिति')],
        0,
        cap('The ward committee belongs to urban local government.', 'वार्ड समिति नगरीय स्थानीय शासन की है।'),
      ),
    ),
  ],
};

const urbanBody: Lesson = {
  id: 'social-ch12-urban-body',
  section: 'urban-body',
  title: cap('Urban local bodies', 'नगरीय स्थानीय निकाय'),
  steps: [
    step(
      'meaning',
      cap('Local government in cities is called an urban local body. It manages its own area.', 'नगरों में स्थानीय सरकार को नगरीय स्थानीय निकाय कहते हैं। यह अपने क्षेत्र का प्रबंध स्वयं करता है।'),
      d => {
        glyph(d, G.city, { at: [160, 90], size: 44, start: 0 });
        box(d, [160, 168], 190, 30, cap('Urban local body', 'नगरीय स्थानीय निकाय'), { at: 0.8, shade: true, role: 'primary' });
      },
      ['municipal corporation', 'city'],
    ),
    step(
      'decide',
      cap('Citizens of an area come together. They decide what is best for them and solve their own problems.', 'क्षेत्र के नागरिक साथ आते हैं। वे अपने लिए सर्वोत्तम निर्णय लेते हैं और अपनी समस्याएँ सुलझाते हैं।'),
      d => {
        crowd(d, [80, 120, 160, 200, 240], { y: 196, height: 70, at: 0, every: 0.2 });
        glyph(d, G.hand, { at: [120, 90], size: 24, start: 1.4 });
        glyph(d, G.hand, { at: [200, 90], size: 24, start: 1.7 });
        label(d, [160, 40], cap('We decide', 'हम निर्णय लेते हैं'), { size: 18, at: 2.2, role: 'primary' });
      },
      ['citizen', 'vote'],
    ),
    step(
      'wards',
      cap('A city or town is divided into small units. Each unit is called a ward.', 'नगरों और कस्बों को छोटी-छोटी इकाइयों में बाँटा जाता है। हर इकाई को वार्ड कहते हैं।'),
      d => {
        d.rect([40, 50], [280, 190], { role: 'ink', stroke: 3, at: 0 });
        d.line([120, 50], [120, 190], { role: 'ink', stroke: 2, at: 0.4 });
        d.line([200, 50], [200, 190], { role: 'ink', stroke: 2, at: 0.6 });
        d.line([40, 120], [280, 120], { role: 'ink', stroke: 2, at: 0.8 });
        [
          [80, 85],
          [160, 85],
          [240, 85],
          [80, 155],
          [160, 155],
          [240, 155],
        ].forEach(([x, y], i) => label(d, [x!, y!], cap(`Ward ${i + 1}`, `वार्ड ${i + 1}`), { size: 15, at: 1.2 + i * 0.2, width: 70 }));
        label(d, [160, 32], cap('City', 'नगर'), { size: 16, at: 0.2, role: 'primary' });
      },
      ['ward', 'councillors and ward councillors'],
      chk(
        cap('What is a small unit of a city called?', 'नगर की छोटी इकाई को क्या कहते हैं?'),
        [cap('Ward', 'वार्ड'), cap('Tier', 'स्तर'), cap('Block', 'खंड')],
        0,
        cap('Cities and towns are divided into wards.', 'नगरों और कस्बों को वार्डों में बाँटा जाता है।'),
      ),
    ),
    step(
      'ward-committee',
      cap('Ward committees help with health camps and with campaigns against single-use plastic.', 'वार्ड समितियाँ स्वास्थ्य शिविर और एकल उपयोग वाले प्लास्टिक के विरुद्ध अभियान में सहायता करती हैं।'),
      d => {
        iconLabel(d, G.hospital, [90, 100], 36, cap('Health camp', 'स्वास्थ्य शिविर'), { at: 0, width: 110 });
        iconLabel(d, G.bin, [230, 100], 30, cap('No plastic', 'प्लास्टिक नहीं'), { at: 1, width: 100 });
        mark(d, [262, 70], false, { at: 2, r: 8 });
      },
      ['ward', 'hospital'],
    ),
    step(
      'watch',
      cap('Ward committees watch for problems: a water leak, a blocked drain, a broken road. They tell the officials.', 'वार्ड समितियाँ समस्याओं पर नज़र रखती हैं: जल रिसाव, जाम नाली, टूटी सड़क। वे अधिकारियों को बताती हैं।'),
      d => {
        iconLabel(d, G.pipe, [60, 90], 26, cap('Leak', 'रिसाव'), { at: 0, width: 70 });
        iconLabel(d, G.road, [60, 170], 26, cap('Broken road', 'टूटी सड़क'), { at: 0.6, width: 90 });
        mark(d, [60, 170], false, { at: 1.2, r: 8 });
        arrow(d, [120, 100], [190, 100], { at: 1.6 });
        arrow(d, [120, 160], [190, 130], { at: 1.9 });
        iconLabel(d, G.office, [245, 100], 38, cap('Officials', 'अधिकारी'), { at: 2.3, width: 90 });
      },
      ['ward', 'wastewater', 'road'],
    ),
  ],
};

const work: Lesson = {
  id: 'social-ch12-work',
  section: 'work',
  title: cap('What urban bodies look after', 'नगरीय निकाय क्या देखते हैं'),
  steps: [
    step(
      'care',
      cap('They look after roads and buildings, collect and dispose of waste, and keep burial grounds.', 'वे सड़कों और भवनों की देखभाल करते हैं, कूड़ा एकत्र करके निपटाते हैं और कब्रगाहों का रख-रखाव करते हैं।'),
      d => {
        iconLabel(d, G.road, [60, 100], 30, cap('Roads', 'सड़कें'), { at: 0, width: 80 });
        iconLabel(d, G.bin, [160, 100], 30, cap('Waste', 'कूड़ा'), { at: 0.8, width: 80 });
        iconLabel(d, G.city, [260, 100], 30, cap('Buildings', 'भवन'), { at: 1.6, width: 80 });
      },
      ['road', 'urban development'],
    ),
    step(
      'schemes',
      cap('They watch over government schemes. They collect local taxes and fines. They also help plan the area’s growth.', 'वे सरकारी योजनाओं पर ध्यान रखते हैं। वे स्थानीय कर और अर्थदंड लेते हैं। वे क्षेत्र के विकास की योजना में भी भूमिका निभाते हैं।'),
      d => {
        iconLabel(d, G.certificate, [60, 100], 30, cap('Schemes', 'योजनाएँ'), { at: 0, width: 80 });
        d.text([160, 108], '₹', { size: 44, at: 0.8, role: 'primary' });
        label(d, [160, 156], cap('Tax, fines', 'कर, अर्थदंड'), { size: 15, at: 1.2, width: 80 });
        iconLabel(d, G.map, [260, 100], 30, cap('Plans', 'योजना'), { at: 1.8, width: 80 });
      },
      ['tax', 'budget', 'revenue'],
      chk(
        cap('Which is a job of an urban local body?', 'नगरीय स्थानीय निकाय का कार्य कौन-सा है?'),
        [cap('Collecting and disposing of waste', 'कूड़ा एकत्र कर निपटाना'), cap('Making national laws', 'राष्ट्रीय कानून बनाना'), cap('Running the army', 'सेना चलाना')],
        0,
        cap('Waste collection is one of their long list of duties.', 'कूड़ा संग्रहण उनके कार्यों की लंबी सूची में है।'),
      ),
    ),
    step(
      'citizens',
      cap('Citizens must do their duty too. If people separate their waste as told, collecting it is easier.', 'नागरिकों को भी कर्तव्य निभाना चाहिए। निर्देश के अनुसार कूड़ा अलग करने से उसे एकत्र करना आसान होता है।'),
      d => {
        front(d, { at: [70, 196], pose: 'stand', look: 'girl', height: 100 });
        glyph(d, G.bin, { at: [160, 160], size: 30, start: 1 });
        glyph(d, G.bin, { at: [230, 160], size: 30, start: 1.4 });
        label(d, [160, 205], cap('Separate', 'अलग'), { size: 13, at: 1.8, width: 60 });
        label(d, [230, 205], cap('waste', 'कूड़ा'), { size: 13, at: 1.8, width: 60 });
        mark(d, [195, 96], true, { at: 2.2 });
      },
      ['citizen'],
    ),
    step(
      'report',
      cap('If you see a water leak in a lane, report it at once. Then precious water is not wasted.', 'यदि गली में जल-रिसाव दिखे, तो तुरंत सूचना दो। तब बहुमूल्य जल व्यर्थ नहीं जाएगा।'),
      d => {
        glyph(d, G.pipe, { at: [70, 110], size: 30, start: 0 });
        front(d, { at: [140, 196], pose: 'wave', look: 'boy', height: 90, start: 0.8 });
        arrow(d, [175, 130], [225, 130], { at: 1.6 });
        iconLabel(d, G.office, [255, 120], 30, cap('Report', 'सूचना'), { at: 2, width: 70 });
      },
      ['water supply', 'citizen'],
      chk(
        cap('You see a water pipe leaking. What should you do?', 'तुम्हें पानी का पाइप रिसता दिखे। क्या करोगे?'),
        [cap('Report it at once', 'तुरंत सूचना दो'), cap('Walk away', 'चले जाओ'), cap('Wait for a month', 'एक महीने प्रतीक्षा करो')],
        0,
        cap('Quick reports stop water from being wasted.', 'शीघ्र सूचना से जल का अपव्यय रुकता है।'),
      ),
    ),
  ],
};

const history: Lesson = {
  id: 'social-ch12-history',
  section: 'history',
  title: cap('Old corporations', 'पुराने नगर निगम'),
  steps: [
    step(
      'madras',
      cap(`The Madras Corporation was set up in ${FACTS.madras}. It is the oldest municipal corporation in India. Today it is Greater Chennai.`, `मद्रास कॉरपोरेशन ${FACTS.madras} में स्थापित हुआ। यह भारत का सबसे प्राचीन नगर निगम है। अब यह ग्रेटर चेन्नई कॉरपोरेशन है।`),
      d => {
        const nl = numberLine(d, { min: 1650, max: 1900, step: 50, y: 140, size: 13 });
        markValue(d, nl, FACTS.madras, { at: 1, label: cap('Madras', 'मद्रास'), above: 24 });
      },
      ['municipal corporation', 'city'],
      chk(
        cap('Which is the oldest municipal corporation in India?', 'भारत का सबसे प्राचीन नगर निगम कौन-सा है?'),
        [cap('Madras (Chennai)', 'मद्रास (चेन्नई)'), cap('Bombay (Mumbai)', 'बॉम्बे (मुंबई)'), cap('Indore', 'इंदौर')],
        0,
        cap(`Madras was set up in ${FACTS.madras}, before Bombay.`, `मद्रास ${FACTS.madras} में बना, बॉम्बे से पहले।`),
      ),
    ),
    step(
      'act',
      cap(`In ${FACTS.act} a law of Parliament gave Madras the power to collect local taxes. Local city self-government began well.`, `${FACTS.act} में संसद के अधिनियम ने मद्रास को स्थानीय कर लगाने की शक्ति दी। नगरीय स्वशासन सुचारु रूप से आरंभ हुआ।`),
      d => {
        const nl = numberLine(d, { min: 1650, max: 1900, step: 50, y: 140, size: 13 });
        markValue(d, nl, FACTS.madras, { at: 0, label: cap('Madras', 'मद्रास'), above: 24 });
        markValue(d, nl, FACTS.act, { at: 1, label: cap('Tax power', 'कर शक्ति'), above: 24 });
        d.text([nl.at(FACTS.act)[0], 190], '₹', { size: 22, at: 1.6, role: 'primary' });
      },
      ['tax'],
    ),
    step(
      'bombay',
      cap(`The Bombay Municipal Corporation was set up in ${FACTS.bombay}. Today it is the Brihanmumbai Municipal Corporation.`, `बॉम्बे म्यूनिसिपल कॉरपोरेशन ${FACTS.bombay} में बना। अब यह बृहन्मुंबई म्यूनिसिपल कॉरपोरेशन है।`),
      d => {
        const nl = numberLine(d, { min: 1650, max: 1900, step: 50, y: 140, size: 13 });
        markValue(d, nl, FACTS.madras, { at: 0, label: cap('Madras', 'मद्रास'), above: 24 });
        markValue(d, nl, FACTS.act, { at: 0.4, label: cap('Tax', 'कर'), above: 24 });
        markValue(d, nl, FACTS.bombay, { at: 1, label: cap('Bombay', 'बॉम्बे'), above: 24 });
      },
      ['municipal corporation', 'city'],
    ),
  ],
};

const indore: Lesson = {
  id: 'social-ch12-indore',
  section: 'indore',
  title: cap('Services of Indore Municipal Corporation', 'इंदौर नगर निगम की सेवाएँ'),
  steps: [
    step(
      'services',
      cap('Indore Municipal Corporation gives many services: water tankers, fire services, certificates and waste collection.', 'इंदौर नगर निगम कई सेवाएँ देता है: जल टैंकर, अग्निशमन, प्रमाणपत्र और कूड़ा संग्रहण।'),
      d => {
        iconLabel(d, G.tanker, [60, 100], 28, cap('Water tanker', 'जल टैंकर'), { at: 0, width: 80 });
        iconLabel(d, G.fire, [160, 100], 26, cap('Fire service', 'अग्निशमन'), { at: 0.8, width: 80 });
        iconLabel(d, G.certificate, [260, 100], 26, cap('Certificates', 'प्रमाणपत्र'), { at: 1.6, width: 80 });
      },
      ['fire brigade', 'water supply', 'birth certificate'],
    ),
    step(
      'more',
      cap('It also runs ambulances and keeps waste bins. It gives licences for business and for cutting trees.', 'यह एंबुलेंस भी चलाता है और कूड़ेदान रखता है। यह व्यवसाय और पेड़ कटाई के लाइसेंस देता है।'),
      d => {
        iconLabel(d, G.hospital, [60, 100], 28, cap('Ambulance', 'एंबुलेंस'), { at: 0, width: 80 });
        iconLabel(d, G.bin, [160, 100], 26, cap('Waste', 'कूड़ा'), { at: 0.8, width: 80 });
        iconLabel(d, G.certificate, [260, 100], 26, cap('Licence', 'लाइसेंस'), { at: 1.6, width: 80 });
      },
      ['hospital'],
    ),
    step(
      'pay',
      cap('Some services need payment, for example property tax and water charges.', 'कुछ सेवाओं के लिए भुगतान करना पड़ता है, जैसे संपत्ति कर और जल शुल्क।'),
      d => {
        box(d, [90, 100], 120, 40, cap('Property tax', 'संपत्ति कर'), { at: 0, role: 'primary', shade: true, size: 14 });
        box(d, [230, 100], 120, 40, cap('Water charge', 'जल शुल्क'), { at: 0.8, role: 'primary', shade: true, size: 14 });
        d.text([90, 170], '₹', { size: 32, at: 1.6, role: 'primary' });
        d.text([230, 170], '₹', { size: 32, at: 1.9, role: 'primary' });
      },
      ['property', 'tax'],
      chk(
        cap('Which of these is paid to the municipal corporation?', 'इनमें से नगर निगम को क्या चुकाया जाता है?'),
        [cap('Property tax', 'संपत्ति कर'), cap('A train ticket', 'रेल का टिकट'), cap('School books', 'विद्यालय की पुस्तकें')],
        0,
        cap('Property tax and water charges are among its services’ payments.', 'संपत्ति कर और जल शुल्क इसकी सेवाओं के भुगतान हैं।'),
      ),
    ),
    step(
      'clean',
      cap(`Indore has been named India’s cleanest city for ${FACTS.indoreYears} years in a row. Its citizens helped.`, `इंदौर को लगातार ${FACTS.indoreYears} वर्षों से भारत का सबसे स्वच्छ नगर घोषित किया गया है। इसमें नागरिकों ने भी सहयोग दिया।`),
      d => {
        thing(d, 'star', { at: [200, 70], size: 24, start: 0.2 });
        crowd(d, [70, 110, 160, 210, 250], { y: 190, height: 70, at: 0.8, every: 0.2 });
        glyph(d, G.bin, { at: [262, 95], size: 20, start: 2 });
        label(d, [110, 70], cap(`${FACTS.indoreYears} years`, `${FACTS.indoreYears} वर्ष`), { size: 16, at: 1.4, role: 'primary' });
      },
      ['city', 'citizen'],
    ),
  ],
};

const kinds: Lesson = {
  id: 'social-ch12-kinds',
  section: 'kinds',
  title: cap('Which body for which city', 'किस नगर में कौन-सी संस्था'),
  steps: [
    step(
      'corporation',
      cap('A city with more than 10 lakh people has a Municipal Corporation (Mahanagar Nigam) at the top.', '10 लाख से अधिक जनसंख्या वाले नगर में सर्वोच्च संस्था नगर निगम (महानगर निगम) होती है।'),
      d => {
        glyph(d, G.city, { at: [80, 100], size: 44, start: 0 });
        label(d, [80, 164], cap('10+ lakh', '10 लाख से अधिक'), { size: 14, at: 0.6, width: 110 });
        arrow(d, [135, 100], [175, 100], { at: 1 });
        box(d, [240, 100], 110, 50, cap('Municipal Corporation', 'नगर निगम'), { at: 1.4, shade: true, role: 'primary', size: 14 });
      },
      ['municipal corporation', 'population'],
    ),
    step(
      'council',
      cap('A city with 1 to 10 lakh people has a Nagarpalika, also called a Municipal Council.', '1 से 10 लाख जनसंख्या वाले नगर में नगरपालिका होती है, जिसे म्यूनिसिपल काउंसिल भी कहते हैं।'),
      d => {
        thing(d, 'house', { at: [55, 112], size: 24, start: 0 });
        thing(d, 'house', { at: [112, 112], size: 24, start: 0.2 });
        label(d, [90, 164], cap('1 to 10 lakh', '1 से 10 लाख'), { size: 14, at: 0.6, width: 110 });
        arrow(d, [145, 100], [180, 100], { at: 1 });
        box(d, [240, 100], 110, 50, cap('Nagarpalika', 'नगरपालिका'), { at: 1.4, shade: true, role: 'primary', size: 14, sub: cap('Municipal Council', 'म्यूनिसिपल काउंसिल') });
      },
      ['municipality', 'town'],
    ),
    step(
      'panchayat',
      cap('A town with fewer than 1 lakh people has a Nagar Panchayat.', '1 लाख से कम जनसंख्या वाले नगरों और कस्बों में नगर पंचायत होती है।'),
      d => {
        thing(d, 'house', { at: [80, 110], size: 30, start: 0 });
        label(d, [80, 164], cap('Under 1 lakh', '1 लाख से कम'), { size: 14, at: 0.6, width: 110 });
        arrow(d, [130, 100], [175, 100], { at: 1 });
        box(d, [240, 100], 110, 50, cap('Nagar Panchayat', 'नगर पंचायत'), { at: 1.4, shade: true, role: 'primary', size: 14 });
      },
      ['town'],
      chk(
        cap('A city has 5 lakh people. Which body is at the top?', 'एक नगर की जनसंख्या 5 लाख है। सर्वोच्च संस्था कौन-सी होगी?'),
        [cap('Nagarpalika', 'नगरपालिका'), cap('Municipal Corporation', 'नगर निगम'), cap('Nagar Panchayat', 'नगर पंचायत')],
        0,
        cap('1 to 10 lakh people: a Nagarpalika.', '1 से 10 लाख जनसंख्या: नगरपालिका।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sameer and Anita.

const talk: Lesson = {
  id: 'social-ch12-sameer-anita',
  section: 'talk',
  title: cap('Sameer and Anita', 'समीर और अनीता'),
  steps: [
    step(
      'compare',
      cap('Anita, from the city, visits the village. The city is noisy and busy. In the village people know one another.', 'नगर से आई अनीता गाँव में है। नगर कोलाहल से भरा और व्यस्त है। गाँव में सब एक-दूसरे को जानते हैं।'),
      d => {
        front(d, { at: [60, 196], pose: 'wave', look: 'boy', height: 90, start: 0 });
        front(d, { at: [120, 196], pose: 'wave', look: 'girl', height: 90, start: 0.4 });
        label(d, [90, 60], cap('Village', 'गाँव'), { size: 16, at: 0.8 });
        glyph(d, G.city, { at: [230, 100], size: 40, start: 1.2 });
        label(d, [230, 170], cap('City', 'नगर'), { size: 16, at: 1.8 });
        d.line([160, 40], [160, 200], { role: 'grid', stroke: 2, dash: true, at: 0.2 });
      },
      ['village', 'city'],
    ),
    step(
      'help',
      cap('There is community spirit in the city too. After a house fell in heavy rain, neighbours came together to clear the rubble.', 'नगर में भी सामुदायिक भावना है। वर्षा में मकान ढहा, तो पड़ोसियों ने मिलकर मलबा हटाया।'),
      d => {
        thing(d, 'house', { at: [80, 196], size: 40, start: 0, role: 'grid' });
        d.line([60, 196], [100, 170], { role: 'accent', stroke: 3, at: 0.8 });
        thing(d, 'rain', { at: [80, 50], size: 22, start: 0.3 });
        crowd(d, [160, 200, 240, 280], { y: 196, height: 70, at: 1.2, every: 0.2 });
      },
      ['citizen'],
    ),
    step(
      'same',
      cap('The urban local body is like a Gram Panchayat, only bigger. Both have elected members. The basic idea is the same.', 'नगरीय निकाय ग्राम पंचायत जैसा है, बस बड़ा है। दोनों में सदस्य चुने जाते हैं। मूल विचार वही है।'),
      d => {
        box(d, [80, 100], 110, 44, cap('Gram Panchayat', 'ग्राम पंचायत'), { at: 0, size: 14 });
        box(d, [240, 100], 110, 44, cap('Urban body', 'नगरीय निकाय'), { at: 0.6, size: 14 });
        d.line([145, 96], [175, 96], { role: 'primary', stroke: 3, at: 1.2 });
        d.line([145, 106], [175, 106], { role: 'primary', stroke: 3, at: 1.3 });
        label(d, [160, 160], cap('Members are elected', 'सदस्य चुने जाते हैं'), { size: 16, at: 1.8, width: 200, role: 'primary' });
        glyph(d, G.ballot, { at: [160, 195], size: 14, start: 2.2 });
      },
      ['election', 'panchayat'],
      chk(
        cap('What is the same in a Gram Panchayat and an urban local body?', 'ग्राम पंचायत और नगरीय निकाय में क्या समान है?'),
        [cap('Members are elected', 'सदस्य चुने जाते हैं'), cap('Both have only one ward', 'दोनों में एक ही वार्ड है'), cap('Neither has members', 'दोनों में सदस्य नहीं हैं')],
        0,
        cap('In both, people elect those who represent them.', 'दोनों में जनता अपने प्रतिनिधि चुनती है।'),
      ),
    ),
    step(
      'wire',
      cap('In the village, children saw a low electric wire. They reported it, and the pole was moved. Every person’s voice matters.', 'गाँव में बच्चों ने नीचे लटका बिजली का तार देखा। उन्होंने बताया और खंभा हटाया गया। हर व्यक्ति का मत महत्व रखता है।'),
      d => {
        glyph(d, G.pole, { at: [70, 110], size: 36, start: 0 });
        mark(d, [70, 150], false, { at: 0.8, r: 8 });
        front(d, { at: [160, 196], pose: 'wave', look: 'girl', height: 90, start: 1.2 });
        arrow(d, [100, 80], [220, 80], { at: 2, dash: true });
        glyph(d, G.pole, { at: [250, 110], size: 36, start: 2.6 });
        mark(d, [250, 150], true, { at: 3.2, r: 8 });
      },
      ['citizen', 'streetlight'],
    ),
  ],
};

const summary: Lesson = {
  id: 'social-ch12-summary',
  section: 'summary',
  title: cap('Remember', 'याद रखो'),
  steps: [
    step(
      'three',
      cap('In cities, governance is decentralised through urban local bodies. Members are elected. Citizens must help the bodies work well.', 'नगरों में शासन नगरीय स्थानीय निकायों के माध्यम से चलता है। सदस्य निर्वाचित होते हैं। नागरिकों का कर्तव्य है कि निकाय अच्छे से कार्य कर सकें।'),
      d => {
        box(d, [160, 60], 230, 40, cap('Urban local bodies do the work', 'नगरीय निकाय कार्य करते हैं'), { at: 0, size: 14 });
        box(d, [160, 115], 230, 40, cap('Members are elected', 'सदस्य निर्वाचित होते हैं'), { at: 1, size: 14 });
        box(d, [160, 170], 230, 40, cap('Citizens do their duty', 'नागरिक अपना कर्तव्य निभाते हैं'), { at: 2, size: 14, role: 'primary', shade: true });
      },
      ['citizen', 'election'],
      chk(
        cap('Whose duty is it to help local bodies work well?', 'निकायों के अच्छे कार्य में सहायता करना किसका कर्तव्य है?'),
        [cap('Citizens', 'नागरिकों का'), cap('Only the army', 'केवल सेना का'), cap('Nobody’s', 'किसी का नहीं')],
        0,
        cap('This is a participatory democracy.', 'यह सहभागी लोकतंत्र है।'),
      ),
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  subject: 'social',
  number: 12,
  topicId: 'class6.social.12',
  title: { en: 'Grassroots Democracy – Part 3: Local Government in Urban Areas', hi: 'आधारभूत लोकतंत्र — भाग 3: नगरीय क्षेत्रों में स्थानीय सरकार' },
  sections: SECTIONS,
  lessons: [cityBusy, levels, urbanBody, work, history, indore, kinds, talk, summary],
};

