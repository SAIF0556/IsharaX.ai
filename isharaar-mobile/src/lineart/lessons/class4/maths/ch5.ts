/**
 * Picture lessons for Class 4 Maths, chapter 5: Sharing and Measuring (बाँटना और मापना). Book: Maths Mela,
 * demm105.pdf / dhmm105.pdf. Guide: docs/line-art-authoring.md section 7 (Classes 1 to 5). Lesson ids start with
 * `c4-maths-ch5-`. Test: __tests__/lineart/class4/maths/chapter5.test.ts.
 *
 * Hindi words are the Hindi book's: भाग और पूर्ण, आधा, एक-चौथाई, एक-तिहाई, बराबर भाग, भिन्न, भिन्न किट, ढोकला,
 * डोसा, दीये, बर्फी. Fractions are written n/d in captions and drawn stacked in pictures.
 * The doorbell of the dhokla story is shown as a friend at the door (no sound needed).
 */
import type { Draw } from '@/lineart/draw';
import { person } from '@/lineart/gen/figures';
import { askAt, bi, same } from '@/lineart/gen/class4/maths/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** A fraction written as one string, e.g. "2/5". */
export const fr = (n: number, d: number): string => `${n}/${d}`;
/** Two fractions are equal when they cross-multiply to the same number. */
export const sameFraction = (a: readonly [number, number], b: readonly [number, number]): boolean => a[0] * b[1] === b[0] * a[1];
export const bigger = (a: readonly [number, number], b: readonly [number, number]): boolean => a[0] * b[1] > b[0] * a[1];

/** A stacked fraction centred on c. */
export function frac(d: Draw, c: Pt, n: number, dn: number, at: number, size = 18, role: 'ink' | 'accent' | 'primary' = 'ink'): void {
  d.text([c[0], c[1] - 4], String(n), { size, role, at });
  d.line([c[0] - size * 0.5, c[1]], [c[0] + size * 0.5, c[1]], { role, stroke: 2, at });
  d.text([c[0], c[1] + size * 0.95], String(dn), { size, role, at });
}

/** A circle cut into n equal slices; `shaded` slices (from the top, clockwise) are filled. */
export function pie(d: Draw, c: Pt, r: number, n: number, shaded: number, at: number, role: 'accent' | 'primary' = 'accent'): void {
  for (let k = 0; k < shaded; k++) {
    const a0 = -Math.PI / 2 + (k * 2 * Math.PI) / n;
    const a1 = -Math.PI / 2 + ((k + 1) * 2 * Math.PI) / n;
    const pts: Pt[] = [c];
    for (let s = 0; s <= 12; s++) {
      const a = a0 + ((a1 - a0) * s) / 12;
      pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
    }
    d.poly(pts, { role, stroke: 1, fill: role, fillOpacity: 0.55, at: at + 0.2 + k * 0.1 });
  }
  d.circle(c, r, { role: 'ink', stroke: 2.5, at });
  if (n > 1)
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / n;
      d.line(c, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], { role: 'ink', stroke: 2, at: at + 0.1 });
    }
}

/** A bar of width w cut into n equal parts with `shaded` parts filled from the left. */
export function bar(d: Draw, x: number, y: number, w: number, h: number, n: number, shaded: number, at: number, role: 'accent' | 'primary' = 'accent'): void {
  for (let k = 0; k < n; k++) {
    d.rect([x + (k * w) / n, y], [x + ((k + 1) * w) / n, y + h], {
      role: 'ink',
      stroke: 1.8,
      fill: k < shaded ? role : 'tint',
      fillOpacity: k < shaded ? 0.55 : 0.2,
      at: at + k * 0.05,
    });
  }
}

// ---------------------------------------------------------------------------------------------------
// Ikra and Samina's paper (p. 62).

