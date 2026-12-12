/**
 * Class 6 Hindi, chapter 12: A Little India in the Indian Ocean (हिंद महासागर में छोटा-सा हिंदुस्तान).
 * Book: Class_6_Books/Hindi/fhml112.pdf. A travelogue by रामधारी सिंह 'दिनकर'.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch12-`. Test: __tests__/lineart/hindi/chapter12.test.ts.
 * The scenes are retold in our own words and drawn from scratch; the numbers come from the text.
 */
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cane, car, deer, factory, giraffe, kanwar, lion, lionLying, monkey, plane, temple } from '@/lineart/gen/hindi/ch12-art';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });
const chk = (q: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question: q, options, answer, why });

/** Numbers and facts printed in the chapter. */
export const FACTS = {
  author: 'रामधारी सिंह दिनकर',
  born: 1908,
  died: 1974,
  /** Departure: Delhi 15 July, Mumbai 16 July, Nairobi 17 July. */
  route: [
    { city: cap('Delhi', 'दिल्ली'), day: 15 },
    { city: cap('Mumbai', 'मुंबई'), day: 16 },
    { city: cap('Nairobi', 'नैरोबी'), day: 17 },
  ],
  lions: [7, 8],
  flight: { leave: 4, hours: 5, arriveAbout: 10 },
  latitudeSouth: 20,
  areaSqMiles: 720,
  maxMilesFromSea: 15,
  indianPercent: 67,
  hinduPercent: 53,
  streets: ['कलकत्ता', 'मद्रास', 'हैदराबाद', 'बम्बई'],
  mohalla: 'काशी',
};

/** Points of an ellipse centred on c, for drawing the round earth. */
const ellipse = (c: Pt, rx: number, ry: number, n = 28): Pt[] => {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push([c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)]);
  }
  return pts;
};

// ---------------------------------------------------------------------------------------------------
const route: Lesson = {
  id: 'hindi-ch12-route',
  section: 'trip',
  title: cap('The journey begins', 'यात्रा की शुरुआत'),
  steps: [
    step(
      'cities',
      cap('The writer started his journey from Delhi on 15 July. He left Mumbai on 16 July and Nairobi on 17 July.', 'लेखक 15 जुलाई को दिल्ली से चले। 16 जुलाई को मुंबई से और 17 जुलाई को नैरोबी से आगे बढ़े।'),
      d => {
        d.line([50, 120], [270, 120], { role: 'grid', at: 0 });
        FACTS.route.forEach((r, i) => {
          const x = 55 + i * 105;
          d.circle([x, 120], 8, { role: 'primary', at: 0.3 + i * 0.6 });
          d.text([x, 90], r.city, { size: 18, at: 0.4 + i * 0.6 });
          d.text([x, 160], cap(`${r.day} July`, `${r.day} जुलाई`), { size: 16, role: 'accent', at: 0.6 + i * 0.6 });
        });
      },
      ['journey'],
      chk(
        cap('From which city did the writer leave on 17 July?', 'लेखक 17 जुलाई को किस शहर से चले?'),
        [cap('Delhi', 'दिल्ली'), cap('Mumbai', 'मुंबई'), cap('Nairobi', 'नैरोबी')],
        2,
        cap('He left Nairobi on 17 July for Mauritius.', 'वे 17 जुलाई को नैरोबी से मॉरिशस के लिए चले।'),
      ),
    ),
    step(
      'stop',
      cap('He had one night and two days in Nairobi, the capital of Kenya in Africa. He wanted to meet African lions first.', 'नैरोबी (केन्या, अफ़्रीका) में उन्हें एक रात और दो दिन रुकना था। उन्होंने पहले अफ़्रीका के शेर देखने की सोची।'),
      d => {
        thing(d, 'sun', { at: [270, 45], size: 16 });
        glyph(d, lion, { at: [110, 130], size: 50, start: 0.4 });
        d.text([110, 205], cap('African lion', 'अफ़्रीका का शेर'), { size: 16, role: 'primary', at: 1 });
      },
      ['africa', 'lion'],
    ),
  ],
};

