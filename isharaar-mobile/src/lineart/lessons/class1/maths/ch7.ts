/**
 * Picture lessons for Class 1 Maths, chapter 7: Lina's Family (Measurement) (लीना का परिवार (मापन)).
 * Book: Joyful Mathematics, aejm107.pdf / ahjm107.pdf.
 *
 * Tallest and shortest in Lina's family, near and far, longest, shortest, thickest and thinnest, measuring with
 * handspans and fingers, heavier and lighter on a pan balance, and which pot holds more water. Our own sentences and
 * drawings; sizes come from pictures7.ts and the constants below.
 */
import { basket, bi, BUCKET, JUG, MUG, ORANGE, pickNumber, pickWord, TUMBLER, WATERMELON } from '@/lineart/gen/class1/maths/kit';
import {
  balancePicture,
  booksPicture,
  candlesPicture,
  FAMILY,
  familyPicture,
  fillBucketPicture,
  handspanPicture,
  memberBy,
  nearFarPicture,
  pairPicture,
  pencilsPicture,
  shortest,
  tallest,
  twoBottlesPicture,
} from '@/lineart/gen/class1/maths/pictures7';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Our own sizes and counts for this chapter (the book asks children to measure their own things). */
export const CH7 = {
  longest: [150, 190, 230],
  shortest: [120, 200, 160],
  thick: [40, 14, 24],
  thin: [36, 12, 24],
  sweater: 3,
  table: 5,
  key: 3,
  jugs: 4,
  glasses: 10,
  myBottle: 3,
  friendBottle: 5,
} as const;

const LETTERS = ['A', 'B', 'C'];
const letterOf = (i: number): string => LETTERS[i] ?? 'A';
const indexOfMax = (xs: readonly number[]): number => xs.indexOf(Math.max(...xs));
const indexOfMin = (xs: readonly number[]): number => xs.indexOf(Math.min(...xs));
const letterOptions = LETTERS.map(l => bi(l, l));

const top = tallest();
const low = shortest();
const dada = memberBy('dada');
const mother = memberBy('mother');
const father = memberBy('father');
const lina = memberBy('lina');
const shanbor = memberBy('shanbor');
const between = FAMILY.find(m => m.height > mother.height && m.height < father.height) ?? dada;

const family: Lesson = {
  id: 'c1-maths-ch7-family',
  section: 'tall',
  title: bi("Tall and short in Lina's family", 'लीना के परिवार में लंबा और छोटा'),
  steps: [
    step(
      'members',
      bi(`Lina lives with Dada, Dadi, her parents and her brother Shanbor.`, 'लीना दादा, दादी, माता-पिता और भाई शानबोर के साथ रहती है।'),
      d => familyPicture(d),
      ['family', 'grandfather', 'grandmother', 'father', 'mother'],
      pickNumber(bi("How many people are in Lina's family?", 'लीना के परिवार में कितने लोग हैं?'), [FAMILY.length - 1, FAMILY.length, FAMILY.length + 1], FAMILY.length, bi('Dada, Dadi, Father, Mother, Shanbor and Lina: 6.', 'दादा, दादी, पिता, माँ, शानबोर और लीना: 6।')),
    ),
    step(
      'tallest',
      bi(`${top.name.en} is the tallest. His head is the highest.`, `${top.name.hi} सबसे लंबे हैं। उनका सिर सबसे ऊपर है।`),
      d => familyPicture(d, { mark: [top.key] }),
      ['tall', 'father'],
    ),
    step(
      'stool',
      bi(`Lina likes to look tall. On a stool, she looks taller than ${shanbor.name.en}.`, `लीना को लंबा दिखना पसंद है। स्टूल पर वह ${shanbor.name.hi} से लंबी दिखती है।`),
      d => familyPicture(d, { stool: true, mark: [lina.key, shanbor.key] }),
      ['tall', 'short'],
      pickWord(
        bi(`Without the stool, who is the shortest?`, 'स्टूल के बिना सबसे छोटा कौन है?'),
        [low.name, shanbor.name, memberBy('dadi').name],
        low.name,
        bi(`Lina is shorter than Shanbor. The stool adds a little.`, 'लीना शानबोर से छोटी है। स्टूल से थोड़ी ऊँची हो जाती है।'),
      ),
    ),
    step(
      'between',
      bi(`${between.name.en} is taller than Mother but shorter than Father.`, `${between.name.hi} माँ से लंबे हैं, पर पिता से छोटे।`),
      d => familyPicture(d, { mark: [between.key, mother.key, father.key] }),
      ['tall', 'short', 'grandfather'],
      pickWord(
        bi('Who is taller than Mother but shorter than Father?', 'कौन माँ से लंबा, पर पिता से छोटा है?'),
        [between.name, memberBy('dadi').name, shanbor.name],
        between.name,
        bi('His head is between their heads.', 'उनका सिर माँ और पिता के सिर के बीच है।'),
      ),
    ),
  ],
};

