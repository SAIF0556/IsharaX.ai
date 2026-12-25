/**
 * Class 4 English (Santoor), chapter 5: The Old Stag (बूढ़ा बारहसिंगा). Book: desa105 (pages 43 to 54).
 * Picture lessons: the Panchatantra story retold in our own short sentences (kind stag, illness, greedy
 * visitors eating the hillock's grass, shame, help, rain and recovery), new words, describing words, adverbs
 * of manner, the monkeys' fast (a picture story retold), pronouns with a model friend (not the learner's own),
 * sharing a bowl of jalebis, and a thank-you card from the stag.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, heart, pic, say, spread, tick, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Page 46: new words. */
export const NEW_WORDS = ['lush', 'stag', 'hillock', 'tender', 'recovery'] as const;

/** Page 47, Let us Learn A: describing phrase and meaning. */
export const DESCRIBING = [
  ['lush forest', 'green, thick forest'],
  ['tender grass', 'soft young grass'],
  ['shaded spot', 'cool resting place'],
  ['healthy food', 'good, nourishing food'],
  ['speedy recovery', 'quick healing'],
] as const;

/** Page 49: adverbs that tell how something is done, and the others in the box. */
export const MANNER = ['badly', 'cheerfully', 'quietly', 'carefully', 'fast', 'loudly'] as const;
export const NOT_MANNER = ['soon', 'lately', 'early', 'highly', 'regularly', 'nearby'] as const;

/** The story in order, retold. */
export const STORY = [
  'The kind old stag ate grass on a small hill.',
  'He fell ill and rested on the hill.',
  'Visitors ate up his tender grass.',
  'Ashamed, the animals brought him leaves.',
  'Rain made the grass grow; he got well.',
] as const;

const G = 204;

/** Put an animal or standing glyph with its feet on the ground line. */
const on = (d: Draw, word: string, x: number, size: number, start = 0, o: { facing?: 'left' | 'right'; role?: 'grid' } = {}) =>
  pic(d, word, [x, G - size], size, start, o);

/** The stag on his hillock: grass on it (green) or bare (grid). */
function hillScene(d: Draw, grass: boolean, at = 0, stagRole?: 'grid'): void {
  ground(d, G);
  if (grass) {
    pic(d, 'hillock', [110, G - 80], 80, at);
  } else {
    d.path([[30, G], [60, 160], [110, 140], [160, 160], [190, G]], { stroke: 3, at, dur: 0.4 });
  }
  pic(d, 'stag', [110, G - 64 - 34], 34, at + 0.3, { role: stagRole });
}

// ---------------------------------------------------------------------------------------------------
// The story (pages 43 to 46), retold.

const kind: Lesson = {
  id: 'c4-english-ch5-kind-stag',
  section: 'story',
  title: bi('The kind old stag', 'दयालु बूढ़ा बारहसिंगा'),
  steps: [
    step(
      'stag',
      bi('In a green forest lived an old stag. A stag is a male deer with antlers. He was very kind.', 'एक हरे जंगल में एक बूढ़ा बारहसिंगा (stag) रहता था। Stag सींगों वाला नर हिरन है। वह बहुत दयालु था।'),
      d => {
        ground(d, G);
        pic(d, 'tree', [45, G - 45], 45);
        pic(d, 'tree', [275, G - 40], 40, 0.2);
        on(d, 'stag', 160, 60, 0.4);
        card(d, [160, 40], 'stag', { size: 20, at: 1 });
      },
      ['stags', 'forest'],
    ),
    step(
      'greet',
      bi('Every day he greeted the other animals and birds. They all loved him.', 'वह रोज़ दूसरे जानवरों और पक्षियों से प्यार से मिलता। सब उसे प्यार करते थे।'),
      d => {
        ground(d, G);
        on(d, 'stag', 90, 50);
        pic(d, 'rabbit', [170, G - 22], 22, 0.4, { facing: 'left' });
        on(d, 'giraffe', 260, 70, 0.6, { facing: 'left' });
        pic(d, 'bird', [60, 60], 18, 0.8);
        heart(d, [150, 80], 1.2, 1.2);
      },
      ['friend', 'meet'],
    ),
    step(
      'hill',
      bi('There was plenty of food, but he liked a small hill (hillock) with soft, tender grass.', 'जंगल में बहुत खाना था, पर उसे नरम घास वाली छोटी पहाड़ी (hillock) पसंद थी।'),
      d => {
        hillScene(d, true);
        card(d, [250, 70], 'hillock', { size: 18, at: 1 });
        card(d, [250, 130], 'tender grass', { size: 15, at: 1.3 });
      },
      ['grass', 'green'],
      q(bi('Why did all the animals love the stag?', 'सब जानवर बारहसिंगे को प्यार क्यों करते थे?'), [w('He was kind to all.'), w('He was very big.'), w('He gave them grass.')], 0, bi('He greeted everyone warmly every day.', 'वह रोज़ सबसे प्यार से मिलता था।')),
    ),
  ],
};

