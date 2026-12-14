/**
 * Class 6 Arts, chapter 18: In the 'Company Theatre' ('कंपनी थिएटर' में). Book: Class_6_Books/Arts/fhkr118.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch18-`. Test: __tests__/lineart/arts/chapter18.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arrow, badge, c, lbl, mask } from '@/lineart/gen/arts/ch15-18-kit';
import { front, ground, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** Facts the book gives in this chapter (the chapter test checks them). */
export const FACTS = {
  parsiFirst: 1853,
  parsiPlay: 'Rustam Zabili and Sohrab',
  parsiYears: [1850, 1930],
  parsiCompanies1860: 20,
  gadag: 1874,
  surabhi: 1885,
  surabhiYears: 138,
  declineReasons: 4,
} as const;

const sections = [
  { id: 'what', title: c('What is company theatre', 'कंपनी थिएटर क्या है'), ref: '18' },
  { id: 'parsi', title: c('Parsi theatre', 'पारसी रंगमंच'), ref: '18' },
  { id: 'famous', title: c('Popular companies', 'लोकप्रिय कंपनियाँ'), ref: '18' },
  { id: 'today', title: c('Then and now', 'वर्तमान स्थिति'), ref: '18' },
];

/** A timeline from 1850 to 1930 on the line y = 120; x for a year. */
const xYear = (y: number): number => 40 + (y - 1850) * 3.2;

function timeline(d: Draw, marks: Array<{ year: number; text: Bi; up: boolean; at: number }>): void {
  d.line([40, 120], [296, 120], { stroke: 3 });
  [1850, 1930].forEach(y => {
    d.line([xYear(y), 112], [xYear(y), 128], { stroke: 3 });
    d.text([xYear(y), 146], String(y), { size: 13 });
  });
  marks.forEach(m => {
    const x = xYear(m.year);
    d.circle([x, 120], 5, { fill: 'accent', fillOpacity: 1, at: m.at, dur: 0.3 });
    const y = m.up ? 80 : 168;
    d.line([x, 120 + (m.up ? -6 : 6)], [x, y + (m.up ? 8 : -16)], { at: m.at, dur: 0.3 });
    d.text([Math.min(Math.max(x, 70), 262), y], String(m.year), { size: 15, stroke: 3, at: m.at + 0.2 });
    d.text([Math.min(Math.max(x, 70), 262), y + (m.up ? -20 : 20)], m.text, { size: 12, at: m.at + 0.4 });
  });
}