const halfQuarter: Lesson = {
  id: 'c4-maths-ch5-half-quarter',
  section: 'parts',
  title: bi('One half or two quarters?', 'आधा या दो-चौथाई?'),
  steps: [
    step(
      'paper',
      bi('Ikra folds one sheet in half, then folds one half again. Samina may take one half or the two quarters.', 'इकरा एक कागज को आधा मोड़ती है, फिर एक आधे को फिर से मोड़ती है। समीना आधा भाग ले सकती है या दो-चौथाई भाग।'),
      d => {
        d.rect([40, 40], [280, 190], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.3, at: 0.1 });
        d.line([160, 40], [160, 190], { role: 'ink', stroke: 2.5, dash: true, at: 0.6 });
        d.line([160, 115], [280, 115], { role: 'ink', stroke: 2.5, dash: true, at: 1.1 });
        frac(d, [100, 112], 1, 2, 0.8, 22);
        frac(d, [220, 76], 1, 4, 1.3, 18);
        frac(d, [220, 150], 1, 4, 1.4, 18);
      },
      ['half', 'quarter', 'paper'],
    ),
    step(
      'same',
      bi('Put the two quarters on the half. They cover it exactly. So two quarters are the same as one half.', 'दो-चौथाई भागों को आधे पर रखो। वे उसे पूरा ढक लेते हैं। इसलिए दो-चौथाई और आधा बराबर हैं।'),
      d => {
        d.rect([40, 40], [140, 190], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.35, at: 0.1 });
        frac(d, [90, 112], 1, 2, 0.2, 22);
        d.rect([180, 40], [280, 115], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at: 0.5 });
        d.rect([180, 115], [280, 190], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at: 0.7 });
        frac(d, [230, 76], 1, 4, 0.6, 16);
        frac(d, [230, 150], 1, 4, 0.8, 16);
        d.text([160, 120], '=', { size: 28, role: 'accent', at: 1.4 });
        d.text([160, 218], `${fr(1, 4)} + ${fr(1, 4)} = ${fr(1, 2)}`, { size: 16, at: 1.6 });
      },
      ['half', 'quarter', 'equal'],
      askAt(
        bi('Which part of the paper is bigger?', 'कागज का कौन-सा भाग बड़ा है?'),
        bi('neither, they are the same', 'कोई नहीं, दोनों बराबर'),
        [bi('one half', 'आधा भाग'), bi('two quarters', 'दो-चौथाई')],
        2,
        bi('Two quarters cover one half exactly.', 'दो-चौथाई आधे को ठीक-ठीक ढक लेते हैं।'),
      ),
    ),
  ],
};