const park: Lesson = {
  id: 'hindi-ch12-park',
  section: 'trip',
  title: cap('The national park of Nairobi', 'नैरोबी का नेशनल पार्क'),
  steps: [
    step(
      'not-zoo',
      cap('A national park is not a zoo. It is a very big forest outside the city. It has much grass and few trees.', 'नेशनल पार्क चिड़ियाघर नहीं है। यह शहर के बाहर बहुत बड़ा जंगल है। इसमें घास अधिक और पेड़ कम हैं।'),
      d => {
        ground(d);
        d.rect([30, 110], [130, 196], { role: 'primary', at: 0 });
        d.text([80, 100], cap('Zoo', 'चिड़ियाघर'), { size: 16, at: 0.3 });
        for (let x = 150; x < 290; x += 12) {
          d.line([x, 196], [x + 3, 182], { role: 'primary', stroke: 2, at: 0.6 });
        }
        thing(d, 'tree', { at: [240, 196], size: 20, start: 0.8 });
        d.text([220, 100], cap('National park', 'नेशनल पार्क'), { size: 16, role: 'accent', at: 1 });
      },
      [],
      chk(
        cap('What is a national park?', 'नेशनल पार्क क्या है?'),
        [cap('A big forest outside the city', 'शहर के बाहर बड़ा जंगल'), cap('A cage for animals', 'जानवरों का पिंजरा')],
        0,
        cap('The writer says it is not a zoo but a big forest.', 'लेखक के अनुसार यह चिड़ियाघर नहीं, बड़ा जंगल है।'),
      ),
    ),
    step(
      'roads',
      cap('Good roads run through the forest. Tourists drive their cars on them all day.', 'जंगल में अच्छी सड़कें हैं। पर्यटकों की गाड़ियाँ उन पर दिन भर दौड़ती हैं।'),
      d => {
        ground(d);
        d.path([[30, 215], [290, 215]], { role: 'grid', stroke: 3, at: 0 });
        glyph(d, car, { at: [80, 175], size: 32, start: 0.3, move: { at: 0.6, dur: 1.5, translate: [150, 0] } });
        thing(d, 'tree', { at: [60, 150], size: 12, start: 0 });
        thing(d, 'tree', { at: [260, 150], size: 12, start: 0 });
        d.text([160, 40], cap('Tourists in cars', 'गाड़ियों में पर्यटक'), { size: 16, role: 'primary', at: 1 });
      },
      [],
    ),
    step(
      'monkeys',
      cap('On one road two cars stood with many monkeys on them. Tourists give them fruit or biscuits, so monkeys crowd around a stopped car.', 'एक सड़क पर दो मोटरें खड़ी थीं और उन पर बंदर चढ़े थे। पर्यटक फल या बिस्कुट देते हैं, इसलिए रुकी मोटर को बंदर घेर लेते हैं।'),
      d => {
        ground(d);
        glyph(d, car, { at: [160, 168], size: 62, start: 0 });
        glyph(d, monkey, { at: [115, 86], size: 22, start: 0.4 });
        glyph(d, monkey, { at: [165, 80], size: 22, start: 0.7 });
        glyph(d, monkey, { at: [215, 88], size: 22, start: 1 });
        thing(d, 'banana', { at: [270, 165], size: 14, start: 1.4 });
      },
      ['monkey'],
    ),
  ],
};

const lions: Lesson = {
  id: 'hindi-ch12-lions',
  section: 'trip',
  title: cap('The lions of the park', 'पार्क के सिंह'),
  steps: [
    step(
      'rest',
      cap('After a long search the writer found the lions resting. About 7 or 8 lions were lying down or asleep. 8 to 10 cars stood around them.', 'लंबी खोज के बाद लेखक को आराम करते सिंह मिले। सात-आठ सिंह लेटे या सोए थे। आठ-दस मोटरें उन्हें घेरे खड़ी थीं।'),
      d => {
        ground(d);
        [55, 125].forEach((x, i) => glyph(d, lionLying, { at: [x, 165], size: 24, start: i * 0.3 }));
        [200, 265].forEach((x, i) => glyph(d, lionLying, { at: [x, 165], size: 24, start: 0.9 + i * 0.3, facing: 'left' }));
        glyph(d, car, { at: [60, 90], size: 22, start: 1.6 });
        glyph(d, car, { at: [160, 90], size: 22, start: 1.8 });
        glyph(d, car, { at: [260, 90], size: 22, start: 2 });
        d.text([160, 215], cap('7 or 8 lions, 8 to 10 cars', 'सात-आठ सिंह, आठ-दस मोटरें'), { size: 16, role: 'primary', at: 2.2 });
      },
      ['lion'],
      chk(
        cap('What were most of the lions doing?', 'ज़्यादातर सिंह क्या कर रहे थे?'),
        [cap('Lying down or sleeping', 'लेटे या सोए थे'), cap('Running after cars', 'गाड़ियों के पीछे दौड़ रहे थे')],
        0,
        cap('The writer saw them resting.', 'लेखक ने उन्हें आराम करते देखा।'),
      ),
    ),
    step(
      'ignore',
      cap('The lions did not care who came to see them. They did not look at the people in the cars, as if people were too small to notice.', 'सिंहों को परवाह नहीं थी कि उन्हें देखने कौन आया है। उन्होंने कारों के लोगों की ओर देखा तक नहीं, जैसे लोग बहुत छोटे हों।'),
      d => {
        glyph(d, lion, { at: [200, 140], size: 55, start: 0 });
        glyph(d, car, { at: [70, 160], size: 40, start: 0.6 });
        d.path([[255, 100], [285, 70], [300, 70]], { role: 'accent', dash: true, at: 1.2 });
        d.text([230, 55], cap('does not look', 'देखता नहीं'), { size: 14, role: 'accent', at: 1.6 });
      },
      ['lion'],
    ),
    step(
      'yawn',
      cap('In half an hour one lion got up and yawned. Another stretched its body. But no lion looked at the visitors.', 'आधे घंटे में एक सिंह ने उठकर जम्हाई ली। दूसरे ने देह तानी। पर किसी ने आगंतुकों को नहीं देखा।'),
      d => {
        glyph(d, lion, { at: [90, 140], size: 45, start: 0 });
        d.circle([140, 105], 10, { role: 'accent', at: 0.8 });
        d.text([150, 70], cap('yawn', 'जम्हाई'), { size: 16, role: 'accent', at: 1 });
        glyph(d, lion, { at: [230, 140], size: 45, start: 1, move: { at: 1.5, dur: 1, translate: [15, 0] } });
        d.text([230, 70], cap('stretch', 'अँगड़ाई'), { size: 16, role: 'primary', at: 1.6 });
      },
      ['lion'],
    ),
  ],
};