const ill: Lesson = {
  id: 'c4-english-ch5-ill',
  section: 'story',
  title: bi('The stag falls ill', 'बारहसिंगा बीमार पड़ता है'),
  steps: [
    step(
      'rest',
      bi('One day the stag fell ill. He ate fresh grass and rested on the hill to get well.', 'एक दिन बारहसिंगा बीमार पड़ गया। ठीक होने के लिए वह ताज़ी घास खाकर पहाड़ी पर आराम करने लगा।'),
      d => {
        hillScene(d, true);
        d.text([110, 60], 'z z z', { size: 16, role: 'accent', at: 1 });
        card(d, [250, 80], 'ill', { size: 20, at: 1.2 });
      },
      ['sick', 'rest', 'fresh'],
    ),
    step(
      'visit',
      bi('He could not come down to meet his friends. They were worried, so they came to see him.', 'वह दोस्तों से मिलने नीचे नहीं आ सका। दोस्त चिंतित हुए और उससे मिलने आए।'),
      d => {
        hillScene(d, true);
        on(d, 'deer', 240, 40, 0.8, { facing: 'left' });
        say(d, [250, 70], 'Get well soon!', [240, 140], { at: 1.3 });
      },
      ['friend', 'come', 'soon'],
      q(bi('Why did the stag not come down the hill?', 'बारहसिंगा पहाड़ी से नीचे क्यों नहीं आया?'), [w('He was too weak.'), w('He was angry.'), w('He was asleep.')], 0, bi('He was ill and too weak to walk down.', 'वह बीमार और बहुत कमज़ोर था।')),
    ),
  ],
};

const greedy: Lesson = {
  id: 'c4-english-ch5-greedy',
  section: 'story',
  title: bi('The grass disappears', 'घास ग़ायब हो जाती है'),
  steps: [
    step(
      'eat',
      bi('Before going home, the visitors ate the grass on the hill. "So soft and juicy!" they said.', 'घर लौटने से पहले मेहमानों ने पहाड़ी की घास खा ली। बोले: "कितनी नरम और रसीली!"'),
      d => {
        hillScene(d, true);
        pic(d, 'elephant', [250, G - 40], 40, 0.6, { facing: 'left' });
        say(d, [250, 60], 'So tender!', [255, 110], { at: 1.2 });
      },
      ['grass', 'elephant'],
    ),
    step(
      'spread',
      bi('News of the tasty grass spread. Every visitor ate some. Soon little grass was left.', 'स्वादिष्ट घास की ख़बर फैल गई। हर मेहमान थोड़ी घास खाता। जल्दी ही बहुत कम घास बची।'),
      d => {
        hillScene(d, false);
        on(d, 'giraffe', 230, 70, 0.4, { facing: 'left' });
        pic(d, 'rabbit', [290, G - 20], 20, 0.6, { facing: 'left' });
      },
      ['giraffe', 'grass'],
    ),
    step(
      'weak',
      bi('The stag had almost nothing to eat. Day by day he grew weaker.', 'बारहसिंगे के पास खाने को लगभग कुछ नहीं बचा। वह दिन-ब-दिन कमज़ोर होता गया।'),
      d => {
        hillScene(d, false, 0, 'grid');
        card(d, [250, 80], 'weaker', { size: 20, at: 1 });
      },
      ['weak'],
      q(bi('Why did the grass on the hill vanish?', 'पहाड़ी की घास ग़ायब क्यों हो गई?'), [w('Visitors ate it all.'), w('The sun burnt it.'), w('The stag ate it all.')], 0, bi('Every visitor ate the tender grass.', 'हर मेहमान ने नरम घास खा ली।')),
    ),
  ],
};

