/**
 * Class 6 Arts, chapter 15: Indian Dance (भारतीय नृत्य). Book: Class_6_Books/Arts/fhkr115.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch15-`. Test: __tests__/lineart/arts/chapter15.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arrow, badge, c, lbl } from '@/lineart/gen/arts/ch15-18-kit';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** Facts the book gives in this chapter (the chapter test checks them). */
export const FACTS = {
  garbaState: 'Gujarat',
  garbaFestival: 'Navratri',
  tableStates: ['Kerala', 'Odisha', 'Kashmir'],
  tableColumns: 5,
  activities: 5,
  compare: { kalbelia: 'Rajasthan', nongkrem: 'Meghalaya' },
} as const;

/** One row of an info card: a key and a value, written from x = 112. */
function rows(d: Draw, items: Array<[Bi, Bi]>, y0 = 58, gap = 36): void {
  items.forEach(([k, v], i) => {
    const y = y0 + i * gap;
    d.text([112, y], k, { size: 12, anchor: 'start', at: 0.8 + i * 0.5, stroke: 2.5 });
    d.text([112, y + 16], v, { size: 13, anchor: 'start', at: 1 + i * 0.5 });
  });
}

/** A dancer (front view) with a label under the feet. */
function dancer(d: Draw, at: Pt, pose: 'clap' | 'armsOut' | 'star' | 'armsUp' | 'namaste' | 'stand', h: number, start = 0): void {
  front(d, { at, pose, height: h, start });
}

const sections = [
  { id: 'my-region', title: c('Dances of my region', 'अपने क्षेत्र के नृत्य'), ref: '15' },
  { id: 'garba', title: c('Garba of Gujarat', 'गुजरात का गरबा'), ref: '15' },
  { id: 'other-states', title: c('Dances of other states', 'अन्य राज्यों के नृत्य'), ref: '15' },
  { id: 'compare', title: c('Comparing dances', 'नृत्यों की तुलना'), ref: '15' },
  { id: 'projects', title: c('Projects', 'परियोजनाएँ'), ref: '15' },
];

const explore: Lesson = {
  id: 'arts-ch15-explore-local',
  section: 'my-region',
  title: c('Find the dances of my region', 'अपने क्षेत्र के नृत्य खोजें'),
  steps: [
    step(
      'list',
      c('Talk with your class, your teacher and your parents. Write the names of the dances of your region in a list.', 'कक्षा, शिक्षक और माता-पिता से बात करें। अपने क्षेत्र के नृत्यों के नाम सूची में लिखें।'),
      d => {
        front(d, { at: [50, 190], pose: 'wave', look: 'girl', height: 80 });
        front(d, { at: [105, 190], pose: 'stand', look: 'adult', height: 100, start: 0.5 });
        front(d, { at: [160, 190], pose: 'stand', look: 'woman', height: 100, start: 1 });
        arrow(d, [190, 120], [215, 120], { at: 1.6 });
        d.rect([222, 50], [288, 160], { at: 1.8, stroke: 3 });
        [72, 100, 128].forEach((y, i) => d.line([232, y], [278, y], { at: 2 + i * 0.4 }));
        lbl(d, [255, 182], 'list', 'सूची', { at: 3 });
      },
      ['regional', 'dance', 'listing', 'local'],
    ),
    step(
      'visit',
      c('Choose one dance. Watch local dancers or a video. Try to learn their poses, gestures and beautiful movements.', 'एक नृत्य चुनें। स्थानीय कलाकारों को देखें या वीडियो देखें। उनकी मुद्राएँ और हाव-भाव सीखें।'),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'stand', look: 'boy', height: 90 });
        d.rect([110, 70], [150, 105], { at: 0.6, stroke: 3 });
        lbl(d, [130, 126], 'video', 'वीडियो', { at: 0.9 });
        dancer(d, [235, 196], 'star', 110, 1.2);
        lbl(d, [235, 36], 'gesture', 'हाव-भाव', { at: 2 });
      },
      ['dance', 'gesture', 'local'],
    ),
    step(
      'look-for',
      c('Look for the turns, the steps, the bright clothes and the feelings. These give the dance its energy.', 'घुमाव, पद संचलन, रंग-बिरंगी वेशभूषा और भाव देखें। इनसे नृत्य में ऊर्जा आती है।'),
      d => {
        dancer(d, [160, 190], 'armsOut', 110);
        lbl(d, [62, 70], 'turns', 'घुमाव', { at: 0.6 });
        lbl(d, [58, 175], 'steps', 'पद संचलन', { at: 1 });
        lbl(d, [262, 70], 'clothes', 'वेशभूषा', { at: 1.4 });
        lbl(d, [262, 175], 'feelings', 'भाव', { at: 1.8 });
        arrow(d, [92, 78], [128, 98], { at: 0.8 });
        arrow(d, [100, 168], [132, 178], { at: 1.2 });
        arrow(d, [228, 78], [192, 98], { at: 1.6 });
        arrow(d, [240, 168], [190, 160], { at: 2 });
      },
      ['dance'],
      {
        question: c('What should you watch in a dance?', 'नृत्य में क्या देखना चाहिए?'),
        options: [c('Turns, steps, clothes, feelings', 'घुमाव, कदम, वेशभूषा, भाव'), c('Only the drum', 'केवल ढोल')],
        answer: 0,
        why: c('Turns, steps, clothes and feelings make the dance.', 'घुमाव, कदम, वेशभूषा और भाव मिलकर नृत्य बनाते हैं।'),
      },
    ),
  ],
};