const what: Lesson = {
  id: 'arts-ch18-what-is',
  section: 'what',
  title: c('What is company theatre?', 'कंपनी थिएटर क्या है?'),
  steps: [
    step(
      'life',
      c('Imagine a big group of artists. They practise, dress up, put on make-up and perform every day. They eat, sleep and travel together.', 'कल्पना करें कलाकारों का बड़ा समूह। वे रोज अभ्यास करते, वेशभूषा पहनते, रूप-सज्जा करते और प्रस्तुति देते हैं। साथ खाते, सोते और यात्रा करते हैं।'),
      d => {
        ground(d);
        [60, 120, 180, 240].forEach((x, i) => front(d, { at: [x, 196], pose: i % 2 ? 'wave' : 'stand', height: 90, start: i * 0.4 }));
        lbl(d, [160, 40], 'one company, one family', 'एक कंपनी, एक परिवार', { at: 1.8, size: 16 });
      },
      ['company', 'theatre', 'living', 'perform'],
    ),
    step(
      'name',
      c('This is why it is called company theatre. The style was alive in the 18th, 19th and 20th centuries. Only a few troupes are left today.', 'इसीलिए इसे कंपनी रंगमंच कहते हैं। यह शैली 18वीं, 19वीं और 20वीं शताब्दी में थी। आज कुछ ही मंडलियाँ बची हैं।'),
      d => {
        thing(d, 'house', { at: [90, 130], size: 34 });
        lbl(d, [90, 168], 'company theatre', 'कंपनी थिएटर', { at: 0.6 });
        d.text([230, 90], '18, 19, 20', { size: 20, stroke: 3, at: 1.2 });
        d.text([230, 120], c('centuries', 'शताब्दी'), { size: 14, at: 1.6 });
      },
      ['company', 'theatre', 'society'],
      {
        question: c('Why is it called company theatre?', 'इसे कंपनी रंगमंच क्यों कहते हैं?'),
        options: [c('A group lives and travels together', 'एक समूह साथ रहता और यात्रा करता है'), c('It is held in an office', 'यह दफ्तर में होता है')],
        answer: 0,
        why: c('The whole company of artists lived and travelled together.', 'कलाकारों की पूरी कंपनी साथ रहती और यात्रा करती थी।'),
      },
    ),
    step(
      'roles',
      c('Each company had many kinds of people: actors, dancers, singers, writers, tailors, cooks, painters, light workers and managers.', 'हर कंपनी में कई लोग होते थे: अभिनेता, नर्तक, गायक, लेखक, दर्जी, रसोइया, चित्रकार, प्रकाश तकनीशियन और प्रबंधक।'),
      d => {
        const r: Bi[] = [c('actor', 'अभिनेता'), c('dancer', 'नर्तक'), c('singer', 'गायक'), c('writer', 'लेखक'), c('tailor', 'दर्जी'), c('cook', 'रसोइया')];
        r.forEach((t, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 50 + Math.floor(i / 3) * 80;
          badge(d, [x, y], i + 1, { at: i * 0.5 });
          d.text([x, y + 34], t, { size: 14, at: 0.3 + i * 0.5 });
        });
      },
      ['actor', 'professional', 'company'],
    ),
    step(
      'family',
      c('Whole families, with children, were part of these groups. They worked, performed and travelled together all their lives.', 'बच्चों सहित पूरे परिवार इन समूहों का भाग होते थे। उन्होंने जीवन भर साथ काम किया, प्रदर्शन किए और यात्राएँ कीं।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 110 });
        front(d, { at: [160, 196], pose: 'stand', look: 'woman', height: 110, start: 0.4 });
        front(d, { at: [215, 196], pose: 'wave', look: 'girl', height: 70, start: 0.8 });
        front(d, { at: [250, 196], pose: 'stand', look: 'boy', height: 70, start: 1.2 });
        lbl(d, [160, 40], 'a theatre family', 'थिएटर परिवार', { at: 1.6, size: 16 });
      },
      ['company', 'actor', 'child'],
    ),
  ],
};