const hunt: Lesson = {
  id: 'hindi-ch12-hunt',
  section: 'trip',
  title: cap('Deer and lions', 'हिरन और सिंह'),
  steps: [
    step(
      'herd',
      cap('About a mile away there was a herd of deer. A giraffe stood in the middle. Two young lions got up and went two ways.', 'लगभग एक मील दूर हिरनों का झुंड दिखा। बीच में एक जिराफ खड़ा था। दो जवान सिंह उठे और दो ओर चल दिए।'),
      d => {
        ground(d);
        [150, 195, 285].forEach((x, i) => glyph(d, deer, { at: [x, 165], size: 20, start: i * 0.2 }));
        glyph(d, giraffe, { at: [240, 145], size: 34, start: 0.6 });
        glyph(d, lion, { at: [45, 160], size: 28, start: 1, move: { at: 1.4, dur: 1, translate: [40, 0] } });
        d.text([230, 40], cap('herd of deer', 'हिरनों का झुंड'), { size: 16, role: 'primary', at: 1.2 });
      },
      ['deer', 'herd', 'lion'],
    ),
    step(
      'circle',
      cap('The deer saw the lions looking at them. Some ran away. The others stood still, close together in a circle.', 'हिरनों ने ताड़ लिया कि सिंह उन्हें देख रहे हैं। कुछ भाग निकले। बाकी एक गोल में पास-पास ठिठके खड़े रहे।'),
      d => {
        const c: Pt = [160, 120];
        d.circle(c, 52, { role: 'grid', dash: true, at: 0 });
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
          glyph(d, deer, { at: [c[0] + 45 * Math.cos(a), c[1] + 36 * Math.sin(a) + 8], size: 14, start: 0.2 + i * 0.15 });
        }
        glyph(d, deer, { at: [290, 110], size: 14, start: 1, move: { at: 1.2, dur: 1, translate: [-0, 0] } });
        glyph(d, deer, { at: [35, 60], size: 14, start: 1 });
        d.text([160, 205], cap('stand in a circle', 'गोल में खड़े'), { size: 16, role: 'primary', at: 1.6 });
      },
      ['deer'],
      chk(
        cap('Why did the deer stand together in a circle?', 'हिरन गोल में साथ-साथ क्यों खड़े थे?'),
        [cap('Danger can come from any side', 'खतरा किसी भी तरफ़ से आ सकता है'), cap('They were tired', 'वे थक गए थे'), cap('They wanted to sleep', 'वे सोना चाहते थे')],
        0,
        cap('Running could be unsafe, so they stayed together.', 'भागना भी सुरक्षित नहीं था, इसलिए वे साथ खड़े रहे।'),
      ),
    ),
    step(
      'sunset',
      cap('Lions hunt after sunset. They do not attack the whole herd. They go for the animal that falls behind the running herd.', 'सिंह सूर्यास्त के बाद शिकार करते हैं। वे पूरे झुंड का नहीं, भागते झुंड से पिछड़े जानवर का शिकार करते हैं।'),
      d => {
        thing(d, 'sun', { at: [60, 60], size: 18, start: 0, move: { at: 0.5, dur: 1.5, translate: [0, 75] } });
        d.line([20, 150], [300, 150], { role: 'grid', at: 0 });
        glyph(d, deer, { at: [200, 150], size: 18, start: 0.2, move: { at: 1, dur: 1.5, translate: [60, 0] } });
        glyph(d, deer, { at: [240, 150], size: 18, start: 0.2, move: { at: 1, dur: 1.5, translate: [60, 0] } });
        glyph(d, deer, { at: [90, 150], size: 18, start: 0.2, move: { at: 1, dur: 1.5, translate: [20, 0] } });
        d.text([90, 190], cap('left behind', 'पिछड़ गया'), { size: 16, role: 'accent', at: 2 });
        d.text([240, 190], cap('herd', 'झुंड'), { size: 16, role: 'primary', at: 2 });
      },
      ['lion'],
    ),
    step(
      'return',
      cap('The writer felt his blood pressure rising. So he decided to go home.', 'लेखक को लगा कि उनका रक्तचाप बढ़ रहा है। इसलिए उन्होंने लौटने का निश्चय किया।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'stand', look: 'adult', height: 115 });
        glyph(d, car, { at: [225, 160], size: 40, start: 0.6, facing: 'left' });
        d.text([110, 40], '!', { size: 28, role: 'accent', at: 1 });
        d.text([160, 218], cap('Time to go home', 'अब घर लौटना चाहिए'), { size: 16, role: 'primary', at: 1.2 });
      },
      [],
    ),
  ],
};