/** Dancers as dots on two rings seen from above. */
function rings(d: Draw, at: Pt, radii: number[], counts: number[], start = 0): void {
  radii.forEach((r, ri) => {
    d.circle(at, r, { dash: true, at: start + ri * 0.4, dur: 0.6 });
    const n = counts[ri] ?? 0;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + ri * 0.3;
      d.circle([at[0] + r * Math.cos(a), at[1] + r * Math.sin(a)], 6, { fill: 'accent', fillOpacity: 1, at: start + 0.6 + i * 0.1 + ri * 0.4, dur: 0.2 });
    }
  });
}

const garbaIntro: Lesson = {
  id: 'arts-ch15-garba-intro',
  section: 'garba',
  title: c('Garba: a dance of Gujarat', 'गरबा: गुजरात का नृत्य'),
  steps: [
    step(
      'navratri',
      c('Garba comes from Gujarat. It is danced at the festival of Navratri, when Goddess Durga is worshipped.', 'गरबा गुजरात का नृत्य है। यह नवरात्रि के त्योहार पर होता है, जब देवी दुर्गा की पूजा होती है।'),
      d => {
        thing(d, 'diya', { at: [160, 110], size: 34 });
        lbl(d, [160, 36], 'Navratri', 'नवरात्रि', { at: 0.6, size: 18 });
        lbl(d, [160, 175], 'Goddess Durga', 'देवी दुर्गा', { at: 1 });
        dancer(d, [60, 190], 'clap', 90, 1.4);
        dancer(d, [260, 190], 'clap', 90, 1.8);
      },
      ['festival', 'dance', 'community'],
      {
        question: c('When is Garba danced?', 'गरबा कब किया जाता है?'),
        options: [c('At Navratri', 'नवरात्रि पर'), c('At Baisakhi', 'बैसाखी पर'), c('At Onam', 'ओणम पर')],
        answer: 0,
        why: c('Garba is danced at Navratri.', 'गरबा नवरात्रि के अवसर पर होता है।'),
      },
    ),
    step(
      'circles',
      c('The dancers make circles inside circles. Garba shows people together, and our culture and tradition.', 'नर्तक घेरे के अंदर घेरे बनाते हैं। गरबा एकजुटता, संस्कृति और परंपरा का उत्सव है।'),
      d => {
        rings(d, [160, 112], [34, 68], [6, 10]);
        lbl(d, [160, 206], 'circles inside circles', 'घेरे के अंदर घेरे', { at: 3 });
      },
      ['dance', 'community', 'festival'],
    ),
  ],
};

