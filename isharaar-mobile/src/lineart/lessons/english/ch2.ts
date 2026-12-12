/**
 * Class 6 English, chapter 2: Friendship (मित्रता). Book: Class_6_Books/English/fepr102.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `english-ch2-`. Test: __tests__/lineart/english/chapter2.test.ts.
 *
 * Three pieces in the book's order: the story "The Unlikely Best Friends" (Gajaraj and Buntee), the poem
 * "A Friend's Prayer" and the story "The Chair" (Mario), each with the words and grammar of its "Let us learn".
 */
import { animal, front, ground, glyph, person, thing, type Glyph } from '@/lineart/gen/figures';
import { arrow, bubble, box, cap, cross, sound, tick } from '@/lineart/gen/english/ch123-kit';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** Facts of the stories that the pictures and the chapter test share. */
export const FACTS = { friendsMarioKept: 3, daysNoEating: 3, weeksTarra: 3 } as const;

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** A small heart in the unit box. */
const heart: Glyph = p => {
  p.line([[0, 0.8], [-0.9, -0.1], [-0.7, -0.7], [-0.25, -0.7], [0, -0.35], [0.25, -0.7], [0.7, -0.7], [0.9, -0.1]], 'accent', 3.5, true);
};

/** An invisible chair: a dashed outline in the unit box. */
const chairOutline: Glyph = p => {
  p.line([[-0.5, -0.9], [-0.5, 0.1], [0.5, 0.1], [0.5, 0.9]], 'ink', 3, false);
  p.line([[-0.5, 0.1], [-0.5, 0.9]], 'ink', 3, false);
  p.line([[-0.5, -0.9], [-0.1, -0.9]], 'ink', 3, false);
};

const storyWords: Lesson = {
  id: 'english-ch2-story-words',
  section: 'gajaraj',
  title: cap('Words of the story', 'कहानी के शब्द'),
  steps: [
    step(
      'mahout',
      cap('mahout: the elephant trainer. He fed Gajaraj and gave him a bath every day. He was a good caretaker, but not a friend.', 'mahout (महावत): हाथी का प्रशिक्षक। वह गजराज को खाना देता और रोज़ नहलाता था। वह अच्छा देखभाल करने वाला था, पर दोस्त नहीं।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [215, 196], scale: 1.7, facing: 'left' });
        person(d, { at: [80, 196], pose: 'hold', look: 'adult', height: 110 });
        d.text([80, 54], 'mahout', { size: 22, at: 1, role: 'accent' });
        thing(d, 'food', { at: [120, 150], size: 9, start: 1.2 });
      },
      ['elephant', 'food'],
    ),
    step(
      'stray',
      cap('stray: came by mistake. A tired, hungry dog strayed into the stable.', 'stray (भटका हुआ): ग़लती से आ गया। एक थका, भूखा कुत्ता अस्तबल में आ भटका।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [215, 196], size: 55 });
        animal(d, 'dog', { at: [90, 196], scale: 1.2, action: 'walk' });
        arrow(d, [130, 150], [175, 150], { at: 0.8 });
        d.text([100, 54], 'stray', { size: 22, at: 1.2, role: 'accent' });
      },
      ['dog'],
    ),
    step(
      'yelped',
      cap('yelped: cried out. The dog yelped because he hated taking showers. wagged: moved from side to side.', 'yelped (चीख़ा): ज़ोर से चिल्लाया। कुत्ता चीख़ा क्योंकि उसे नहाना पसंद नहीं था। wagged (हिलाई): दाएँ-बाएँ हिलाई।'),
      d => {
        ground(d);
        animal(d, 'dog', { at: [110, 196], scale: 1.4 });
        sound(d, [150, 150], 0.5);
        d.text([110, 54], 'yelped', { size: 22, at: 0.8, role: 'accent' });
        d.text([240, 130], 'Yelp!', { size: 20, at: 1.2 });
      },
      ['dog'],
    ),
  ],
};