const parsi: Lesson = {
  id: 'arts-ch18-parsi',
  section: 'parsi',
  title: c('Parsi theatre of Mumbai', 'मुंबई का पारसी रंगमंच'),
  steps: [
    step(
      'first',
      c(`The first travelling company theatre was the Parsi theatre of Mumbai, Maharashtra. It played all over India from ${FACTS.parsiYears[0]} to the ${FACTS.parsiYears[1]}s.`, `सबसे पहली यात्रा करने वाली कंपनी मुंबई, महाराष्ट्र की पारसी थिएटर कंपनियाँ थीं। उन्होंने ${FACTS.parsiYears[0]} से ${FACTS.parsiYears[1]} के दशक तक पूरे भारत में नाटक किए।`),
      d => {
        timeline(d, []);
        d.line([xYear(FACTS.parsiYears[0]), 100], [xYear(FACTS.parsiYears[1]), 100], { stroke: 5, at: 0.6, dur: 1.6 });
        d.text([160, 76], c('Parsi theatre plays across India', 'पूरे भारत में पारसी नाटक'), { size: 14, at: 1.6 });
        lbl(d, [160, 190], 'Mumbai, Maharashtra', 'मुंबई, महाराष्ट्र', { at: 2.2 });
      },
      ['company', 'theatre', 'province'],
    ),
    step(
      'one',
      c(`In ${FACTS.parsiFirst} the first Parsi company, "Parsi Natak Mandali", staged its first play, "${FACTS.parsiPlay}". By 1860 Mumbai had more than ${FACTS.parsiCompanies1860} Parsi companies.`, `${FACTS.parsiFirst} में पहली पारसी कंपनी “पारसी नाटक मंडली” ने पहला नाटक “रुस्तम जबीली और सोहराब” किया। 1860 तक मुंबई में ${FACTS.parsiCompanies1860} से अधिक पारसी मंडलियाँ बन चुकी थीं।`),
      d => {
        timeline(d, [
          { year: FACTS.parsiFirst, text: c('first company', 'पहली कंपनी'), up: true, at: 0.5 },
          { year: 1860, text: c('20+ companies', '20+ मंडलियाँ'), up: false, at: 1.5 },
        ]);
      },
      ['company', 'play', 'year'],
      {
        question: c('In which year did the first Parsi theatre company start?', 'पहली पारसी रंगमंच कंपनी किस वर्ष शुरू हुई?'),
        options: [c(String(FACTS.parsiFirst), String(FACTS.parsiFirst)), c('1930', '1930'), c('1947', '1947')],
        answer: 0,
        why: c('The first company started in 1853.', 'पहली कंपनी 1853 में शुरू हुई।'),
      },
    ),
    step(
      'spread',
      c('Their proscenium-style plays inspired theatre all over India. Company theatre spread to Maharashtra, Bengal, Karnataka and Andhra Pradesh.', 'उनकी प्रोसीनियम शैली ने पूरे भारत के नाटकों को प्रेरित किया। कंपनी थिएटर महाराष्ट्र, बंगाल, कर्नाटक और आंध्र प्रदेश में फैला।'),
      d => {
        d.circle([160, 108], 18, { stroke: 3 });
        d.text([160, 113], c('Mumbai', 'मुंबई'), { size: 12 });
        const t: Array<[Bi, number, number]> = [[c('Bengal', 'बंगाल'), 270, 70], [c('Karnataka', 'कर्नाटक'), 250, 170], [c('Andhra', 'आंध्र'), 60, 170], [c('Maharashtra', 'महाराष्ट्र'), 60, 60]];
        t.forEach(([n, x, y], i) => {
          arrow(d, [160 + (x - 160) * 0.3, 108 + (y - 108) * 0.3], [160 + (x - 160) * 0.7, 108 + (y - 108) * 0.7], { at: 0.5 + i * 0.5 });
          d.text([x, y + 6], n, { size: 14, stroke: 2.5, at: 0.8 + i * 0.5 });
        });
      },
      ['company', 'province', 'karnataka', 'andhra pradesh'],
    ),
  ],
};

const surabhi: Lesson = {
  id: 'arts-ch18-surabhi',
  section: 'famous',
  title: c('Surabhi Theatre', 'सुरभि थिएटर'),
  steps: [
    step(
      'start',
      c(`Surabhi Theatre, or Sri Venkateswara Natya Mandali, began in Andhra Pradesh in ${FACTS.surabhi}. Its first play was "Kichaka Vadha".`, `सुरभि थिएटर या श्री वेंकटेश्वर नाट्य मंडली ${FACTS.surabhi} में आंध्र प्रदेश में बनी। उनका पहला नाटक “कीचक वध” था।`),
      d => {
        timeline(d, [{ year: FACTS.surabhi, text: c('Surabhi begins', 'सुरभि की शुरुआत'), up: true, at: 0.6 }]);
        d.text([160, 190], c('first play: Kichaka Vadha', 'पहला नाटक: कीचक वध'), { size: 14, at: 1.6 });
      },
      ['andhra pradesh', 'company', 'play'],
    ),
    step(
      'family',
      c(`It is a family theatre company with stories of Hindu tradition and history. It has performed for ${FACTS.surabhiYears} years. Its plays have magic scenes and VFX.`, `यह पारिवारिक थिएटर कंपनी है, जो हिंदू परंपरा और इतिहास की कथाएँ दिखाती है। यह ${FACTS.surabhiYears} वर्षों से प्रस्तुतियाँ दे रही है। इनके नाटकों में मायावी दृश्य और वी.एफ.एक्स. होते हैं।`),
      d => {
        d.text([160, 80], c(`${FACTS.surabhiYears} years`, `${FACTS.surabhiYears} वर्ष`), { size: 28, stroke: 4 });
        d.text([160, 112], c('of plays', 'से नाटक'), { size: 14, at: 0.6 });
        thing(d, 'star', { at: [90, 170], size: 16, start: 1 });
        thing(d, 'star', { at: [160, 170], size: 16, start: 1.4 });
        thing(d, 'star', { at: [230, 170], size: 16, start: 1.8 });
        lbl(d, [160, 204], 'magic scenes', 'मायावी दृश्य', { at: 2.2 });
      },
      ['company', 'living', 'professional'],
      {
        question: c('Where was Surabhi Theatre formed?', 'सुरभि थिएटर कहाँ बनी?'),
        options: [c('Andhra Pradesh', 'आंध्र प्रदेश'), c('Karnataka', 'कर्नाटक'), c('Maharashtra', 'महाराष्ट्र')],
        answer: 0,
        why: c('Surabhi Theatre began in Andhra Pradesh in 1885.', 'सुरभि थिएटर 1885 में आंध्र प्रदेश में शुरू हुई।'),
      },
    ),
    step(
      'plays',
      c('Surabhi still shows plays such as Sri Krishna Leelalu, Maya Bazaar and Bhakta Prahlada.', 'सुरभि आज भी श्री कृष्ण लीलालु, माया बाजार और भक्त प्रह्लाद जैसे नाटक दिखाती है।'),
      d => {
        const p: Bi[] = [c('Sri Krishna Leelalu', 'श्री कृष्ण लीलालु'), c('Maya Bazaar', 'माया बाजार'), c('Bhakta Prahlada', 'भक्त प्रह्लाद')];
        p.forEach((t, i) => {
          badge(d, [50, 60 + i * 50], i + 1, { at: i * 0.7 });
          d.text([76, 66 + i * 50], t, { size: 17, anchor: 'start', stroke: 3, at: 0.3 + i * 0.7 });
        });
        mask(d, [250, 110], 26, 'happy', { at: 2 });
      },
      ['play', 'company'],
    ),
  ],
};