const recover: Lesson = {
  id: 'c4-english-ch5-recover',
  section: 'story',
  title: bi('Friends make it right', 'दोस्त गलती सुधारते हैं'),
  steps: [
    step(
      'ashamed',
      bi('The animals felt ashamed. Their greed made them forget their friend.', 'जानवरों को शर्म आई। लालच में वे अपने दोस्त को भूल गए थे।'),
      d => {
        hillScene(d, false, 0, 'grid');
        on(d, 'deer', 240, 40, 0.5, { facing: 'left' });
        card(d, [250, 70], 'ashamed', { size: 18, at: 1 });
      },
      ['ashamed', 'greedy'],
    ),
    step(
      'leaves',
      bi('They ate elsewhere in the forest and left the hill alone. Some brought him fresh leaves.', 'वे जंगल में दूसरी जगह खाने लगे और पहाड़ी को छोड़ दिया। कुछ उसके लिए ताज़े पत्ते लाए।'),
      d => {
        hillScene(d, false);
        on(d, 'giraffe', 240, 70, 0.4, { facing: 'left' });
        pic(d, 'leaves', [180, 120], 18, 0.8);
        arrow(d, [215, 120], [195, 120], { at: 1 });
      },
      ['fresh', 'friend'],
    ),
    step(
      'rain',
      bi('That week it rained well. The grass grew back, and slowly the stag got well again.', 'उस हफ़्ते ख़ूब बारिश हुई। घास फिर उग आई, और धीरे-धीरे बारहसिंगा ठीक हो गया।'),
      d => {
        pic(d, 'rain', [70, 60], 28);
        hillScene(d, true, 0.8);
        card(d, [250, 100], 'recovery', { size: 18, at: 1.6 });
      },
      ['rain', 'grow', 'recovery'],
    ),
    step(
      'lesson',
      bi('The lesson: nature has enough for everyone, but we must use it wisely.', 'सीख: प्रकृति में सबके लिए काफ़ी है, पर हमें उसका समझदारी से उपयोग करना चाहिए।'),
      d => {
        ground(d, G);
        pic(d, 'hillock', [160, G - 70], 70);
        pic(d, 'tree', [45, G - 40], 40, 0.2);
        pic(d, 'tree', [275, G - 40], 40, 0.3);
        card(d, [160, 40], 'enough for everyone', { size: 17, at: 0.8 });
      },
      ['nature', 'enough', 'share'],
      q(bi('What did the animals learn?', 'जानवरों ने क्या सीखा?'), [w('Use nature wisely.'), w('Eat as much as you can.'), w('Never visit friends.')], 0, bi('Nature has enough for all if we do not waste it.', 'बर्बाद न करें तो प्रकृति में सबके लिए काफ़ी है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (pages 47 to 49).

const words: Lesson = {
  id: 'c4-english-ch5-words',
  section: 'learn',
  title: bi('New words and describing words', 'नए शब्द और विशेषण'),
  steps: [
    step(
      'new',
      bi('lush: thick and green. tender: soft and young. recovery: getting well again.', 'lush: घना और हरा। tender: नरम और नया। recovery: फिर से ठीक होना।'),
      d => {
        [50, 90, 130].forEach((x, i) => pic(d, 'tree', [x, 120 - 40], 40, i * 0.1));
        d.text([90, 150], 'lush', { size: 18, role: 'accent', at: 0.5 });
        pic(d, 'leaves', [200, 90], 26, 0.7);
        d.text([200, 150], 'tender', { size: 18, role: 'accent', at: 0.9 });
        heart(d, [280, 90], 1.3, 1.1);
        d.text([280, 150], 'recovery', { size: 16, role: 'accent', at: 1.2 });
      },
      ['green', 'recovery'],
    ),
    step(
      'describe',
      bi('Describing words tell us more: a lush forest, tender grass, a shaded spot, healthy food.', 'विशेषण ज़्यादा बताते हैं: lush forest, tender grass, shaded spot, healthy food।'),
      d => {
        DESCRIBING.slice(0, 4).forEach(([p], i) => {
          const [a, b] = p.split(' ');
          const y = 50 + i * 46;
          d.text([150, y], a ?? '', { size: 20, role: 'accent', anchor: 'end', at: i * 0.4 });
          d.text([160, y], b ?? '', { size: 20, anchor: 'start', at: i * 0.4 + 0.1 });
        });
      },
      ['grass', 'food'],
    ),
    step(
      'meaning',
      bi('A speedy recovery means quick healing. A shaded spot is a cool place to rest.', 'speedy recovery = जल्दी ठीक होना। shaded spot = आराम की ठंडी, छाँव वाली जगह।'),
      d => {
        ground(d, G);
        pic(d, 'tree', [110, G - 60], 60);
        d.poly([[60, G], [160, G], [150, G - 10], [70, G - 10]], { role: 'tint', fill: 'tint', fillOpacity: 1, stroke: 1, at: 0.4 });
        on(d, 'stag', 110, 34, 0.6);
        card(d, [250, 100], 'shaded spot', { size: 16, at: 1 });
      },
      ['spot', 'recovery'],
      q(bi('What does tender grass mean?', 'tender grass का क्या मतलब है?'), [w('soft young grass'), w('dry old grass'), w('tall hard grass')], 0, bi('Tender means soft and young.', 'tender = नरम और नया।')),
    ),
  ],
};

const adverbs: Lesson = {
  id: 'c4-english-ch5-adverbs',
  section: 'learn',
  title: bi('Adverbs: how is it done?', 'क्रिया-विशेषण: काम कैसे हुआ?'),
  steps: [
    step(
      'warmly',
      bi('The stag greeted his friends warmly. Warmly tells how he greeted them.', 'The stag greeted his friends warmly. warmly बताता है कि वह कैसे मिला।'),
      d => {
        ground(d, G);
        on(d, 'stag', 100, 50);
        on(d, 'deer', 220, 40, 0.3, { facing: 'left' });
        heart(d, [160, 84], 1.2, 0.8);
        d.text([160, 40], 'how? warmly', { size: 18, role: 'accent', at: 1.1 });
      },
      ['adverb', 'meet'],
    ),
    step(
      'ly',
      bi('Many adverbs end in -ly: slowly, quickly, carefully. The rabbit quickly ate the carrots.', 'कई क्रिया-विशेषण -ly पर ख़त्म होते हैं: slowly, quickly, carefully. The rabbit quickly ate the carrots.'),
      d => {
        ground(d, G);
        pic(d, 'rabbit', [110, G - 30], 30);
        pic(d, 'carrot', [170, G - 16], 16, 0.3);
        ['slowly', 'quickly', 'carefully'].forEach((t, i) => card(d, [60 + i * 100, 50], t, { size: 16, at: 0.6 + i * 0.3 }));
      },
      ['adverb', 'carrot'],
    ),
    step(
      'how',
      bi('Adverbs that tell how: badly, cheerfully, quietly, carefully, fast, loudly.', 'कैसे बताने वाले: badly, cheerfully, quietly, carefully, fast, loudly।'),
      d => {
        MANNER.forEach((t, i) => d.text([90 + (i % 2) * 140, 50 + Math.floor(i / 2) * 50], t, { size: 18, role: 'accent', at: i * 0.2 }));
        d.text([160, 214], 'soon, early, nearby tell when or where.', { size: 14, at: 1.4 });
      },
      ['adverb'],
      q(bi('Which word tells HOW something is done?', 'कौन-सा शब्द बताता है कि काम कैसे हुआ?'), [w('carefully'), w('soon'), w('nearby')], 0, bi('carefully tells how. soon is when; nearby is where.', 'carefully = कैसे। soon = कब; nearby = कहाँ।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (pages 50 to 52): the monkeys' fast, and pronouns.

const monkeys: Lesson = {
  id: 'c4-english-ch5-monkeys',
  section: 'write',
  title: bi('The monkeys’ fast', 'बंदरों का उपवास'),
  steps: [
    step(
      'plan',
      bi('The monkey king says: "Let us fast today. No food till sunset!" The monkeys agree.', 'बंदरों का राजा कहता है: "आज उपवास करें। सूरज ढलने तक खाना नहीं!" बंदर मान जाते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'monkey', [80, G - 50], 50);
        say(d, [190, 60], ['Let us fast.', 'No food till sunset!'], [100, 120], { at: 0.6 });
        pic(d, 'monkey', [230, G - 36], 36, 1);
        pic(d, 'monkey', [290, G - 30], 30, 1.1);
      },
      ['fasting', 'monkey', 'sunset'],
    ),
    step(
      'bananas',
      bi('They collect bananas to eat after sunset. Holding them feels nice. Then they peel them, just to be ready.', 'वे सूरज ढलने के बाद खाने के लिए केले जमा करते हैं। पकड़कर अच्छा लगता है। फिर तैयारी में छील लेते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'monkey', [100, G - 40], 40);
        pic(d, 'banana', [150, G - 40], 14, 0.4);
        pic(d, 'monkey', [230, G - 40], 40, 0.6);
        pic(d, 'banana', [280, G - 40], 14, 0.9);
        pic(d, 'sun', [160, 40], 18, 1.1);
      },
      ['banana', 'monkey'],
    ),
    step(
      'bite',
      bi('"Just one bite!" Soon all the bananas are eaten. Fasting needs more self-control than they thought!', '"बस एक कौर!" जल्दी सारे केले ख़त्म। उपवास में जितना सोचा था उससे ज़्यादा संयम चाहिए!'),
      d => {
        ground(d, G);
        pic(d, 'monkey', [120, G - 50], 50);
        say(d, [220, 60], 'Just one bite!', [140, 110], { at: 0.5 });
        pic(d, 'banana', [200, G - 12], 12, 0.8, { rotate: 90 });
        pic(d, 'banana', [240, G - 12], 12, 0.9, { rotate: 70 });
      },
      ['banana', 'fasting'],
      q(bi('What did the monkeys learn?', 'बंदरों ने क्या सीखा?'), [w('Fasting needs self-control.'), w('Bananas grow fast.'), w('Kings never fast.')], 0, bi('They could not wait till sunset.', 'वे सूरज ढलने तक रुक नहीं पाए।')),
    ),
  ],
};

const pronouns: Lesson = {
  id: 'c4-english-ch5-pronouns',
  section: 'write',
  title: bi('He, she, his, her', 'सर्वनाम: he, she, his, her'),
  steps: [
    step(
      'he',
      bi('Kabir is my friend. He is nine years old. His hobby is drawing. We use he and his for a boy.', 'Kabir is my friend. He is nine years old. His hobby is drawing. लड़के के लिए he और his।'),
      d => {
        front(d, { at: [80, 200], height: 110, look: 'boy' });
        pic(d, 'brush', [130, 110], 18, 0.4);
        d.text([220, 80], 'He is nine.', { size: 18, at: 0.6 });
        d.text([220, 130], 'His hobby: drawing', { size: 15, at: 0.9 });
      },
      ['pronoun', 'friend', 'draw'],
    ),
    step(
      'she',
      bi('Meera is my best friend. She studies in Class 4. Her hobby is dancing. For a girl: she and her.', 'Meera is my best friend. She studies in Class 4. Her hobby is dancing. लड़की के लिए she और her।'),
      d => {
        front(d, { at: [80, 200], height: 110, look: 'girl', pose: 'star' });
        d.text([220, 80], 'She is in Class 4.', { size: 16, at: 0.6 });
        d.text([220, 130], 'Her hobby: dancing', { size: 15, at: 0.9 });
      },
      ['pronoun', 'best', 'dance'],
      q(bi('Fill in: Meera loves ___ dog.', 'भरो: Meera loves ___ dog.'), [w('her'), w('his'), w('he')], 0, bi('Meera is a girl, so her.', 'मीरा लड़की है, इसलिए her।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Speak and Let us Do (pages 53 and 54).

const share: Lesson = {
  id: 'c4-english-ch5-share',
  section: 'do',
  title: bi('Share the jalebis', 'जलेबियाँ बाँटो'),
  steps: [
    step(
      'bowl',
      bi('A big bowl of jalebis is in class. If a few take many, others get none.', 'कक्षा में जलेबियों का बड़ा कटोरा है। कुछ लोग बहुत ले लें तो दूसरों को नहीं मिलेगी।'),
      d => {
        pic(d, 'jalebis', [160, 90], 50);
        front(d, { at: [60, 214], height: 70, look: 'boy', pose: 'armsUp', start: 0.6 });
        front(d, { at: [260, 214], height: 70, look: 'girl', start: 0.8 });
        cross(d, [60, 110], 1.2, 12);
      },
      ['jalebi', 'bowl', 'share'],
    ),
    step(
      'fair',
      bi('Take one each, so there is enough for everyone. Like the grass: share nature’s gifts.', 'सब एक-एक लो, ताकि सबको मिले। घास की तरह: प्रकृति की चीज़ें बाँटो।'),
      d => {
        pic(d, 'jalebis', [160, 80], 40);
        spread(4, 70).forEach((x, i) => front(d, { at: [x, 214], height: 66, look: i % 2 ? 'girl' : 'boy', start: 0.4 + i * 0.15 }));
        tick(d, [160, 150], 1.3, 14);
      },
      ['share', 'enough'],
      q(bi('How can everyone get jalebis?', 'सबको जलेबी कैसे मिले?'), [w('Everyone takes one.'), w('The first child takes all.'), w('Nobody takes any.')], 0, bi('Sharing fairly leaves enough for all.', 'बराबर बाँटने से सबको मिलता है।')),
    ),
  ],
};

const thanks: Lesson = {
  id: 'c4-english-ch5-thank-you-card',
  section: 'do',
  title: bi('A thank-you card from the stag', 'बारहसिंगे का धन्यवाद कार्ड'),
  steps: [
    step(
      'front',
      bi('On the front: the stag with his friends in the forest.', 'कार्ड के आगे: जंगल में दोस्तों के साथ बारहसिंगा।'),
      d => {
        d.rect([40, 20], [280, 220], { stroke: 3 });
        d.line([50, 200], [270, 200], { role: 'grid', stroke: 2 });
        pic(d, 'stag', [160, 200 - 50], 50, 0.3);
        pic(d, 'rabbit', [80, 200 - 22], 22, 0.6);
        pic(d, 'giraffe', [235, 200 - 70], 70, 0.8, { facing: 'left' });
      },
      ['card', 'friend'],
    ),
    step(
      'inside',
      bi('Inside: "Dear friends, thank you for the fresh leaves. I feel better now. From: Stag"', 'अंदर: "प्रिय दोस्तों, ताज़े पत्तों के लिए धन्यवाद। अब मैं बेहतर हूँ। तुम्हारा: बारहसिंगा"'),
      d => {
        d.rect([40, 20], [280, 220], { stroke: 3 });
        d.text([60, 54], 'Dear friends,', { size: 16, anchor: 'start', at: 0.3 });
        d.text([60, 96], 'Thank you for the leaves.', { size: 15, anchor: 'start', at: 0.7 });
        d.text([60, 130], 'I feel better now.', { size: 15, anchor: 'start', at: 1.1 });
        d.text([260, 190], 'From: Stag', { size: 16, anchor: 'end', at: 1.5 });
      },
      ['thank you', 'card'],
      q(bi('Who sends this thank-you card?', 'यह धन्यवाद कार्ड कौन भेजता है?'), [w('the stag'), w('the giraffe'), w('the monkey king')], 0, bi('The stag thanks the friends who helped him.', 'बारहसिंगा मदद करने वाले दोस्तों को धन्यवाद देता है।')),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 4,
  subject: 'english',
  number: 5,
  topicId: 'class4.english.5',
  title: chapterTitle(4, 'english', 5),
  sections: [
    { id: 'story', title: bi('The story', 'कहानी'), ref: '5' },
    { id: 'learn', title: bi('Words', 'शब्द'), ref: '5' },
    { id: 'write', title: bi('Let us write', 'आओ लिखें'), ref: '5' },
    { id: 'do', title: bi('Share and thank', 'बाँटो और धन्यवाद दो'), ref: '5' },
  ],
  lessons: [kind, ill, greedy, recover, words, adverbs, monkeys, pronouns, share, thanks],
};