const flight: Lesson = {
  id: 'hindi-ch12-flight',
  section: 'mauritius',
  title: cap('The flight to Mauritius', 'मॉरिशस की उड़ान'),
  steps: [
    step(
      'fly',
      cap('From Nairobi to Mauritius they flew in a B.O.A.C. plane. It left at 4 in the evening and flew for 5 hours.', 'नैरोबी से मॉरिशस तक वे बी.ओ.ए.सी. के जहाज़ में उड़े। जहाज़ शाम 4 बजे उड़ा और 5 घंटे उड़ता रहा।'),
      d => {
        thing(d, 'cloud', { at: [70, 60], size: 22 });
        thing(d, 'cloud', { at: [250, 130], size: 22 });
        glyph(d, plane, { at: [70, 110], size: 40, start: 0.4, move: { at: 0.8, dur: 2.5, translate: [160, -20] } });
        d.text([60, 195], cap('Nairobi', 'नैरोबी'), { size: 16, at: 0.5 });
        d.text([250, 195], cap('Mauritius', 'मॉरिशस'), { size: 16, at: 0.8 });
        d.text([160, 215], cap(`left at ${FACTS.flight.leave} pm, ${FACTS.flight.hours} hours`, `शाम ${FACTS.flight.leave} बजे, ${FACTS.flight.hours} घंटे`), { size: 16, role: 'accent', at: 1.4 });
      },
      ['ship'],
    ),
    step(
      'welcome',
      cap('It was about 10 at night. It was dark and raining. Still many people stood there to welcome them. The writer felt: this is a little India.', 'रात के लगभग 10 बज रहे थे। अँधेरा था और पानी बरस रहा था। फिर भी बहुत लोग स्वागत में खड़े थे। लेखक को लगा कि यह छोटा भारत ही है।'),
      d => {
        thing(d, 'rain', { at: [160, 50], size: 40, start: 0 });
        ground(d);
        for (let i = 0; i < 4; i++) {
          front(d, { at: [80 + i * 55, 196], pose: i % 2 ? 'wave' : 'namaste', height: 95, start: 0.4 + i * 0.3 });
        }
      },
      ['night'],
    ),
  ],
};

const island: Lesson = {
  id: 'hindi-ch12-island',
  section: 'mauritius',
  title: cap('The island of Mauritius', 'मॉरिशस द्वीप'),
  steps: [
    step(
      'where',
      cap('Mauritius is an island in the Indian Ocean. It lies about 20 degrees south of the equator.', 'मॉरिशस हिंद महासागर का द्वीप है। यह भूमध्य रेखा से लगभग 20 डिग्री दक्षिण में है।'),
      d => {
        d.line([30, 70], [290, 70], { role: 'accent', stroke: 3, dash: true, at: 0 });
        d.text([160, 52], cap('Equator', 'भूमध्य रेखा'), { size: 16, role: 'accent', at: 0.3 });
        d.poly(ellipse([160, 150], 40, 22, 16), { role: 'primary', stroke: 3, at: 0.6 });
        d.text([160, 154], cap('Mauritius', 'मॉरिशस'), { size: 14, at: 1 });
        d.line([215, 70], [215, 150], { role: 'ink', stroke: 2, at: 1.2 });
        d.text([222, 115], cap(`${FACTS.latitudeSouth}° S`, `${FACTS.latitudeSouth}° दक्षिण`), { size: 14, anchor: 'start', at: 1.4 });
        d.text([160, 205], cap('Indian Ocean', 'हिंद महासागर'), { size: 16, at: 1.5 });
      },
      ['island', 'ocean', 'mauritius'],
    ),
    step(
      'size',
      cap('The whole island is about 720 square miles. No place in it is more than 15 miles from the sea. The writer calls it a pearl of the ocean.', 'पूरा द्वीप लगभग 720 वर्गमील का है। इसका कोई भाग समुद्र से 15 मील से ज़्यादा दूर नहीं। लेखक इसे हिंद महासागर का मोती कहते हैं।'),
      d => {
        d.poly(ellipse([160, 105], 70, 40, 18), { role: 'primary', stroke: 3, at: 0 });
        d.circle([160, 105], 20, { role: 'accent', dash: true, at: 0.6 });
        d.text([160, 110], `${FACTS.maxMilesFromSea}`, { size: 16, role: 'accent', at: 1 });
        d.line([182, 105], [230, 105], { role: 'accent', dash: true, at: 1 });
        d.text([160, 170], cap(`${FACTS.areaSqMiles} sq. miles`, `${FACTS.areaSqMiles} वर्गमील`), { size: 18, at: 1.4 });
        d.text([160, 200], cap('sea is near everywhere', 'समुद्र हर जगह पास है'), { size: 14, role: 'primary', at: 1.8 });
      },
      ['island', 'mile'],
      chk(
        cap('How far is any place in Mauritius from the sea?', 'मॉरिशस का कोई भी भाग समुद्र से कितना दूर है?'),
        [cap('Not more than 15 miles', '15 मील से ज़्यादा नहीं'), cap('100 miles', '100 मील')],
        0,
        cap('The book says no part is more than fifteen miles from the sea.', 'पुस्तक में कहा है कि कोई भाग समुद्र से पंद्रह मील से अधिक दूर नहीं।'),
      ),
    ),
  ],
};