const storyMeet: Lesson = {
  id: 'english-ch2-story-meet',
  section: 'gajaraj',
  title: cap('Gajaraj finds a friend', 'गजराज को दोस्त मिला'),
  steps: [
    step(
      'sad',
      cap('Gajaraj the elephant lived in the best booth of the royal stables. He was sad because he had no friends.', 'हाथी गजराज शाही अस्तबल की सबसे अच्छी जगह रहता था। वह उदास था क्योंकि उसका कोई दोस्त नहीं था।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [100, 196], size: 55 });
        animal(d, 'elephant', { at: [215, 196], scale: 1.7, facing: 'left', start: 0.5 });
        d.text([225, 60], 'sad', { size: 22, at: 1.2, role: 'accent' });
        d.text([225, 82], 'no friend', { size: 16, at: 1.5 });
      },
      ['elephant', 'friend'],
    ),
    step(
      'share',
      cap('One evening a tired, hungry dog came into the stable. Gajaraj pushed some food towards the dog.', 'एक शाम एक थका, भूखा कुत्ता अस्तबल में आया। गजराज ने अपना कुछ खाना कुत्ते की ओर बढ़ा दिया।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [225, 196], scale: 1.6, facing: 'left' });
        animal(d, 'dog', { at: [85, 196], scale: 1.2, action: 'sit', start: 0.6 });
        thing(d, 'food', { at: [150, 183], size: 9, start: 1, move: { at: 1.2, dur: 0.8, translate: [-35, 0] } });
        arrow(d, [175, 140], [125, 140], { at: 1.4 });
      },
      ['food', 'dog', 'share'],
    ),
    step(
      'sleep',
      cap('The dog wagged his tail to say thanks. He ate the food and fell asleep. Gajaraj liked the company.', 'कुत्ते ने पूँछ हिलाकर धन्यवाद कहा। उसने खाना खाया और सो गया। गजराज को उसका साथ अच्छा लगा।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [225, 196], scale: 1.6, facing: 'left' });
        animal(d, 'dog', { at: [100, 196], scale: 1.2, action: 'sit' });
        d.text([100, 120], 'Z z z', { size: 20, at: 0.8, role: 'accent' });
        thing(d, 'bowl', { at: [150, 186], size: 10, start: 0.3 });
        glyph(d, heart, { at: [225, 60], size: 14, start: 1.4 });
      },
      ['happy', 'dog'],
      q(cap('Why did the dog wag his tail?', 'कुत्ते ने पूँछ क्यों हिलाई?'), [cap('to say thanks', 'धन्यवाद कहने के लिए'), cap('to ask for a bath', 'नहाने के लिए'), cap('to scare Gajaraj', 'गजराज को डराने के लिए')], 0, cap('He wagged his tail to convey thanks for the food.', 'उसने खाने के लिए धन्यवाद जताने को पूँछ हिलाई।')),
    ),
  ],
};

const storyTogether: Lesson = {
  id: 'english-ch2-story-together',
  section: 'gajaraj',
  title: cap('Gajaraj and Buntee together', 'गजराज और बंटी साथ-साथ'),
  steps: [
    step(
      'bath',
      cap('The dog went with Gajaraj to the bath. The elephant splashed water on his friend with his trunk. The dog yelped.', 'कुत्ता गजराज के साथ नहाने गया। हाथी ने सूँड़ से दोस्त पर पानी उछाला। कुत्ता चीख़ा।'),
      d => {
        ground(d);
        thing(d, 'water', { at: [160, 196], size: 45 });
        animal(d, 'elephant', { at: [225, 190], scale: 1.5, facing: 'left' });
        animal(d, 'dog', { at: [80, 190], scale: 1.1 });
        thing(d, 'drop', { at: [150, 120], size: 7, start: 0.6, move: { at: 0.8, dur: 0.8, translate: [-40, 25] } });
        thing(d, 'drop', { at: [165, 105], size: 7, start: 0.9, move: { at: 1.1, dur: 0.8, translate: [-45, 35] } });
      },
      ['elephant', 'dog', 'water'],
    ),
    step(
      'ride',
      cap('On the way home the elephant lifted the dog with his trunk and put him on his back. The dog was delighted.', 'लौटते समय हाथी ने कुत्ते को सूँड़ से उठाकर अपनी पीठ पर बैठा लिया। कुत्ता बहुत खुश हुआ।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [160, 196], scale: 1.8, facing: 'left' });
        animal(d, 'dog', { at: [175, 142], scale: 0.8, action: 'sit', start: 0.8 });
        d.text([160, 50], 'delighted', { size: 20, at: 1.4, role: 'accent' });
      },
      ['happy', 'elephant'],
    ),
    step(
      'farmer',
      cap('A farmer saw the dog and called "Buntee!". The dog ran to him. The farmer tied a rope round his neck and took him home.', 'एक किसान ने कुत्ते को देखा और "बंटी!" पुकारा। कुत्ता उसके पास दौड़ गया। किसान ने गले में रस्सी बाँधकर उसे घर ले लिया।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'hold', look: 'adult', height: 115 });
        animal(d, 'dog', { at: [175, 196], scale: 1.1, start: 0.6 });
        d.line([120, 130], [160, 165], { role: 'accent', stroke: 3, at: 1, dur: 0.5, dash: true });
        bubble(d, [215, 50], 'Buntee!', [135, 95], { at: 0.4, w: 100 });
        animal(d, 'elephant', { at: [270, 196], scale: 0.9, facing: 'left', dash: true, start: 1.3 });
      },
      ['farmer', 'dog'],
      q(cap('Who did the dog belong to?', 'कुत्ता किसका था?'), [cap('the farmer', 'किसान का'), cap('the mahout', 'महावत का'), cap('the king', 'राजा का')], 0, cap('The farmer was looking for his dog Buntee.', 'किसान अपने कुत्ते बंटी को ढूँढ रहा था।')),
    ),
  ],
};