const equalParts: Lesson = {
  id: 'c4-maths-ch5-equal-parts',
  section: 'parts',
  title: bi('Equal parts', 'बराबर भाग'),
  steps: [
    step(
      'halves',
      bi('A half is one of two equal parts. If the two parts are not equal, they are not halves.', 'आधा, दो बराबर भागों में से एक है। अगर दोनों भाग बराबर नहीं हैं, तो वे आधे नहीं हैं।'),
      d => {
        d.rect([30, 50], [140, 160], { role: 'ink', stroke: 2.5, at: 0.1 });
        d.line([85, 50], [85, 160], { role: 'accent', stroke: 3, at: 0.4 });
        d.rect([180, 50], [290, 160], { role: 'ink', stroke: 2.5, at: 0.7 });
        d.line([210, 50], [210, 160], { role: 'accent', stroke: 3, at: 1 });
        d.text([85, 190], bi('halves', 'आधे'), { size: 15, at: 1.2 });
        d.text([235, 190], bi('not halves', 'आधे नहीं'), { size: 15, at: 1.4 });
      },
      ['half', 'equal'],
    ),
    step(
      'quarters',
      bi('Four equal parts are quarters; each one is 1/4. Five equal parts are fifths; each one is 1/5.', 'चार बराबर भाग एक-चौथाई हैं; हर एक 1/4। पाँच बराबर भागों में हर एक 1/5 है।'),
      d => {
        pie(d, [90, 100], 55, 4, 1, 0.1);
        pie(d, [230, 100], 55, 5, 1, 0.8, 'primary');
        frac(d, [90, 186], 1, 4, 0.6, 18);
        frac(d, [230, 186], 1, 5, 1.3, 18);
      },
      ['quarter', 'fraction'],
      askAt(
        bi('A roti is cut into 5 equal parts. What is each part?', 'एक रोटी के 5 बराबर भाग किए। हर भाग कितना है?'),
        same(fr(1, 5)),
        [same(fr(1, 4)), same(fr(5, 1))],
        1,
        bi('One of 5 equal parts is 1/5.', '5 बराबर भागों में से एक 1/5 है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The dhokla story (pp. 64-66).

export const GUESTS = [
  { who: bi('Sumedha and Vinayak', 'सुमेधा और विनायक'), people: 2 },
  { who: bi('Kumar comes', 'कुमार आता है'), people: 3 },
  { who: bi('Paridhi comes', 'परिधि आती है'), people: 4 },
  { who: bi('Idha comes', 'इधा आती है'), people: 5 },
] as const;
/** Idha gives her share to Sumedha: 2 of the 5 parts. */
export const SUMEDHA_LAST = [2, 5] as const;

function dhokla(d: Draw, people: number, at: number, mine = 1, c: Pt = [110, 120]): void {
  d.rect([c[0] - 72, c[1] - 72], [c[0] + 72, c[1] + 72], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.3, at });
  pie(d, c, 64, people, mine, at + 0.2);
}

const dhoklaLesson: Lesson = {
  id: 'c4-maths-ch5-dhokla',
  section: 'sharing',
  title: bi('Sharing the dhokla', 'ढोकला बाँटना'),
  steps: [
    ...GUESTS.map((g, i) =>
      step(
        `share-${g.people}`,
        i === 0
          ? bi('Sumedha and Vinayak share one round dhokla. Each gets 1/2. Two halves make the whole dhokla.', 'सुमेधा और विनायक एक गोल ढोकला बाँटते हैं। हर एक को 1/2। दो आधे मिलकर पूरा ढोकला।')
          : bi(`A friend comes to the door. Now ${g.people} people share it, so Sumedha’s piece is ${fr(1, g.people)}.`, `दरवाजे पर एक मित्र आता है। अब ${g.people} लोग बाँटते हैं, इसलिए सुमेधा का भाग ${fr(1, g.people)} है।`),
        d => {
          dhokla(d, g.people, 0.1);
          frac(d, [250, 70], 1, g.people, 0.8, 26, 'accent');
          if (i > 0) {
            d.rect([228, 120], [272, 210], { role: 'ink', stroke: 2, at: 0.4 });
            person(d, { at: [250, 205], pose: 'wave', look: i % 2 ? 'boy' : 'girl', height: 70, start: 0.6, facing: 'left' });
          }
        },
        i === 0 ? ['half', 'share'] : ['guest', 'share', 'fraction'],
        i === GUESTS.length - 1
          ? askAt(
              bi('Who gets a bigger piece: one of 9 people or one of 11?', 'किसे बड़ा भाग मिलेगा: 9 लोगों में एक या 11 में एक?'),
              bi('one of 9 people', '9 लोगों में एक'),
              [bi('one of 11 people', '11 लोगों में एक'), bi('both the same', 'दोनों बराबर')],
              0,
              bi('Fewer people means bigger pieces.', 'कम लोग, बड़े भाग।'),
            )
          : undefined,
      ),
    ),
    step(
      'idha',
      bi(`Idha does not like dhokla and gives her piece to Sumedha. Sumedha now has 2 pieces: ${fr(SUMEDHA_LAST[0], SUMEDHA_LAST[1])}.`, `इधा को ढोकला पसंद नहीं, वह अपना भाग सुमेधा को देती है। अब सुमेधा के पास 2 भाग: ${fr(SUMEDHA_LAST[0], SUMEDHA_LAST[1])}।`),
      d => {
        dhokla(d, SUMEDHA_LAST[1], 0.1, SUMEDHA_LAST[0]);
        frac(d, [250, 110], SUMEDHA_LAST[0], SUMEDHA_LAST[1], 0.8, 28, 'accent');
      },
      ['share', 'fraction'],
    ),
  ],
};

export const SHARE_PEOPLE = [2, 3, 4, 5, 8, 9] as const;

const smaller: Lesson = {
  id: 'c4-maths-ch5-more-people',
  section: 'sharing',
  title: bi('More people, smaller pieces', 'अधिक लोग, छोटे भाग'),
  steps: [
    step(
      'shrink',
      bi(`The same dhokla shared by ${SHARE_PEOPLE.join(', ')} people. The more people, the smaller each piece.`, `एक ही ढोकला ${SHARE_PEOPLE.join(', ')} लोगों में। जितने अधिक लोग, उतना छोटा हर भाग।`),
      d => {
        SHARE_PEOPLE.forEach((n, i) => {
          const c: Pt = [55 + (i % 3) * 105, 48 + Math.floor(i / 3) * 106];
          pie(d, c, 36, n, 1, 0.2 + i * 0.4);
          frac(d, [c[0], c[1] + 52], 1, n, 0.5 + i * 0.4, 13);
        });
      },
      ['fraction', 'share'],
      askAt(
        bi('Which is bigger: 1/3 or 1/8 of the same dhokla?', 'एक ही ढोकले का 1/3 बड़ा है या 1/8?'),
        same(fr(1, 3)),
        [same(fr(1, 8))],
        0,
        bi('3 people get bigger pieces than 8 people.', '3 लोगों को 8 लोगों से बड़े भाग मिलते हैं।'),
      ),
    ),
    step(
      'whole',
      bi('6 pieces of 1/6 join to make the whole dhokla again.', '1/6 के 6 भाग मिलकर फिर पूरा ढोकला बनाते हैं।'),
      d => {
        pie(d, [110, 120], 70, 6, 6, 0.1);
        d.text([250, 110], `6 × ${fr(1, 6)}`, { size: 20, at: 1.6 });
        d.text([250, 145], bi('= whole', '= पूर्ण'), { size: 18, role: 'accent', at: 1.9 });
      },
      ['fraction', 'part'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Idha's flower garden (pp. 68-70).

export const FLOWERS = [bi('Rose', 'गुलाब'), bi('Mogra', 'मोगरा'), bi('Lily', 'लिली'), bi('Marigold', 'गेंदा'), bi('Jasmine', 'चमेली')] as const;
/** Each plan: how many of the 5 beds have roses. */
export const ROSE_BEDS = [1, 2, 3, 4, 5] as const;

/** The order in which roses take over beds in the book: Lily first, then Jasmine, Mogra and Marigold. */
export const GIVES_WAY = [FLOWERS[2], FLOWERS[4], FLOWERS[1], FLOWERS[3]] as const;
/** The beds of the garden, left to right, when roses fill `roses` of them. */
export function gardenBeds(roses: number): Bi[] {
  const gone = GIVES_WAY.slice(0, roses - 1);
  const rest = FLOWERS.slice(1).filter(f => !gone.includes(f));
  return [...Array.from({ length: roses }, () => FLOWERS[0]), ...rest];
}

function bloom(d: Draw, c: Pt, at: number, role: 'accent' | 'primary'): void {
  for (let k = 0; k < 5; k++) {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
    d.circle([c[0] + 7 * Math.cos(a), c[1] + 7 * Math.sin(a)], 5, { role, stroke: 1.5, fill: role, fillOpacity: 0.5, at });
  }
  d.circle(c, 3, { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.8, at });
  d.line([c[0], c[1] + 10], [c[0], c[1] + 34], { role: 'primary', stroke: 2, at });
}

function garden(d: Draw, roses: number, at: number): void {
  gardenBeds(roses).forEach((name, k) => {
    const x = 20 + k * 56;
    const rose = k < roses;
    d.rect([x, 50], [x + 56, 170], { role: 'ink', stroke: 2, fill: rose ? 'accent' : 'primary', fillOpacity: rose ? 0.35 : 0.15, at: at + k * 0.1 });
    bloom(d, [x + 28, 96], at + 0.2 + k * 0.1, rose ? 'accent' : 'primary');
    d.text([x + 28, 190], name, { size: 12, at: at + 0.3 + k * 0.1 });
  });
}

const gardenLesson: Lesson = {
  id: 'c4-maths-ch5-garden',
  section: 'fifths',
  title: bi('Idha’s flower garden', 'इधा का फूलों का बगीचा'),
  steps: [
    step(
      'fifths',
      bi('Idha cuts her garden into 5 equal beds for 5 kinds of flowers. Each bed is 1/5 of the garden.', 'इधा अपने बगीचे को 5 तरह के फूलों के लिए 5 बराबर क्यारियों में बाँटती है। हर क्यारी बगीचे का 1/5 है।'),
      d => {
        garden(d, 1, 0.1);
        frac(d, [48, 26], 1, 5, 0.8, 14, 'accent');
      },
      ['garden', 'flower', 'fifth'],
    ),
    step(
      'roses',
      bi('Idha has only a few lily seeds, so roses take the lily bed too: 1/5 + 1/5 = 2/5 of the garden.', 'इधा के पास लिली के बीज कम हैं, इसलिए लिली की क्यारी में भी गुलाब: 1/5 + 1/5 = 2/5 बगीचा।'),
      d => {
        garden(d, 2, 0.1);
        frac(d, [76, 26], 2, 5, 0.8, 14, 'accent');
      },
      ['garden', 'rose', 'fraction'],
    ),
    step(
      'more-roses',
      bi('Next roses take the jasmine bed (3/5), then the mogra bed too. Now roses fill 4/5 and marigold 1/5.', 'फिर गुलाब चमेली की क्यारी लेते हैं (3/5), फिर मोगरे की भी। अब गुलाब 4/5 में और गेंदा 1/5 में।'),
      d => {
        garden(d, 4, 0.1);
        frac(d, [132, 26], 4, 5, 0.8, 14, 'accent');
      },
      ['garden', 'rose', 'fraction'],
    ),
    step(
      'all-roses',
      bi('If all 5 beds have roses, roses fill 5/5 of the garden: the whole garden.', 'अगर पाँचों क्यारियों में गुलाब हों, तो गुलाब बगीचे के 5/5 में: पूरा बगीचा।'),
      d => {
        garden(d, 5, 0.1);
        d.text([160, 30], `${fr(5, 5)} = 1`, { size: 18, role: 'accent', at: 1 });
      },
      ['garden', 'rose'],
      askAt(
        bi('Roses are in 3 of the 5 equal beds. What part is that?', '5 बराबर क्यारियों में से 3 में गुलाब हैं। यह कितना भाग है?'),
        same(fr(3, 5)),
        [same(fr(1, 3)), same(fr(5, 3))],
        2,
        bi('3 parts out of 5 equal parts.', '5 बराबर भागों में से 3 भाग।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Karan's dosas (pp. 72-73).

export const TOPPINGS = [bi('potato', 'आलू'), bi('onion', 'प्याज'), bi('paneer', 'पनीर'), bi('tomato', 'टमाटर')] as const;
export const DOSA_ORDER = [
  { part: [2, 3], what: TOPPINGS[1] },
  { part: [1, 3], what: TOPPINGS[0] },
] as const;
export const DOSA_EIGHTHS = [
  { part: [3, 8], what: TOPPINGS[0] },
  { part: [1, 8], what: TOPPINGS[2] },
  { part: [4, 8], what: TOPPINGS[3] },
] as const;

function dosaPie(d: Draw, c: Pt, r: number, slices: number, groups: ReadonlyArray<{ n: number; label: Bi }>, at: number): void {
  d.circle(c, r, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at });
  let k = 0;
  groups.forEach((g, gi) => {
    const a0 = -Math.PI / 2 + (k * 2 * Math.PI) / slices;
    const a1 = -Math.PI / 2 + ((k + g.n) * 2 * Math.PI) / slices;
    d.line(c, [c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0)], { role: 'ink', stroke: 2.5, at: at + 0.2 + gi * 0.3 });
    // An even group has a cut line through its middle, so its label sits half a slice to the side.
    const mid = g.n % 2 === 0 ? a0 + ((g.n - 1) * Math.PI) / slices : (a0 + a1) / 2;
    const narrow = g.n / slices <= 1 / 8;
    const lr = r * (narrow ? 0.7 : 0.58);
    d.text([c[0] + lr * Math.cos(mid), c[1] + lr * Math.sin(mid) + 5], g.label, { size: narrow ? 12 : 13, at: at + 0.3 + gi * 0.3 });
    k += g.n;
  });
  for (let s = 0; s < slices; s++) {
    const a = -Math.PI / 2 + (s * 2 * Math.PI) / slices;
    d.line(c, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], { role: 'ink', stroke: 1, dash: true, at: at + 0.1 });
  }
}

const dosa: Lesson = {
  id: 'c4-maths-ch5-dosa',
  section: 'fifths',
  title: bi('Karan’s dosas', 'करण के डोसे'),
  steps: [
    step(
      'quarters',
      bi('Karan puts 4 toppings on one dosa: potato, onion, paneer and tomato. Each covers 1/4.', 'करण एक डोसे पर 4 तरह की परत लगाता है: आलू, प्याज, पनीर और टमाटर। हर एक 1/4 पर।'),
      d => {
        dosaPie(
          d,
          [130, 120],
          90,
          4,
          TOPPINGS.map(t => ({ n: 1, label: t })),
          0.1,
        );
        frac(d, [270, 110], 1, 4, 1.4, 22, 'accent');
      },
      ['dosa', 'quarter'],
    ),
    step(
      'thirds',
      bi('An order: 2/3 onion and 1/3 potato. Cut the dosa in 3 equal parts and give 2 of them to onion.', 'एक माँग: 2/3 प्याज और 1/3 आलू। डोसे के 3 बराबर भाग करो और 2 भाग प्याज को दो।'),
      d => {
        dosaPie(
          d,
          [130, 120],
          90,
          3,
          DOSA_ORDER.map(o => ({ n: o.part[0], label: o.what })),
          0.1,
        );
        frac(d, [270, 80], 2, 3, 1.2, 18);
        frac(d, [270, 160], 1, 3, 1.4, 18);
      },
      ['dosa', 'onion', 'potato'],
    ),
    step(
      'eighths',
      bi('Another order: 3/8 potato, 1/8 paneer and 4/8 tomato. 3 + 1 + 4 = 8 parts, so the dosa is full.', 'दूसरी माँग: 3/8 आलू, 1/8 पनीर और 4/8 टमाटर। 3 + 1 + 4 = 8 भाग, इसलिए डोसा पूरा भर गया।'),
      d => {
        dosaPie(
          d,
          [130, 120],
          90,
          8,
          DOSA_EIGHTHS.map(o => ({ n: o.part[0], label: o.what })),
          0.1,
        );
        d.text([272, 120], '3 + 1 + 4 = 8', { size: 13, at: 1.6 });
      },
      ['dosa', 'tomato', 'fraction'],
      askAt(
        bi('On the 8-part dosa, which topping covers half?', '8 भागों वाले डोसे पर कौन-सी परत आधे पर है?'),
        TOPPINGS[3],
        [TOPPINGS[0], TOPPINGS[2]],
        1,
        bi('Tomato has 4 of the 8 parts, and 4/8 = 1/2.', 'टमाटर के पास 8 में से 4 भाग, और 4/8 = 1/2।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A fraction of a group (pp. 73-75).

export const DIYAS = 8;
export const COOKIES = 12;
export const COOKIE_CHILDREN = [3, 6, 2, 4] as const;
export const BARFIS = 16;
export const partOf = (total: number, parts: number): number => total / parts;

/** A clay lamp with its rim at c; a coloured one gets a filled bowl and a flame. */
export function diya(d: Draw, c: Pt, coloured: boolean, at: number, s = 1): void {
  const bowl: Pt[] = [];
  for (let k = 0; k <= 12; k++) {
    const a = (k * Math.PI) / 12;
    bowl.push([c[0] + 20 * s * Math.cos(a), c[1] + 12 * s * Math.sin(a)]);
  }
  bowl.push([c[0] - 20 * s, c[1]], [c[0] - 28 * s, c[1] - 5 * s], [c[0] - 14 * s, c[1]]);
  d.poly(bowl, { role: 'ink', stroke: 2, fill: coloured ? 'accent' : 'tint', fillOpacity: coloured ? 0.6 : 0.2, at });
  d.line([c[0] + 20 * s, c[1]], [c[0] - 20 * s, c[1]], { role: 'ink', stroke: 2, at });
  if (coloured)
    d.poly(
      [
        [c[0] - 24 * s, c[1] - 22 * s],
        [c[0] - 20 * s, c[1] - 8 * s],
        [c[0] - 28 * s, c[1] - 8 * s],
      ],
      { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.9, at: at + 0.2 },
    );
}

const groups: Lesson = {
  id: 'c4-maths-ch5-group',
  section: 'groups',
  title: bi('A fraction of a group', 'समूह का भिन्न'),
  steps: [
    step(
      'diyas',
      bi(`Meena has ${DIYAS} diyas. To find 1/4 of them, make 4 equal groups. One group has ${partOf(DIYAS, 4)} diyas.`, `मीना के पास ${DIYAS} दीये हैं। उनका 1/4 जानने के लिए 4 बराबर समूह बनाओ। एक समूह में ${partOf(DIYAS, 4)} दीये।`),
      d => {
        // Two rows of 4, cut into 4 equal groups by a cross, as in the book.
        for (let k = 0; k < DIYAS; k++) {
          const col = k % 4;
          const row = Math.floor(k / 4);
          diya(d, [52 + col * 72 + (col > 1 ? 4 : 0), 66 + row * 80], row === 0 && col < 2, 0.2 + k * 0.1, 1.1);
        }
        d.line([160, 24], [160, 186], { role: 'ink', stroke: 2, dash: true, at: 1.1 });
        d.line([14, 104], [306, 104], { role: 'ink', stroke: 2, dash: true, at: 1.2 });
        d.rect([14, 26], [156, 100], { role: 'accent', stroke: 3, at: 1.5 });
        d.text([160, 216], bi(`${fr(1, 4)} of ${DIYAS} = ${partOf(DIYAS, 4)}`, `${DIYAS} का ${fr(1, 4)} = ${partOf(DIYAS, 4)}`), { size: 18, role: 'accent', at: 1.8 });
      },
      ['lamp', 'fraction'],
    ),
    step(
      'cookies',
      bi(`${COOKIES} cookies shared by 3 children: each gets 1/3, that is ${partOf(COOKIES, 3)} cookies. By 4 children: ${partOf(COOKIES, 4)} each.`, `${COOKIES} बिस्कुट 3 बच्चों में: हर एक को 1/3, यानी ${partOf(COOKIES, 3)} बिस्कुट। 4 बच्चों में: हर एक को ${partOf(COOKIES, 4)}।`),
      d => {
        for (let k = 0; k < COOKIES; k++) {
          const g = Math.floor(k / partOf(COOKIES, 3));
          d.circle([47 + g * 100 + (k % 2) * 26, 70 + Math.floor((k % 4) / 2) * 28], 11, { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.4, at: 0.1 + k * 0.05 });
        }
        for (let k = 0; k < COOKIES; k++) {
          const g = Math.floor(k / partOf(COOKIES, 4));
          d.circle([30 + g * 76 + (k % 3) * 22, 170], 9, { role: 'ink', stroke: 1.5, fill: 'primary', fillOpacity: 0.4, at: 1.2 + k * 0.05 });
        }
        for (let g = 0; g < 3; g++) d.rect([31 + g * 100, 54], [89 + g * 100, 112], { role: 'grid', stroke: 1.5, dash: true, at: 0.9 });
        for (let g = 0; g < 4; g++) d.rect([18 + g * 76, 156], [86 + g * 76, 184], { role: 'grid', stroke: 1.5, dash: true, at: 2 });
        d.text([160, 134], bi(`${fr(1, 3)} of ${COOKIES} = ${partOf(COOKIES, 3)}`, `${COOKIES} का ${fr(1, 3)} = ${partOf(COOKIES, 3)}`), { size: 14, at: 1 });
        d.text([160, 212], bi(`${fr(1, 4)} of ${COOKIES} = ${partOf(COOKIES, 4)}`, `${COOKIES} का ${fr(1, 4)} = ${partOf(COOKIES, 4)}`), { size: 14, at: 2.1 });
      },
      ['biscuit', 'share'],
      askAt(
        bi(`${BARFIS} barfis are cut into 4 equal parts. How many barfis are in 1/4?`, `${BARFIS} बर्फियों के 4 बराबर भाग किए। 1/4 में कितनी बर्फियाँ हैं?`),
        same(partOf(BARFIS, 4)),
        [same(8), same(12)],
        0,
        bi('16 = 4 + 4 + 4 + 4.', '16 = 4 + 4 + 4 + 4।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Folding and the fraction chart (pp. 76-77).

export const THIRD_FOLDS = [1, 2, 4, 8].map(k => [k, 3 * k] as const);

const folding: Lesson = {
  id: 'c4-maths-ch5-folding',
  section: 'equal-fractions',
  title: bi('Fold and see', 'मोड़ो और देखो'),
  steps: [
    step(
      'thirds',
      bi('Fold a strip in 3 and colour one part: 1/3. Fold it in half: now 2 of 6 parts are coloured. Fold again: 4 of 12.', 'एक पट्टी को 3 में मोड़ो और एक भाग रँगो: 1/3। फिर आधा मोड़ो: अब 6 में से 2 भाग रँगे हैं। फिर मोड़ो: 12 में से 4।'),
      d => {
        THIRD_FOLDS.slice(0, 3).forEach(([n, dn], i) => {
          bar(d, 30, 40 + i * 56, 200, 30, dn, n, 0.2 + i * 0.7);
          d.text([270, 62 + i * 56], fr(n, dn), { size: 18, role: 'accent', at: 0.5 + i * 0.7 });
        });
      },
      ['fraction', 'paper'],
    ),
    step(
      'equal',
      bi('The coloured part never changed size. So 1/3 = 2/6 = 4/12 = 8/24. In the same way, 1/2 = 2/4 = 4/8.', 'रँगा भाग कभी छोटा-बड़ा नहीं हुआ। इसलिए 1/3 = 2/6 = 4/12 = 8/24। इसी तरह 1/2 = 2/4 = 4/8।'),
      d => {
        bar(d, 30, 50, 260, 30, 2, 1, 0.1, 'primary');
        bar(d, 30, 90, 260, 30, 4, 2, 0.4, 'primary');
        bar(d, 30, 130, 260, 30, 8, 4, 0.7, 'primary');
        d.text([160, 200], `${fr(1, 2)} = ${fr(2, 4)} = ${fr(4, 8)}`, { size: 18, role: 'accent', at: 1.4 });
      },
      ['fraction', 'equal'],
      askAt(
        bi('Which fraction is the same as 1/3?', 'कौन-सी भिन्न 1/3 के बराबर है?'),
        same(fr(2, 6)),
        [same(fr(2, 3)), same(fr(3, 6))],
        1,
        bi('Halving every part doubles both numbers: 2/6.', 'हर भाग आधा करने से दोनों संख्याएँ दुगुनी: 2/6।'),
      ),
    ),
  ],
};

export const CHART_ROWS = [1, 2, 3, 4, 6, 8] as const;

const chart: Lesson = {
  id: 'c4-maths-ch5-chart',
  section: 'equal-fractions',
  title: bi('The fraction chart', 'भिन्न चार्ट'),
  steps: [
    step(
      'wall',
      bi('Each row is the same whole cut into more equal pieces. Two 1/4 pieces line up with one 1/2.', 'हर पंक्ति वही पूर्ण है, पर अधिक बराबर टुकड़ों में। 1/4 के दो टुकड़े एक 1/2 के बराबर आते हैं।'),
      d => {
        CHART_ROWS.forEach((n, i) => {
          bar(d, 40, 26 + i * 30, 250, 24, n, 0, 0.1 + i * 0.2);
          d.text([22, 44 + i * 30], fr(1, n), { size: 12, at: 0.2 + i * 0.2 });
        });
        bar(d, 40, 26 + 1 * 30, 250, 24, 2, 1, 1.4, 'primary');
        bar(d, 40, 26 + 3 * 30, 250, 24, 4, 2, 1.8, 'primary');
        d.line([165, 20], [165, 210], { role: 'accent', stroke: 2.5, dash: true, at: 2.2 });
      },
      ['fraction', 'chart'],
    ),
    step(
      'compare',
      bi('2/3 reaches past the 1/2 line, so 2/3 > 1/2. Three 1/6 pieces make 1/2, but two 1/8 pieces make only 1/4.', '2/3, 1/2 की रेखा से आगे जाता है, इसलिए 2/3 > 1/2। 1/6 के तीन टुकड़े 1/2 बनाते हैं, पर 1/8 के दो टुकड़े केवल 1/4।'),
      d => {
        bar(d, 40, 30, 250, 26, 2, 1, 0.1, 'primary');
        bar(d, 40, 66, 250, 26, 3, 2, 0.4);
        bar(d, 40, 116, 250, 26, 6, 3, 0.8);
        bar(d, 40, 152, 250, 26, 8, 2, 1.2, 'primary');
        d.line([165, 24], [165, 190], { role: 'accent', stroke: 2.5, dash: true, at: 1.6 });
        [
          [fr(1, 2), 48],
          [fr(2, 3), 84],
          [fr(3, 6), 134],
          [fr(2, 8), 170],
        ].forEach(([t, y], i) => d.text([20, (y as number) + 2], String(t), { size: 12, at: 0.2 + i * 0.4 }));
      },
      ['fraction', 'compare'],
      askAt(
        bi('How many 1/8 pieces make 1/4?', '1/8 के कितने टुकड़े 1/4 बनाते हैं?'),
        same(2),
        [same(4), same(8)],
        0,
        bi('1/4 is cut in half again: 2 eighths.', '1/4 को फिर आधा करो: 2 आठवें भाग।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------

const sections: Section[] = [
  { id: 'parts', title: bi('Parts and wholes', 'भाग और पूर्ण'), ref: '5' },
  { id: 'sharing', title: bi('Sharing equally', 'बराबर बाँटना'), ref: '5' },
  { id: 'fifths', title: bi('Parts of a garden and a dosa', 'बगीचे और डोसे के भाग'), ref: '5' },
  { id: 'groups', title: bi('A fraction of a group', 'समूह का भिन्न'), ref: '5' },
  { id: 'equal-fractions', title: bi('Same size, different names', 'बराबर भाग, अलग नाम'), ref: '5' },
];

export const CHAPTER_5: Chapter = {
  klass: 4,
  subject: 'maths',
  number: 5,
  topicId: 'class4.maths.5',
  title: chapterTitle(4, 'maths', 5),
  sections,
  lessons: [halfQuarter, equalParts, dhoklaLesson, smaller, gardenLesson, dosa, groups, folding, chart],
};
