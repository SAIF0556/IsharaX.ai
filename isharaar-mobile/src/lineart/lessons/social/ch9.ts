/**
 * Class 6 Social Science, chapter 9: Family and Community (परिवार और समुदाय). Book: Class_6_Books/SST/fhes109.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch9-`. Test: __tests__/lineart/social/chapter9.test.ts.
 *
 * The book has no numbered sections, so every section's ref is "9". The stories (Shalini, Tenzing, Halma,
 * Kamal Parmar) are retold in a sentence or two per picture; nothing is quoted at length.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, boxLabel, bubble, cap, cloth, crossOut, hub, label, link, pick, tick } from '@/lineart/gen/social/ch7-9-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The book's facts that pictures and checks use. */
export const FACTS = {
  /** Children who came to Kamal Parmar's evening class. */
  kamalChildren: 150,
  kamalFrom: '5.30',
  kamalTo: '9.30',
  halmaYear: 2019,
  floodYear: 2015,
  /** The book calls Shalini's household a family of seven members; the picture counts the people it names. */
  shaliniNamed: ['Achamma', 'Father', 'Mother', 'Shalini', 'Brother', 'Chittappa', 'Chitti', 'Chinni'],
};

const SECTIONS = [
  { id: 'family', title: cap('Family', 'परिवार'), ref: '9' },
  { id: 'roles', title: cap('Roles and duties', 'भूमिकाएँ एवं दायित्व'), ref: '9' },
  { id: 'stories', title: cap('Two family stories', 'दो पारिवारिक कहानियाँ'), ref: '9' },
  { id: 'community', title: cap('Community', 'समुदाय'), ref: '9' },
  { id: 'summary', title: cap('Before moving on', 'आगे बढ़ने से पहले'), ref: '9' },
];

type Look = 'boy' | 'girl' | 'adult' | 'woman';

/** A row of front-view people: each is [x, look, height]. */
function row(d: Draw, specs: ReadonlyArray<readonly [number, Look, number]>, o: { y?: number; at?: number; every?: number } = {}): void {
  specs.forEach(([x, look, h], i) => front(d, { at: [x, o.y ?? 196], pose: 'stand', look, height: h, start: (o.at ?? 0.2) + i * (o.every ?? 0.3) }));
}