const garbaFeatures: Lesson = {
  id: 'arts-ch15-garba-features',
  section: 'garba',
  title: c('Garba: moves, music and dress', 'गरबा: संचलन, संगीत और वेशभूषा'),
  steps: [
    step(
      'moves',
      c('Garba has lively, energetic movements. The dancers clap in rhythm: clap, clap, clap.', 'गरबा में जीवंत और ऊर्जावान संचलन होते हैं। नर्तक लय में ताली बजाते हैं।'),
      d => {
        ground(d);
        dancer(d, [70, 196], 'clap', 100);
        dancer(d, [160, 196], 'armsUp', 100, 0.5);
        dancer(d, [250, 196], 'clap', 100, 1);
        [0, 1, 2, 3].forEach(i => d.circle([95 + i * 40, 54], 5, { fill: 'accent', fillOpacity: 1, at: 1.5 + i * 0.5, dur: 0.2 }));
        lbl(d, [160, 36], 'rhythm', 'लय', { at: 1.4 });
      },
      ['dance', 'rhythm'],
    ),
    step(
      'music',
      c('Traditional folk music plays. The dhol, the tabla and dandiya sticks give the beat.', 'पारंपरिक लोक संगीत बजता है। ढोल, तबला और डांडिया स्टिक ताल देते हैं।'),
      d => {
        thing(d, 'drum', { at: [70, 110], size: 34 });
        lbl(d, [70, 170], 'dhol', 'ढोल', { at: 0.6 });
        thing(d, 'tabla', { at: [160, 110], size: 34, start: 0.8 });
        lbl(d, [160, 170], 'tabla', 'तबला', { at: 1.4 });
        d.line([232, 75], [262, 145], { at: 1.6, stroke: 4 });
        d.line([268, 75], [238, 145], { at: 1.9, stroke: 4 });
        lbl(d, [250, 170], 'dandiya sticks', 'डांडिया स्टिक', { at: 2.2 });
      },
      ['drum', 'tabla', 'dance'],
      {
        question: c('Which of these gives the beat in Garba?', 'गरबा में ताल कौन देता है?'),
        options: [c('Dhol and dandiya sticks', 'ढोल और डांडिया स्टिक'), c('A flute only', 'केवल बाँसुरी'), c('A bell only', 'केवल घंटी')],
        answer: 0,
        why: c('Dhol, tabla and dandiya sticks are the music of Garba.', 'ढोल, तबला और डांडिया स्टिक गरबा के वाद्य हैं।'),
      },
    ),
    step(
      'dress',
      c('Women wear a chaniya choli, a long skirt. Men wear kediyu and kafni, a kind of kurta with a dhoti.', 'महिलाएँ चनिया चोली (घाघरा) पहनती हैं। पुरुष केड़यू-काफनी पहनते हैं, जो धोती-कुर्ते जैसा है।'),
      d => {
        ground(d);
        front(d, { at: [95, 196], pose: 'armsOut', look: 'woman', height: 110 });
        lbl(d, [95, 36], 'chaniya choli', 'चनिया चोली', { at: 0.8 });
        front(d, { at: [225, 196], pose: 'stand', look: 'adult', height: 110, start: 1 });
        lbl(d, [225, 36], 'kediyu-kafni', 'केड़यू-काफनी', { at: 1.8 });
      },
      ['dhoti', 'traditional'],
    ),
  ],
};

interface StateCard {
  id: string;
  state: Bi;
  dance: Bi;
  who: Bi;
  music: Bi;
  dress: Bi;
  when: Bi;
  pose: 'clap' | 'armsOut' | 'namaste';
}