const little: Lesson = {
  id: 'hindi-ch12-little-india',
  section: 'mauritius',
  title: cap('A little India', 'छोटा-सा हिंदुस्तान'),
  steps: [
    step(
      'people',
      cap(`Out of every 100 people in Mauritius, ${FACTS.indianPercent} are of Indian family. ${FACTS.hinduPercent} out of 100 are Hindu.`, `मॉरिशस में हर 100 लोगों में ${FACTS.indianPercent} भारतीय खानदान के हैं। 100 में ${FACTS.hinduPercent} हिंदू हैं।`),
      d => {
        for (let i = 0; i < 100; i++) {
          const x = 70 + (i % 20) * 9;
          const y = 50 + Math.floor(i / 20) * 14;
          d.circle([x, y], 3.5, { role: i < FACTS.indianPercent ? 'primary' : 'grid', stroke: i < FACTS.indianPercent ? 3 : 1, at: i * 0.01 });
        }
        d.text([160, 150], cap(`${FACTS.indianPercent} of 100 are Indian`, `100 में ${FACTS.indianPercent} भारतीय`), { size: 16, role: 'primary', at: 1.3 });
        d.text([160, 185], cap(`${FACTS.hinduPercent} of 100 are Hindu`, `100 में ${FACTS.hinduPercent} हिंदू`), { size: 16, role: 'accent', at: 1.6 });
      },
      ['people'],
      chk(
        cap('How many out of 100 people are of Indian family?', '100 में से कितने लोग भारतीय खानदान के हैं?'),
        [cap('67', '67'), cap('53', '53'), cap('20', '20')],
        0,
        cap('67 out of 100 are of Indian family.', '100 में से 67 भारतीय खानदान के हैं।'),
      ),
    ),
    step(
      'streets',
      cap('In the capital Port Louis the streets are named Kolkata, Madras, Hyderabad and Bombay. One whole mohalla is named Kashi.', 'राजधानी पोर्टलुई की गलियों के नाम कलकत्ता, मद्रास, हैदराबाद और बम्बई हैं। एक पूरे मोहल्ले का नाम काशी है।'),
      d => {
        [...FACTS.streets, FACTS.mohalla].forEach((s, i) => {
          const y = 45 + i * 34;
          d.rect([60, y - 14], [260, y + 12], { role: i === 4 ? 'accent' : 'primary', stroke: i === 4 ? 4 : 2, at: i * 0.4 });
          d.text([160, y + 6], s, { size: 18, at: i * 0.4 + 0.2 });
        });
      },
      [],
    ),
    step(
      'places',
      cap('The writer says: here is Banaras, here is Gokul and here is Brahmasthan. Middle schools are called "colleges".', 'लेखक कहते हैं: यहाँ बनारस भी है, गोकुल भी है और ब्रह्मस्थान भी। माध्यमिक स्कूलों को यहाँ कॉलेज कहते हैं।'),
      d => {
        ['बनारस', 'गोकुल', 'ब्रह्मस्थान'].forEach((n, i) => {
          const x = 60 + i * 100;
          thing(d, 'house', { at: [x, 130], size: 22, start: i * 0.5 });
          d.text([x, 170], n, { size: 16, at: i * 0.5 + 0.2 });
        });
      },
      [],
    ),
  ],
};