const nearFar: Lesson = {
  id: 'c1-maths-ch7-near-far',
  section: 'near',
  title: bi('Near and far', 'पास और दूर'),
  steps: [
    step(
      'near',
      bi("Lina's house is near the shop.", 'लीना का घर दुकान के पास है।'),
      d => nearFarPicture(d, { show: 'near' }),
      ['near nearby close by', 'shop', 'house home'],
      pickWord(bi("What is near Lina's house?", 'लीना के घर के पास क्या है?'), [bi('The shop', 'दुकान'), bi('The school', 'स्कूल')], bi('The shop', 'दुकान'), bi('The shop is just next to her house.', 'दुकान उसके घर के ठीक बगल में है।')),
    ),
    step(
      'far',
      bi("The school is far from Lina's house.", 'स्कूल लीना के घर से दूर है।'),
      d => nearFarPicture(d, { show: 'far' }),
      ['far', 'school'],
      pickWord(bi("Is the school near or far from Lina's house?", 'स्कूल लीना के घर से पास है या दूर?'), [bi('Near', 'पास'), bi('Far', 'दूर')], bi('Far', 'दूर'), bi('The road to school is long.', 'स्कूल तक का रास्ता लंबा है।')),
    ),
  ],
};

const longShort: Lesson = {
  id: 'c1-maths-ch7-long-short',
  section: 'length',
  title: bi('Long, short, thick, thin', 'लंबा, छोटा, मोटा, पतला'),
  steps: [
    step(
      'longest',
      bi(`Line up one end. The one that goes furthest is the longest: ${letterOf(indexOfMax(CH7.longest))}.`, `एक सिरा एक साथ रखो। जो सबसे आगे जाए वह सबसे लंबी: ${letterOf(indexOfMax(CH7.longest))}।`),
      d => pencilsPicture(d, CH7.longest, { ring: indexOfMax(CH7.longest) }),
      ['long', 'pencil'],
    ),
    step(
      'shortest',
      bi('Which pencil is the shortest?', 'सबसे छोटी पेंसिल कौन-सी है?'),
      d => pencilsPicture(d, CH7.shortest, { ring: indexOfMin(CH7.shortest) }),
      ['short', 'pencil'],
      pickWord(bi('Which pencil is the shortest?', 'सबसे छोटी पेंसिल कौन-सी है?'), letterOptions, bi(letterOf(indexOfMin(CH7.shortest)), letterOf(indexOfMin(CH7.shortest))), bi('It stops first.', 'वह सबसे पहले ख़त्म होती है।')),
    ),
    step(
      'thickest',
      bi(`Book ${letterOf(indexOfMax(CH7.thick))} is the thickest. It has the most pages.`, `किताब ${letterOf(indexOfMax(CH7.thick))} सबसे मोटी है। उसमें सबसे ज़्यादा पन्ने हैं।`),
      d => booksPicture(d, CH7.thick, { ring: indexOfMax(CH7.thick) }),
      ['book'],
    ),
    step(
      'thinnest',
      bi('Which candle is the thinnest?', 'सबसे पतली मोमबत्ती कौन-सी है?'),
      d => candlesPicture(d, CH7.thin, { ring: indexOfMin(CH7.thin) }),
      ['thin', 'candle'],
      pickWord(bi('Which candle is the thinnest?', 'सबसे पतली मोमबत्ती कौन-सी है?'), letterOptions, bi(letterOf(indexOfMin(CH7.thin)), letterOf(indexOfMin(CH7.thin))), bi('All are the same height. It is the narrowest.', 'सब बराबर ऊँची हैं। यह सबसे कम चौड़ी है।')),
    ),
  ],
};

