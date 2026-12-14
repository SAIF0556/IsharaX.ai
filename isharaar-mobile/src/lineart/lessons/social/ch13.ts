/**
 * Class 6 Social Science, chapter 13: The Value of Work (कार्य का महत्व). Book: Class_6_Books/SST/fhes113.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch13-`. Test: __tests__/lineart/social/chapter13.test.ts.
 *
 * The book's own money example (the carpenter's chair, 600 and 1000 rupees) is kept in `CHAIR` so the
 * chapter test can check the value added against the book (1000 - 600 = 400).
 */
import { ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, box, coin, cross, lbl, tick } from '@/lineart/gen/social/ch13-14-econ';
import type { Draw } from '@/lineart/draw';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** The carpenter's chair (page 190): wood bought for 600 rupees, chair sold for 1000 rupees. */
export const CHAIR = { wood: 600, price: 1000, added: 1000 - 600 };

const S = {
  people: 'people-work',
  econ: 'economic',
  non: 'non-economic',
  pay: 'payment',
  value: 'value',
  service: 'service',
  community: 'community',
};

/** A name under a figure: a bold-ish first line and an optional second line. */
function name(d: Draw, x: number, y: number, a: Bi, b?: Bi, at = 0.3): void {
  lbl(d, [x, y], a, { width: 92, size: 14, at });
  if (b) {
    lbl(d, [x, y + 17], b, { width: 92, size: 12, role: 'primary', at });
  }
}

/** A heading at the top of a picture. */
function head(d: Draw, text: Bi, role: 'primary' | 'accent' | 'ink' = 'ink'): void {
  lbl(d, [160, 36], text, { width: 260, size: 17, role, at: 0 });
}

