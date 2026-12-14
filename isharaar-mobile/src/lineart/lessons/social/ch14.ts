/**
 * Class 6 Social Science, chapter 14: Economic Activities Around Us (हमारे आस-पास की आर्थिक गतिविधियाँ).
 * Book: Class_6_Books/SST/fhes114.pdf. Picture lessons for this chapter. Guide: docs/line-art-authoring.md.
 * Lesson ids start with `social-ch14-`. Test: __tests__/lineart/social/chapter14.test.ts.
 *
 * `SECTORS` keeps the book's own list of which activity belongs to which sector (pages 197 to 205), so the
 * chapter test can check every example against the book.
 */
import type { Draw } from '@/lineart/draw';
import { animal, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, box, chain, coin, lbl } from '@/lineart/gen/social/ch13-14-econ';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** Which sector each example of the book belongs to: 1 primary, 2 secondary, 3 tertiary. */
export const SECTORS: Record<string, 1 | 2 | 3> = {
  farming: 1,
  mining: 1,
  fishing: 1,
  forestry: 1,
  poultry: 1,
  animalHusbandry: 1,
  milking: 1,
  flourMilling: 2,
  oilPressing: 2,
  teaMaking: 2,
  furniture: 2,
  cloth: 2,
  steel: 2,
  carMaking: 2,
  butter: 2,
  milkPowder: 2,
  building: 2,
  paper: 2,
  printing: 2,
  health: 3,
  banking: 3,
  transport: 3,
  communication: 3,
  retail: 3,
  teaching: 3,
  repair: 3,
  warehouse: 3,
};

const S = {
  intro: 'classify',
  primary: 'primary',
  secondary: 'secondary',
  tertiary: 'tertiary',
  together: 'together',
  book: 'book',
};

function head(d: Draw, text: Bi, role: 'primary' | 'accent' | 'ink' = 'ink'): void {
  lbl(d, [160, 36], text, { width: 260, size: 17, role, at: 0 });
}

/** A numbered sector badge: the number is the signal, the role only a help. */
function badge(d: Draw, x: number, y: number, n: 1 | 2 | 3, at: number): void {
  const role = n === 1 ? 'primary' : n === 2 ? 'accent' : 'ink';
  d.circle([x, y], 11, { role, stroke: 2.5, at, dur: 0.3 });
  d.text([x, y + 5], String(n), { size: 14, role, at: at + 0.1 });
}