const CARDS: StateCard[] = [
  { id: 'kerala', state: c('Kerala', 'केरल'), dance: c('Thiruvathirakali', 'तिरूवथिरकली'), who: c('Women', 'महिलाएँ'), music: c('Folk song, clapping', 'लोक गीत, ताली'), dress: c('Mundu and vesti', 'मुंडु और वेष्टि'), when: c('Onam, Shivratri', 'ओणम, शिवरात्रि'), pose: 'clap' },
  { id: 'odisha', state: c('Odisha', 'ओडिशा'), dance: c('Saila', 'सैला'), who: c('Tribal groups', 'आदिवासी समुदाय'), music: c('Dhol, nagara, flute', 'ढोल, नगाड़ा, बाँसुरी'), dress: c('Bright sari and dhoti', 'रंगीन साड़ी, धोती'), when: c('Chaitra Parv, farming', 'चैत्र पर्व, खेती'), pose: 'armsOut' },
  { id: 'kashmir', state: c('Kashmir', 'कश्मीर'), dance: c('Rouf', 'रौफ'), who: c('Women in a group', 'महिलाओं का समूह'), music: c('Rabab, harmonium', 'रबाब, हारमोनियम'), dress: c('Phiran', 'फिरन'), when: c('Eid, Baisakhi, Navroz', 'ईद, बैसाखी, नवरोज'), pose: 'namaste' },
];

const states: Lesson = {
  id: 'arts-ch15-other-states',
  section: 'other-states',
  title: c('Dances of Kerala, Odisha and Kashmir', 'केरल, ओडिशा और कश्मीर के नृत्य'),
  steps: CARDS.map(k =>
    step(
      k.id,
      c(`${k.state.en}: the dance is ${k.dance.en}. Look at the music, the dress and when it is danced.`, `${k.state.hi}: नृत्य ${k.dance.hi} है। इसका संगीत, वेशभूषा और अवसर देखें।`),
      d => {
        dancer(d, [58, 190], k.pose, 100);
        d.text([160, 34], k.state, { size: 18, stroke: 3 });
        d.text([112, 52], k.dance, { size: 14, anchor: 'start', stroke: 3, at: 0.4 });
        rows(
          d,
          [
            [c('Music', 'संगीत'), k.music],
            [c('Dress', 'वेशभूषा'), k.dress],
            [c('When', 'अवसर'), k.when],
          ],
          88,
          38,
        );
      },
      ['dance', 'state', 'occasion'],
      k.id === 'odisha'
        ? {
            question: c('Which dance is from Odisha?', 'ओडिशा का नृत्य कौन-सा है?'),
            options: [c('Saila', 'सैला'), c('Rouf', 'रौफ'), c('Thiruvathirakali', 'तिरूवथिरकली')],
            answer: 0,
            why: c('Saila is danced by tribal communities of Odisha.', 'सैला ओडिशा के आदिवासी समुदायों का नृत्य है।'),
          }
        : undefined,
    ),
  ),
};