const storyEnd: Lesson = {
  id: 'english-ch2-story-end',
  section: 'gajaraj',
  title: cap('Apart and together again', 'बिछड़ना और फिर मिलना'),
  steps: [
    step(
      'miss',
      cap('Gajaraj did not touch his food for days. The mahout was worried. He felt Gajaraj missed his friend.', 'गजराज ने कई दिन खाना नहीं छुआ। महावत चिंतित था। उसे लगा कि गजराज अपने दोस्त को याद कर रहा है।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [220, 196], scale: 1.6, facing: 'left' });
        thing(d, 'bowl', { at: [120, 186], size: 12 });
        thing(d, 'food', { at: [120, 172], size: 7, start: 0.5 });
        cross(d, [120, 130], 1, 12);
        person(d, { at: [50, 196], pose: 'stand', look: 'adult', height: 100, start: 0.6 });
        d.text([220, 60], 'missing', { size: 20, at: 1.5, role: 'accent' });
      },
      ['elephant', 'missing', 'food'],
    ),
    step(
      'free',
      cap('At the farmer\'s house Buntee also did not eat. The farmer removed the rope and said: "go to him."', 'किसान के घर बंटी ने भी खाना नहीं खाया। किसान ने रस्सी खोल दी और कहा: "उसके पास जाओ।"'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'point', look: 'adult', height: 115 });
        animal(d, 'dog', { at: [180, 196], scale: 1.1, action: 'sit', start: 0.4 });
        d.line([120, 140], [165, 165], { role: 'accent', stroke: 3, dash: true, at: 0.8, hideAt: 1.6 });
        arrow(d, [205, 150], [265, 150], { at: 1.8 });
      },
      ['farmer', 'dog'],
    ),
    step(
      'reunion',
      cap('The dog ran back to the stable. Gajaraj lifted him and gave him a happy swing. Then both ate.', 'कुत्ता भागकर अस्तबल लौट आया। गजराज ने उसे उठाकर खुशी से झुलाया। फिर दोनों ने साथ खाया।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [190, 196], scale: 1.7, facing: 'left' });
        animal(d, 'dog', { at: [130, 110], scale: 0.9, action: 'jump', start: 0.8 });
        glyph(d, heart, { at: [160, 50], size: 14, start: 1.4 });
        d.text([60, 160], 'joyous', { size: 18, at: 1.6, role: 'accent' });
      },
      ['happy', 'friend'],
      q(cap('Why did Gajaraj not eat his food?', 'गजराज ने खाना क्यों नहीं खाया?'), [cap('He missed his friend.', 'उसे दोस्त की याद आ रही थी।'), cap('He had a toothache.', 'उसके दाँत में दर्द था।'), cap('The food was cold.', 'खाना ठंडा था।')], 0, cap('The mahout guessed that Gajaraj was missing the dog.', 'महावत ने समझा कि गजराज कुत्ते को याद कर रहा है।')),
    ),
    step(
      'two',
      cap('"It\'s not only Gajaraj who has found a friend," said the mahout. "I\'ve also found one." The mahout and the farmer became friends too.', 'महावत ने कहा: "दोस्त सिर्फ़ गजराज को नहीं मिला, मुझे भी मिला।" महावत और किसान भी दोस्त बन गए।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'stand', look: 'adult', height: 110 });
        person(d, { at: [135, 196], pose: 'stand', look: 'adult', height: 110, facing: 'left', start: 0.3 });
        animal(d, 'elephant', { at: [245, 196], scale: 1.2, facing: 'left', start: 0.6 });
        animal(d, 'dog', { at: [180, 196], scale: 0.8, start: 0.8 });
        d.text([108, 54], 'friends', { size: 20, at: 1.2, role: 'accent' });
      },
      ['friend', 'together'],
    ),
  ],
};

const oppositesLesson: Lesson = {
  id: 'english-ch2-opposites',
  section: 'gajaraj',
  title: cap('Opposites with un-, in-, dis-, mis-', 'un-, in-, dis-, mis- से विपरीत शब्द'),
  steps: [
    step(
      'sad-joy',
      cap('Gajaraj was sad without a friend. When he met Buntee he was filled with joy. "Sad" and "joy" are opposites.', 'दोस्त के बिना गजराज उदास था। बंटी से मिलकर वह खुशी से भर गया। sad और joy विपरीत शब्द हैं।'),
      d => {
        box(d, [80, 100], 'sad', { size: 22, at: 0.2 });
        box(d, [240, 100], 'joy', { size: 22, at: 0.8, role: 'primary' });
        d.line([135, 100], [185, 100], { role: 'accent', stroke: 3, at: 0.6, dur: 0.5 });
        d.line([135, 92], [185, 108], { role: 'accent', stroke: 3, at: 0.9, dur: 0.4 });
        d.text([160, 170], 'opposites', { size: 20, at: 1.3, role: 'accent' });
      },
      ['happy'],
    ),
    step(
      'un',
      cap('Add a few letters before a word to make its opposite. un- + happy = unhappy. un- + kind = unkind.', 'शब्द के पहले कुछ अक्षर जोड़कर विपरीत शब्द बनता है। un- + happy = unhappy। un- + kind = unkind।'),
      d => {
        d.text([45, 70], 'un', { size: 24, at: 0.3, role: 'accent' });
        d.text([80, 70], '+', { size: 22, at: 0.4 });
        d.text([130, 70], 'happy', { size: 22, at: 0.5 });
        d.text([245, 70], '= unhappy', { size: 22, at: 1 });
        d.text([45, 140], 'un', { size: 24, at: 1.5, role: 'accent' });
        d.text([80, 140], '+', { size: 22, at: 1.6 });
        d.text([125, 140], 'kind', { size: 22, at: 1.7 });
        d.text([240, 140], '= unkind', { size: 22, at: 2.2 });
      },
      ['happy'],
      q(cap('The opposite of "kind" is...', '"kind" का विपरीत शब्द है...'), [cap('unkind', 'unkind'), cap('inkind', 'inkind'), cap('miskind', 'miskind')], 0, cap('We add un- before kind: unkind.', 'kind के पहले un- लगाते हैं: unkind।')),
    ),
    step(
      'others',
      cap('Other starts: in- (incorrect), dis- (disconnect, disappear), mis- (misuse). Each one changes the meaning.', 'और भी शुरुआती अक्षर: in- (incorrect), dis- (disconnect, disappear), mis- (misuse)। हर एक अर्थ बदल देता है।'),
      d => {
        d.text([80, 60], 'in + correct', { size: 18, at: 0.3 });
        d.text([240, 60], 'incorrect', { size: 18, at: 0.6, role: 'accent' });
        d.text([80, 105], 'dis + appear', { size: 18, at: 1 });
        d.text([240, 105], 'disappear', { size: 18, at: 1.3, role: 'accent' });
        d.text([80, 150], 'mis + use', { size: 18, at: 1.7 });
        d.text([240, 150], 'misuse', { size: 18, at: 2, role: 'accent' });
        d.text([160, 60], '=', { size: 18, at: 0.6 });
        d.text([160, 105], '=', { size: 18, at: 1.3 });
        d.text([160, 150], '=', { size: 18, at: 2 });
      },
      [],
    ),
  ],
};