const karnataka: Lesson = {
  id: 'arts-ch18-karnataka',
  section: 'famous',
  title: c('Companies of Karnataka', 'कर्नाटक की मंडलियाँ'),
  steps: [
    step(
      'gadag',
      c(`The Karnataka Natak Mandali was set up in Gadag, Karnataka, in ${FACTS.gadag}. Sakkari Balacharya worked hard for it.`, `कर्नाटक नाटक मंडली ${FACTS.gadag} में कर्नाटक के गडग में बनी। इसके पीछे सक्करी बालाचार्य का अथक प्रयास था।`),
      d => {
        timeline(d, [
          { year: FACTS.gadag, text: c('Gadag company', 'गडग मंडली'), up: true, at: 0.6 },
          { year: FACTS.surabhi, text: c('Surabhi', 'सुरभि'), up: false, at: 1.4 },
        ]);
      },
      ['karnataka', 'company', 'year'],
    ),
    step(
      'halasangi',
      c('Around the same time the Halasangi Natak Mandali began in Bijapur district. The Maharajas of Mysore supported it and gave gifts to the arts.', 'लगभग उसी समय बीजापुर जिले में हलासंगी नाटक मंडली शुरू हुई। मैसूर के महाराजाओं ने उसे संरक्षण और दान दिया।'),
      d => {
        d.text([160, 70], c('Halasangi Natak Mandali', 'हलासंगी नाटक मंडली'), { size: 17, stroke: 3 });
        arrow(d, [160, 90], [160, 130], { at: 0.8 });
        lbl(d, [160, 156], 'Maharajas of Mysore help', 'मैसूर के महाराजाओं का संरक्षण', { at: 1.4 });
      },
      ['karnataka', 'company', 'allow'],
    ),
    step(
      'gubbi',
      c('The Gubbi Company was the most famous in Karnataka. It was the first to let women act. Dr Rajkumar and B. V. Karanth began their theatre life there.', 'गुब्बी कंपनी कर्नाटक की सबसे प्रसिद्ध कंपनी थी। उसने पहले महिलाओं को अभिनय की अनुमति दी। डॉ. राजकुमार और बी.वी. कारंत ने वहीं से आरंभ किया।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'wave', look: 'woman', height: 110 });
        lbl(d, [110, 50], 'women could act', 'महिलाएँ अभिनय कर सकीं', { at: 0.8 });
        thing(d, 'star', { at: [230, 110], size: 22, start: 1.4 });
        lbl(d, [230, 156], 'most famous', 'सबसे प्रसिद्ध', { at: 1.8 });
      },
      ['company', 'actor', 'allow', 'karnataka'],
      {
        question: c('What was special about the Gubbi Company?', 'गुब्बी कंपनी की खास बात क्या थी?'),
        options: [c('It first allowed women to act', 'उसने पहले महिलाओं को अभिनय की अनुमति दी'), c('It had no actors', 'उसमें कोई अभिनेता नहीं थे')],
        answer: 0,
        why: c('It was the first company to allow women to act.', 'यह पहली मंडली थी जिसने महिलाओं को अभिनय की अनुमति दी।'),
      },
    ),
  ],
};