const lessons: Lesson[] = [
  {
    id: 'social-ch14-growth',
    section: S.intro,
    title: bi('More and more work', 'बढ़ती आर्थिक गतिविधियाँ'),
    steps: [
      step(
        'before',
        bi('Long ago people farmed, kept animals, made tools and clay pots, and wove cloth.', 'पहले के समय में लोग कृषि, पशुपालन, औजारों का निर्माण, मिट्टी के बर्तन बनाना और कपड़े बुनना करते थे।'),
        d => {
          head(d, bi('Long ago', 'पहले के समय में'));
          const items: Array<[Bi, () => void]> = [
            [bi('Farming', 'कृषि'), () => thing(d, 'plant', { at: [62, 96], size: 18, start: 0.4 })],
            [bi('Animals', 'पशुपालन'), () => animal(d, 'cow', { at: [128, 120], scale: 0.7, start: 1 })],
            [bi('Clay pots', 'मिट्टी के बर्तन'), () => thing(d, 'pot', { at: [194, 100], size: 16, start: 1.6 })],
            [bi('Weaving', 'कपड़े बुनना'), () => thing(d, 'basket', { at: [258, 100], size: 16, start: 2.2 })],
          ];
          items.forEach(([t, draw], i) => {
            draw();
            lbl(d, [62 + i * 65, 142], t, { width: 62, size: 12, at: 0.6 + i * 0.6 });
          });
          lbl(d, [160, 186], bi('a few kinds of work', 'कुछ ही प्रकार के कार्य'), { width: 240, at: 3 });
        },
        ['economic activities'],
      ),
      step(
        'now',
        bi('Today there are many more: making phones and drones, working in banks and hotels, driving vehicles, making software.', 'आज बहुत अधिक हैं: फोन और ड्रोन बनाना, बैंक और होटल में काम करना, वाहन चलाना, सॉफ्टवेयर बनाना।'),
        d => {
          head(d, bi('Today', 'आज'), 'primary');
          const t: Bi[] = [bi('Phones, drones', 'फोन, ड्रोन'), bi('Bank work', 'बैंक में कार्य'), bi('Hotel work', 'होटल में कार्य'), bi('Driving vehicles', 'वाहन चलाना'), bi('Software', 'सॉफ्टवेयर'), bi('Repairs', 'मरम्मत')];
          t.forEach((x, i) => box(d, [26 + 41 + (i % 3) * 93, 90 + Math.floor(i / 3) * 52], 86, 36, x, { at: 0.3 + i * 0.4, size: 13, shade: true, role: 'primary' }));
          lbl(d, [160, 196], bi('many more kinds of work', 'कार्य के बहुत अधिक प्रकार'), { width: 240, at: 3 });
        },
        ['technology', 'bank'],
        {
          question: bi('Which is a kind of work found today but not long ago?', 'आज होने वाला, पर पहले न होने वाला कार्य कौन-सा है?'),
          options: [bi('Making software', 'सॉफ्टवेयर बनाना'), bi('Making clay pots', 'मिट्टी के बर्तन बनाना'), bi('Weaving cloth', 'कपड़े बुनना')],
          answer: 0,
          why: bi('Farming, pots and weaving are old work.', 'कृषि, बर्तन और बुनाई पुराने कार्य हैं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-sectors',
    section: S.intro,
    title: bi('Three economic sectors', 'तीन आर्थिक क्षेत्रक'),
    steps: [
      step(
        'three',
        bi('Activities with similar features are put in one group. Such a group is an economic sector. There are three sectors.', 'समान विशेषताओं वाली गतिविधियाँ एक समूह में रखी जाती हैं। इसे आर्थिक क्षेत्रक कहते हैं। तीन क्षेत्रक हैं।'),
        d => {
          head(d, bi('Economic sectors', 'आर्थिक क्षेत्रक'));
          const t: Array<[Bi, Bi]> = [
            [bi('Primary', 'प्राथमिक'), bi('from nature', 'प्रकृति से')],
            [bi('Secondary', 'द्वितीयक'), bi('making things', 'वस्तु बनाना')],
            [bi('Tertiary', 'तृतीयक'), bi('services', 'सेवाएँ')],
          ];
          t.forEach(([a, b], i) => {
            const x = 66 + i * 94;
            badge(d, x, 84, (i + 1) as 1 | 2 | 3, 0.3 + i * 0.7);
            box(d, [x, 124], 86, 40, a, { at: 0.5 + i * 0.7, shade: true, role: i === 0 ? 'primary' : i === 1 ? 'accent' : 'ink', size: 14 });
            lbl(d, [x, 160], b, { width: 86, size: 13, at: 0.8 + i * 0.7 });
          });
        },
        ['primary activity', 'secondary activity', 'tertiary activity'],
      ),
      step(
        'table',
        bi('Each sector has its own examples: farming and mining; building and factories; health, banks and transport.', 'हर क्षेत्रक के अपने उदाहरण हैं: कृषि और खनन; निर्माण और कारखाने; स्वास्थ्य देखभाल, बैंकिंग और परिवहन।'),
        d => {
          const cols: Array<[Bi, Bi[]]> = [
            [bi('1 Primary', '1 प्राथमिक'), [bi('farming', 'कृषि'), bi('mining', 'खनन'), bi('fishing', 'मछली पकड़ना')]],
            [bi('2 Secondary', '2 द्वितीयक'), [bi('building', 'निर्माण'), bi('factories', 'विनिर्माण'), bi('electricity', 'विद्युत उत्पादन')]],
            [bi('3 Tertiary', '3 तृतीयक'), [bi('health care', 'स्वास्थ्य देखभाल'), bi('banking', 'बैंकिंग'), bi('transport', 'परिवहन')]],
          ];
          cols.forEach(([h, rows], i) => {
            const x = 66 + i * 94;
            box(d, [x, 58], 88, 28, h, { at: 0.2 + i * 0.5, shade: true, role: i === 0 ? 'primary' : i === 1 ? 'accent' : 'ink', size: 14 });
            rows.forEach((r, j) => lbl(d, [x, 100 + j * 32], r, { width: 88, size: 13, at: 0.6 + i * 0.5 + j * 0.2 }));
          });
        },
        ['economic sectors'],
        {
          question: bi('How many economic sectors are there?', 'आर्थिक क्षेत्रक कितने हैं?'),
          options: [bi('2', '2'), bi('3', '3'), bi('4', '4')],
          answer: 1,
          why: bi('Primary, secondary and tertiary.', 'प्राथमिक, द्वितीयक और तृतीयक।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-primary',
    section: S.primary,
    title: bi('Primary activities', 'प्राथमिक गतिविधियाँ'),
    steps: [
      step(
        'nature',
        bi('In primary activities people depend directly on nature to get goods. They take raw material from nature.', 'प्राथमिक गतिविधियों में लोग वस्तुओं के लिए सीधे प्रकृति पर निर्भर रहते हैं। वे प्रकृति से कच्चा माल लेते हैं।'),
        d => {
          head(d, bi('Primary: from nature', 'प्राथमिक: प्रकृति से'), 'primary');
          thing(d, 'tree', { at: [60, 130], size: 22, start: 0.3 });
          lbl(d, [60, 150], bi('Nature', 'प्रकृति'), { width: 70, at: 0.6 });
          arrow(d, [100, 108], [164, 108], { at: 1 });
          person(d, { at: [210, 150], pose: 'hold', look: 'adult', height: 80, start: 1.4 });
          thing(d, 'basket', { at: [262, 118], size: 16, start: 1.8 });
          lbl(d, [262, 154], bi('raw material', 'कच्चा माल'), { width: 80, size: 12, at: 2 });
          badge(d, 160, 184, 1, 2.4);
          lbl(d, [222, 184], bi('primary sector', 'प्राथमिक क्षेत्रक'), { width: 110, size: 13, at: 2.6, role: 'primary' });
        },
        ['primary activity'],
      ),
      step(
        'examples',
        bi('Farming, mining, fishing, forestry and keeping hens or cows are primary activities.', 'कृषि, खनन, मछली पकड़ना, वानिकी और मुर्गी या पशु पालन प्राथमिक गतिविधियाँ हैं।'),
        d => {
          head(d, bi('Primary activities', 'प्राथमिक गतिविधियाँ'), 'primary');
          const t: Array<[Bi, (x: number, y: number) => void]> = [
            [bi('Farming', 'कृषि'), (x, y) => thing(d, 'plant', { at: [x, y], size: 18, start: 0.3 })],
            [bi('Mining', 'खनन'), (x, y) => thing(d, 'mountain', { at: [x, y + 16], size: 20, start: 0.9 })],
            [bi('Fishing', 'मछली पकड़ना'), (x, y) => animal(d, 'fish', { at: [x, y + 16], scale: 0.8, start: 1.5 })],
            [bi('Forestry', 'वानिकी'), (x, y) => thing(d, 'tree', { at: [x, y + 20], size: 18, start: 2.1 })],
            [bi('Hens', 'कुक्कुट पालन'), (x, y) => animal(d, 'hen', { at: [x, y + 24], scale: 0.7, start: 2.7 })],
            [bi('Cows', 'पशु पालन'), (x, y) => animal(d, 'cow', { at: [x, y + 24], scale: 0.7, start: 3.3 })],
          ];
          t.forEach(([a, draw], i) => {
            const x = 68 + (i % 3) * 92;
            const y = 80 + Math.floor(i / 3) * 78;
            draw(x, y);
            lbl(d, [x, y + 38], a, { width: 88, size: 13, at: 0.5 + i * 0.6 });
          });
        },
        ['mining', 'forestry', 'cultivators'],
        {
          question: bi('Which one is a primary activity?', 'इनमें से कौन-सी प्राथमिक गतिविधि है?'),
          options: [bi('Mining coal', 'खदान से कोयला निकालना'), bi('Making furniture', 'फर्नीचर बनाना'), bi('Working in a bank', 'बैंक में कार्य')],
          answer: 0,
          why: bi('Coal is taken directly from nature.', 'कोयला सीधे प्रकृति से निकाला जाता है।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-secondary',
    section: S.secondary,
    title: bi('Secondary activities', 'द्वितीयक गतिविधियाँ'),
    steps: [
      step(
        'change',
        bi('In secondary activities people change primary goods into other goods. Wheat from the farm becomes flour in a mill.', 'द्वितीयक गतिविधियों में लोग प्राथमिक वस्तुओं को अन्य वस्तुओं में बदलते हैं। खेत का अनाज मिल में आटा बनता है।'),
        d => {
          head(d, bi('Secondary: change goods', 'द्वितीयक: वस्तु बदलना'), 'accent');
          box(d, [66, 110], 90, 40, bi('Wheat', 'अनाज'), { at: 0.3, role: 'primary', shade: true });
          badge(d, 66, 78, 1, 0.5);
          arrow(d, [114, 110], [186, 110], { at: 1 });
          lbl(d, [150, 90], bi('mill', 'मिल'), { width: 60, size: 12, at: 1.3 });
          box(d, [234, 110], 90, 40, bi('Flour', 'आटा'), { at: 1.6, role: 'accent', shade: true });
          badge(d, 234, 78, 2, 1.8);
          lbl(d, [160, 172], bi('primary goods become new goods', 'प्राथमिक वस्तु से नई वस्तु'), { width: 250, at: 2.4 });
        },
        ['secondary activity', 'factory'],
      ),
      step(
        'more',
        bi('Groundnuts give oil. Tea leaves become tea. Wood becomes furniture and paper. Cotton becomes cloth.', 'मूँगफली से तेल निकलता है। चाय की पत्तियों से चाय बनती है। लकड़ी से फर्नीचर और कागज बनता है। कपास से कपड़ा बनता है।'),
        d => {
          head(d, bi('Raw goods to new goods', 'कच्ची सामग्री से नई वस्तु'), 'accent');
          const rows: Array<[Bi, Bi]> = [
            [bi('groundnut', 'मूँगफली'), bi('oil', 'तेल')],
            [bi('tea leaves', 'चाय की पत्तियाँ'), bi('tea', 'चाय')],
            [bi('wood', 'लकड़ी'), bi('furniture, paper', 'फर्नीचर, कागज')],
            [bi('cotton', 'कपास'), bi('cloth', 'कपड़ा')],
          ];
          rows.forEach(([a, b], i) => {
            const y = 76 + i * 34;
            const at = 0.3 + i * 0.7;
            box(d, [76, y], 100, 26, a, { at, role: 'primary', shade: true, size: 13 });
            arrow(d, [130, y], [166, y], { at: at + 0.2, head: 6 });
            box(d, [236, y], 112, 26, b, { at: at + 0.4, role: 'accent', shade: true, size: 13 });
          });
        },
        ['furniture', 'फर्नीचर'],
        {
          question: bi('Cotton becomes cloth in a textile factory. Which sector is this?', 'कपास से वस्त्र कारखाने में कपड़ा बनता है। यह कौन-सा क्षेत्रक है?'),
          options: [bi('Secondary', 'द्वितीयक'), bi('Primary', 'प्राथमिक'), bi('Tertiary', 'तृतीयक')],
          answer: 0,
          why: bi('A raw good is changed into a new good.', 'कच्ची वस्तु नई वस्तु में बदलती है।'),
        },
      ),
      step(
        'steel',
        bi('Iron ore becomes steel. Steel is used to make cars and trucks. Building roads and making electricity are secondary too.', 'लौह अयस्क से इस्पात बनता है। इस्पात से कार और ट्रक बनते हैं। सड़कों का निर्माण और बिजली उत्पादन भी द्वितीयक हैं।'),
        d => {
          head(d, bi('From ore to car', 'अयस्क से कार तक'), 'accent');
          chain(d, [bi('Iron ore', 'लौह अयस्क'), bi('Steel', 'इस्पात'), bi('Car, truck', 'कार, ट्रक')], { y: 90, roles: ['primary', 'accent', 'accent'] });
          lbl(d, [160, 150], bi('also: roads, buildings, power', 'सड़क, भवन, बिजली भी'), { width: 250, size: 14, at: 2.4 });
          badge(d, 66, 128, 1, 2.8);
          badge(d, 160, 128, 2, 3);
          badge(d, 254, 128, 2, 3.2);
        },
        ['factory', 'machine'],
      ),
    ],
  },
  {
    id: 'social-ch14-tertiary',
    section: S.tertiary,
    title: bi('Tertiary activities (services)', 'तृतीयक गतिविधियाँ (सेवाएँ)'),
    steps: [
      step(
        'help',
        bi('Tertiary activities help the first two. A truck driver carries grain from the farm to the market. A seller sells vegetables.', 'तृतीयक गतिविधियाँ पहली दो की सहायता करती हैं। ट्रक चालक अनाज खेत से बाजार ले जाता है। विक्रेता सब्जियाँ बेचता है।'),
        d => {
          head(d, bi('Tertiary: help and service', 'तृतीयक: सहायता और सेवा'));
          ground(d, 160);
          thing(d, 'plant', { at: [50, 140], size: 16, start: 0.3 });
          lbl(d, [50, 180], bi('farm', 'खेत'), { width: 60, size: 12, at: 0.5 });
          d.rect([88, 120], [168, 150], { stroke: 2.5, at: 0.9 });
          d.rect([168, 130], [190, 150], { stroke: 2.5, at: 1.1 });
          d.circle([104, 156], 7, { stroke: 2, at: 1.3 });
          d.circle([176, 156], 7, { stroke: 2, at: 1.4 });
          arrow(d, [200, 118], [236, 118], { at: 1.8 });
          thing(d, 'basket', { at: [262, 138], size: 16, start: 2.2 });
          lbl(d, [262, 180], bi('market', 'बाजार'), { width: 60, size: 12, at: 2.4 });
          lbl(d, [140, 100], bi('truck driver', 'ट्रक चालक'), { width: 110, size: 13, at: 1.6 });
        },
        ['transport', 'retail'],
      ),
      step(
        'services',
        bi('Doctors, nurses, teachers, lawyers and pilots give services. We cannot see a service, but it is important.', 'चिकित्सक, नर्स, शिक्षक, अधिवक्ता और विमान चालक सेवाएँ देते हैं। सेवा देखी नहीं जा सकती, पर महत्वपूर्ण है।'),
        d => {
          head(d, bi('Services', 'सेवाएँ'));
          const t: Bi[] = [bi('Doctor', 'चिकित्सक'), bi('Nurse', 'नर्स'), bi('Teacher', 'शिक्षक'), bi('Lawyer', 'अधिवक्ता'), bi('Pilot', 'विमान चालक'), bi('Mechanic', 'मैकेनिक')];
          t.forEach((x, i) => {
            box(d, [66 + (i % 3) * 94, 88 + Math.floor(i / 3) * 52], 86, 34, x, { at: 0.3 + i * 0.4, size: 13, shade: true });
          });
          lbl(d, [160, 196], bi('also called the service sector', 'इसे सेवा क्षेत्रक भी कहते हैं'), { width: 260, size: 14, at: 3, role: 'accent' });
        },
        ['service', 'सेवाएं'],
      ),
      step(
        'places',
        bi('Banks, hotels, schools, hospitals, airports, shops and warehouses are also tertiary activities.', 'बैंक, होटल, विद्यालय, चिकित्सालय, हवाई अड्डे, दुकानें और गोदाम भी तृतीयक गतिविधियाँ हैं।'),
        d => {
          head(d, bi('Places of service', 'सेवा के स्थान'));
          thing(d, 'school', { at: [68, 130], size: 22, start: 0.3 });
          lbl(d, [68, 148], bi('School', 'विद्यालय'), { width: 80, size: 13, at: 0.6 });
          thing(d, 'house', { at: [160, 130], size: 22, start: 1 });
          lbl(d, [160, 148], bi('Hotel', 'होटल'), { width: 80, size: 13, at: 1.3 });
          coin(d, [252, 112], 16, { at: 1.8 });
          lbl(d, [252, 148], bi('Bank', 'बैंक'), { width: 80, size: 13, at: 2.1 });
          badge(d, 160, 186, 3, 2.6);
          lbl(d, [218, 186], bi('tertiary sector', 'तृतीयक क्षेत्रक'), { width: 110, size: 13, at: 2.8 });
        },
        ['bank', 'retail'],
        {
          question: bi('A bank, a hospital and a hotel all belong to which sector?', 'बैंक, चिकित्सालय और होटल किस क्षेत्रक में आते हैं?'),
          options: [bi('Tertiary', 'तृतीयक'), bi('Primary', 'प्राथमिक'), bi('Secondary', 'द्वितीयक')],
          answer: 0,
          why: bi('They give services.', 'ये सेवाएँ देते हैं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-sort',
    section: S.tertiary,
    title: bi('Which sector?', 'कौन-सा क्षेत्रक?'),
    steps: [
      step(
        'rule',
        bi('Ask one question. Is it taken from nature (1), changed into new goods (2), or a service (3)?', 'एक प्रश्न पूछो। क्या प्रकृति से लिया (1), नई वस्तु में बदला (2), या सेवा है (3)?'),
        d => {
          head(d, bi('Ask: what is done?', 'पूछो: क्या किया जाता है?'));
          const t: Array<[Bi, Bi, 1 | 2 | 3]> = [
            [bi('Take from nature', 'प्रकृति से लेना'), bi('fishing', 'मछली पकड़ना'), 1],
            [bi('Change into new goods', 'नई वस्तु बनाना'), bi('making flour', 'आटा बनाना'), 2],
            [bi('Give a service', 'सेवा देना'), bi('teaching', 'पढ़ाना'), 3],
          ];
          t.forEach(([q, ex, n], i) => {
            const y = 76 + i * 44;
            const at = 0.3 + i * 0.8;
            badge(d, 44, y, n, at);
            box(d, [128, y], 140, 30, q, { at: at + 0.2, size: 13 });
            arrow(d, [200, y], [220, y], { at: at + 0.4, head: 5 });
            lbl(d, [258, y], ex, { width: 66, size: 11, at: at + 0.5 });
          });
        },
        ['economic sectors'],
        {
          question: bi('A tailor sews clothes for people. Which sector gives a service?', 'दर्जी लोगों के कपड़े सिलता है। सेवा देने वाला क्षेत्रक कौन-सा है?'),
          options: [bi('Tertiary', 'तृतीयक'), bi('Primary', 'प्राथमिक')],
          answer: 0,
          why: bi('Sewing for a customer is a service.', 'ग्राहक के लिए सिलना एक सेवा है।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-amul-before',
    section: S.together,
    title: bi('Amul: the problem', 'अमूल: समस्या'),
    steps: [
      step(
        'heat',
        bi('In the early 1940s farmers in Anand sold milk in nearby villages. They went by cycle or on foot in the hot sun.', '1940 के आरंभ में आणंद के किसान आस-पास के गाँवों में दूध बेचते थे। वे चिलचिलाती गरमी में साइकिल से या पैदल जाते थे।'),
        d => {
          head(d, bi('Anand, early 1940s', 'आणंद, 1940 के आरंभ में'));
          thing(d, 'sun', { at: [264, 66], size: 18, start: 0.3 });
          ground(d, 160);
          person(d, { at: [90, 160], pose: 'walk', look: 'adult', height: 84, start: 0.6 });
          thing(d, 'bucket', { at: [140, 140], size: 14, start: 1.2 });
          arrow(d, [170, 130], [230, 130], { at: 1.6 });
          lbl(d, [262, 130], bi('village', 'गाँव'), { width: 60, size: 13, at: 1.9 });
          lbl(d, [160, 186], bi('milk can spoil in the heat', 'गरमी में दूध खराब हो जाता है'), { width: 260, at: 2.2 });
        },
        ['community'],
      ),
      step(
        'middle',
        bi('Farmers had to sell milk fast, so they depended on middlemen. Middlemen paid very little and sold at a higher price.', 'किसानों को जल्दी दूध बेचना पड़ता था, इसलिए बिचौलियों पर निर्भर थे। बिचौलिए बहुत कम देते और ऊँचे दाम पर बेचते थे।'),
        d => {
          head(d, bi('The middleman', 'बिचौलिया'));
          box(d, [58, 100], 72, 34, bi('Farmer', 'किसान'), { at: 0.3, shade: true });
          arrow(d, [96, 100], [130, 100], { at: 0.8, head: 6 });
          box(d, [160, 100], 56, 34, bi('Middleman', 'बिचौलिया'), { at: 1.2, role: 'accent', shade: true, size: 11 });
          arrow(d, [190, 100], [222, 100], { at: 1.6, head: 6 });
          box(d, [260, 100], 64, 34, bi('Market', 'बाजार'), { at: 2, shade: true });
          lbl(d, [58, 134], bi('little pay', 'कम दाम'), { width: 70, size: 12, at: 2.4 });
          coin(d, [100, 134], 7, { at: 2.4 });
          lbl(d, [248, 134], bi('high price', 'ऊँचा दाम'), { width: 70, size: 12, at: 2.8 });
          coin(d, [284, 134], 7, { at: 2.8 });
          lbl(d, [160, 180], bi('farmers earned very little', 'किसानों की आमदनी बहुत कम थी'), { width: 250, at: 3.2 });
        },
        ['income'],
        {
          question: bi('Why were farmers unhappy with middlemen?', 'किसान बिचौलियों से दुखी क्यों थे?'),
          options: [bi('They paid very little for milk', 'वे दूध के बहुत कम दाम देते थे'), bi('They gave milk free', 'वे दूध मुफ़्त देते थे'), bi('They made roads', 'वे सड़कें बनाते थे')],
          answer: 0,
          why: bi('Farmers earned very little.', 'किसानों की आमदनी बहुत कम होती थी।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-amul-coop',
    section: S.together,
    title: bi('Amul: the cooperative', 'अमूल: सहकारी संगठन'),
    steps: [
      step(
        'patel',
        bi('The farmers went to Sardar Vallabhbhai Patel. He advised them to form a cooperative, a group that works together.', 'किसान सरदार वल्लभ भाई पटेल के पास गए। उन्होंने सहकारी संगठन बनाने का परामर्श दिया, जो मिलकर काम करने वाला समूह है।'),
        d => {
          head(d, bi('Advice: form a cooperative', 'परामर्श: सहकारी संगठन'));
          ground(d, 160);
          person(d, { at: [60, 160], pose: 'stand', look: 'adult', height: 80, start: 0.3 });
          person(d, { at: [96, 160], pose: 'stand', look: 'woman', height: 76, start: 0.5 });
          person(d, { at: [132, 160], pose: 'stand', look: 'adult', height: 80, start: 0.7 });
          lbl(d, [96, 182], bi('Farmers', 'किसान'), { width: 90, size: 13, at: 0.9 });
          person(d, { at: [250, 160], pose: 'say', look: 'adult', height: 84, facing: 'left', start: 1.3 });
          lbl(d, [250, 182], bi('Sardar Patel', 'सरदार पटेल'), { width: 90, size: 13, at: 1.6 });
          arrow(d, [150, 110], [200, 110], { at: 2, role: 'accent' });
        },
        ['सहकारी'],
      ),
      step(
        'owners',
        bi('Amul began in 1946. Tribhuvandas Patel and Dr Verghese Kurien led it. All members own it and decide together.', 'अमूल की स्थापना 1946 में हुई। त्रिभुवनदास पटेल और डॉ. वर्गीज कुरियन ने नेतृत्व किया। सभी सदस्य स्वामी हैं और मिलकर निर्णय लेते हैं।'),
        d => {
          head(d, bi('Amul, 1946', 'अमूल, 1946'), 'primary');
          const t: Bi[] = [bi('Farmers join', 'किसान जुड़ते हैं'), bi('All are owners', 'सब स्वामी हैं'), bi('Decide together', 'मिलकर निर्णय')];
          t.forEach((x, i) => box(d, [66 + i * 94, 100], 88, 40, x, { at: 0.3 + i * 0.7, role: 'primary', shade: true, size: 13 }));
          lbl(d, [160, 160], bi('no middlemen needed', 'बिचौलियों की जरूरत नहीं'), { width: 250, size: 15, at: 2.6 });
        },
        ['cooperative'],
      ),
      step(
        'grow',
        bi('Farmers earned more. Soon they made butter and milk powder in a factory at Anand. Amul now sells in many places.', 'किसानों की आमदनी बढ़ी। जल्दी ही उन्होंने आणंद के कारखाने में मक्खन और दूध का पाउडर बनाया। अमूल अब अनेक स्थानों पर बेचता है।'),
        d => {
          head(d, bi('Amul grows', 'अमूल बढ़ता है'));
          box(d, [70, 100], 100, 36, bi('Milk', 'दूध'), { at: 0.3, role: 'primary', shade: true });
          arrow(d, [124, 100], [164, 100], { at: 0.9 });
          box(d, [240, 80], 100, 30, bi('Butter', 'मक्खन'), { at: 1.4, role: 'accent', shade: true });
          box(d, [240, 120], 100, 30, bi('Milk powder', 'दूध का पाउडर'), { at: 1.8, role: 'accent', shade: true });
          lbl(d, [160, 170], bi('made in a factory at Anand', 'आणंद के कारखाने में'), { width: 250, at: 2.4 });
        },
        ['factory', 'income'],
        {
          question: bi('Who owns a cooperative like Amul?', 'अमूल जैसे सहकारी संगठन के स्वामी कौन हैं?'),
          options: [bi('All its members', 'उसके सभी सदस्य'), bi('Middlemen', 'बिचौलिए'), bi('One rich man', 'एक धनी व्यक्ति')],
          answer: 0,
          why: bi('Members own it and decide together.', 'सदस्य स्वामी हैं और मिलकर निर्णय लेते हैं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-amul-sectors',
    section: S.together,
    title: bi('Amul and the three sectors', 'अमूल और तीन क्षेत्रक'),
    steps: [
      step(
        'chain',
        bi('Milking cows is primary. Making butter and milk powder is secondary. Trucks, trains and shops are tertiary.', 'गायों का दूध दुहना प्राथमिक है। मक्खन और दूध पाउडर बनाना द्वितीयक है। ट्रक, रेल और दुकानें तृतीयक हैं।'),
        d => {
          head(d, bi('From farm to plate', 'खेत से थाली तक'));
          chain(d, [bi('1 Milk cows', '1 दूध दुहना'), bi('2 Make butter', '2 मक्खन बनाना'), bi('3 Truck, train', '3 ट्रक, रेल'), bi('3 Shops', '3 दुकानें')], { y: 84, roles: ['primary', 'accent', 'ink', 'ink'] });
        },
        ['transport', 'retail', 'primary activity'],
      ),
      step(
        'sectors',
        bi('Retail shops in towns and villages sell the milk goods. So all three sectors work together.', 'कस्बों और गाँवों की खुदरा दुकानें दूध के उत्पाद बेचती हैं। इस तरह तीनों क्षेत्रक साथ काम करते हैं।'),
        d => {
          head(d, bi('Three sectors together', 'तीनों क्षेत्रक साथ'));
          const t: Array<[Bi, 1 | 2 | 3]> = [
            [bi('Primary: milk', 'प्राथमिक: दूध'), 1],
            [bi('Secondary: butter', 'द्वितीयक: मक्खन'), 2],
            [bi('Tertiary: transport, shops', 'तृतीयक: परिवहन, दुकानें'), 3],
          ];
          t.forEach(([x, n], i) => {
            const y = 78 + i * 46;
            badge(d, 50, y, n, 0.3 + i * 0.8);
            box(d, [180, y], 190, 32, x, { at: 0.5 + i * 0.8, shade: true, role: n === 1 ? 'primary' : n === 2 ? 'accent' : 'ink', size: 14 });
          });
          arrow(d, [50, 92], [50, 108], { at: 3, head: 5 });
          arrow(d, [50, 138], [50, 154], { at: 3.2, head: 5 });
        },
        ['economic sectors'],
        {
          question: bi('Amul sells butter in shops across India. Which sector is the shop?', 'अमूल का मक्खन देश भर की दुकानों में बिकता है। दुकान किस क्षेत्रक में है?'),
          options: [bi('Tertiary', 'तृतीयक'), bi('Secondary', 'द्वितीयक'), bi('Primary', 'प्राथमिक')],
          answer: 0,
          why: bi('Selling goods in a shop is a service.', 'दुकान में माल बेचना सेवा है।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch14-book',
    section: S.book,
    title: bi('How a textbook is made', 'पाठ्यपुस्तक कैसे बनती है'),
    steps: [
      step(
        'paper',
        bi('Wood fibre from trees is pulped and made into paper. The paper is printed and becomes a textbook.', 'पेड़ों के काष्ठीय रेशों की लुगदी से कागज बनता है। कागज पर छपाई से पाठ्यपुस्तक बनती है।'),
        d => {
          head(d, bi('From tree to book', 'पेड़ से पुस्तक तक'));
          chain(d, [bi('Trees', 'पेड़'), bi('Pulp', 'लुगदी'), bi('Paper', 'कागज'), bi('Printing', 'मुद्रण'), bi('Textbook', 'पाठ्यपुस्तक'), bi('Shop', 'दुकान')], { y: 84, rowGap: 70, roles: ['primary', 'accent', 'accent', 'accent', 'accent', 'ink'] });
          lbl(d, [160, 192], bi('1 nature, 2 factory, 3 shop', '1 प्रकृति, 2 कारखाना, 3 दुकान'), { width: 260, size: 13, at: 4.5 });
        },
        ['factory', 'primary activity'],
      ),
      step(
        'all',
        bi('This could not happen if the three sectors did not work together.', 'यदि तीनों क्षेत्रक एक साथ कार्य न करें, तो यह संभव नहीं होगा।'),
        d => {
          head(d, bi('All three are needed', 'तीनों ज़रूरी हैं'));
          badge(d, 66, 84, 1, 0.3);
          box(d, [66, 124], 86, 40, bi('Trees', 'पेड़'), { at: 0.5, role: 'primary', shade: true });
          badge(d, 160, 84, 2, 1);
          box(d, [160, 124], 86, 40, bi('Paper, printing', 'कागज, छपाई'), { at: 1.2, role: 'accent', shade: true, size: 13 });
          badge(d, 254, 84, 3, 1.7);
          box(d, [254, 124], 86, 40, bi('Selling', 'बिक्री'), { at: 1.9, shade: true });
          lbl(d, [160, 180], bi('work together', 'मिलकर कार्य'), { width: 200, size: 15, at: 2.6 });
        },
        [],
        {
          question: bi('In making a textbook, cutting trees for pulp is which sector?', 'पाठ्यपुस्तक बनाने में लुगदी के लिए पेड़ों से लकड़ी लेना कौन-सा क्षेत्रक है?'),
          options: [bi('Primary', 'प्राथमिक'), bi('Secondary', 'द्वितीयक'), bi('Tertiary', 'तृतीयक')],
          answer: 0,
          why: bi('Wood is taken directly from nature.', 'लकड़ी सीधे प्रकृति से ली जाती है।'),
        },
      ),
      step(
        'recycle',
        bi('Recycling one tonne of paper saves 17 trees. It also saves 70 percent of energy and water.', 'एक टन कागज के पुनर्चक्रण से 17 पेड़ बचते हैं। इससे 70 प्रतिशत ऊर्जा और पानी भी बचता है।'),
        d => {
          head(d, bi('Recycle paper', 'कागज का पुनर्चक्रण'), 'primary');
          box(d, [86, 110], 100, 40, bi('1 tonne paper', '1 टन कागज'), { at: 0.3, shade: true, size: 13 });
          arrow(d, [140, 110], [180, 110], { at: 0.9 });
          thing(d, 'tree', { at: [226, 130], size: 18, start: 1.4 });
          lbl(d, [226, 150], bi('17 trees saved', '17 पेड़ बचे'), { width: 90, size: 13, at: 1.8, role: 'primary' });
          lbl(d, [160, 188], bi('70% less energy and water', '70% कम ऊर्जा और पानी'), { width: 260, size: 14, at: 2.4 });
        },
        [],
      ),
    ],
  },
  {
    id: 'social-ch14-depend',
    section: S.book,
    title: bi('The sectors need each other', 'क्षेत्रकों की परस्पर निर्भरता'),
    steps: [
      step(
        'loop',
        bi('Primary goods go to secondary factories. Factory goods reach us through tertiary services. Each sector needs the others.', 'प्राथमिक वस्तुएँ द्वितीयक कारखानों में जाती हैं। कारखाने का माल तृतीयक सेवाओं से हम तक पहुँचता है। हर क्षेत्रक को दूसरों की जरूरत है।'),
        d => {
          head(d, bi('Depend on each other', 'एक-दूसरे पर निर्भर'));
          box(d, [160, 74], 110, 30, bi('1 Primary', '1 प्राथमिक'), { at: 0.3, role: 'primary', shade: true });
          box(d, [70, 160], 110, 30, bi('2 Secondary', '2 द्वितीयक'), { at: 1, role: 'accent', shade: true });
          box(d, [250, 160], 110, 30, bi('3 Tertiary', '3 तृतीयक'), { at: 1.7, shade: true });
          arrow(d, [136, 92], [88, 142], { at: 2.2, role: 'primary' });
          arrow(d, [128, 160], [192, 160], { at: 2.6, role: 'accent' });
          arrow(d, [232, 142], [184, 92], { at: 3 });
        },
        ['economic sectors'],
        {
          question: bi('If trucks stop carrying goods, what happens to the other sectors?', 'यदि ट्रक सामान ले जाना बंद कर दें, तो अन्य क्षेत्रकों का क्या होगा?'),
          options: [bi('They are affected too', 'वे भी प्रभावित होंगे'), bi('Nothing changes', 'कुछ नहीं बदलेगा')],
          answer: 0,
          why: bi('The three sectors depend on each other.', 'तीनों क्षेत्रक एक-दूसरे पर निर्भर हैं।'),
        },
      ),
    ],
  },
];

export const CHAPTER_14: Chapter = {
  subject: 'social',
  number: 14,
  topicId: 'class6.social.14',
  title: { en: 'Economic Activities Around Us', hi: 'हमारे आस-पास की आर्थिक गतिविधियाँ' },
  sections: [
    { id: S.intro, ref: '14', title: bi('Classifying economic activities', 'आर्थिक गतिविधियों का वर्गीकरण') },
    { id: S.primary, ref: '14', title: bi('Primary activities', 'प्राथमिक गतिविधियाँ') },
    { id: S.secondary, ref: '14', title: bi('Secondary activities', 'द्वितीयक गतिविधियाँ') },
    { id: S.tertiary, ref: '14', title: bi('Tertiary activities', 'तृतीयक गतिविधियाँ') },
    { id: S.together, ref: '14', title: bi('The sectors depend on each other', 'क्षेत्रकों में परस्पर निर्भरता') },
    { id: S.book, ref: '14', title: bi('How a textbook is made', 'पाठ्यपुस्तक कैसे बनती है') },
  ],
  lessons,
};