const tensesLesson: Lesson = {
  id: 'english-ch2-past-tenses',
  section: 'gajaraj',
  title: cap('Three forms of past tense', 'भूतकाल के तीन रूप'),
  steps: [
    step(
      'simple',
      cap('Simple past: the action happened earlier. Use the second form of the verb, or add -d or -ed. The mahout noticed the dog.', 'Simple past: काम पहले हो चुका। क्रिया का दूसरा रूप या -d, -ed लगाते हैं। The mahout noticed the dog।'),
      d => {
        d.line([30, 120], [290, 120], { role: 'grid', stroke: 2.5 });
        d.line([230, 108], [230, 132], { stroke: 3, at: 0.2 });
        d.text([230, 152], 'now', { size: 16, at: 0.3 });
        d.circle([110, 120], 8, { role: 'accent', fill: 'accent', stroke: 3, at: 0.6 });
        d.text([110, 90], 'noticed', { size: 20, at: 0.9, role: 'accent' });
        d.text([110, 152], 'earlier', { size: 16, at: 1.2 });
      },
      [],
    ),
    step(
      'progressive',
      cap('Past progressive: the action was going on and did not finish. was/were + verb + ing. Gajaraj was munching.', 'Past progressive: काम चल रहा था, पूरा नहीं हुआ। was/were + क्रिया + ing। Gajaraj was munching।'),
      d => {
        d.line([30, 120], [290, 120], { role: 'grid', stroke: 2.5 });
        d.line([230, 108], [230, 132], { stroke: 3, at: 0.2 });
        d.text([230, 152], 'now', { size: 16, at: 0.3 });
        arrow(d, [60, 120], [185, 120], { at: 0.6 });
        d.text([120, 88], 'was munching', { size: 20, at: 1.2, role: 'accent' });
        d.text([120, 152], 'going on', { size: 16, at: 1.5 });
      },
      [],
    ),
    step(
      'perfect',
      cap('Past perfect: the action was completed before another past action. had + third form. The farmer had tied the dog.', 'Past perfect: काम दूसरे भूतकाल के काम से पहले पूरा हो चुका। had + क्रिया का तीसरा रूप। The farmer had tied the dog।'),
      d => {
        d.line([30, 120], [290, 120], { role: 'grid', stroke: 2.5 });
        d.circle([90, 120], 8, { role: 'accent', fill: 'accent', stroke: 3, at: 0.4 });
        d.text([90, 90], 'had tied', { size: 18, at: 0.7, role: 'accent' });
        d.circle([200, 120], 8, { fill: 'ink', stroke: 3, at: 1.2 });
        d.text([200, 90], 'noticed', { size: 18, at: 1.5 });
        d.text([90, 152], '1st', { size: 16, at: 1.8 });
        d.text([200, 152], '2nd', { size: 16, at: 2 });
      },
      [],
      q(cap('Which one is past progressive?', 'इनमें past progressive कौन सा है?'), [cap('was missing', 'was missing'), cap('missed', 'missed'), cap('had missed', 'had missed')], 0, cap('was/were + verb + ing shows an action that was going on.', 'was/were + क्रिया + ing चलता हुआ भूतकाल दिखाता है।')),
    ),
  ],
};