const decline: Lesson = {
  id: 'arts-ch18-decline',
  section: 'today',
  title: c('Why company theatre faded', 'कंपनी थिएटर क्यों घटा'),
  steps: [
    step(
      'money-cinema',
      c('After Independence company theatres slowly faded. Money and management were poor. Cinema came as a strong new rival.', 'स्वतंत्रता के बाद कंपनी थिएटर धीरे-धीरे समाप्त होने लगे। धन और प्रबंधन ठीक नहीं था। सिनेमा मजबूत प्रतिद्वंद्वी बनकर आया।'),
      d => {
        list(d, [[c('weak money and management', 'कमजोर धन और प्रबंधन')], [c('cinema, a strong rival', 'सिनेमा, एक सशक्त दावेदार')]]);
      },
      ['decline', 'company', 'society'],
    ),
    step(
      'stories',
      c('Some stories no longer suited families, as some companies used bad jokes to earn more. Amateur theatre also became popular.', 'कुछ कहानियाँ परिवारों के अनुकूल नहीं रहीं, क्योंकि कुछ कंपनियों ने अधिक कमाई के लिए अश्लील हास्य अपनाया। अव्यावसायिक रंगमंच भी लोकप्रिय हुआ।'),
      d => {
        list(d, [[c('stories not for families', 'कहानियाँ परिवार के अनुकूल नहीं')], [c('amateur theatre grew', 'अव्यावसायिक रंगमंच बढ़ा')]]);
        d.text([160, 190], c('4 reasons in all', 'कुल 4 कारण'), { size: 15, stroke: 3, at: 2 });
      },
      ['decline', 'company', 'concept'],
      {
        question: c('Which of these made company theatre decline?', 'इनमें से किसने कंपनी थिएटर को घटाया?'),
        options: [c('The cinema industry', 'सिनेमा उद्योग'), c('Too many tickets sold', 'बहुत टिकट बिकना'), c('Strong management', 'मजबूत प्रबंधन')],
        answer: 0,
        why: c('Cinema was a strong rival. Management was also weak.', 'सिनेमा सशक्त प्रतिद्वंद्वी था और प्रबंधन भी कमजोर था।'),
      },
    ),
    step(
      'now',
      c('Today company theatre has declined. But many professional companies still show high-quality plays. Technology has made theatre better.', 'आज कंपनी थिएटर घटा है। पर कई व्यावसायिक कंपनियाँ अब भी उच्च गुणवत्ता की प्रस्तुतियाँ करती हैं। तकनीक से रंगमंच उन्नत हुआ है।'),
      d => {
        thing(d, 'house', { at: [90, 130], size: 30 });
        lbl(d, [90, 168], 'professional theatre', 'व्यावसायी रंगमंच', { at: 0.6 });
        arrow(d, [140, 120], [190, 120], { at: 1 });
        thing(d, 'sun', { at: [240, 100], size: 18, start: 1.6 });
        lbl(d, [240, 150], 'better technology', 'उन्नत तकनीक', { at: 2 });
      },
      ['theatre', 'professional', 'current'],
    ),
  ],
};

/** A numbered list of short lines. */
function list(d: Draw, items: Bi[][]): void {
  items.forEach(([t], i) => {
    badge(d, [44, 60 + i * 56], i + 1, { at: i * 0.8 });
    d.text([66, 66 + i * 56], t!, { size: 16, anchor: 'start', stroke: 3, at: 0.3 + i * 0.8 });
  });
}

export const CHAPTER_18: Chapter = {
  subject: 'arts',
  number: 18,
  topicId: 'class6.arts.18',
  title: { en: "In the 'Company Theatre'", hi: "'कंपनी थिएटर' में" },
  sections,
  lessons: [what, parsi, surabhi, karnataka, decline],
};