const compare: Lesson = {
  id: 'arts-ch15-compare',
  section: 'compare',
  title: c('Kalbelia and Nongkrem', 'कालबेलिया और नोंगक्रेम'),
  steps: [
    step(
      'kalbelia',
      c('Kalbelia is from Rajasthan. Women dance and men sing. Women wear a lehenga with small mirror work.', 'कालबेलिया राजस्थान का नृत्य है। महिलाएँ नृत्य करती हैं और पुरुष गाते हैं। लहंगे पर छोटे शीशे की कढ़ाई होती है।'),
      d => {
        dancer(d, [58, 190], 'armsOut', 100);
        d.text([160, 34], c('Kalbelia', 'कालबेलिया'), { size: 18, stroke: 3 });
        rows(d, [
          [c('State', 'राज्य'), c('Rajasthan', 'राजस्थान')],
          [c('Music', 'संगीत'), c('Pungi, dafli, been', 'पुंगी, डफली, बीन')],
          [c('When', 'अवसर'), c('Holi, old stories', 'होली, पुरानी कथाएँ')],
        ], 88, 38);
      },
      ['dance', 'rajasthan', 'embroidery'],
    ),
    step(
      'nongkrem',
      c('Nongkrem is from Meghalaya. Girls and men dance. They hold a sword and a yak-hair whisk.', 'नोंगक्रेम मेघालय का नृत्य है। लड़कियाँ और पुरुष नृत्य करते हैं। वे तलवार और याक के बालों की छड़ी पकड़ते हैं।'),
      d => {
        dancer(d, [58, 190], 'armsUp', 100);
        d.text([160, 34], c('Nongkrem', 'नोंगक्रेम'), { size: 18, stroke: 3 });
        rows(d, [
          [c('State', 'राज्य'), c('Meghalaya', 'मेघालय')],
          [c('Music', 'संगीत'), c('Drum, tangmuri', 'ढोल, तंगमुरी')],
          [c('When', 'अवसर'), c('Autumn harvest', 'शरद ऋतु की फसल')],
        ], 88, 38);
      },
      ['dance', 'meghalaya', 'festival'],
      {
        question: c('Which dance is from Meghalaya?', 'मेघालय का नृत्य कौन-सा है?'),
        options: [c('Nongkrem', 'नोंगक्रेम'), c('Kalbelia', 'कालबेलिया')],
        answer: 0,
        why: c('Nongkrem is the autumn festival dance of Meghalaya.', 'नोंगक्रेम मेघालय का शरद ऋतु का नृत्य है।'),
      },
    ),
    step(
      'side-by-side',
      c('Now compare. Who dances, the dress, the music and the time are different in the two dances.', 'अब तुलना करें। दोनों नृत्यों में कौन नाचता है, वेशभूषा, संगीत और अवसर अलग हैं।'),
      d => {
        d.line([160, 40], [160, 200], { stroke: 2 });
        d.text([95, 40], c('Kalbelia', 'कालबेलिया'), { size: 15, stroke: 3 });
        d.text([225, 40], c('Nongkrem', 'नोंगक्रेम'), { size: 15, stroke: 3 });
        const L: Array<[Bi, Bi, Bi]> = [
          [c('Who', 'कौन'), c('Women', 'महिलाएँ'), c('Men and women', 'पुरुष और महिलाएँ')],
          [c('Music', 'संगीत'), c('Pungi', 'पुंगी'), c('Drum', 'ढोल')],
          [c('When', 'अवसर'), c('Holi', 'होली'), c('Autumn', 'शरद ऋतु')],
        ];
        L.forEach(([k, a, b], i) => {
          const y = 80 + i * 44;
          d.text([40, y], k, { size: 12, anchor: 'start', at: 0.6 + i * 0.8, stroke: 2.5 });
          d.text([95, y + 18], a, { size: 13, at: 0.8 + i * 0.8 });
          d.text([225, y + 18], b, { size: 13, at: 1 + i * 0.8 });
        });
      },
      ['compare', 'dance'],
    ),
  ],
};