const languages: Lesson = {
  id: 'hindi-ch12-languages',
  section: 'mauritius',
  title: cap('Languages of Mauritius', 'मॉरिशस की भाषाएँ'),
  steps: [
    step(
      'three',
      cap('English is the official language. French is the language of culture. The people speak Creole, a mix of French and local speech.', 'राजभाषा अंग्रेज़ी है। संस्कृति की भाषा फ्रेंच है। जनता क्रेयोल बोलती है।'),
      d => {
        [
          [cap('Official', 'राजभाषा'), cap('English', 'अंग्रेज़ी')],
          [cap('Culture', 'संस्कृति की भाषा'), cap('French', 'फ्रेंच')],
          [cap('Spoken by people', 'जनता की भाषा'), cap('Creole', 'क्रेयोल')],
        ].forEach(([a, b], i) => {
          if (!a || !b) return;
          const y = 55 + i * 55;
          d.text([30, y], a, { size: 16, anchor: 'start', at: i * 0.6 });
          d.line([185, y - 5], [210, y - 5], { role: 'accent', stroke: 3, at: i * 0.6 + 0.3 });
          d.text([225, y], b, { size: 18, role: 'primary', anchor: 'start', at: i * 0.6 + 0.4 });
        });
      },
      [],
      chk(
        cap('Which language do the common people speak?', 'आम जनता कौन-सी भाषा बोलती है?'),
        [cap('Creole', 'क्रेयोल'), cap('French', 'फ्रेंच'), cap('English', 'अंग्रेज़ी')],
        0,
        cap('The people there speak Creole.', 'वहाँ की जनता क्रेयोल बोलती है।'),
      ),
    ),
    step(
      'bhojpuri',
      cap('Most Indians there come from Bihar and Uttar Pradesh. So Hindi and Bhojpuri are widely spoken. Bhojpuri is the second language of the people.', 'वहाँ के अधिकतर भारतीय बिहार और उत्तर प्रदेश के हैं। इसलिए हिंदी और भोजपुरी खूब चलती हैं। भोजपुरी दूसरी जनभाषा है।'),
      d => {
        d.text([100, 70], cap('Bihar', 'बिहार'), { size: 18, at: 0 });
        d.text([100, 110], cap('Uttar Pradesh', 'उत्तर प्रदेश'), { size: 18, at: 0.3 });
        d.path([[170, 70], [210, 90], [170, 110]], { role: 'accent', stroke: 3, at: 0.8 });
        d.line([210, 90], [235, 90], { role: 'accent', stroke: 3, at: 1 });
        d.text([272, 95], cap('Mauritius', 'मॉरिशस'), { size: 14, role: 'primary', at: 1.2 });
        d.text([160, 165], cap('Hindi, Bhojpuri', 'हिंदी, भोजपुरी'), { size: 20, role: 'primary', at: 1.5 });
      },
      ['hindi'],
    ),
  ],
};

const sugar: Lesson = {
  id: 'hindi-ch12-sugar',
  section: 'mauritius',
  title: cap('Indians and the sugar industry', 'भारतीय और चीनी उद्योग'),
  steps: [
    step(
      'cane',
      cap('Sugar is the main industry of Mauritius. Sugarcane grows there because of Indians. Without them there would be no sugarcane farms and no sugar mills.', 'चीनी मॉरिशस का प्रमुख उद्योग है। ऊख की खेती भारतीयों के कारण सफल हुई। उनके बिना खेती और चीनी के कारखाने न बढ़ते।'),
      d => {
        glyph(d, cane, { at: [70, 130], size: 40, start: 0 });
        d.path([[120, 120], [150, 120]], { role: 'accent', stroke: 3, at: 0.8 });
        glyph(d, factory, { at: [195, 130], size: 40, start: 1 });
        d.path([[240, 120], [265, 120]], { role: 'accent', stroke: 3, at: 1.6 });
        thing(d, 'bowl', { at: [285, 125], size: 14, start: 1.8 });
        d.text([70, 200], cap('cane', 'ऊख'), { size: 16, at: 0.4 });
        d.text([195, 200], cap('factory', 'कारखाना'), { size: 16, at: 1.2 });
        d.text([285, 200], cap('sugar', 'चीनी'), { size: 16, at: 2 });
      },
      ['sugar'],
      chk(
        cap('What is the main industry of Mauritius?', 'मॉरिशस का प्रमुख उद्योग क्या है?'),
        [cap('Sugar', 'चीनी'), cap('Cloth', 'कपड़ा'), cap('Tea', 'चाय')],
        0,
        cap('The book says sugar is the main industry.', 'पुस्तक में चीनी को प्रमुख उद्योग कहा है।'),
      ),
    ),
    step(
      'strength',
      cap('The writer says the real strength of Mauritius is its Indian people. They kept their culture and made the island a little India.', 'लेखक कहते हैं मॉरिशस की असली ताकत भारतीय लोग हैं। उन्होंने अपनी संस्कृति नहीं छोड़ी और द्वीप को छोटा हिंदुस्तान बना दिया।'),
      d => {
        ground(d);
        for (let i = 0; i < 3; i++) {
          person(d, { at: [95 + i * 65, 196], pose: i === 1 ? 'armsUp' : 'stand', look: i === 1 ? 'woman' : 'adult', height: 110, start: i * 0.3 });
        }
        d.text([160, 40], cap('Our strength', 'हमारी ताकत'), { size: 18, role: 'primary', at: 1.2 });
      },
      [],
    ),
  ],
};