const neitherLesson: Lesson = {
  id: 'english-ch2-neither-either',
  section: 'gajaraj',
  title: cap('Neither ... nor, either ... or', 'Neither ... nor और either ... or का प्रयोग'),
  steps: [
    step(
      'neither',
      cap('Neither ... nor joins two negative choices. "Neither Shikha nor Anuj likes to tell stories." Both do not.', 'Neither ... nor दो नकारात्मक विकल्प जोड़ता है। "Neither Shikha nor Anuj likes to tell stories।" दोनों को पसंद नहीं।'),
      d => {
        ground(d);
        front(d, { at: [95, 196], pose: 'stand', look: 'girl', height: 105 });
        front(d, { at: [225, 196], pose: 'stand', look: 'boy', height: 105, start: 0.4 });
        cross(d, [95, 70], 1, 12);
        cross(d, [225, 70], 1.3, 12);
        d.text([95, 46], 'Shikha', { size: 16, at: 0.8 });
        d.text([225, 46], 'Anuj', { size: 16, at: 0.8 });
        d.text([160, 120], 'nor', { size: 20, at: 1.6, role: 'accent' });
      },
      [],
    ),
    step(
      'either',
      cap('Either ... or chooses one of two. "Either Bhavesh or Abha made this painting." One of them made it.', 'Either ... or दो में से एक चुनता है। "Either Bhavesh or Abha made this painting।" दोनों में से एक ने बनाया।'),
      d => {
        ground(d);
        front(d, { at: [95, 196], pose: 'stand', look: 'boy', height: 105 });
        front(d, { at: [225, 196], pose: 'stand', look: 'girl', height: 105, start: 0.4 });
        thing(d, 'palette', { at: [160, 130], size: 22, start: 0.8 });
        d.text([95, 46], 'Bhavesh', { size: 16, at: 0.8 });
        d.text([225, 46], 'Abha', { size: 16, at: 0.8 });
        d.text([160, 80], '?', { size: 30, at: 1.4, role: 'accent' });
        d.text([160, 176], 'or', { size: 20, at: 1.6, role: 'accent' });
      },
      [],
      q(cap('"___ Rohit ___ I want to play football." (both say no)', '"___ Rohit ___ I want to play football।" (दोनों नहीं चाहते)'), [cap('Neither ... nor', 'Neither ... nor'), cap('Either ... or', 'Either ... or')], 0, cap('Both do not want it, so we use neither ... nor.', 'दोनों नहीं चाहते, इसलिए neither ... nor।')),
    ),
  ],
};

const prayerWords: Lesson = {
  id: 'english-ch2-prayer-words',
  section: 'prayer',
  title: cap('Words of the poem', 'कविता के शब्द'),
  steps: [
    step(
      'blessed',
      cap('"I feel I\'m blessed" means I feel lucky and thankful. Similar words: grateful, thankful.', '"I feel I\'m blessed" यानी मैं भाग्यशाली और आभारी महसूस करती हूँ। मिलते-जुलते शब्द: grateful, thankful।'),
      d => {
        front(d, { at: [160, 196], pose: 'namaste', look: 'girl', height: 115 });
        glyph(d, heart, { at: [160, 52], size: 16, start: 0.8 });
        d.text([70, 100], 'blessed', { size: 20, at: 1.2, role: 'accent' });
        d.text([250, 100], 'thankful', { size: 20, at: 1.6 });
      },
      ['prayer', 'special'],
    ),
    step(
      'loyal',
      cap('loyal: stays with you even when you make a mistake. helpful: helps you. kind: speaks and acts gently.', 'loyal (वफ़ादार): तुम्हारी ग़लती पर भी साथ रहता है। helpful (मददगार): मदद करता है। kind (दयालु): नरमी से बोलता है।'),
      d => {
        box(d, [90, 70], 'loyal', { size: 20, at: 0.2, w: 100 });
        box(d, [230, 70], 'helpful', { size: 20, at: 0.8, w: 100 });
        box(d, [160, 150], 'kind', { size: 20, at: 1.4, w: 100 });
        glyph(d, heart, { at: [90, 110], size: 12, start: 0.6 });
        thing(d, 'book', { at: [230, 110], size: 12, start: 1.2 });
        glyph(d, heart, { at: [160, 190], size: 12, start: 1.8 });
      },
      ['special'],
    ),
    step(
      'honest',
      cap('honest: never lies. caring: thinks about others\' feelings. A true friend is honest and caring.', 'honest (ईमानदार): कभी झूठ नहीं बोलता। caring (परवाह करने वाला): दूसरों की भावनाओं का ध्यान रखता है। सच्चा दोस्त ईमानदार और परवाह करने वाला होता है।'),
      d => {
        box(d, [90, 80], 'honest', { size: 20, at: 0.2, w: 110 });
        tick(d, [160, 80], 0.8);
        d.text([230, 80], 'no lies', { size: 16, at: 1 });
        box(d, [90, 150], 'caring', { size: 20, at: 1.4, w: 110 });
        glyph(d, heart, { at: [185, 150], size: 12, start: 2 });
        d.text([240, 150], 'feelings', { size: 16, at: 2.2 });
      },
      ['honest'],
      q(cap('"My friend never lies. She is an ___ person."', '"My friend never lies. She is an ___ person।"'), [cap('honest', 'honest'), cap('loyal', 'loyal'), cap('caring', 'caring')], 0, cap('A person who never lies is honest.', 'जो कभी झूठ नहीं बोलता वह honest है।')),
    ),
  ],
};

