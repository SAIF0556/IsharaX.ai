/**
 * Picture lessons for Class 1 Maths, chapter 11: How Many Times? (Multiplication) (कितनी बार? (गुणा)).
 * Book: Joyful Mathematics, aejm111.pdf / ahjm111.pdf.
 *
 * Equal groups added again and again: children on the horse ride, the toy train and the big wheel, plates of
 * jalebis, people in a bus, crates of bottles, and Cheenu's packs. Our own sentences and drawings; the numbers are the
 * book's, and every total is worked out from them.
 */
import { bi, pickNumber } from '@/lineart/gen/class1/maths/kit';
import { GROUP_WORDS, groupsPicture, repeatSum, timesSentence, type GroupKind } from '@/lineart/gen/class1/maths/pictures11';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Step } from '@/lineart/lessons/types';

/** The book's groups: how many groups and how many in each. */
export const CH11 = {
  horses: [4, 2],
  train: [3, 3],
  wheel: [5, 4],
  jalebi: [6, 3],
  bus: [9, 2],
  crates: [4, 5],
  erasers: [4, 2],
  pencils: [5, 3],
  apples: [3, 3],
} as const satisfies Record<string, readonly [number, number]>;

/** Three answers near `n`: the right one, one group too few and one group too many. */
const groupOptions = (groups: number, size: number): number[] => [size * (groups - 1), size * groups, size * (groups + 1)];

/** A step that shows the groups, adds them up and asks for the total. */
function groupsStep(id: string, caption: ReturnType<typeof bi>, [groups, size]: readonly [number, number], kind: GroupKind, terms: string[], o: { times?: boolean } = {}): Step {
  const w = GROUP_WORDS[kind];
  return step(
    id,
    caption,
    d => groupsPicture(d, groups, size, kind, { sum: true, times: o.times }),
    terms,
    pickNumber(bi(`How many ${w.thing.en} in all?`, `कुल ${w.feminine ? 'कितनी' : 'कितने'} ${w.thing.hi}?`), groupOptions(groups, size), groups * size, bi(`${repeatSum(groups, size)}.`, `${repeatSum(groups, size)}।`)),
  );
}

const [hG, hS] = CH11.horses;
const [tG, tS] = CH11.train;
const [wG, wS] = CH11.wheel;
const [jG, jS] = CH11.jalebi;
const [bG, bS] = CH11.bus;
const [cG, cS] = CH11.crates;

const rides: Lesson = {
  id: 'c1-maths-ch11-rides',
  section: 'park',
  title: bi('Rides at the park', 'मनोरंजन पार्क के झूले'),
  steps: [
    groupsStep('horses', bi(`${hS} children sit on each horse. There are ${hG} horses.`, `हर घोड़े पर ${hS} बच्चे बैठते हैं। ${hG} घोड़े हैं।`), CH11.horses, 'horse', ['horse', 'park', 'children']),
    groupsStep('train', bi(`${tS} children sit in each bogie. There are ${tG} bogies.`, `हर डिब्बे में ${tS} बच्चे बैठते हैं। ${tG} डिब्बे हैं।`), CH11.train, 'bogie', ['train', 'children']),
    groupsStep('wheel', bi(`The big wheel has ${wG} cabins. ${wS} children sit in each.`, `बड़े झूले में ${wG} डिब्बे हैं। हर एक में ${wS} बच्चे।`), CH11.wheel, 'cabin', ['wheel', 'swing']),
  ],
};

const jalebi: Lesson = {
  id: 'c1-maths-ch11-jalebi',
  section: 'park',
  title: bi('Plates of jalebis', 'जलेबी की प्लेटें'),
  steps: [
    groupsStep('plates', bi(`Each plate has ${jS} jalebis. The children order ${jG} plates.`, `हर प्लेट में ${jS} जलेबियाँ हैं। बच्चों ने ${jG} प्लेट लीं।`), CH11.jalebi, 'plate', ['jalebi', 'plate']),
    step(
      'times',
      bi(`${jG} plates of ${jS} is "${jG} times ${jS}". ${timesSentence(jG, jS).en}.`, `${jS}-${jS} की ${jG} प्लेट = "${jG} बार ${jS}"। ${timesSentence(jG, jS).hi}।`),
      d => groupsPicture(d, jG, jS, 'plate', { sum: true, times: true }),
      ['multiplication', 'jalebi'],
      pickNumber(bi(`How many times do we add ${jS}?`, `${jS} को कितनी बार जोड़ा?`), [jS, jG, jG * jS], jG, bi(`There are ${jG} plates, so ${jS} is added ${jG} times.`, `${jG} प्लेट हैं, इसलिए ${jS} को ${jG} बार जोड़ा।`)),
    ),
  ],
};