const chart: Lesson = {
  id: 'arts-ch15-chart',
  section: 'compare',
  title: c('My dance chart', 'मेरी नृत्य सारणी'),
  steps: [
    step(
      'headings',
      c('Make a chart. Its five columns are: state, dance, music, dress and occasion.', 'एक सारणी बनाएँ। इसके पाँच स्तंभ हैं: राज्य, नृत्य, संगीत, वेशभूषा और अवसर।'),
      d => {
        const names: Bi[] = [c('State', 'राज्य'), c('Dance', 'नृत्य'), c('Music', 'संगीत'), c('Dress', 'वेशभूषा'), c('When', 'अवसर')];
        names.forEach((n, i) => {
          const y = 36 + i * 34;
          badge(d, [44, y + 12], i + 1, { at: i * 0.5 });
          d.rect([66, y], [276, y + 26], { at: i * 0.5, stroke: 3 });
          d.text([80, y + 19], n, { size: 14, anchor: 'start', at: 0.2 + i * 0.5 });
        });
      },
      ['dance', 'state', 'occasion', 'form'],
    ),
    step(
      'fill',
      c('Fill one row for each dance. For example: Kerala, Thiruvathirakali, clapping, mundu and vesti, Onam.', 'हर नृत्य की एक पंक्ति भरें। जैसे: केरल, तिरूवथिरकली, ताली, मुंडु और वेष्टि, ओणम।'),
      d => {
        const k = CARDS[0]!;
        const vals: Bi[] = [k.state, k.dance, c('Clapping', 'ताली'), k.dress, c('Onam', 'ओणम')];
        const names: Bi[] = [c('State', 'राज्य'), c('Dance', 'नृत्य'), c('Music', 'संगीत'), c('Dress', 'वेशभूषा'), c('When', 'अवसर')];
        vals.forEach((v, i) => {
          const y = 36 + i * 34;
          d.rect([26, y], [294, y + 26], { stroke: 2.5, at: i * 0.3 });
          d.text([36, y + 18], names[i]!, { size: 12, anchor: 'start', stroke: 2.5, at: i * 0.3 });
          d.text([110, y + 18], v, { size: 13, anchor: 'start', at: 0.4 + i * 0.5 });
        });
      },
      ['dance', 'compare'],
      {
        question: c('How many columns does the dance chart have?', 'नृत्य सारणी में कितने स्तंभ हैं?'),
        options: [c(String(FACTS.tableColumns), String(FACTS.tableColumns)), c('3', '3'), c('8', '8')],
        answer: 0,
        why: c('State, dance, music, dress and occasion are five columns.', 'राज्य, नृत्य, संगीत, वेशभूषा और अवसर पाँच स्तंभ हैं।'),
      },
    ),
  ],
};

const projects: Lesson = {
  id: 'arts-ch15-projects',
  section: 'projects',
  title: c('Projects on dance', 'नृत्य पर परियोजनाएँ'),
  steps: [
    step(
      'project',
      c('Make a project on a regional dance. Draw or paste pictures, write a folk song, and paste small models of its jewellery.', 'क्षेत्रीय नृत्य पर परियोजना बनाएँ। चित्र बनाएँ या चिपकाएँ, लोकगीत लिखें और गहनों के छोटे मॉडल चिपकाएँ।'),
      d => {
        thing(d, 'paper', { at: [160, 108], size: 52 });
        thing(d, 'pencil', { at: [60, 110], size: 28, start: 0.6 });
        thing(d, 'scissors', { at: [260, 110], size: 26, start: 1 });
        lbl(d, [160, 190], 'my dance project', 'मेरी नृत्य परियोजना', { at: 1.4 });
      },
      ['creative', 'paste'],
    ),
    step(
      'present',
      c('At the end, show your project to your teachers and friends. Then write about a favourite dancer and try their poses.', 'अंत में परियोजना शिक्षकों और मित्रों को दिखाएँ। फिर अपने प्रिय नर्तक पर लिखें और उनकी मुद्राएँ करें।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'say', look: 'girl', height: 105 });
        [150, 190, 230, 270].forEach((x, i) => d.circle([x, 168], 12, { at: 0.8 + i * 0.3, stroke: 2.5 }));
        lbl(d, [210, 125], 'friends', 'मित्र', { at: 2 });
      },
      ['creative', 'dance'],
    ),
  ],
};

export const CHAPTER_15: Chapter = {
  subject: 'arts',
  number: 15,
  topicId: 'class6.arts.15',
  title: { en: 'Indian Dance', hi: 'भारतीय नृत्य' },
  sections,
  lessons: [explore, garbaIntro, garbaFeatures, states, compare, chart, projects],
};