/** A bracket under x0..x1 at y, with a label below. */
function brace(d: Draw, x0: number, x1: number, y: number, t: Bi, at: number, size = 12): void {
  d.path([[x0, y - 4], [x0, y], [x1, y], [x1, y - 4]], { role: 'accent', stroke: 2, at, dur: 0.3 });
  label(d, [(x0 + x1) / 2, y + 14], t, { size, at: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const familyUnit: Lesson = {
  id: 'social-ch9-family',
  section: 'family',
  title: cap('The family', 'परिवार'),
  steps: [
    step(
      'unit',
      cap(
        'Most of us live in a family. The family is the most basic and oldest unit of any society.',
        'हम अधिकांश लोग एक परिवार में रहते हैं। परिवार किसी भी समाज की मूलभूत और सबसे प्राचीन इकाई है।',
      ),
      d => {
        thing(d, 'house', { at: [160, 100], size: 30, start: 0.1 });
        row(d, [[110, 'adult', 56], [150, 'woman', 56], [190, 'boy', 40], [226, 'girl', 40]], { y: 196, at: 0.8 });
        label(d, [160, 222], cap('A family', 'एक परिवार'), { size: 14, at: 2, role: 'primary' });
      },
      ['family', 'relationship'],
    ),
    step(
      'joint',
      cap(
        'In a joint family many generations live together: grandparents, parents, uncles and aunts, brothers, sisters and cousins.',
        'संयुक्त परिवार में अनेक पीढ़ियाँ साथ रहती हैं: दादा-दादी, माता-पिता, चाचा-चाची, भाई-बहन और चचेरे भाई-बहन।',
      ),
      d => {
        row(d, [[52, 'adult', 62], [88, 'woman', 58], [128, 'adult', 66], [164, 'woman', 62], [204, 'adult', 66], [240, 'woman', 62], [268, 'boy', 42], [292, 'girl', 40]]);
        brace(d, 36, 104, 204, cap('grandparents', 'दादा-दादी'), 2.8, 11);
        brace(d, 108, 252, 204, cap('parents, uncle, aunt', 'माता-पिता, चाचा-चाची'), 3.1, 11);
        label(d, [160, 40], cap('Joint family', 'संयुक्त परिवार'), { size: 16, at: 2.6, role: 'primary' });
      },
      ['joint family', 'grandparents', 'cousins'],
    ),
    step(
      'nuclear',
      cap(
        'A nuclear family has a couple and their children. Sometimes it is only one parent and the children.',
        'एकल परिवार में एक दंपत्ति और उनकी संतान होती है। कई बार यह केवल माता या पिता और उनके बच्चों तक सीमित होता है।',
      ),
      d => {
        row(d, [[48, 'adult', 70], [92, 'woman', 66], [128, 'boy', 46], [160, 'girl', 44]], { at: 0.2 });
        label(d, [104, 224], cap('couple and children', 'दंपत्ति और बच्चे'), { size: 12, at: 1.6 });
        d.line([200, 60], [200, 210], { role: 'grid', stroke: 2, dash: true, at: 1.8, dur: 0.3 });
        row(d, [[232, 'woman', 66], [272, 'boy', 46]], { at: 2.2 });
        label(d, [252, 224], cap('one parent', 'एक अभिभावक'), { size: 12, at: 3 });
        label(d, [160, 40], cap('Nuclear family', 'एकल परिवार'), { size: 16, at: 1.9, role: 'primary' });
      },
      ['nuclear family', 'parents'],
      pick(
        cap('Which family has many generations living together?', 'किस परिवार में अनेक पीढ़ियाँ साथ रहती हैं?'),
        [cap('Joint family', 'संयुक्त परिवार'), cap('Nuclear family', 'एकल परिवार')],
        cap('Joint family', 'संयुक्त परिवार'),
        cap('A joint family has grandparents, parents and children together.', 'संयुक्त परिवार में दादा-दादी, माता-पिता और बच्चे साथ रहते हैं।'),
      ),
    ),
  ],
};

const kinWords: Lesson = {
  id: 'social-ch9-kin-words',
  section: 'family',
  title: cap('Names for relatives', 'रिश्तों के नाम'),
  steps: [
    step(
      'hindi',
      cap(
        'English has few words for family relations. Hindi has many: bua, tau, tai, chacha, mausi, nana, nani and more.',
        'अंग्रेजी में पारिवारिक संबंधों के लिए बहुत कम शब्द हैं। हिंदी में बहुत सारे हैं: बुआ, ताऊ, ताई, चाचा, मौसी, नाना, नानी और अन्य।',
      ),
      d => {
        const top = [cap('bua', 'बुआ'), cap('tau', 'ताऊ'), cap('tai', 'ताई'), cap('chacha', 'चाचा')];
        const low = [cap('mausi', 'मौसी'), cap('nana', 'नाना'), cap('nani', 'नानी')];
        label(d, [160, 40], cap('Many words in Hindi', 'हिंदी में अनेक शब्द'), { size: 15, at: 0.1, role: 'primary' });
        top.forEach((t, i) => boxLabel(d, [52 + i * 72, 100], t, { size: 15, w: 62, at: 0.5 + i * 0.4 }));
        low.forEach((t, i) => boxLabel(d, [88 + i * 72, 160], t, { size: 15, w: 62, at: 2.2 + i * 0.4 }));
      },
      ['relatives', 'aunt', 'uncle'],
    ),
    step(
      'tamil',
      cap(
        'Some languages, like Tamil, have different words for an older sibling and a younger sibling.',
        'तमिल जैसी कुछ भाषाओं में बड़े भाई-बहन और छोटे भाई-बहन के लिए अलग-अलग शब्द हैं।',
      ),
      d => {
        front(d, { at: [90, 196], pose: 'stand', look: 'girl', height: 100, start: 0.2 });
        front(d, { at: [230, 196], pose: 'stand', look: 'boy', height: 62, start: 0.8 });
        label(d, [90, 66], cap('older sibling', 'बड़े भाई-बहन'), { size: 13, at: 1.4 });
        label(d, [230, 120], cap('younger sibling', 'छोटे भाई-बहन'), { size: 13, at: 1.8 });
        label(d, [160, 28], cap('two different words', 'दो अलग शब्द'), { size: 14, at: 2.4, role: 'primary' });
      },
      ['older brother elder brother', 'older sister elder sister', 'sibling'],
    ),
    step(
      'cousin',
      cap(
        "Most Indian languages have no single word for 'cousin'. Cousins are simply brother and sister. This shows the deep bond among all the children.",
        "अधिकांश भारतीय भाषाओं में 'कजिन' के लिए एक शब्द नहीं है। कजिन का अर्थ केवल 'भाई' और 'बहन' है। यह सभी बच्चों के गहरे संबंध को दिखाता है।",
      ),
      d => {
        const a = boxLabel(d, [74, 90], cap('cousin', 'कजिन'), { size: 16, at: 0.2 });
        const b = boxLabel(d, [236, 90], cap('brother, sister', 'भाई, बहन'), { size: 16, at: 1, role: 'primary' });
        link(d, a, b, { at: 0.6, role: 'accent' });
        row(d, [[90, 'boy', 60], [130, 'girl', 56], [190, 'girl', 58], [230, 'boy', 62]], { at: 1.8 });
      },
      ['cousins', 'family'],
      pick(
        cap('In most Indian languages, a cousin is called...', 'अधिकांश भारतीय भाषाओं में कजिन को क्या कहते हैं?'),
        [cap('Brother or sister', 'भाई या बहन'), cap('A stranger', 'अजनबी'), cap('A neighbour', 'पड़ोसी')],
        cap('Brother or sister', 'भाई या बहन'),
        cap('There is no separate word; cousins are brothers and sisters.', 'अलग शब्द नहीं है; कजिन भाई-बहन ही हैं।'),
      ),
    ),
  ],
};

const roles: Lesson = {
  id: 'social-ch9-roles',
  section: 'roles',
  title: cap('Roles and duties in a family', 'परिवार में भूमिकाएँ और दायित्व'),
  steps: [
    step(
      'bond',
      cap(
        'Family relations rest on love, care, cooperation and depending on each other. Cooperation means working together.',
        'पारिवारिक संबंध प्रेम, देखभाल, सहयोग और अंतर्निर्भरता पर आधारित हैं। सहयोग का अर्थ है एक साथ काम करना।',
      ),
      d => {
        hub(d, [160, 120], cap('Family', 'परिवार'), [
          { p: [70, 52], t: cap('Love', 'प्रेम') },
          { p: [250, 52], t: cap('Care', 'देखभाल') },
          { p: [70, 190], t: cap('Cooperation', 'सहयोग') },
          { p: [240, 190], t: cap('Interdependence', 'अंतर्निर्भरता') },
        ], { size: 12, outward: false });
      },
      ['family', 'cooperative'],
      pick(
        cap("What does 'cooperation' mean?", "'सहयोग' का क्या अर्थ है?"),
        [cap('Working together', 'एक साथ काम करना'), cap('Working alone', 'अकेले काम करना'), cap('Not working', 'काम न करना')],
        cap('Working together', 'एक साथ काम करना'),
        cap('The book says cooperation means working together.', 'पुस्तक के अनुसार सहयोग का अर्थ है एक साथ काम करना।'),
      ),
    ),
    step(
      'grow',
      cap(
        'Parents help children become happy, responsible people. When children grow up, they take on more duties and help the family.',
        'माता-पिता बच्चों को खुशहाल और जिम्मेदार बनाते हैं। बड़े होकर बच्चे परिवार की सहायता के लिए अधिक दायित्व निभाते हैं।',
      ),
      d => {
        row(d, [[60, 'adult', 76], [100, 'woman', 72], [140, 'boy', 44]], { at: 0.2 });
        label(d, [100, 112], cap('parents', 'माता-पिता'), { size: 13, at: 1.2 });
        arrow(d, [156, 150], [214, 150], { at: 1.8, role: 'accent' });
        row(d, [[240, 'adult', 76], [276, 'girl', 62]], { at: 2.4 });
        label(d, [258, 112], cap('grown child', 'बड़ा बच्चा'), { size: 13, at: 3 });
        label(d, [188, 134], cap('helps', 'सहायता'), { size: 13, at: 2 });
      },
      ['parents', 'child'],
    ),
    step(
      'school',
      cap(
        'The family is also a school. Children learn values: non-violence, giving, service and sacrifice. They also learn family traditions.',
        'परिवार एक विद्यालय भी है। बच्चे अहिंसा, दान, सेवा और त्याग जैसे मूल्य सीखते हैं। वे परिवार की परंपराएँ भी सीखते हैं।',
      ),
      d => {
        thing(d, 'school', { at: [160, 66], size: 26, start: 0.1 });
        label(d, [160, 118], cap('Family: a school of values', 'परिवार: मूल्यों का विद्यालय'), { size: 13, at: 0.5, role: 'primary' });
        [cap('Non-violence', 'अहिंसा'), cap('Giving', 'दान'), cap('Service', 'सेवा'), cap('Sacrifice', 'त्याग')].forEach((t, i) =>
          boxLabel(d, [52 + i * 72, 170], t, { size: 13, w: 66, at: 1.2 + i * 0.4 }),
        );
      },
      ['traditions', 'family'],
    ),
  ],
};

const shalini: Lesson = {
  id: 'social-ch9-shalini',
  section: 'stories',
  title: cap("Shalini's family (Kerala)", 'शालिनी का परिवार (केरल)'),
  steps: [
    step(
      'tree',
      cap(
        'Shalini lives in a town in Kerala. Her grandmother Achamma, her parents, her brother, her uncle Chittappa, aunt Chitti and cousin Chinni live together.',
        'शालिनी केरल के एक नगर में रहती है। उसकी दादी अच्चम्मा, माता-पिता, भाई, चाचा चित्तप्पा, चाची चित्ती और चचेरी बहन चिन्नी साथ रहते हैं।',
      ),
      d => {
        const top = boxLabel(d, [160, 40], cap('Achamma', 'अच्चम्मा'), { size: 13, at: 0.2, role: 'primary' });
        const a = boxLabel(d, [80, 108], cap('Shalini\'s parents', 'शालिनी के माता-पिता'), { size: 11, w: 110, at: 0.8 });
        const b = boxLabel(d, [240, 108], cap('Chittappa, Chitti', 'चित्तप्पा, चित्ती'), { size: 11, w: 110, at: 1.2 });
        link(d, top, a, { at: 1.4, role: 'accent', stroke: 2 });
        link(d, top, b, { at: 1.6, role: 'accent', stroke: 2 });
        const s = boxLabel(d, [48, 180], cap('Shalini', 'शालिनी'), { size: 12, w: 62, at: 2 });
        const br = boxLabel(d, [116, 180], cap('Brother', 'भाई'), { size: 12, w: 62, at: 2.3 });
        const c = boxLabel(d, [240, 180], cap('Chinni', 'चिन्नी'), { size: 12, w: 62, at: 2.6 });
        link(d, a, s, { at: 2.4, role: 'accent', stroke: 2 });
        link(d, a, br, { at: 2.6, role: 'accent', stroke: 2 });
        link(d, b, c, { at: 2.8, role: 'accent', stroke: 2 });
      },
      ['family tree', 'joint family'],
    ),
    step(
      'onam',
      cap(
        'The family is getting ready for Onam. Chittappa has lost his job, so he cannot buy new clothes for the festival.',
        'परिवार ओणम की तैयारी में जुटा है। चित्तप्पा की नौकरी छूट गई है, इसलिए वह त्योहार के लिए नए कपड़े नहीं खरीद पाएगा।',
      ),
      d => {
        glyph(d, cloth, { at: [80, 100], size: 34, start: 0.2 });
        label(d, [80, 140], cap('Onam clothes', 'ओणम के कपड़े'), { size: 13, at: 0.6 });
        front(d, { at: [230, 196], pose: 'stand', look: 'adult', height: 90, start: 1.2 });
        bubble(d, [226, 52], cap('No job. No new clothes.', 'नौकरी नहीं। नए कपड़े नहीं।'), [230, 100], { size: 12, w: 150, at: 1.8 });
        crossOut(d, [80, 100], 18, { at: 2.4 });
      },
      ['onam', 'festival'],
    ),
    step(
      'shop',
      cap(
        'Shalini’s parents took the children shopping. They bought clothes for everyone, also for Chittappa, Chitti and Chinni.',
        'शालिनी के माता-पिता बच्चों को खरीददारी के लिए ले गए। वे सबके लिए कपड़े लाए, चित्तप्पा, चित्ती और चिन्नी के लिए भी।',
      ),
      d => {
        boxLabel(d, [160, 60], cap('Clothes for everyone', 'सबके लिए कपड़े'), { size: 15, at: 0.2, role: 'primary' });
        [58, 110, 162, 214, 266].forEach((x, i) => {
          glyph(d, cloth, { at: [x, 130], size: 18, start: 0.8 + i * 0.3 });
        });
        label(d, [160, 176], cap('plain cotton, not silk', 'सादे सूती, रेशमी नहीं'), { size: 14, at: 2.6 });
      },
      ['cloth', 'cotton'],
    ),
    step(
      'share',
      cap(
        'Achamma explained that in a family everyone helps each other and shares what they have. Shalini was happy that everyone got new clothes.',
        'अच्चम्मा ने समझाया कि परिवार में सब एक-दूसरे की सहायता करते हैं और जो है उसे साझा करते हैं। शालिनी खुश थी कि सबको नए कपड़े मिले।',
      ),
      d => {
        front(d, { at: [90, 196], pose: 'stand', look: 'woman', height: 100, start: 0.2 });
        front(d, { at: [200, 196], pose: 'clap', look: 'girl', height: 70, start: 0.8 });
        bubble(d, [120, 50], cap('We share what we have', 'हम जो है, साझा करते हैं'), [92, 100], { size: 12, at: 1.2 });
        tick(d, [270, 120], 14, { at: 2 });
        label(d, [270, 150], cap('happy', 'खुश'), { size: 14, at: 2.3 });
      },
      ['family', 'traditions'],
      pick(
        cap('Why was Shalini not sad about the plain cotton clothes?', 'शालिनी को सादे सूती कपड़ों से बुरा क्यों नहीं लगा?'),
        [cap('Everyone in the family got new clothes', 'परिवार में सबको नए कपड़े मिले'), cap('She had silk clothes too', 'उसे रेशमी कपड़े भी मिले'), cap('She did not like silk', 'उसे रेशम पसंद नहीं था')],
        cap('Everyone in the family got new clothes', 'परिवार में सबको नए कपड़े मिले'),
        cap('She was glad that all members got new clothes.', 'उसे खुशी थी कि सभी सदस्यों को नए कपड़े मिले।'),
      ),
    ),
  ],
};

const tenzing: Lesson = {
  id: 'social-ch9-tenzing',
  section: 'stories',
  title: cap("Tenzing's family (Meghalaya)", 'तेनजिंग का परिवार (मेघालय)'),
  steps: [
    step(
      'jobs',
      cap(
        "Tenzing lives in the hills of Meghalaya. His father runs a small grocery shop. His mother works in a handicraft cooperative.",
        'तेनजिंग मेघालय के पहाड़ों में रहता है। उसके पिता छोटी किराने की दुकान चलाते हैं। उसकी माँ हस्तशिल्प सहकारी संगठन में काम करती हैं।',
      ),
      d => {
        thing(d, 'mountain', { at: [60, 70], size: 34, start: 0.1 });
        front(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 90, start: 0.4 });
        label(d, [100, 214], cap('father: shop', 'पिता: दुकान'), { size: 12, at: 1 });
        front(d, { at: [230, 196], pose: 'stand', look: 'woman', height: 90, start: 1.4 });
        label(d, [230, 214], cap('mother: crafts', 'माँ: हस्तशिल्प'), { size: 12, at: 1.8 });
      },
      ['cooperative', 'village'],
    ),
    step(
      'share-work',
      cap(
        'Because his mother works, his father also helps at home: cleaning, the vegetable garden and sometimes cooking with grandmother.',
        'माँ के काम करने के कारण पिता भी घर में हाथ बँटाते हैं: सफाई, सब्जियों के बगीचे की देखभाल और कभी-कभी दादी के साथ खाना पकाना।',
      ),
      d => {
        front(d, { at: [80, 196], pose: 'stand', look: 'adult', height: 100, start: 0.2 });
        [cap('cleaning', 'सफाई'), cap('garden', 'बगीचा'), cap('cooking', 'खाना पकाना')].forEach((t, i) =>
          boxLabel(d, [190, 66 + i * 52], t, { size: 14, w: 100, at: 1 + i * 0.5 }),
        );
        arrow(d, [120, 130], [138, 130], { at: 0.8, role: 'accent' });
        label(d, [80, 224], cap('father helps at home', 'पिता घर में सहायता करते हैं'), { size: 11, at: 2.6 });
      },
      ['breadwinner', 'childcare'],
    ),
    step(
      'grandparents',
      cap(
        'Grandmother tells stories full of fun and wisdom. Grandfather helps with studies, takes Tenzing to the bus stop and helps in the colony.',
        'दादी हँसी-मजाक और समझदारी की कहानियाँ सुनाती हैं। दादा पढ़ाई में सहायता करते हैं, बस स्टॉप ले जाते हैं और कॉलोनी के काम में सहायता करते हैं।',
      ),
      d => {
        front(d, { at: [70, 196], pose: 'stand', look: 'woman', height: 86, start: 0.2 });
        bubble(d, [90, 52], cap('A story!', 'एक कहानी!'), [74, 104], { size: 13, w: 84, at: 0.8 });
        front(d, { at: [180, 196], pose: 'stand', look: 'adult', height: 86, start: 1.4 });
        front(d, { at: [226, 196], pose: 'stand', look: 'boy', height: 52, start: 1.8 });
        thing(d, 'book', { at: [270, 150], size: 16, start: 2.2 });
        label(d, [70, 214], cap('grandmother', 'दादी'), { size: 12, at: 1 });
        label(d, [200, 214], cap('grandfather', 'दादा'), { size: 12, at: 2.4 });
      },
      ['grandmother', 'grandfather', 'सामाजिक कार्य'],
    ),
    step(
      'service',
      cap(
        'Grandfather is active in social work. He complained to the office when the power went out. After a storm he collected money to repair a neighbour’s house.',
        'दादा सामाजिक कार्य में सक्रिय हैं। बिजली जाने पर उन्होंने कार्यालय में शिकायत की। तूफान के बाद पड़ोसी के घर की मरम्मत के लिए धन जुटाया।',
      ),
      d => {
        boxLabel(d, [76, 70], cap('Power cut', 'बिजली गई'), { size: 14, at: 0.2 });
        arrow(d, [76, 90], [76, 130], { at: 0.8, role: 'accent' });
        boxLabel(d, [76, 150], cap('complaint to office', 'कार्यालय में शिकायत'), { size: 12, w: 112, at: 1.2, role: 'primary' });
        boxLabel(d, [244, 70], cap('Storm damage', 'तूफान से नुकसान'), { size: 14, w: 112, at: 1.8 });
        arrow(d, [244, 90], [244, 130], { at: 2.4, role: 'accent' });
        boxLabel(d, [244, 150], cap('money collected', 'धन एकत्र किया'), { size: 12, w: 112, at: 2.8, role: 'primary' });
      },
      ['सामाजिक कार्य', 'neighbor'],
    ),
    step(
      'save',
      cap(
        'Tenzing’s parents talk together about special expenses. His mother says the family should save some money for sudden costs in future.',
        'तेनजिंग के माता-पिता विशेष खर्चों पर आपस में चर्चा करते हैं। माँ कहती हैं कि अचानक आने वाले खर्चों के लिए कुछ पैसे बचाने चाहिए।',
      ),
      d => {
        front(d, { at: [80, 196], pose: 'stand', look: 'adult', height: 90, start: 0.2 });
        front(d, { at: [150, 196], pose: 'stand', look: 'woman', height: 90, start: 0.6 });
        bubble(d, [112, 50], cap('Let us talk first', 'पहले बात करें'), [110, 100], { size: 12, w: 110, at: 1 });
        thing(d, 'pot', { at: [250, 150], size: 22, start: 1.6 });
        label(d, [250, 190], cap('savings', 'बचत'), { size: 14, at: 2, role: 'primary' });
      },
      ['family', 'relationship'],
      pick(
        cap('Why should the family save some money?', 'परिवार को कुछ पैसे क्यों बचाने चाहिए?'),
        [cap('For sudden costs in future', 'भविष्य के अचानक खर्चों के लिए'), cap('To stop talking', 'बात बंद करने के लिए'), cap('To close the shop', 'दुकान बंद करने के लिए')],
        cap('For sudden costs in future', 'भविष्य के अचानक खर्चों के लिए'),
        cap('Tenzing’s mother says save for sudden future expenses.', 'तेनजिंग की माँ अचानक आने वाले खर्चों के लिए बचत को कहती हैं।'),
      ),
    ),
  ],
};

const communityMeaning: Lesson = {
  id: 'social-ch9-community',
  section: 'community',
  title: cap('What is a community?', 'समुदाय क्या है?'),
  steps: [
    step(
      'group',
      cap(
        'Families are linked with other families and with the people around them. This group of linked people is called a community.',
        'परिवार अन्य परिवारों और आस-पास के लोगों से जुड़े होते हैं। जुड़े हुए लोगों के इस समूह को समुदाय कहते हैं।',
      ),
      d => {
        const pts: Pt[] = [[70, 90], [250, 90], [70, 170], [250, 170]];
        pts.forEach((p, i) => {
          thing(d, 'house', { at: p, size: 20, start: 0.2 + i * 0.3 });
          d.line([p[0] + (160 - p[0]) * 0.25, p[1] + (130 - p[1]) * 0.25], [p[0] + (160 - p[0]) * 0.58, p[1] + (130 - p[1]) * 0.58], { role: 'accent', stroke: 2, at: 1.6 + i * 0.2, dur: 0.3 });
        });
        boxLabel(d, [160, 130], cap('Community', 'समुदाय'), { size: 15, at: 2.6, role: 'primary', stroke: 3 });
      },
      ['community', 'neighbor'],
    ),
    step(
      'together',
      cap(
        'People of a community come together for festivals and fairs, weddings and other events. In some villages they help each other in farm work.',
        'समुदाय के लोग त्योहारों, मेलों, विवाह और अन्य अवसरों पर एक साथ आते हैं। कुछ गाँवों में वे खेती के कामों में एक-दूसरे की सहायता करते हैं।',
      ),
      d => {
        hub(d, [160, 120], cap('Coming together', 'एक साथ आना'), [
          { p: [80, 56], t: cap('Festivals, fairs', 'त्योहार, मेले') },
          { p: [254, 56], t: cap('Weddings', 'विवाह') },
          { p: [66, 190], t: cap('Farm work', 'खेती के काम') },
          { p: [254, 190], t: cap('Other events', 'अन्य अवसर') },
        ], { size: 12 });
      },
      ['festival', 'wedding', 'village'],
    ),
    step(
      'rules',
      cap(
        'Many tribal and village communities agree to share water, pastures and forest produce. These unwritten rules give safe access to resources, but everyone has duties.',
        'अनेक जनजातीय और ग्राम समुदाय पानी, चरागाह और वन-उत्पाद साझा करते हैं। इन अलिखित नियमों से संसाधन सुरक्षित मिलते हैं, पर सबके कर्तव्य भी हैं।',
      ),
      d => {
        thing(d, 'water', { at: [70, 110], size: 24, start: 0.2 });
        label(d, [70, 150], cap('water', 'पानी'), { size: 13, at: 0.6 });
        thing(d, 'tree', { at: [160, 110], size: 24, start: 0.8 });
        label(d, [160, 150], cap('forest produce', 'वन-उत्पाद'), { size: 12, at: 1.2 });
        thing(d, 'plant', { at: [250, 110], size: 24, start: 1.4 });
        label(d, [250, 150], cap('pasture', 'चरागाह'), { size: 13, at: 1.8 });
        boxLabel(d, [160, 196], cap('shared by unwritten rules', 'अलिखित नियमों से साझा'), { size: 12, at: 2.4, role: 'primary' });
      },
      ['community', 'traditions'],
      pick(
        cap('What do unwritten rules of a community give?', 'समुदाय के अलिखित नियम क्या देते हैं?'),
        [cap('Safe access to resources', 'संसाधनों तक सुरक्षित पहुँच'), cap('No duties', 'कोई कर्तव्य नहीं'), cap('A school', 'एक विद्यालय')],
        cap('Safe access to resources', 'संसाधनों तक सुरक्षित पहुँच'),
        cap('They give safe access, and everyone has duties.', 'वे सुरक्षित पहुँच देते हैं, और सबके कर्तव्य हैं।'),
      ),
    ),
  ],
};

const halma: Lesson = {
  id: 'social-ch9-halma',
  section: 'community',
  title: cap('Halma and the flood of Chennai', 'हलमा और चेन्नई की बाढ़'),
  steps: [
    step(
      'water',
      cap(
        'Around Jhabua town in Madhya Pradesh, there has been a severe water crisis. The Bhil community follows the custom of halma: working together to support others in trouble.',
        'मध्य प्रदेश के झाबुआ के आस-पास विकट जल संकट रहा है। भील समुदाय हलमा परंपरा निभाता है: संकट में दूसरों की सहायता के लिए मिलकर काम करना।',
      ),
      d => {
        thing(d, 'drop', { at: [80, 90], size: 26, start: 0.2 });
        crossOut(d, [80, 90], 22, { at: 0.8 });
        label(d, [80, 140], cap('water crisis', 'जल संकट'), { size: 14, at: 1.2 });
        arrow(d, [124, 100], [190, 100], { at: 1.6, role: 'accent' });
        boxLabel(d, [250, 100], cap('Halma', 'हलमा'), { size: 18, at: 2.2, role: 'primary', stroke: 3 });
        label(d, [250, 140], cap('work together', 'मिलकर काम'), { size: 13, at: 2.6 });
        label(d, [160, 200], cap('Bhil community, Jhabua', 'भील समुदाय, झाबुआ'), { size: 14, at: 3 });
      },
      ['tribals', 'community'],
    ),
    step(
      'work',
      cap(
        'The Bhil people planted thousands of trees in hundreds of villages and dug ponds to save rain water. They were not paid. It was their duty to the community and the earth.',
        'भीलों ने सैकड़ों गाँवों में हजारों पेड़ लगाए और वर्षा जल बचाने के लिए तालाब खोदे। उन्हें पारिश्रमिक नहीं मिला। यह समुदाय और धरती के प्रति कर्तव्य था।',
      ),
      d => {
        ground(d);
        thing(d, 'tree', { at: [120, 150], size: 22, start: 0.2 });
        thing(d, 'tree', { at: [170, 150], size: 22, start: 0.6 });
        person(d, { at: [262, 196], pose: 'dig', look: 'adult', height: 90, start: 1, facing: 'left' });
        thing(d, 'rain', { at: [62, 64], size: 22, start: 1.6 });
        label(d, [62, 104], cap('rain water saved', 'वर्षा जल संचय'), { size: 11, at: 2 });
        label(d, [160, 224], cap('no payment, only duty', 'पारिश्रमिक नहीं, कर्तव्य'), { size: 13, at: 2.6, role: 'accent' });
      },
      ['community', 'tribes'],
    ),
    step(
      'honour',
      cap(
        'In 2019, Mahesh Sharma of the Shivganga movement got the Padma Shri for his changing work with the Bhil community.',
        '2019 में शिवगंगा आंदोलन के महेश शर्मा को भील समुदाय के लिए किए परिवर्तनकारी कार्यों के लिए पद्मश्री मिला।',
      ),
      d => {
        thing(d, 'star', { at: [160, 90], size: 36, start: 0.2 });
        label(d, [160, 150], cap('Padma Shri 2019', 'पद्मश्री 2019'), { size: 18, at: 0.8, role: 'primary' });
        label(d, [160, 184], cap('Mahesh Sharma, Shivganga', 'महेश शर्मा, शिवगंगा'), { size: 14, at: 1.4 });
      },
      ['community'],
      pick(
        cap('What does halma mean?', 'हलमा का क्या अर्थ है?'),
        [cap('Working together to help', 'मिलकर सहायता करना'), cap('A kind of food', 'एक प्रकार का भोजन'), cap('A festival dress', 'त्योहार की पोशाक')],
        cap('Working together to help', 'मिलकर सहायता करना'),
        cap('Halma is the custom of working together to support those in trouble.', 'हलमा संकट में साथ देने के लिए मिलकर काम करने की प्रथा है।'),
      ),
    ),
    step(
      'chennai',
      cap(
        'In 2015, floods hit Chennai. Roads became like rivers and shops closed. Private groups, many of them religious, cooked food and shared it with people in need.',
        '2015 में चेन्नई में बाढ़ आई। सड़कें नदियाँ बन गईं और दुकानें बंद हो गईं। निजी समूहों, खासकर धार्मिक संगठनों ने भोजन बनाकर जरूरतमंदों में बाँटा।',
      ),
      d => {
        [172, 186, 200].forEach((y, k) => d.path(Array.from({ length: 13 }, (_, i) => [40 + i * 20, y + (i % 2 ? 4 : -4)] as Pt), { role: 'primary', stroke: 2.5, at: 0.2 + k * 0.2, dur: 0.5 }));
        thing(d, 'house', { at: [60, 100], size: 22, start: 0.8 });
        thing(d, 'bowl', { at: [160, 90], size: 20, start: 1.4 });
        arrow(d, [190, 90], [250, 90], { at: 2, role: 'accent' });
        front(d, { at: [270, 130], pose: 'armsUp', look: 'woman', height: 64, start: 2.4 });
        label(d, [160, 40], cap('Chennai flood, 2015', 'चेन्नई की बाढ़, 2015'), { size: 14, at: 0.4 });
      },
      ['community', 'food'],
    ),
  ],
};

const kamal: Lesson = {
  id: 'social-ch9-kamal-parmar',
  section: 'community',
  title: cap('Kamal Parmar and the street children', 'कमल परमार और सड़क के बच्चे'),
  steps: [
    step(
      'see',
      cap(
        'Over twenty years ago, Kamal Parmar owned a small auto workshop in Ahmedabad, Gujarat. He saw a group of poor children on the street. Some had left school, some never went.',
        'बीस साल से अधिक पहले अहमदाबाद (गुजरात) में कमल परमार की छोटी वर्कशॉप थी। उन्होंने सड़क पर वंचित बच्चों का समूह देखा। कुछ ने पढ़ाई छोड़ी थी, कुछ कभी विद्यालय गए ही नहीं।',
      ),
      d => {
        thing(d, 'house', { at: [70, 100], size: 28, start: 0.1 });
        label(d, [70, 140], cap('workshop', 'वर्कशॉप'), { size: 13, at: 0.5 });
        ground(d);
        person(d, { at: [160, 196], pose: 'stand', look: 'adult', height: 100, start: 0.8 });
        [212, 246, 280].forEach((x, i) => person(d, { at: [x, 196], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 52, start: 1.4 + i * 0.3, facing: 'left' }));
        label(d, [246, 130], cap('children on the street', 'सड़क पर बच्चे'), { size: 11, at: 2.4 });
      },
      ['child', 'socio-economically disadvantaged group'],
    ),
    step(
      'teach',
      cap(
        'After his work, he began teaching them every day from 5.30 pm to 9.30 pm. He also gave them free food at night.',
        'अपने काम के बाद वे उन्हें हर दिन शाम 5.30 से रात 9.30 बजे तक पढ़ाने लगे। उन्होंने रात में मुफ्त भोजन भी कराया।',
      ),
      d => {
        d.circle([90, 90], 30, { role: 'ink', stroke: 3, at: 0.2 });
        d.line([90, 90], [90, 68], { role: 'ink', stroke: 3, at: 0.6, dur: 0.3 });
        d.line([90, 90], [106, 98], { role: 'ink', stroke: 3, at: 0.8, dur: 0.3 });
        label(d, [90, 140], cap('5.30 pm', 'शाम 5.30'), { size: 14, at: 1 });
        arrow(d, [130, 90], [190, 90], { at: 1.2, role: 'accent' });
        d.circle([230, 90], 30, { role: 'primary', stroke: 3, at: 1.6 });
        d.line([230, 90], [230, 68], { role: 'primary', stroke: 3, at: 1.9, dur: 0.3 });
        d.line([230, 90], [214, 98], { role: 'primary', stroke: 3, at: 2.1, dur: 0.3 });
        label(d, [230, 140], cap('9.30 pm', 'रात 9.30'), { size: 14, at: 2.2, role: 'primary' });
        thing(d, 'bowl', { at: [160, 190], size: 16, start: 2.8 });
        label(d, [160, 216], cap('free food', 'मुफ्त भोजन'), { size: 12, at: 3 });
      },
      ['child', 'food'],
    ),
    step(
      'grow',
      cap(
        'Soon 150 children came regularly. Teachers of a local school came to teach too. Some older school children also volunteered.',
        'शीघ्र ही 150 बच्चे नियमित आने लगे। एक स्थानीय विद्यालय के अध्यापक भी पढ़ाने आए। कुछ बड़े विद्यार्थियों ने भी स्वेच्छा से पढ़ाया।',
      ),
      d => {
        boxLabel(d, [160, 60], cap('150 children', '150 बच्चे'), { size: 18, at: 0.2, role: 'primary', stroke: 3 });
        boxLabel(d, [80, 150], cap('Teachers', 'अध्यापक'), { size: 14, at: 1 });
        boxLabel(d, [240, 150], cap('Older students', 'बड़े विद्यार्थी'), { size: 14, at: 1.6 });
        arrow(d, [100, 130], [136, 84], { at: 1.8, role: 'accent' });
        arrow(d, [220, 130], [184, 84], { at: 2.2, role: 'accent' });
        label(d, [160, 210], cap('they all volunteered', 'सबने स्वेच्छा से पढ़ाया'), { size: 13, at: 2.8 });
      },
      ['community', 'child'],
      pick(
        cap('How many children came to the class regularly?', 'कक्षा में कितने बच्चे नियमित आने लगे?'),
        [cap('150', '150'), cap('15', '15'), cap('1,500', '1,500')],
        cap('150', '150'),
        cap('The book says 150 children came regularly.', 'पुस्तक कहती है कि 150 बच्चे नियमित आने लगे।'),
      ),
    ),
    step(
      'learn',
      cap(
        'Teachers said the children listened carefully even without benches and with noise. One young volunteer said: we went to teach, but we learned a lot from them.',
        'अध्यापकों ने कहा कि बेंच न होने और शोर के बावजूद बच्चे ध्यान से सुनते थे। एक युवा स्वयंसेवक ने कहा: हम पढ़ाने गए, पर उनसे बहुत सीखा।',
      ),
      d => {
        front(d, { at: [90, 196], pose: 'stand', look: 'girl', height: 90, start: 0.2 });
        front(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 60, start: 0.6 });
        front(d, { at: [220, 196], pose: 'stand', look: 'boy', height: 60, start: 0.9 });
        bubble(d, [160, 46], cap('We learned from them', 'हमने उनसे सीखा'), [96, 100], { size: 13, w: 150, at: 1.4 });
      },
      ['child', 'community'],
    ),
  ],
};

const urban: Lesson = {
  id: 'social-ch9-urban',
  section: 'community',
  title: cap('Communities in towns and cities', 'नगरों में समुदाय'),
  steps: [
    step(
      'rwa',
      cap(
        'In the last 30 or 40 years, new kinds of communities have appeared. Residents’ welfare associations in cities make their own rules.',
        'पिछले 30-40 वर्षों में नए प्रकार के समुदाय उभरे हैं। नगरों में आवासीय कल्याण समितियाँ अपने नियम बनाती हैं।',
      ),
      d => {
        hub(d, [160, 120], cap('Residents’ association', 'आवासीय कल्याण समिति'), [
          { p: [66, 52], t: cap('Waste', 'अपशिष्ट') },
          { p: [254, 52], t: cap('Cleaning', 'सफाई') },
          { p: [66, 190], t: cap('Pets', 'पालतू पशु') },
          { p: [254, 190], t: cap('Other rules', 'अन्य नियम') },
        ], { size: 11 });
      },
      ['community', 'neighbor'],
    ),
    step(
      'depend',
      cap(
        'Communities depend on each other. A residents’ association depends on traders for groceries and on city workers to take away the rubbish.',
        'समुदाय एक-दूसरे पर निर्भर हैं। आवासीय समिति किराने के लिए व्यापारियों पर और कूड़े के निपटान के लिए नगर निगम के कामगारों पर निर्भर है।',
      ),
      d => {
        const m = boxLabel(d, [160, 120], cap('Residents', 'निवासी'), { size: 15, at: 0.2, role: 'primary', stroke: 3 });
        const a = boxLabel(d, [160, 52], cap('Traders: groceries', 'व्यापारी: किराना'), { size: 13, at: 0.8 });
        const b = boxLabel(d, [160, 190], cap('City workers: rubbish', 'नगर निगम: कूड़ा'), { size: 13, at: 1.4 });
        link(d, a, m, { at: 1.2, role: 'accent' });
        link(d, b, m, { at: 1.8, role: 'accent' });
        link(d, m, a, { at: 2.4, role: 'accent', dash: true });
        link(d, m, b, { at: 2.8, role: 'accent', dash: true });
      },
      ['community', 'cooperative'],
      pick(
        cap('Who takes away the rubbish for residents?', 'निवासियों का कूड़ा कौन ले जाता है?'),
        [cap('City workers', 'नगर निगम के कामगार'), cap('Traders', 'व्यापारी'), cap('Farmers', 'किसान')],
        cap('City workers', 'नगर निगम के कामगार'),
        cap('The book says city workers dispose of the rubbish.', 'पुस्तक कहती है कि नगर निगम के कामगार कूड़े का निपटान करते हैं।'),
      ),
    ),
  ],
};

const flexible: Lesson = {
  id: 'social-ch9-kinds',
  section: 'community',
  title: cap('Many kinds of community', 'अनेक प्रकार के समुदाय'),
  steps: [
    step(
      'flexible',
      cap(
        'A community is a flexible idea. A caste, a religion, a region, a common work or interest can each form a community.',
        'समुदाय एक लचीली संकल्पना है। जाति, धर्म, क्षेत्र, सामान्य कार्य या रुचि के लोग भी समुदाय बना सकते हैं।',
      ),
      d => {
        hub(d, [160, 120], cap('Community', 'समुदाय'), [
          { p: [160, 46], t: cap('Caste', 'जाति') },
          { p: [262, 120], t: cap('Religion', 'धर्म') },
          { p: [160, 194], t: cap('Common work', 'सामान्य कार्य') },
          { p: [58, 120], t: cap('Region', 'क्षेत्र') },
        ], { size: 12, outward: false });
      },
      ['community', 'caste'],
    ),
    step(
      'school',
      cap(
        'In your school you may be part of many communities: the class, sports, National Service Scheme, National Cadet Corps, science or drama groups.',
        'अपने विद्यालय में तुम अनेक समुदायों का हिस्सा हो सकते हो: कक्षा, खेल, राष्ट्रीय सेवा योजना, राष्ट्रीय कैडेट कोर, विज्ञान या नाट्य समूह।',
      ),
      d => {
        const names = [cap('Class', 'कक्षा'), cap('Sports', 'खेल'), cap('NSS', 'एनएसएस'), cap('NCC', 'एनसीसी'), cap('Science', 'विज्ञान'), cap('Drama', 'नाटक')];
        boxLabel(d, [160, 120], cap('You', 'तुम'), { size: 16, at: 0.2, role: 'primary', stroke: 3 });
        names.forEach((t, i) => {
          const p: Pt = ([[66, 56], [160, 44], [254, 56], [66, 190], [160, 196], [254, 190]] as Pt[])[i] ?? [160, 120];
          boxLabel(d, p, t, { size: 13, w: 74, at: 0.8 + i * 0.35 });
          d.line([160, p[1] < 120 ? 104 : 136], [p[0], p[1] < 120 ? p[1] + 11 : p[1] - 11], { role: 'accent', stroke: 2, at: 0.6 + i * 0.35, dur: 0.3 });
        });
      },
      ['community', 'child'],
    ),
  ],
};

const summary: Lesson = {
  id: 'social-ch9-summary',
  section: 'summary',
  title: cap('Family and community: the main ideas', 'परिवार और समुदाय: मुख्य बातें'),
  steps: [
    step(
      'ideas',
      cap(
        'The family is the base of human society. A community is a bigger unit. In the end, communities depend on each other.',
        'परिवार मानव समाज का आधार है। समुदाय बड़ी इकाई है। अंततः समुदाय एक-दूसरे पर निर्भर करते हैं।',
      ),
      d => {
        d.circle([160, 130], 90, { role: 'primary', stroke: 3, at: 0.2, dur: 0.8 });
        label(d, [160, 60], cap('Community', 'समुदाय'), { size: 14, at: 0.9, role: 'primary' });
        d.circle([160, 140], 46, { role: 'ink', stroke: 3, at: 1.2, dur: 0.6 });
        label(d, [160, 118], cap('Family', 'परिवार'), { size: 14, at: 1.6 });
        row(d, [[144, 'adult', 36], [176, 'girl', 30]], { y: 164, at: 2 });
      },
      ['family', 'community'],
    ),
    step(
      'depend',
      cap(
        'In our complex society, every person depends on many other people and communities. Helping each other makes everyone stronger.',
        'हमारे जटिल समाज में हर व्यक्ति अनेक व्यक्तियों और समुदायों पर निर्भर है। एक-दूसरे की सहायता सबको मजबूत बनाती है।',
      ),
      d => {
        boxLabel(d, [160, 70], cap('We depend on each other', 'हम एक-दूसरे पर निर्भर'), { size: 14, at: 0.2, role: 'primary', stroke: 3 });
        const xs = [48, 98, 148, 198, 248, 288];
        xs.forEach((x, i) => {
          front(d, { at: [x, 196], pose: i % 2 ? 'wave' : 'stand', look: (['boy', 'woman', 'girl', 'adult', 'boy', 'woman'] as Look[])[i], height: 70, start: 0.8 + i * 0.25 });
          d.line([x, 104], [160, 94], { role: 'accent', stroke: 2, at: 1.6 + i * 0.15, dur: 0.3 });
        });
      },
      ['community', 'cooperative'],
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  subject: 'social',
  number: 9,
  topicId: 'class6.social.9',
  title: { en: 'Family and Community', hi: 'परिवार और समुदाय' },
  sections: SECTIONS,
  lessons: [familyUnit, kinWords, roles, shalini, tenzing, communityMeaning, halma, kamal, urban, flexible, summary],
};