const prayerPoem: Lesson = {
  id: 'english-ch2-prayer-poem',
  section: 'prayer',
  title: cap('The poem "A Friend\'s Prayer"', 'कविता "A Friend\'s Prayer"'),
  steps: [
    step(
      'important',
      cap('The poet prays that friendship will always be the most important thing to her. A prayer is a wish for something good.', 'कवयित्री प्रार्थना करती है कि दोस्ती उसके लिए हमेशा सबसे ज़रूरी रहे। प्रार्थना किसी अच्छी चीज़ की इच्छा है।'),
      d => {
        front(d, { at: [100, 196], pose: 'namaste', look: 'girl', height: 115 });
        front(d, { at: [210, 196], pose: 'stand', look: 'girl', height: 115, start: 0.4 });
        glyph(d, heart, { at: [155, 85], size: 20, start: 0.9 });
        d.text([155, 42], 'friendship', { size: 20, at: 1.4, role: 'accent' });
      },
      ['prayer', 'friendship'],
    ),
    step(
      'wishes',
      cap('"I\'ll try all that a friend can do to make their wishes come true." She wants to do more than share hopes and plans.', '"I\'ll try all that a friend can do to make their wishes come true।" वह आशाएँ और योजनाएँ बाँटने से भी ज़्यादा करना चाहती है।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'hold', look: 'girl', height: 110 });
        person(d, { at: [200, 196], pose: 'stand', look: 'girl', height: 110, facing: 'left', start: 0.4 });
        thing(d, 'star', { at: [230, 60], size: 14, start: 1 });
        arrow(d, [120, 100], [195, 100], { at: 1.4 });
        d.text([160, 62], 'wish', { size: 18, at: 1.2 });
      },
      ['friend', 'share'],
    ),
    step(
      'heart',
      cap('"Let me use my heart to see." She wants to feel what a friend needs. "Love my friends the way they are": she does not judge.', '"Let me use my heart to see।" वह समझना चाहती है कि दोस्त को क्या चाहिए। "Love my friends the way they are": वह दोस्तों को परखती नहीं।'),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'stand', look: 'girl', height: 85 });
        front(d, { at: [160, 196], pose: 'armsUp', look: 'boy', height: 115, start: 0.3 });
        front(d, { at: [230, 196], pose: 'stand', look: 'girl', height: 100, start: 0.6 });
        glyph(d, heart, { at: [160, 50], size: 16, start: 1.2 });
        d.text([160, 214], 'as they are', { size: 16, at: 1.6 });
      },
      ['friend', 'special'],
      q(cap('"Love my friends the way they are" means...', '"Love my friends the way they are" का अर्थ है...'), [cap('accept them as they are', 'उन्हें जैसे हैं वैसे स्वीकार करना'), cap('change them first', 'पहले उन्हें बदलना'), cap('judge them from afar', 'दूर से परखना')], 0, cap('A true friend accepts a friend with all their qualities.', 'सच्चा दोस्त दोस्त को उसके सब गुणों के साथ अपनाता है।')),
    ),
  ],
};

const chairBet: Lesson = {
  id: 'english-ch2-chair-bet',
  section: 'chair',
  title: cap('Mario and the invisible chair', 'मारियो और अदृश्य कुर्सी'),
  steps: [
    step(
      'boast',
      cap('Mario loved to have lots of friends. He showed off, always talking about how many friends he had at school.', 'मारियो को बहुत सारे दोस्त पसंद थे। वह शेखी बघारता था और हमेशा बताता था कि स्कूल में उसके कितने दोस्त हैं।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'say', look: 'boy', height: 115 });
        bubble(d, [215, 70], 'So many friends!', [125, 100], { at: 0.5, w: 170 });
        [200, 230, 260].forEach((x, i) => person(d, { at: [x, 196], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 60, start: 1.2 + i * 0.2 }));
      },
      ['friend'],
    ),
    step(
      'bet',
      cap('Grandfather said: "I bet you a fruit chaat. Many of them are only companions." Mario accepted the bet.', 'दादाजी ने कहा: "मैं शर्त लगाता हूँ, फल चाट की। उनमें से कई सिर्फ़ साथी हैं।" मारियो ने शर्त मान ली।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 100 });
        person(d, { at: [200, 196], pose: 'say', look: 'adult', height: 115, facing: 'left', start: 0.4 });
        thing(d, 'bowl', { at: [140, 60], size: 14, start: 1 });
        d.text([140, 36], 'fruit chaat', { size: 16, at: 1.3 });
      },
      ['grandfather'],
    ),
    step(
      'chair',
      cap('Grandfather gave Mario a very special chair from the attic. It was invisible, so it was tricky to sit on it.', 'दादाजी ने मारियो को ऊपर कमरे से एक ख़ास कुर्सी दी। वह अदृश्य थी, इसलिए उस पर बैठना मुश्किल था।'),
      d => {
        ground(d);
        glyph(d, chairOutline, { at: [160, 150], size: 40, start: 0.4 });
        d.text([160, 52], 'invisible', { size: 22, at: 1, role: 'accent' });
        d.text([160, 214], 'special chair', { size: 16, at: 1.4 });
      },
      ['chair', 'magic'],
      q(cap('What kind of chair did Grandfather give?', 'दादाजी ने कैसी कुर्सी दी?'), [cap('an invisible chair', 'अदृश्य कुर्सी'), cap('a golden chair', 'सोने की कुर्सी'), cap('a broken chair', 'टूटी कुर्सी')], 0, cap('The chair was invisible and special.', 'कुर्सी अदृश्य और ख़ास थी।')),
    ),
  ],
};