const culture: Lesson = {
  id: 'hindi-ch12-culture',
  section: 'culture',
  title: cap('Indian culture in Mauritius', 'मॉरिशस में भारतीय संस्कृति'),
  steps: [
    step(
      'temples',
      cap('Every main village has a Shiv temple. People read or sing the Ramcharitmanas there with dholak and jhanjh. The temples were very clean.', 'हर प्रमुख गाँव में शिवालय है। लोग वहाँ रामचरितमानस का पाठ या ढोलक-झाँझ पर गायन करते हैं। मंदिर बहुत स्वच्छ थे।'),
      d => {
        glyph(d, temple, { at: [80, 120], size: 55, start: 0 });
        thing(d, 'drum', { at: [200, 150], size: 26, start: 0.8 });
        d.text([200, 110], '♪', { size: 28, role: 'accent', at: 1.2 });
        d.text([80, 205], cap('Shiv temple', 'शिवालय'), { size: 16, at: 0.5 });
        d.text([200, 205], cap('dholak', 'ढोलक'), { size: 16, at: 1.1 });
      },
      [],
    ),
    step(
      'clean',
      cap('The writer wishes our temples and holy places in India were as clean as those in Mauritius.', 'लेखक चाहते हैं कि भारत के मंदिर और तीर्थ स्थान भी वैसे ही स्वच्छ हों जैसे मॉरिशस के।'),
      d => {
        glyph(d, temple, { at: [160, 125], size: 55, start: 0 });
        d.path([[240, 90], [250, 105], [275, 70]], { role: 'primary', stroke: 5, at: 1 });
        d.text([160, 205], cap('Clean and neat', 'स्वच्छ और सुरम्य'), { size: 18, role: 'primary', at: 1.3 });
      },
      [],
    ),
    step(
      'pari',
      cap('In the middle of the island is a lake. People call it Pari-Talab, the Fairy Lake. It is a holy place and a picnic spot too.', 'द्वीप के बीच में एक झील है। लोग उसे परी-तालाब कहते हैं। यह तीर्थ भी है और घूमने की जगह भी।'),
      d => {
        thing(d, 'water', { at: [160, 140], size: 60, start: 0 });
        thing(d, 'mountain', { at: [60, 110], size: 40, start: 0.3 });
        thing(d, 'sun', { at: [270, 50], size: 16, start: 0.5 });
        d.text([160, 205], cap('Pari-Talab', 'परी-तालाब'), { size: 18, role: 'primary', at: 1 });
      },
      ['lake'],
    ),
    step(
      'shivratri',
      cap('On Shivratri everyone wears white and carries a kanwar with holy water from Pari-Talab to the village temple. The fair is a big attraction.', 'शिवरात्रि पर सब सफ़ेद कपड़े पहनकर काँवर में परी-तालाब का जल भरकर अपने गाँव के शिवालय ले जाते हैं। यह मेला बड़ा आकर्षण है।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'walk', look: 'adult', height: 110, move: { at: 0.8, dur: 2, translate: [90, 0] } });
        glyph(d, kanwar, { at: [100, 95], size: 38, start: 0, move: { at: 0.8, dur: 2, translate: [90, 0] } });
        glyph(d, temple, { at: [265, 150], size: 38, start: 0.4 });
        d.text([160, 40], cap('white clothes, holy water', 'सफ़ेद वस्त्र, पवित्र जल'), { size: 16, role: 'primary', at: 1 });
      },
      [],
      chk(
        cap('What do people carry on Shivratri?', 'शिवरात्रि पर लोग क्या लेकर चलते हैं?'),
        [cap('A kanwar with holy water', 'जल भरी काँवर'), cap('A ball', 'गेंद'), cap('A kite', 'पतंग')],
        0,
        cap('They carry water from Pari-Talab to the temple.', 'वे परी-तालाब का जल मंदिर तक ले जाते हैं।'),
      ),
    ),
  ],
};