const bus: Lesson = {
  id: 'c1-maths-ch11-bus',
  section: 'bus',
  title: bi('In the bus', 'बस में'),
  steps: [
    groupsStep('people', bi(`The bus has ${bG} windows. ${bS} people sit at each.`, `बस में ${bG} खिड़कियाँ हैं। हर खिड़की पर ${bS} लोग।`), CH11.bus, 'window', ['bus', 'seat'], { times: true }),
    groupsStep('bottles', bi(`There are ${cG} crates of water. Each crate holds ${cS} bottles.`, `पानी के ${cG} क्रेट हैं। हर क्रेट में ${cS} बोतलें।`), CH11.crates, 'crate', ['bottle', 'water'], { times: true }),
  ],
};

const cheenu: Lesson = {
  id: 'c1-maths-ch11-cheenu',
  section: 'shop',
  title: bi("Cheenu's shopping", 'चीनू की ख़रीदारी'),
  steps: [
    groupsStep('erasers', bi(`Cheenu buys ${CH11.erasers[0]} packs. Each pack has ${CH11.erasers[1]} erasers.`, `चीनू ${CH11.erasers[0]} पैकेट लेता है। हर पैकेट में ${CH11.erasers[1]} रबड़।`), CH11.erasers, 'pack', ['add', 'total'], { times: true }),
    groupsStep('pencils', bi(`${CH11.pencils[0]} boxes with ${CH11.pencils[1]} pencils in each.`, `${CH11.pencils[0]} डिब्बे, हर एक में ${CH11.pencils[1]} पेंसिलें।`), CH11.pencils, 'cup', ['pencil', 'total'], { times: true }),
    groupsStep('apples', bi(`${CH11.apples[0]} baskets with ${CH11.apples[1]} apples in each.`, `${CH11.apples[0]} टोकरियाँ, हर एक में ${CH11.apples[1]} सेब।`), CH11.apples, 'basket', ['apple', 'total'], { times: true }),
  ],
};

const same: Lesson = {
  id: 'c1-maths-ch11-same-groups',
  section: 'shop',
  title: bi('Same groups, quick adding', 'बराबर समूह, जल्दी जोड़'),
  steps: [
    step(
      'count-on',
      bi(`Count on in ${wS}s: ${Array.from({ length: wG }, (_, k) => wS * (k + 1)).join(', ')}.`, `${wS}-${wS} करके गिनो: ${Array.from({ length: wG }, (_, k) => wS * (k + 1)).join(', ')}।`),
      d => groupsPicture(d, wG, wS, 'cabin', { sum: true, times: true }),
      ['add', 'number', 'next'],
      pickNumber(bi(`What comes after ${wS * (wG - 1)} when we count in ${wS}s?`, `${wS}-${wS} गिनने में ${wS * (wG - 1)} के बाद क्या आता है?`), [wS * wG - 1, wS * wG, wS * wG + 1], wS * wG, bi(`${wS * (wG - 1)} and ${wS} more is ${wS * wG}.`, `${wS * (wG - 1)} और ${wS} = ${wS * wG}।`)),
    ),
    step(
      'which',
      bi(`${CH11.apples[0]} times ${CH11.apples[1]} means ${CH11.apples[1]} + ${CH11.apples[1]} + ${CH11.apples[1]}.`, `${CH11.apples[0]} बार ${CH11.apples[1]} मतलब ${CH11.apples[1]} + ${CH11.apples[1]} + ${CH11.apples[1]}।`),
      d => groupsPicture(d, CH11.apples[0], CH11.apples[1], 'basket', { sum: true, times: true }),
      ['add', 'apple'],
      pickNumber(bi(`${CH11.apples[0]} times ${CH11.apples[1]} = ?`, `${CH11.apples[0]} बार ${CH11.apples[1]} = ?`), [CH11.apples[0] + CH11.apples[1], CH11.apples[0] * CH11.apples[1], 12], CH11.apples[0] * CH11.apples[1], bi(`${repeatSum(CH11.apples[0], CH11.apples[1])}, not ${CH11.apples[0]} + ${CH11.apples[1]}.`, `${repeatSum(CH11.apples[0], CH11.apples[1])}, ${CH11.apples[0]} + ${CH11.apples[1]} नहीं।`)),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 11,
  topicId: 'class1.maths.11',
  title: chapterTitle(1, 'maths', 11),
  sections: [
    { id: 'park', title: bi('At the amusement park', 'मनोरंजन पार्क में'), ref: '11' },
    { id: 'bus', title: bi('Travelling in the bus', 'बस की यात्रा'), ref: '11' },
    { id: 'shop', title: bi('At the shop', 'दुकान पर'), ref: '11' },
  ],
  lessons: [rides, jalebi, bus, cheenu, same],
};