const chairTest: Lesson = {
  id: 'english-ch2-chair-test',
  section: 'chair',
  title: cap('The magic chair test', 'जादुई कुर्सी की परीक्षा'),
  steps: [
    step(
      'fall',
      cap('At school Mario tried to sit on the chair. He missed and fell. The classmates laughed. He tried again and again.', 'स्कूल में मारियो ने कुर्सी पर बैठने की कोशिश की। वह चूक गया और गिर पड़ा। सहपाठी हँसे। उसने बार-बार कोशिश की।'),
      d => {
        ground(d);
        glyph(d, chairOutline, { at: [55, 165], size: 26, start: 0.2 });
        person(d, { at: [90, 190], pose: 'stand', look: 'boy', height: 80, rotate: 90, start: 0.4 });
        [215, 245, 275].forEach((x, i) => {
          person(d, { at: [x, 196], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 80, facing: 'left', start: 0.6 + i * 0.2 });
        });
        d.text([245, 90], 'Ha ha!', { size: 20, at: 1.4 });
      },
      ['chair', 'false'],
    ),
    step(
      'hold',
      cap('At last he sat, hanging in mid-air. Three friends, Guneet, Asma and Deepa, were holding him up. Others only made fun of him.', 'आख़िर वह हवा में बैठा रहा। तीन दोस्त, गुनीत, अस्मा और दीपा, उसे थामे थे। बाकी बस उसका मज़ाक उड़ा रहे थे।'),
      d => {
        ground(d);
        person(d, { at: [140, 150], pose: 'sit', look: 'boy', height: 100 });
        [95, 140, 185].forEach((x, i) => {
          person(d, { at: [x, 196], pose: 'catch', look: i === 1 ? 'boy' : 'girl', height: 70, start: 0.5 + i * 0.2 });
        });
        d.text([140, 40], 'real friends', { size: 20, at: 1.5, role: 'accent' });
        tick(d, [245, 44], 1.8);
        person(d, { at: [260, 196], pose: 'stand', look: 'boy', height: 70, start: 1 });
        cross(d, [260, 100], 2, 10);
      },
      ['friend', 'true'],
      q(cap('Who held Mario up?', 'मारियो को किसने थामा?'), [cap('Guneet, Asma and Deepa', 'गुनीत, अस्मा और दीपा'), cap('the whole class', 'पूरी कक्षा ने'), cap('his grandfather', 'उसके दादाजी ने')], 0, cap('Three friends cared for him; the others laughed.', 'तीन दोस्तों ने उसकी परवाह की; बाकी हँसे।')),
    ),
    step(
      'lesson',
      cap('True friends are those who care for us. A friend does not enjoy our bad luck. Mario won the bet and ate fruit chaat.', 'सच्चे दोस्त वे हैं जो हमारी परवाह करते हैं। दोस्त हमारी बुरी क़िस्मत में खुश नहीं होता। मारियो शर्त जीता और फल चाट खाई।'),
      d => {
        ground(d);
        [70, 125, 180, 235].forEach((x, i) => front(d, { at: [x, 196], pose: i % 2 ? 'armsUp' : 'wave', look: i === 0 ? 'boy' : i === 2 ? 'boy' : 'girl', height: 90, start: i * 0.3 }));
        thing(d, 'bowl', { at: [152, 60], size: 14, start: 1.4 });
        d.text([152, 36], 'friends for life', { size: 18, at: 1.6, role: 'accent' });
      },
      ['friend', 'life'],
    ),
  ],
};