const lessons: Lesson[] = [
  {
    id: 'social-ch13-people-work',
    section: S.people,
    title: bi('Many kinds of work', 'तरह-तरह के कार्य'),
    steps: [
      step(
        'jobs',
        bi('Anu and Kabir see how many kinds of work people do. Geeta mausi is a pilot. Rohan is a software engineer.', 'अनु और कबीर देखते हैं कि लोग कितने प्रकार के कार्य करते हैं। गीता मौसी पायलट हैं। रोहन सॉफ्टवेयर इंजीनियर हैं।'),
        d => {
          head(d, bi('Work people do', 'लोगों के कार्य'));
          ground(d, 150);
          person(d, { at: [60, 150], pose: 'stand', look: 'woman', height: 80, start: 0.3 });
          name(d, 60, 168, bi('Geeta mausi', 'गीता मौसी'), bi('pilot', 'पायलट'));
          person(d, { at: [160, 150], pose: 'stand', look: 'adult', height: 80, start: 1 });
          name(d, 160, 168, bi('Rohan', 'रोहन'), bi('software engineer', 'सॉफ्टवेयर इंजीनियर'), 1);
          thing(d, 'house', { at: [262, 150], size: 26, start: 1.7 });
          name(d, 262, 168, bi('Parents', 'माता-पिता'), bi('run a shop', 'दुकान चलाते हैं'), 1.7);
        },
        ['salary', 'service'],
      ),
      step(
        'unpaid',
        bi('Others work without pay. Kabir’s grandfather teaches children for free. Anu’s mother helps in the garden.', 'कुछ लोग बिना पैसे के काम करते हैं। कबीर के दादाजी बच्चों को मुफ़्त पढ़ाते हैं। अनु की माँ बगीचे में मदद करती हैं।'),
        d => {
          head(d, bi('Work without pay', 'बिना पैसे का कार्य'));
          ground(d, 150);
          person(d, { at: [70, 150], pose: 'say', look: 'adult', height: 80, start: 0.3 });
          person(d, { at: [118, 150], pose: 'stand', look: 'boy', height: 52, start: 0.6 });
          name(d, 94, 168, bi('Grandfather teaches', 'दादाजी पढ़ाते हैं'), bi('for free', 'मुफ़्त'));
          person(d, { at: [210, 150], pose: 'dig', look: 'woman', height: 80, start: 1.2 });
          thing(d, 'plant', { at: [262, 130], size: 20, start: 1.6 });
          name(d, 238, 168, bi('Mother in the garden', 'माँ बगीचे में'), undefined, 1.2);
        },
        [],
      ),
    ],
  },
  {
    id: 'social-ch13-economic',
    section: S.econ,
    title: bi('Economic activities', 'आर्थिक गतिविधियाँ'),
    steps: [
      step(
        'sell',
        bi('A trader sells a school bag in the market and gets money. Money is part of this work.', 'व्यापारी बाजार में स्कूल बैग बेचता है और उसे पैसे मिलते हैं। इस कार्य में पैसा शामिल है।'),
        d => {
          head(d, bi('Selling for money', 'पैसे के लिए बेचना'));
          ground(d, 160);
          person(d, { at: [60, 160], pose: 'hold', look: 'adult', height: 80, start: 0.3 });
          thing(d, 'bag', { at: [120, 130], size: 18, start: 0.8 });
          person(d, { at: [260, 160], pose: 'stand', look: 'boy', height: 80, start: 1.2, facing: 'left' });
          arrow(d, [140, 124], [225, 124], { at: 1.6 });
          coin(d, [190, 100], 12, { at: 2 });
          arrow(d, [225, 150], [140, 150], { at: 2.2, role: 'accent' });
          lbl(d, [180, 182], bi('bag for money', 'बैग के बदले पैसे'), { width: 200, at: 2.4 });
        },
        ['trader', 'trade'],
      ),
      step(
        'five',
        bi('A farmer sells crops. A lawyer takes a fee. A truck driver carries goods. A factory worker makes cars. All earn money.', 'किसान उपज बेचता है। वकील शुल्क लेता है। ट्रक चालक सामान ले जाता है। श्रमिक कारखाने में कार बनाता है।'),
        d => {
          head(d, bi('Earning money', 'पैसा कमाना'));
          const items: Array<[Bi, Bi]> = [
            [bi('Trader', 'व्यापारी'), bi('sells bags', 'बैग बेचता है')],
            [bi('Farmer', 'किसान'), bi('sells crops', 'उपज बेचता है')],
            [bi('Lawyer', 'वकील'), bi('takes a fee', 'शुल्क लेता है')],
            [bi('Truck driver', 'ट्रक चालक'), bi('carries goods', 'सामान ले जाता है')],
            [bi('Factory worker', 'श्रमिक'), bi('makes cars', 'कार बनाता है')],
          ];
          items.forEach(([a, b], i) => {
            const y = 66 + i * 28;
            const at = 0.3 + i * 0.5;
            box(d, [92, y], 128, 22, a, { at, shade: true });
            arrow(d, [160, y], [190, y], { at: at + 0.2, head: 6 });
            lbl(d, [244, y], b, { width: 100, size: 13, at: at + 0.3 });
          });
        },
        ['trade', 'income'],
        {
          question: bi('A farmer sells crops in the market. What kind of activity is it?', 'किसान बाजार में उपज बेचता है। यह कैसी गतिविधि है?'),
          options: [bi('Economic', 'आर्थिक'), bi('Non-economic', 'गैर-आर्थिक')],
          answer: 0,
          why: bi('Money is part of it.', 'इसमें पैसा शामिल है।'),
        },
      ),
      step(
        'meaning',
        bi('Economic activities are done to earn money, or they have a money value. Money value is the price of a thing.', 'आर्थिक गतिविधियाँ पैसा कमाने के लिए होती हैं, या उनका मौद्रिक मूल्य होता है। मौद्रिक मूल्य वस्तु का मूल्य है।'),
        d => {
          head(d, bi('Economic activity', 'आर्थिक गतिविधि'), 'primary');
          box(d, [160, 100], 150, 40, bi('Work', 'कार्य'), { at: 0.3 });
          arrow(d, [160, 122], [160, 152], { at: 0.9 });
          coin(d, [160, 168], 14, { at: 1.4 });
          lbl(d, [160, 196], bi('money value', 'मौद्रिक मूल्य'), { width: 160, at: 1.8, role: 'primary' });
        },
        ['economic activities', 'मौद्रिक मूल्य'],
      ),
    ],
  },
  {
    id: 'social-ch13-market',
    section: S.econ,
    title: bi('The market', 'बाजार'),
    steps: [
      step(
        'bazaar',
        bi('A market is a place where people buy and sell goods and services. Most of the time they pay with money.', 'बाजार वह स्थान है जहाँ लोग वस्तुओं और सेवाओं का लेन-देन करते हैं। अधिकतर इसमें पैसे दिए जाते हैं।'),
        d => {
          head(d, bi('Market', 'बाजार'));
          ground(d, 170);
          thing(d, 'basket', { at: [70, 150], size: 20, start: 0.3 });
          person(d, { at: [115, 170], pose: 'stand', look: 'woman', height: 80, start: 0.5 });
          lbl(d, [92, 186], bi('Seller', 'विक्रेता'), { width: 70, at: 0.8 });
          person(d, { at: [235, 170], pose: 'stand', look: 'girl', height: 76, facing: 'left', start: 1.2 });
          lbl(d, [235, 186], bi('Buyer', 'ग्राहक'), { width: 70, at: 1.4 });
          arrow(d, [150, 110], [208, 110], { at: 1.8, role: 'accent' });
          coin(d, [180, 90], 11, { at: 2.1 });
        },
        ['market', 'shop'],
      ),
      step(
        'barter',
        bi('People can also swap goods for other goods. But in markets, most swaps are for money.', 'लोग वस्तु के बदले वस्तु भी ले सकते हैं। पर बाजारों में अधिकतर लेन-देन पैसे से होता है।'),
        d => {
          head(d, bi('Swap or pay', 'अदला-बदली या भुगतान'));
          thing(d, 'apple', { at: [70, 110], size: 18, start: 0.3 });
          thing(d, 'bag', { at: [250, 110], size: 16, start: 0.6 });
          arrow(d, [100, 100], [220, 100], { at: 1 });
          arrow(d, [220, 124], [100, 124], { at: 1.4, role: 'accent' });
          lbl(d, [160, 160], bi('goods for goods', 'वस्तु के बदले वस्तु'), { width: 220, at: 2 });
          coin(d, [160, 190], 11, { at: 2.4 });
          lbl(d, [214, 190], bi('mostly money', 'अधिकतर पैसे'), { width: 100, size: 13, at: 2.6, role: 'primary' });
        },
        ['barter'],
        {
          question: bi('In most markets, what do people pay with?', 'अधिकतर बाजारों में लोग किससे भुगतान करते हैं?'),
          options: [bi('Money', 'पैसे'), bi('Songs', 'गीत'), bi('Smiles', 'मुस्कान')],
          answer: 0,
          why: bi('Goods are mostly sold for money.', 'वस्तुएँ अधिकतर पैसे के बदले बिकती हैं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-non-economic',
    section: S.non,
    title: bi('Non-economic activities', 'गैर-आर्थिक गतिविधियाँ'),
    steps: [
      step(
        'family',
        bi('Parents cook food for the family. A mother helps her child with school work. Nobody pays them.', 'अभिभावक परिवार के लिए भोजन बनाते हैं। माँ बच्चे को विद्यालय के कार्य में मदद करती हैं। उन्हें कोई पैसे नहीं देता।'),
        d => {
          head(d, bi('Care at home', 'घर में देखभाल'));
          ground(d, 160);
          person(d, { at: [64, 160], pose: 'hold', look: 'adult', height: 80, start: 0.3 });
          thing(d, 'bowl', { at: [112, 134], size: 14, start: 0.8 });
          lbl(d, [88, 182], bi('Cooking', 'भोजन बनाना'), { width: 90, at: 1 });
          person(d, { at: [210, 160], pose: 'point', look: 'woman', height: 80, start: 1.3 });
          person(d, { at: [262, 160], pose: 'sit', look: 'boy', height: 56, facing: 'left', start: 1.6 });
          thing(d, 'book', { at: [236, 140], size: 12, start: 1.9 });
          lbl(d, [236, 182], bi('Helping with homework', 'पढ़ाई में मदद'), { width: 100, at: 2 });
        },
        ['family'],
      ),
      step(
        'feelings',
        bi('These tasks bring no income. People do them with love, thanks, service and respect.', 'इन कार्यों से कोई आय नहीं होती। लोग इन्हें स्नेह, कृतज्ञता, सेवा और आदर से करते हैं।'),
        d => {
          head(d, bi('Not for money', 'पैसे के लिए नहीं'), 'primary');
          d.circle([160, 108], 22, { role: 'accent', stroke: 2.5, at: 0.3 });
          cross(d, [160, 108], 8, { at: 0.6 });
          lbl(d, [160, 142], bi('no income', 'आय नहीं'), { width: 120, at: 0.9 });
          const f: Bi[] = [bi('love', 'स्नेह'), bi('thanks', 'कृतज्ञता'), bi('service', 'सेवा'), bi('respect', 'आदर')];
          f.forEach((t, i) => box(d, [58 + i * 68, 182], 64, 24, t, { at: 1.4 + i * 0.4, role: 'primary', shade: true, size: 13 }));
        },
        ['गैर-आर्थिक गतिविधियाँ', 'service'],
      ),
      step(
        'more',
        bi('Young people serve their grandparents. A family helps to renew its home. These are non-economic too.', 'युवा दादा-दादी की सेवा करते हैं। परिवार के सदस्य घर के नवीनीकरण में सहायता करते हैं। ये भी गैर-आर्थिक हैं।'),
        d => {
          head(d, bi('More examples', 'और उदाहरण'));
          ground(d, 160);
          person(d, { at: [70, 160], pose: 'hold', look: 'girl', height: 80, start: 0.3 });
          person(d, { at: [124, 160], pose: 'sit', look: 'woman', height: 66, facing: 'left', start: 0.6 });
          lbl(d, [96, 182], bi('Caring for grandmother', 'दादी की सेवा'), { width: 110, at: 0.9 });
          thing(d, 'house', { at: [235, 160], size: 28, start: 1.3 });
          person(d, { at: [282, 160], pose: 'hold', look: 'adult', height: 70, facing: 'left', start: 1.6 });
          lbl(d, [250, 182], bi('Helping at home', 'घर में मदद'), { width: 100, at: 1.9 });
        },
        ['family'],
        {
          question: bi('A mother cooks for her family. What is it?', 'माँ परिवार के लिए खाना बनाती हैं। यह क्या है?'),
          options: [bi('Non-economic activity', 'गैर-आर्थिक गतिविधि'), bi('Economic activity', 'आर्थिक गतिविधि')],
          answer: 0,
          why: bi('She does it with love, not for pay.', 'वे इसे स्नेह से करती हैं, पैसे के लिए नहीं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-rohan',
    section: S.non,
    title: bi('Rohan’s two kinds of work', 'रोहन के दो कार्य'),
    steps: [
      step(
        'salary',
        bi('Rohan works in a software company on weekdays. He gets a salary. This is an economic activity.', 'रोहन सप्ताह के दिनों में सॉफ्टवेयर कंपनी में काम करते हैं। उन्हें वेतन मिलता है। यह आर्थिक गतिविधि है।'),
        d => {
          head(d, bi('Weekdays', 'सप्ताह के दिन'));
          ground(d, 160);
          person(d, { at: [80, 160], pose: 'sit', look: 'adult', height: 80, start: 0.3 });
          thing(d, 'table', { at: [130, 150], size: 22, start: 0.6 });
          arrow(d, [180, 120], [226, 120], { at: 1.2 });
          coin(d, [252, 120], 14, { at: 1.7 });
          lbl(d, [252, 150], bi('salary', 'वेतन'), { width: 80, at: 2 });
          box(d, [160, 192], 190, 24, bi('Economic', 'आर्थिक'), { at: 2.4, role: 'primary', shade: true });
        },
        ['salary', 'वेतन'],
      ),
      step(
        'weekend',
        bi('At the weekend he teaches computer skills in a college. He takes no pay. This is non-economic.', 'सप्ताह के अंत में वे कॉलेज में कंप्यूटर कौशल सिखाते हैं। वे पैसे नहीं लेते। यह गैर-आर्थिक है।'),
        d => {
          head(d, bi('Weekend', 'सप्ताह का अंत'));
          ground(d, 160);
          person(d, { at: [80, 160], pose: 'say', look: 'adult', height: 80, start: 0.3 });
          person(d, { at: [180, 160], pose: 'sit', look: 'girl', height: 52, facing: 'left', start: 0.7 });
          person(d, { at: [230, 160], pose: 'sit', look: 'boy', height: 52, facing: 'left', start: 0.9 });
          d.circle([250, 74], 12, { role: 'accent', stroke: 2.5, at: 1.4 });
          cross(d, [250, 74], 5, { at: 1.6 });
          lbl(d, [250, 98], bi('no pay', 'कोई पैसा नहीं'), { width: 80, size: 12, at: 1.8 });
          box(d, [160, 192], 190, 24, bi('Non-economic', 'गैर-आर्थिक'), { at: 2.4, role: 'accent', shade: true });
        },
        ['गैर-आर्थिक गतिविधियाँ'],
        {
          question: bi('Kabir’s grandfather teaches children for free. What is it?', 'कबीर के दादाजी बच्चों को मुफ़्त पढ़ाते हैं। यह क्या है?'),
          options: [bi('Non-economic', 'गैर-आर्थिक'), bi('Economic', 'आर्थिक'), bi('A market', 'बाजार')],
          answer: 0,
          why: bi('He gets no pay for it.', 'इसके लिए उन्हें पैसे नहीं मिलते।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-pay',
    section: S.pay,
    title: bi('How people are paid', 'भुगतान के तरीके'),
    steps: [
      step(
        'salary-fee',
        bi('A salary is a fixed payment every month from an employer. A fee is a payment for advice or a service.', 'वेतन नियोक्ता से हर महीने मिलने वाला तय भुगतान है। शुल्क किसी परामर्श या सेवा के लिए किया गया भुगतान है।'),
        d => {
          head(d, bi('Salary and fee', 'वेतन और शुल्क'));
          box(d, [86, 90], 120, 36, bi('Salary', 'वेतन'), { at: 0.3, role: 'primary', shade: true, size: 16 });
          lbl(d, [86, 125], bi('same every month', 'हर महीने तय'), { width: 120, size: 13, at: 0.8 });
          box(d, [234, 90], 120, 36, bi('Fee', 'शुल्क'), { at: 1.2, role: 'accent', shade: true, size: 16 });
          lbl(d, [234, 125], bi('for advice or service', 'सेवा के लिए'), { width: 120, size: 13, at: 1.7 });
          coin(d, [86, 168], 13, { at: 2.2 });
          coin(d, [234, 168], 13, { at: 2.5 });
          lbl(d, [86, 194], bi('employer pays', 'नियोक्ता देता है'), { width: 120, size: 12, at: 2.7 });
          lbl(d, [234, 194], bi('doctor, lawyer', 'चिकित्सक, वकील'), { width: 120, size: 12, at: 2.9 });
        },
        ['salary', 'वेतन', 'शुल्क'],
      ),
      step(
        'wage',
        bi('A wage is pay for a set period of time, such as a day. A worker gets a wage from an employer.', 'मजदूरी एक तय समय का भुगतान है, जैसे एक दिन। श्रमिक को नियोक्ता से मजदूरी मिलती है।'),
        d => {
          head(d, bi('Wage', 'मजदूरी'));
          ground(d, 160);
          person(d, { at: [80, 160], pose: 'dig', look: 'adult', height: 80, start: 0.3 });
          lbl(d, [80, 182], bi('Worker', 'श्रमिक'), { width: 80, at: 0.6 });
          box(d, [200, 96], 100, 34, bi('1 day', '1 दिन'), { at: 1.1 });
          arrow(d, [200, 114], [200, 134], { at: 1.5, head: 6 });
          coin(d, [200, 152], 13, { at: 1.9 });
          lbl(d, [200, 178], bi('daily wage', 'दैनिक मजदूरी'), { width: 100, size: 13, at: 2.1, role: 'primary' });
        },
        ['wages'],
      ),
      step(
        'kind',
        bi('Payment can be goods too. Sahil gets some money and some mangoes for his work. This is payment in kind.', 'भुगतान वस्तु में भी हो सकता है। साहिल को कार्य के लिए कुछ पैसे और कुछ आम मिलते हैं। यह वस्तु के रूप में भुगतान है।'),
        d => {
          head(d, bi('Payment in kind', 'वस्तु के रूप में भुगतान'));
          ground(d, 150);
          person(d, { at: [64, 150], pose: 'push', look: 'adult', height: 80, start: 0.3 });
          lbl(d, [64, 170], bi('Sahil', 'साहिल'), { width: 70, at: 0.6 });
          arrow(d, [110, 100], [160, 100], { at: 1 });
          coin(d, [200, 90], 12, { at: 1.4 });
          lbl(d, [200, 114], bi('some money', 'कुछ पैसे'), { width: 80, size: 12, at: 1.6 });
          thing(d, 'basket', { at: [260, 90], size: 18, start: 2 });
          lbl(d, [260, 118], bi('mangoes', 'आम'), { width: 70, size: 12, at: 2.2 });
          box(d, [200, 180], 200, 24, bi('money + goods', 'पैसे + वस्तु'), { at: 2.6, shade: true });
        },
        ['wages', 'barter'],
        {
          question: bi('Sahil gets mangoes for his work. What is this payment called?', 'साहिल को काम के बदले आम मिलते हैं। इस भुगतान को क्या कहते हैं?'),
          options: [bi('Payment in kind', 'वस्तु के रूप में भुगतान'), bi('Salary', 'वेतन'), bi('Fee', 'शुल्क')],
          answer: 0,
          why: bi('The pay is in goods, not money.', 'यह भुगतान वस्तु में है, पैसे में नहीं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-who-gets',
    section: S.pay,
    title: bi('Kavya’s family at work', 'काव्या के परिवार का कार्य'),
    steps: [
      step(
        'uncle',
        bi('Kavya’s uncle drives a bulldozer for a building company. He gets a salary every month.', 'काव्या के चाचा निर्माण कंपनी में बुलडोजर चलाते हैं। उन्हें हर महीने वेतन मिलता है।'),
        d => {
          head(d, bi('Uncle: technician', 'चाचा: तकनीशियन'));
          ground(d, 160);
          person(d, { at: [80, 160], pose: 'sit', look: 'adult', height: 80, start: 0.3 });
          d.rect([100, 130], [190, 160], { stroke: 2.5, at: 0.8 });
          d.circle([115, 164], 8, { stroke: 2, at: 1.1 });
          d.circle([175, 164], 8, { stroke: 2, at: 1.2 });
          d.line([190, 130], [214, 112], { stroke: 3, at: 1.4 });
          arrow(d, [226, 90], [256, 90], { at: 1.8, head: 6 });
          coin(d, [272, 90], 11, { at: 2 });
          lbl(d, [262, 118], bi('monthly salary', 'मासिक वेतन'), { width: 90, size: 12, at: 2.2 });
        },
        ['बुलडोजर', 'salary'],
      ),
      step(
        'aunt',
        bi('Kavya’s aunt works in the post office. She gets a monthly salary. Her evening online classes bring a weekly fee.', 'काव्या की चाची डाकघर में काम करती हैं। उन्हें मासिक वेतन मिलता है। शाम की ऑनलाइन कक्षाओं का साप्ताहिक शुल्क मिलता है।'),
        d => {
          head(d, bi('Aunt: two kinds of pay', 'चाची: दो तरह का भुगतान'));
          box(d, [86, 96], 124, 44, bi('Post office', 'डाकघर'), { at: 0.3, shade: true });
          arrow(d, [86, 122], [86, 150], { at: 0.9 });
          lbl(d, [86, 170], bi('monthly salary', 'मासिक वेतन'), { width: 120, at: 1.2, role: 'primary' });
          box(d, [234, 96], 124, 44, bi('Online classes', 'ऑनलाइन कक्षाएँ'), { at: 1.6, shade: true });
          arrow(d, [234, 122], [234, 150], { at: 2.1 });
          lbl(d, [234, 170], bi('weekly fee', 'साप्ताहिक शुल्क'), { width: 120, at: 2.4, role: 'accent' });
        },
        ['salary', 'शुल्क'],
        {
          question: bi('Which pay does the aunt get for her online classes?', 'चाची को ऑनलाइन कक्षाओं के लिए कौन-सा भुगतान मिलता है?'),
          options: [bi('Weekly fee', 'साप्ताहिक शुल्क'), bi('Daily wage', 'दैनिक मजदूरी'), bi('Mangoes', 'आम')],
          answer: 0,
          why: bi('She charges a fee each week.', 'वे हर सप्ताह शुल्क लेती हैं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-value',
    section: S.value,
    title: bi('Adding value', 'मूल्य संवर्धन'),
    steps: [
      step(
        'buy',
        bi(`Rajesh is a carpenter. He buys wood for ₹${CHAIR.wood} from the market.`, `राजेश बढ़ई हैं। वे बाजार से ₹${CHAIR.wood} की लकड़ी खरीदते हैं।`),
        d => {
          head(d, bi('Step 1: buy wood', 'चरण 1: लकड़ी खरीदना'));
          ground(d, 160);
          person(d, { at: [80, 160], pose: 'hold', look: 'adult', height: 80, start: 0.3 });
          d.rect([120, 138], [190, 148], { stroke: 2.5, at: 0.8 });
          d.rect([124, 148], [194, 158], { stroke: 2.5, at: 1 });
          coin(d, [250, 110], 13, { at: 1.4 });
          lbl(d, [250, 140], bi(`₹${CHAIR.wood}`, `₹${CHAIR.wood}`), { width: 70, size: 16, at: 1.7, role: 'accent' });
        },
        ['furniture', 'फर्नीचर'],
      ),
      step(
        'make',
        bi('He uses tools and his skill to make a chair from the wood.', 'वे औज़ारों और अपने कौशल से लकड़ी की कुर्सी बनाते हैं।'),
        d => {
          head(d, bi('Step 2: make a chair', 'चरण 2: कुर्सी बनाना'));
          ground(d, 160);
          person(d, { at: [80, 160], pose: 'bend', look: 'adult', height: 80, start: 0.3 });
          d.rect([120, 148], [170, 158], { stroke: 2.5, at: 0.8, dash: true });
          arrow(d, [180, 120], [214, 120], { at: 1.4 });
          // a chair
          d.path([[236, 70], [236, 150]], { stroke: 3, at: 1.8 });
          d.path([[236, 112], [276, 112], [276, 152]], { stroke: 3, at: 2 });
          d.path([[236, 112], [236, 152]], { stroke: 3, at: 2.2 });
          lbl(d, [248, 178], bi('chair', 'कुर्सी'), { width: 70, at: 2.4 });
        },
        ['furniture', 'फर्नीचर'],
      ),
      step(
        'sell',
        bi(`He sells the chair for ₹${CHAIR.price}. The wood cost ₹${CHAIR.wood}. So ₹${CHAIR.added} is for his skill, time and effort.`, `वे कुर्सी ₹${CHAIR.price} में बेचते हैं। लकड़ी ₹${CHAIR.wood} की थी। शेष ₹${CHAIR.added} उनके कौशल, समय और प्रयास का मूल्य है।`),
        d => {
          head(d, bi('Step 3: sell the chair', 'चरण 3: कुर्सी बेचना'));
          box(d, [70, 90], 84, 34, bi(`₹${CHAIR.price}`, `₹${CHAIR.price}`), { at: 0.3, shade: true, size: 17 });
          lbl(d, [70, 116], bi('sold', 'बिक्री'), { width: 80, size: 12, at: 0.5 });
          lbl(d, [118, 90], '−', { size: 22, width: 20, at: 0.8 });
          box(d, [166, 90], 84, 34, bi(`₹${CHAIR.wood}`, `₹${CHAIR.wood}`), { at: 1.1, size: 17 });
          lbl(d, [166, 116], bi('wood', 'लकड़ी'), { width: 80, size: 12, at: 1.3 });
          lbl(d, [214, 90], '=', { size: 22, width: 20, at: 1.6 });
          box(d, [260, 90], 80, 34, bi(`₹${CHAIR.added}`, `₹${CHAIR.added}`), { at: 1.9, role: 'primary', shade: true, size: 17 });
          lbl(d, [260, 116], bi('added', 'जुड़ा'), { width: 80, size: 12, at: 2.1, role: 'primary' });
          lbl(d, [160, 160], bi('skill + time + effort', 'कौशल + समय + प्रयास'), { width: 250, size: 15, at: 2.6 });
          lbl(d, [160, 188], bi('value addition', 'मूल्य संवर्धन'), { width: 200, size: 16, at: 3, role: 'primary' });
        },
        ['profit', 'मौद्रिक मूल्य'],
        {
          question: bi(`The chair sells for ₹${CHAIR.price}. The wood cost ₹${CHAIR.wood}. How much value did Rajesh add?`, `कुर्सी ₹${CHAIR.price} में बिकी। लकड़ी ₹${CHAIR.wood} की थी। राजेश ने कितना मूल्य जोड़ा?`),
          options: [bi(`₹${CHAIR.added}`, `₹${CHAIR.added}`), bi(`₹${CHAIR.wood}`, `₹${CHAIR.wood}`), bi(`₹${CHAIR.price + CHAIR.wood}`, `₹${CHAIR.price + CHAIR.wood}`)],
          answer: 0,
          why: bi(`${CHAIR.price} − ${CHAIR.wood} = ${CHAIR.added}.`, `${CHAIR.price} − ${CHAIR.wood} = ${CHAIR.added}।`),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-seva',
    section: S.service,
    title: bi('Service (seva)', 'सेवा'),
    steps: [
      step(
        'langar',
        bi('In a gurudwara, the langar gives free food to every visitor. Nobody pays.', 'गुरुद्वारे में लंगर में आने वाले सभी श्रद्धालुओं को निःशुल्क भोजन दिया जाता है।'),
        d => {
          head(d, bi('Langar', 'लंगर'));
          ground(d, 160);
          person(d, { at: [70, 160], pose: 'hold', look: 'adult', height: 80, start: 0.3 });
          thing(d, 'bowl', { at: [118, 132], size: 14, start: 0.8 });
          arrow(d, [140, 130], [190, 130], { at: 1.2 });
          person(d, { at: [226, 160], pose: 'sit', look: 'girl', height: 60, facing: 'left', start: 1.6 });
          person(d, { at: [270, 160], pose: 'sit', look: 'boy', height: 60, facing: 'left', start: 1.8 });
          lbl(d, [160, 188], bi('free food for all', 'सबके लिए मुफ़्त भोजन'), { width: 220, at: 2.2 });
        },
        ['लंगर', 'service'],
      ),
      step(
        'prasad',
        bi('In a temple, people share prasad with all the devotees. Seva brings thanks and peace of mind.', 'मंदिर में भक्तों को प्रसाद बाँटा जाता है। सेवा से संतुष्टि और कृतज्ञता मिलती है।'),
        d => {
          head(d, bi('Giving without pay', 'बिना पैसे का दान'), 'primary');
          ground(d, 160);
          thing(d, 'diya', { at: [60, 140], size: 16, start: 0.3 });
          person(d, { at: [120, 160], pose: 'hold', look: 'woman', height: 80, start: 0.6 });
          thing(d, 'bowl', { at: [166, 134], size: 14, start: 1 });
          person(d, { at: [240, 160], pose: 'stand', look: 'boy', height: 70, facing: 'left', start: 1.4 });
          lbl(d, [160, 188], bi('seva: selfless service', 'सेवा: निःस्वार्थ भाव'), { width: 240, at: 2 });
        },
        ['service', 'सेवाएं'],
        {
          question: bi('Why is the langar a non-economic activity?', 'लंगर गैर-आर्थिक गतिविधि क्यों है?'),
          options: [bi('Food is free; it is seva', 'भोजन मुफ़्त है; यह सेवा है'), bi('Visitors pay a fee', 'आने वाले शुल्क देते हैं'), bi('It earns a salary', 'इससे वेतन मिलता है')],
          answer: 0,
          why: bi('No money is paid; it is selfless service.', 'कोई पैसा नहीं दिया जाता; यह निःस्वार्थ सेवा है।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-together',
    section: S.community,
    title: bi('Working together', 'सामुदायिक सहभागिता'),
    steps: [
      step(
        'clean',
        bi('Swachh Bharat Abhiyan is about all citizens working together. People keep streets, parks and public places clean.', 'स्वच्छ भारत अभियान में सभी नागरिक मिलकर काम करते हैं। लोग गलियों, पार्कों और सार्वजनिक स्थानों को साफ रखते हैं।'),
        d => {
          head(d, bi('Swachh Bharat Abhiyan', 'स्वच्छ भारत अभियान'));
          ground(d, 160);
          person(d, { at: [64, 160], pose: 'bend', look: 'girl', height: 76, start: 0.3 });
          person(d, { at: [124, 160], pose: 'bend', look: 'boy', height: 70, start: 0.6 });
          person(d, { at: [188, 160], pose: 'hold', look: 'woman', height: 80, start: 0.9 });
          thing(d, 'bucket', { at: [250, 142], size: 16, start: 1.3 });
          lbl(d, [160, 188], bi('everyone helps, nobody is paid', 'सब मिलकर करते हैं'), { width: 260, at: 1.8 });
        },
        ['community'],
      ),
      step(
        'trees',
        bi('Van Mahotsav brings people together to plant trees. It teaches us to care for forests.', 'वन महोत्सव में लोग मिलकर पेड़ लगाते हैं। यह हमें वनों की देखभाल करना सिखाता है।'),
        d => {
          head(d, bi('Van Mahotsav', 'वन महोत्सव'));
          ground(d, 160);
          person(d, { at: [64, 160], pose: 'dig', look: 'adult', height: 80, start: 0.3 });
          thing(d, 'plant', { at: [116, 144], size: 14, start: 0.8 });
          person(d, { at: [180, 160], pose: 'dig', look: 'girl', height: 76, start: 1.1 });
          thing(d, 'tree', { at: [262, 160], size: 22, start: 1.6 });
          lbl(d, [160, 188], bi('plant trees together', 'मिलकर वृक्षारोपण'), { width: 240, at: 2.2 });
        },
        ['community'],
        {
          question: bi('Which one is community work done together?', 'इनमें से कौन-सा सामुदायिक कार्य है जो मिलकर किया जाता है?'),
          options: [bi('Van Mahotsav tree planting', 'वन महोत्सव में वृक्षारोपण'), bi('Selling a bag for money', 'पैसे के लिए बैग बेचना'), bi('Working for a salary', 'वेतन के लिए काम करना')],
          answer: 0,
          why: bi('People plant trees together for all.', 'लोग सबके लिए मिलकर पेड़ लगाते हैं।'),
        },
      ),
    ],
  },
  {
    id: 'social-ch13-compare',
    section: S.community,
    title: bi('Economic and non-economic', 'आर्थिक और गैर-आर्थिक'),
    steps: [
      step(
        'compare',
        bi('Economic activity has a money value. Non-economic activity has none, but it still matters for us and our society.', 'आर्थिक गतिविधि का मौद्रिक मूल्य होता है। गैर-आर्थिक का नहीं, पर यह हमारे और समाज के लिए महत्वपूर्ण है।'),
        d => {
          box(d, [86, 52], 128, 28, bi('Economic', 'आर्थिक'), { at: 0.2, role: 'primary', shade: true, size: 16 });
          box(d, [234, 52], 128, 28, bi('Non-economic', 'गैर-आर्थिक'), { at: 0.2, role: 'accent', shade: true, size: 16 });
          d.line([160, 76], [160, 196], { dash: true, role: 'grid', at: 0.5 });
          const L: Bi[] = [bi('trader', 'व्यापारी'), bi('farmer', 'किसान'), bi('pilot', 'पायलट')];
          const R: Bi[] = [bi('cooking for family', 'परिवार का भोजन'), bi('langar', 'लंगर'), bi('cleaning together', 'मिलकर सफ़ाई')];
          L.forEach((t, i) => {
            lbl(d, [86, 100 + i * 34], t, { width: 118, at: 0.8 + i * 0.4 });
            tick(d, [30, 100 + i * 34], 7, { at: 0.9 + i * 0.4 });
          });
          R.forEach((t, i) => {
            lbl(d, [234, 100 + i * 34], t, { width: 118, at: 1.2 + i * 0.4 });
          });
          lbl(d, [86, 205], bi('money value', 'मौद्रिक मूल्य'), { width: 120, size: 12, at: 2.6, role: 'primary' });
          lbl(d, [234, 205], bi('love, thanks, service', 'स्नेह, कृतज्ञता, सेवा'), { width: 130, size: 12, at: 2.8, role: 'accent' });
        },
        ['economic activities', 'गैर-आर्थिक गतिविधियाँ'],
        {
          question: bi('Which one is an economic activity?', 'इनमें से कौन-सी आर्थिक गतिविधि है?'),
          options: [bi('A pilot flying for a salary', 'वेतन के लिए विमान उड़ाना'), bi('Serving food at a langar', 'लंगर में भोजन परोसना'), bi('Helping grandmother', 'दादी की सेवा करना')],
          answer: 0,
          why: bi('The pilot earns a salary.', 'पायलट को वेतन मिलता है।'),
        },
      ),
    ],
  },
];

export const CHAPTER_13: Chapter = {
  subject: 'social',
  number: 13,
  topicId: 'class6.social.13',
  title: { en: 'The Value of Work', hi: 'कार्य का महत्व' },
  sections: [
    { id: S.people, ref: '13', title: bi('Work around us', 'हमारे आस-पास के कार्य') },
    { id: S.econ, ref: '13', title: bi('Economic activities', 'आर्थिक गतिविधियाँ') },
    { id: S.non, ref: '13', title: bi('Non-economic activities', 'गैर-आर्थिक गतिविधियाँ') },
    { id: S.pay, ref: '13', title: bi('Types of economic activity and pay', 'भुगतान के प्रकार') },
    { id: S.value, ref: '13', title: bi('Value addition', 'मूल्य संवर्धन') },
    { id: S.service, ref: '13', title: bi('Service', 'सेवा') },
    { id: S.community, ref: '13', title: bi('Working together', 'सामुदायिक सहभागिता') },
  ],
  lessons,
};