const handspan: Lesson = {
  id: 'c1-maths-ch7-handspan',
  section: 'length',
  title: bi('Measure with your hand', 'हाथ से नापो'),
  steps: [
    step(
      'sweater',
      bi(`Dadi measures Chitra's sweater with her handspan: ${CH7.sweater} handspans. It is ready!`, `दादी चित्रा का स्वेटर बालिश्त से नापती हैं: ${CH7.sweater} बालिश्त। स्वेटर तैयार है!`),
      d => handspanPicture(d, CH7.sweater, bi('sweater', 'स्वेटर')),
      ['hand', 'measure', 'grandmother'],
    ),
    step(
      'table',
      bi(`Chitra measures a table: ${CH7.table} handspans long.`, `चित्रा मेज़ नापती है: ${CH7.table} बालिश्त लंबी।`),
      d => handspanPicture(d, CH7.table, bi('table', 'मेज़')),
      ['hand', 'length'],
      pickNumber(bi('How many handspans long is the table?', 'मेज़ कितने बालिश्त लंबी है?'), [CH7.table - 1, CH7.table, CH7.table + 1], CH7.table, bi('Count the hops: 1, 2, 3, 4, 5.', 'छलाँगें गिनो: 1, 2, 3, 4, 5।')),
    ),
    step(
      'key',
      bi(`A key is shorter than a handspan. Use fingers: ${CH7.key} fingers.`, `चाबी एक बालिश्त से छोटी है। उँगलियों से नापो: ${CH7.key} उँगली।`),
      d => handspanPicture(d, CH7.key, bi('key', 'चाबी'), { unit: 'finger' }),
      ['hand', 'measure'],
      pickWord(bi('What is better for measuring a key?', 'चाबी नापने के लिए क्या ठीक है?'), [bi('Fingers', 'उँगलियाँ'), bi('Handspan', 'बालिश्त')], bi('Fingers', 'उँगलियाँ'), bi('A key is small. Fingers fit it better.', 'चाबी छोटी है। उँगलियों से ठीक नपती है।')),
    ),
  ],
};

const heavyLight: Lesson = {
  id: 'c1-maths-ch7-heavy-light',
  section: 'weight',
  title: bi('Heavier and lighter', 'भारी और हल्का'),
  steps: [
    step(
      'watermelon',
      bi('On a balance, the heavier side goes down. The watermelon is heavier.', 'तराज़ू में भारी ओर नीचे जाती है। तरबूज़ भारी है।'),
      d => balancePicture(d, { g: WATERMELON, size: 24, word: bi('watermelon', 'तरबूज़') }, { g: ORANGE, size: 12, word: bi('orange', 'संतरा') }, 'left', { ring: 'heavier' }),
      ['balance', 'heavy', 'watermelon', 'orange'],
    ),
    step(
      'bucket',
      bi('A bucket of water and a mug. Which side goes up?', 'पानी से भरी बाल्टी और एक मग। कौन-सी ओर ऊपर जाती है?'),
      d => balancePicture(d, { g: MUG, size: 13, word: bi('mug', 'मग') }, { g: BUCKET, size: 24, word: bi('bucket', 'बाल्टी') }, 'right', { ring: 'lighter' }),
      ['light', 'bucket', 'mug'],
      pickWord(bi('Which is lighter?', 'कौन हल्का है?'), [bi('The mug', 'मग'), bi('The bucket', 'बाल्टी')], bi('The mug', 'मग'), bi('The lighter side goes up. The mug went up.', 'हल्की ओर ऊपर जाती है। मग ऊपर गया।')),
    ),
    step(
      'cat',
      bi('A basket with a cat in it, and an empty basket.', 'एक टोकरी में बिल्ली है, दूसरी ख़ाली है।'),
      d => balancePicture(d, { g: basket(true), size: 22, word: bi('cat inside', 'बिल्ली अंदर') }, { g: basket(false), size: 22, word: bi('empty', 'ख़ाली') }, 'left'),
      ['basket', 'cat', 'heavy'],
      pickWord(bi('Which basket is heavier?', 'कौन-सी टोकरी भारी है?'), [bi('With the cat', 'बिल्ली वाली'), bi('The empty one', 'ख़ाली वाली')], bi('With the cat', 'बिल्ली वाली'), bi('The cat adds weight, so that side goes down.', 'बिल्ली का भार जुड़ता है, इसलिए वह ओर नीचे गई।')),
    ),
  ],
};