const suffixLesson: Lesson = {
  id: 'english-ch2-suffixes',
  section: 'chair',
  title: cap('Root words and suffixes', 'मूल शब्द और प्रत्यय'),
  steps: [
    step(
      'split',
      cap('A root word is the main word. A suffix comes after it. friend + ly = friendly. sudden + ly = suddenly.', 'मूल शब्द मुख्य शब्द है। प्रत्यय (suffix) उसके बाद आता है। friend + ly = friendly। sudden + ly = suddenly।'),
      d => {
        d.text([70, 70], 'friend', { size: 22, at: 0.2 });
        d.text([125, 70], '+', { size: 22, at: 0.4 });
        d.text([155, 70], 'ly', { size: 24, at: 0.6, role: 'accent' });
        d.text([245, 70], '= friendly', { size: 22, at: 1 });
        d.text([70, 140], 'sudden', { size: 22, at: 1.5 });
        d.text([125, 140], '+', { size: 22, at: 1.7 });
        d.text([155, 140], 'ly', { size: 24, at: 1.9, role: 'accent' });
        d.text([245, 140], '= suddenly', { size: 22, at: 2.3 });
        d.text([70, 100], 'root', { size: 14, at: 2.6 });
        d.text([155, 100], 'suffix', { size: 14, at: 2.8, role: 'accent' });
      },
      [],
    ),
    step(
      'more',
      cap('More suffixes: care + ful = careful. friend + ship = friendship. magic + al = magical. courage + ous = courageous.', 'और प्रत्यय: care + ful = careful। friend + ship = friendship। magic + al = magical। courage + ous = courageous।'),
      d => {
        const rows: Array<[string, string, string]> = [['care', 'ful', 'careful'], ['friend', 'ship', 'friendship'], ['magic', 'al', 'magical'], ['courage', 'ous', 'courageous']];
        rows.forEach(([r, s, w], i) => {
          const y = 52 + i * 38;
          d.text([50, y], r, { size: 18, at: 0.3 + i * 0.6 });
          d.text([100, y], '+', { size: 18, at: 0.4 + i * 0.6 });
          d.text([130, y], s, { size: 20, at: 0.5 + i * 0.6, role: 'accent' });
          d.text([235, y], `= ${w}`, { size: 18, at: 0.7 + i * 0.6 });
        });
      },
      [],
      q(cap('friend + ship = ?', 'friend + ship = ? (शब्द चुनो)'), [cap('friendship', 'friendship'), cap('friendly', 'friendly'), cap('friendful', 'friendful')], 0, cap('The suffix -ship makes the word friendship.', 'प्रत्यय -ship से friendship बनता है।')),
    ),
  ],
};

const adjectivesLesson: Lesson = {
  id: 'english-ch2-adjectives',
  section: 'chair',
  title: cap('Adjectives: words that describe', 'विशेषण: वर्णन करने वाले शब्द'),
  steps: [
    step(
      'chair',
      cap('Words that describe a person or a thing are adjectives. The chair is invisible and strange.', 'किसी व्यक्ति या वस्तु का वर्णन करने वाले शब्द विशेषण (adjectives) हैं। कुर्सी invisible और strange है।'),
      d => {
        glyph(d, chairOutline, { at: [160, 130], size: 40, start: 0.2 });
        d.text([70, 70], 'invisible', { size: 20, at: 0.8, role: 'accent' });
        d.text([250, 70], 'strange', { size: 20, at: 1.2, role: 'accent' });
        d.text([160, 214], 'chair = noun', { size: 16, at: 1.6 });
      },
      ['chair'],
    ),
    step(
      'mario',
      cap('Mario is brave and determined. These adjectives tell us what kind of person he is.', 'मारियो brave और determined है। ये विशेषण बताते हैं कि वह कैसा इंसान है।'),
      d => {
        ground(d);
        person(d, { at: [160, 196], pose: 'armsUp', look: 'boy', height: 120 });
        d.text([70, 90], 'brave', { size: 22, at: 0.8, role: 'accent' });
        d.text([250, 90], 'determined', { size: 20, at: 1.2, role: 'accent' });
      },
      [],
    ),
    step(
      'pairs',
      cap('Put an adjective before a noun: brave soldier, heavy rain, tasty peanuts, clever plan.', 'संज्ञा (noun) से पहले विशेषण लगाओ: brave soldier, heavy rain, tasty peanuts, clever plan।'),
      d => {
        const rows: Array<[string, string]> = [['brave', 'soldier'], ['heavy', 'rain'], ['tasty', 'peanuts'], ['clever', 'plan']];
        rows.forEach(([a, n], i) => {
          const y = 52 + i * 40;
          d.text([95, y], a, { size: 20, at: 0.3 + i * 0.6, role: 'accent' });
          d.text([215, y], n, { size: 20, at: 0.5 + i * 0.6 });
        });
        d.text([95, 30], 'adjective', { size: 14, at: 0.2 });
        d.text([215, 30], 'noun', { size: 14, at: 0.2 });
      },
      [],
      q(cap('In "heavy rain", which word is the adjective?', '"heavy rain" में विशेषण कौन सा है?'), [cap('heavy', 'heavy'), cap('rain', 'rain')], 0, cap('"heavy" describes the noun "rain".', '"heavy" संज्ञा "rain" का वर्णन करता है।')),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  subject: 'english',
  number: 2,
  topicId: 'class6.english.2',
  title: { en: 'Friendship', hi: 'मित्रता' },
  sections: [
    { id: 'gajaraj', title: cap('The Unlikely Best Friends', 'अनोखे सबसे अच्छे दोस्त'), ref: '2' },
    { id: 'prayer', title: cap('A Friend\'s Prayer', 'एक दोस्त की प्रार्थना'), ref: '2' },
    { id: 'chair', title: cap('The Chair', 'कुर्सी'), ref: '2' },
  ],
  lessons: [storyWords, storyMeet, storyTogether, storyEnd, oppositesLesson, tensesLesson, neitherLesson, prayerWords, prayerPoem, chairBet, chairTest, suffixLesson, adjectivesLesson],
};