const words: Lesson = {
  id: 'hindi-ch12-words',
  section: 'language',
  title: cap('Words from the chapter', 'पाठ के शब्द'),
  steps: [
    step(
      'earth-lines',
      cap('भूमध्य रेखा is an imaginary circle around the earth. It splits it into north and south. देशांतर रेखाएँ join the North Pole to the South Pole.', 'भूमध्य रेखा पृथ्वी के चारों ओर काल्पनिक वृत्त है। यह उसे उत्तर और दक्षिण भाग में बाँटती है। देशांतर रेखाएँ उत्तरी ध्रुव को दक्षिणी ध्रुव से मिलाती हैं।'),
      d => {
        const c: Pt = [160, 118];
        d.circle(c, 70, { at: 0 });
        d.line([90, 118], [230, 118], { role: 'accent', stroke: 4, at: 0.5 });
        d.poly(ellipse(c, 30, 70, 24), { role: 'primary', stroke: 2, at: 1 });
        d.line([160, 48], [160, 188], { role: 'primary', stroke: 2, at: 1.3 });
        d.text([238, 108], cap('Equator', 'भूमध्य रेखा'), { size: 14, role: 'accent', anchor: 'start', at: 0.8 });
        d.text([160, 38], cap('North', 'उत्तर'), { size: 14, at: 1.3 });
        d.text([160, 208], cap('South', 'दक्षिण'), { size: 14, at: 1.3 });
      },
      ['earth'],
      chk(
        cap('What does the equator split the earth into?', 'भूमध्य रेखा पृथ्वी को किन भागों में बाँटती है?'),
        [cap('North and south', 'उत्तरी और दक्षिणी'), cap('East and west', 'पूर्वी और पश्चिमी')],
        0,
        cap('The equator divides north from south.', 'भूमध्य रेखा उत्तर और दक्षिण को अलग करती है।'),
      ),
    ),
    step(
      'bp',
      cap('रक्तचाप is the pressure of blood on the walls of the blood vessels (नसों). बी.ओ.ए.सी. is the short name of an old foreign airline.', 'रक्तचाप नसों में बहते रक्त का उनकी दीवारों पर दबाव है। बी.ओ.ए.सी. एक पुरानी विदेशी विमान कंपनी का छोटा नाम है।'),
      d => {
        d.path([[30, 80], [130, 80]], { role: 'accent', stroke: 4, at: 0 });
        d.path([[30, 120], [130, 120]], { role: 'accent', stroke: 4, at: 0 });
        [45, 70, 95, 115].forEach((x, i) => d.line([x, 100], [x + 12, 100], { role: 'primary', stroke: 3, at: 0.4 + i * 0.2 }));
        d.line([80, 78], [80, 62], { role: 'ink', at: 1.2 });
        d.line([100, 122], [100, 138], { role: 'ink', at: 1.2 });
        d.text([80, 160], cap('blood pressure', 'रक्तचाप'), { size: 16, at: 1.2 });
        glyph(d, plane, { at: [235, 100], size: 38, start: 1 });
        d.text([235, 160], 'बी.ओ.ए.सी.', { size: 16, at: 1.4 });
      },
      ['clock'],
    ),
    step(
      'kanwar',
      cap('काँवर (also काँवड़ or बहंगी) is a strong bamboo pole. Two baskets hang from its ends. Pilgrims carry Ganga water in them. तुलसीदास wrote the Ramcharitmanas.', 'काँवर बाँस का मज़बूत डंडा है। इसके दोनों सिरों पर दो टोकरियाँ बँधी होती हैं। यात्री उनमें गंगाजल ले जाते हैं। तुलसीदास ने रामचरितमानस लिखा।'),
      d => {
        glyph(d, kanwar, { at: [110, 110], size: 60, start: 0 });
        d.text([110, 190], cap('kanwar', 'काँवर'), { size: 16, at: 0.6 });
        d.rect([210, 70], [280, 150], { role: 'primary', at: 0.8 });
        d.text([245, 118], 'राम', { size: 18, at: 1.1 });
        d.text([245, 190], cap('Tulsidas', 'तुलसीदास'), { size: 16, role: 'accent', at: 1.3 });
      },
      [],
    ),
  ],
};

const how: Lesson = {
  id: 'hindi-ch12-how',
  section: 'language',
  title: cap('How a travelogue is written', 'यात्रा-वृत्तांत की रचना'),
  steps: [
    step(
      'eyes',
      cap('A travelogue tells a journey in the writer\'s own words. Reading it feels like seeing the place through his eyes.', 'यात्रा-वृत्तांत लेखक की यात्रा उसी के शब्दों में बताता है। पढ़ते हुए लगता है कि हम उसकी आँखों से वह जगह देख रहे हैं।'),
      d => {
        d.rect([40, 60], [150, 150], { role: 'primary', at: 0 });
        d.text([95, 110], cap('story', 'वर्णन'), { size: 16, at: 0.4 });
        d.circle([220, 100], 28, { at: 0.8 });
        d.circle([220, 100], 10, { role: 'accent', stroke: 3, at: 1.1 });
        d.line([150, 105], [190, 100], { role: 'accent', dash: true, at: 1.4 });
        d.text([220, 160], cap('through his eyes', 'उसकी आँखों से'), { size: 14, at: 1.6 });
      },
      ['journey'],
    ),
    step(
      'when-how',
      cap('The writer tells where and when he went, and how. For example: Delhi, 15 July, then plane to Nairobi, then 5 hours to Mauritius.', 'लेखक बताते हैं कि वे कहाँ, कब और कैसे गए। जैसे: दिल्ली, 15 जुलाई, फिर विमान से नैरोबी, फिर 5 घंटे में मॉरिशस।'),
      d => {
        ['दिल्ली', 'नैरोबी', 'मॉरिशस'].forEach((n, i) => {
          const x = 55 + i * 105;
          d.circle([x, 110], 8, { role: 'primary', at: i * 0.6 });
          d.text([x, 85], n, { size: 16, at: i * 0.6 + 0.1 });
          if (i < 2) {
            d.line([x + 12, 110], [x + 93, 110], { role: 'accent', stroke: 3, at: i * 0.6 + 0.3 });
          }
        });
        d.text([160, 160], cap('where, when, how', 'कहाँ, कब, कैसे'), { size: 18, role: 'accent', at: 1.6 });
      },
      [],
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  subject: 'hindi',
  number: 12,
  topicId: 'class6.hindi.12',
  title: { en: 'A Little India in the Indian Ocean', hi: 'हिंद महासागर में छोटा-सा हिंदुस्तान' },
  sections: [
    { id: 'trip', title: cap('The journey and the park', 'यात्रा और नेशनल पार्क'), ref: '12' },
    { id: 'mauritius', title: cap('Mauritius', 'मॉरिशस'), ref: '12' },
    { id: 'culture', title: cap('Culture and festival', 'संस्कृति और पर्व'), ref: '12' },
    { id: 'language', title: cap('Words and writing', 'शब्द और रचना'), ref: '12' },
  ],
  lessons: [route, park, lions, hunt, flight, island, little, languages, sugar, culture, words, how],
};