const water: Lesson = {
  id: 'c1-maths-ch7-holds-more',
  section: 'water',
  title: bi('Which holds more water?', 'किसमें अधिक पानी आता है?'),
  steps: [
    step(
      'jugs',
      bi(`${CH7.jugs} jugs of water fill the bucket.`, `${CH7.jugs} जग पानी से बाल्टी भर जाती है।`),
      d => fillBucketPicture(d, JUG, CH7.jugs, bi('jugs', 'जग')),
      ['bucket', 'water', 'full'],
    ),
    step(
      'glasses',
      bi(`A glass is smaller than a jug. It takes ${CH7.glasses} glasses to fill the bucket.`, `गिलास जग से छोटा है। बाल्टी भरने में ${CH7.glasses} गिलास लगते हैं।`),
      d => fillBucketPicture(d, TUMBLER, CH7.glasses, bi('glasses', 'गिलास')),
      ['glass', 'water', 'more'],
      pickWord(bi('Which needs more pourings to fill the bucket?', 'बाल्टी भरने में किसे ज़्यादा बार डालना पड़ा?'), [bi('Glasses', 'गिलास'), bi('Jugs', 'जग')], bi('Glasses', 'गिलास'), bi(`A glass holds less, so ${CH7.glasses} glasses but ${CH7.jugs} jugs.`, `गिलास में कम आता है, इसलिए ${CH7.glasses} गिलास पर ${CH7.jugs} जग।`)),
    ),
    step(
      'bottles',
      bi(`My bottle takes ${CH7.myBottle} cups. My friend's takes ${CH7.friendBottle} cups.`, `मेरी बोतल में ${CH7.myBottle} कप आते हैं। मित्र की बोतल में ${CH7.friendBottle} कप।`),
      d => twoBottlesPicture(d, CH7.myBottle, CH7.friendBottle, [bi('mine', 'मेरी'), bi("friend's", 'मित्र की')]),
      ['bottle', 'cup', 'more'],
      pickWord(bi('Which bottle holds more water?', 'किस बोतल में अधिक पानी आता है?'), [bi('Mine', 'मेरी'), bi("My friend's", 'मित्र की')], bi("My friend's", 'मित्र की'), bi(`${CH7.friendBottle} cups is more than ${CH7.myBottle} cups.`, `${CH7.friendBottle} कप, ${CH7.myBottle} कप से अधिक है।`)),
    ),
    step(
      'save',
      bi('To brush your teeth, a mug of water is enough. Do not waste water.', 'दाँत ब्रश करने के लिए एक मग पानी काफ़ी है। पानी बर्बाद मत करो।'),
      d => pairPicture(d, { g: MUG, size: 18, word: bi('a mug', 'मग') }, { g: BUCKET, size: 30, word: bi('a bucket', 'बाल्टी') }, { tick: 'left' }),
      ['water', 'mug', 'bucket'],
      pickWord(bi('How much water do you need to brush your teeth?', 'दाँत ब्रश करने के लिए कितना पानी चाहिए?'), [bi('A mug', 'एक मग'), bi('A bucket', 'एक बाल्टी')], bi('A mug', 'एक मग'), bi('A mug is enough. A bucket wastes water.', 'एक मग काफ़ी है। बाल्टी से पानी बर्बाद होगा।')),
    ),
  ],
};


export const CHAPTER_7: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 7,
  topicId: 'class1.maths.7',
  title: chapterTitle(1, 'maths', 7),
  sections: [
    { id: 'tall', title: bi('Tall and short', 'लंबा और छोटा'), ref: '7' },
    { id: 'near', title: bi('Near and far', 'पास और दूर'), ref: '7' },
    { id: 'length', title: bi('Length', 'लंबाई'), ref: '7' },
    { id: 'weight', title: bi('Heavy and light', 'भारी और हल्का'), ref: '7' },
    { id: 'water', title: bi('Holds more, holds less', 'अधिक या कम पानी'), ref: '7' },
  ],
  lessons: [family, nearFar, longShort, handspan, heavyLight, water],
};
