/**
 * Chapter games for Class 3 English, chapter 5: Talking Toys (बोलने वाले खिलौने). Book: Santoor, cesa105.pdf.
 * English words stay English in both languages; titles and reasons are in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { draw } from '@/lineart/gen/class3/english/kit';
import type { G3Name } from '@/lineart/gen/class3/english/glyphs';
import { ADD_ES, ADD_S, boughtBy, DESCRIBED, KITE_PARTS, NOT_IN_POEM, OPENS_AT, plural, TOP_COLOURS } from '@/lineart/lessons/class3/english/ch5';

const words = (list: readonly string[]) => list.map(x => same(x));
const toy = (name: G3Name) => picture(d => draw(d, name, { at: [160, 120], size: 70, start: 0 }));
const sOrEs = (word: string) => ({ text: same(word), bin: plural(word).endsWith('es') ? 1 : 0 });

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 3,
  subject: 'english',
  chapter: 5,
  topicId: 'class3.english.5',
  games: [
    {
      id: 'c3-english-ch5-story-quiz',
      kind: 'quiz',
      title: bi('Talking Toys: story quiz', 'बोलने वाले खिलौने: कहानी प्रश्नोत्तरी'),
      intro: bi('Think about the toy shop and its visitors.', 'खिलौनों की दुकान और वहाँ आने वालों के बारे में सोचो।'),
      rounds: [
        { question: bi('When did the toy shop open?', 'खिलौनों की दुकान कब खुली?'), options: words([`${OPENS_AT} a.m.`, '6 p.m.', '12 noon']), answer: 0, why: bi(`It opened at ${OPENS_AT} in the morning.`, `वह सुबह ${OPENS_AT} बजे खुली।`) },
        { question: bi('What did the first two girls do?', 'पहली दो लड़कियों ने क्या किया?'), options: words(['looked and walked on', 'bought a doll', 'bought a train']), answer: 0, why: bi('They only looked through the window.', 'उन्होंने बस खिड़की से देखा।') },
        { question: bi('Which game did the girl with her father choose?', 'पिता के साथ आई लड़की ने कौन-सा खेल चुना?'), options: words([boughtBy('a girl with her father') ?? '', 'marbles', 'a spinning top']), answer: 0, why: bi('She chose a board game, Snakes and Ladders.', 'उसने बोर्ड गेम साँप-सीढ़ी चुना।') },
        { question: bi('Who asked, "How may I help you?"', '"मैं क्या मदद करूँ?" किसने पूछा?'), options: words(['the shopkeeper', 'the doll', 'the boy']), answer: 0, why: bi('The shopkeeper greeted the woman with Namaste.', 'दुकानदार ने महिला को नमस्ते कहा।') },
        { question: bi('What does the word Aayi mean?', 'Aayi शब्द का अर्थ क्या है?'), options: words(['mother', 'train', 'friend']), answer: 0, why: bi('The boy calls his mother Aayi.', 'लड़का अपनी माँ को आई कहता है।') },
      ],
    },
    {
      id: 'c3-english-ch5-toy-quiz',
      kind: 'quiz',
      title: bi('Name the toy', 'खिलौने का नाम बताओ'),
      intro: bi('Look at the picture. Which toy is it?', 'चित्र देखो। यह कौन-सा खिलौना है?'),
      rounds: [
        { question: bi('Which toy is this?', 'यह कौन-सा खिलौना है?'), options: words(['aeroplane', 'train', 'phone']), answer: 0, why: bi('It has wings, so it is an aeroplane.', 'इसके पंख हैं, यह हवाई जहाज़ है।'), scene: toy('aeroplane') },
        { question: bi('Which toy is this?', 'यह कौन-सा खिलौना है?'), options: words(['train', 'doll', 'top']), answer: 0, why: bi('An engine and a coach on wheels.', 'पहियों पर इंजन और डिब्बा।'), scene: toy('train') },
        { question: bi('Which toy is this?', 'यह कौन-सा खिलौना है?'), options: words(['phone', 'aeroplane', 'board game']), answer: 0, why: bi('It has a handset and a round dial.', 'इसमें हैंडसेट और गोल डायल है।'), scene: toy('phone') },
        { question: bi('Which toy is this?', 'यह कौन-सा खिलौना है?'), options: words(['board game', 'train', 'doll']), answer: 0, why: bi('A board with a snake and a ladder.', 'साँप और सीढ़ी वाला बोर्ड।'), scene: toy('boardGame') },
        { question: bi('Which toy is this?', 'यह कौन-सा खिलौना है?'), options: words(['spinning top', 'phone', 'aeroplane']), answer: 0, why: bi('A top spins on its point.', 'लट्टू अपनी नोक पर घूमता है।'), scene: toy('top') },
      ],
    },
    {
      id: 'c3-english-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('It was a school day.', 'It was a school day. (स्कूल का दिन था।)'), isTrue: false, why: bi('It was a holiday.', 'छुट्टी का दिन था।') },
        { statement: bi('The little boy wanted the toy train.', 'The little boy wanted the toy train. (छोटे लड़के को रेलगाड़ी चाहिए थी।)'), isTrue: true, why: bi('He pointed at the Vande Bharat train.', 'उसने वंदे भारत रेलगाड़ी की ओर इशारा किया।') },
        { statement: bi('Nobody bought the aeroplane.', 'Nobody bought the aeroplane. (हवाई जहाज़ किसी ने नहीं खरीदा।)'), isTrue: false, why: bi('One of the two girls bought it.', 'दो लड़कियों में से एक ने खरीदा।') },
        { statement: bi('The girl with long hair liked the elephant.', 'The girl with long hair liked the elephant. (लंबे बालों वाली लड़की को हाथी पसंद आया।)'), isTrue: true, why: bi(`She took the ${boughtBy('the girl with long hair') ?? ''}.`, 'उसने हाथी लिया।') },
        { statement: bi('The plural of box is boxs.', 'The plural of box is boxs. (box का बहुवचन boxs है।)'), isTrue: false, why: bi(`box ends in x, so it is ${plural('box')}.`, `box, x पर ख़त्म होता है, इसलिए ${plural('box')}।`) },
        { statement: bi('In "red cap", red tells us more about cap.', 'In "red cap", red tells us more about cap. (red, cap के बारे में बताता है।)'), isTrue: true, why: bi('red describes the cap.', 'red, cap का वर्णन करता है।') },
      ],
    },
    {
      id: 'c3-english-ch5-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Who bought which toy?', 'किसने कौन-सा खिलौना खरीदा?'), pairs: (['the girl with long hair', 'the boy with the red cap', 'the boy in the blue shirt'] as const).map(who => ({ left: same(who.replace('the ', '')), right: same(boughtBy(who) ?? '') })), why: bi('Look back at the group of children.', 'बच्चों के समूह को याद करो।') },
        { prompt: bi('Toy and what it says', 'खिलौना और उसकी बात'), pairs: [{ left: same('aeroplane'), right: same('Zoom!') }, { left: same('phone'), right: same('Trin trin!') }, { left: same('doll'), right: same('Pick me up!') }], why: bi('These are the toys’ own words in the story.', 'ये कहानी में खिलौनों की अपनी बातें हैं।') },
        { prompt: bi('Describing word and naming word', 'विशेषण और नाम'), pairs: DESCRIBED.map(([a, n]) => ({ left: same(a), right: same(n) })), why: bi('These four pairs come from the book’s list.', 'ये चार जोड़े किताब की सूची से हैं।') },
        { prompt: bi('One and many', 'एक और अनेक'), pairs: ['cat', 'bus', 'brush', 'mango'].map(x => ({ left: same(x), right: same(plural(x)) })), why: bi('Add s, or es after s, sh and o.', 's जोड़ो, या s, sh और o के बाद es।') },
        { prompt: bi('Toy and where it comes from', 'खिलौना और उसकी जगह'), pairs: [{ left: same('Channapatna toys'), right: same('Karnataka') }, { left: same('Kondapalli dolls'), right: same('Andhra Pradesh') }, { left: same('Vande Bharat'), right: same('a fast Indian train') }], why: bi('These toys come from different parts of India.', 'ये खिलौने भारत के अलग-अलग हिस्सों से हैं।') },
      ],
    },
    {
      id: 'c3-english-ch5-plural-sort',
      kind: 'sort',
      title: bi('Add s or es?', 's लगाएँ या es?'),
      intro: bi('Words ending in s, x, ch, sh or o take es.', 's, x, ch, sh या o पर ख़त्म होने वाले शब्दों में es।'),
      rounds: [
        { prompt: bi('Make many: s or es?', 'अनेक बनाओ: s या es?'), bins: [same('s'), same('es')], items: [...ADD_S.slice(0, 3), ...ADD_ES.slice(0, 2)].map(sOrEs), why: bi('box and class take es.', 'box और class में es लगता है।') },
        { prompt: bi('Make many: s or es?', 'अनेक बनाओ: s या es?'), bins: [same('s'), same('es')], items: ['shop', 'train', 'bus', 'pouch', 'toy'].map(sOrEs), why: bi('bus and pouch take es.', 'bus और pouch में es लगता है।') },
        { prompt: bi('Make many: s or es?', 'अनेक बनाओ: s या es?'), bins: [same('s'), same('es')], items: ['brush', 'mango', 'doll', 'kite', 'boy'].map(sOrEs), why: bi('brush and mango take es.', 'brush और mango में es लगता है।') },
        { prompt: bi('Make many: s or es?', 'अनेक बनाओ: s या es?'), bins: [same('s'), same('es')], items: ['dish', 'fox', 'bat', 'ball', 'watch'].map(sOrEs), why: bi('dish, fox and watch take es.', 'dish, fox और watch में es लगता है।') },
        { prompt: bi('Make many: s or es?', 'अनेक बनाओ: s या es?'), bins: [same('s'), same('es')], items: ['glass', 'girl', 'bench', 'cup', 'potato'].map(sOrEs), why: bi('glass, bench and potato take es.', 'glass, bench और potato में es लगता है।') },
      ],
    },
    {
      id: 'c3-english-ch5-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      intro: bi('Put each word in the right group.', 'हर शब्द को सही समूह में रखो।'),
      rounds: [
        { prompt: bi('Is the colour in the poem My Top?', 'क्या यह रंग कविता "My Top" में है?'), bins: [bi('in the poem', 'कविता में'), bi('not in the poem', 'कविता में नहीं')], items: [...TOP_COLOURS.map(c => ({ text: same(c), bin: 0 })), ...NOT_IN_POEM.map(c => ({ text: same(c), bin: 1 }))], why: bi(`The top is ${TOP_COLOURS.join(', ')}.`, `लट्टू ${TOP_COLOURS.join(', ')} है।`) },
        { prompt: bi('Naming word or describing word?', 'नाम या विशेषण?'), bins: [bi('naming word', 'नाम'), bi('describing word', 'विशेषण')], items: [{ text: same('doll'), bin: 0 }, { text: same('frock'), bin: 0 }, { text: same('cap'), bin: 0 }, { text: same('happy'), bin: 1 }, { text: same('pretty'), bin: 1 }, { text: same('blue'), bin: 1 }], why: bi('Describing words tell more about naming words.', 'विशेषण नाम के बारे में और बताते हैं।') },
        { prompt: bi('Sold or not sold?', 'बिका या नहीं?'), bins: [bi('someone bought it', 'किसी ने खरीदा'), bi('not in the story’s sales', 'कहानी में नहीं बिका')], items: [{ text: same('toy train'), bin: 0 }, { text: same('marbles'), bin: 0 }, { text: same('dancing dolls'), bin: 0 }, { text: same('toy phone'), bin: 1 }, { text: same('talking doll'), bin: 1 }], why: bi('The phone and the talking doll hoped, but nobody bought them.', 'फ़ोन और बोलने वाली गुड़िया ने उम्मीद की, पर किसी ने नहीं खरीदा।') },
        { prompt: bi('Part of the bird kite', 'चिड़िया की पतंग का सामान'), bins: [bi('used for the kite', 'पतंग में लगा'), bi('not used', 'नहीं लगा')], items: [...KITE_PARTS.map(x => ({ text: same(x), bin: 0 })), { text: same('plastic bag'), bin: 1 }, { text: same('glue stick'), bin: 1 }], why: bi('The mother bird used only things from nature.', 'माँ चिड़िया ने सिर्फ़ प्रकृति की चीज़ें लीं।') },
        { prompt: bi('People or toys?', 'लोग या खिलौने?'), bins: [bi('people', 'लोग'), bi('toys', 'खिलौने')], items: [{ text: same('shopkeeper'), bin: 0 }, { text: same('woman'), bin: 0 }, { text: same('father'), bin: 0 }, { text: same('kitten'), bin: 1 }, { text: same('elephant'), bin: 1 }, { text: same('aeroplane'), bin: 1 }], why: bi('In the shop, the kitten and the elephant are toys.', 'दुकान में बिल्ली और हाथी खिलौने हैं।') },
      ],
    },
    {
      id: 'c3-english-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('I drink ___ water on a hot day.'), options: words(['cold', 'cotton', 'paper']), answer: 0, why: bi('Water can be cold.', 'पानी ठंडा (cold) हो सकता है।') },
        { sentence: same('Papa wears a ___ kurta in summer.'), options: words(['cotton', 'cold', 'large']), answer: 0, why: bi('A kurta can be made of cotton.', 'कुर्ता सूती (cotton) हो सकता है।') },
        { sentence: same('Write on a sheet of ___ paper.'), options: words(['white', 'cold', 'happy']), answer: 0, why: bi('Paper can be white.', 'काग़ज़ सफ़ेद (white) हो सकता है।') },
        { sentence: same('There are two ___ on the shelf.'), options: words([plural('box'), 'boxs', 'box']), answer: 0, why: bi('box takes es: boxes.', 'box में es: boxes।') },
        { sentence: same('Many ___ stop near our school.'), options: words([plural('bus'), 'buss', 'bus']), answer: 0, why: bi('bus takes es: buses.', 'bus में es: buses।') },
        { sentence: same('The mother bird made the kite from onion ___.'), options: words(['peel', 'juice', 'seeds']), answer: 0, why: bi('She used thin onion peel.', 'उसने प्याज़ का पतला छिलका लिया।') },
      ],
    },
    {
      id: 'c3-english-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Who came to the shop first?', 'दुकान पर पहले कौन आया?'), items: [bi('two girls look and go', 'दो लड़कियाँ देखकर जाती हैं'), bi('a girl picks a board game', 'लड़की बोर्ड गेम चुनती है'), bi('a boy gets the train', 'लड़के को रेलगाड़ी मिलती है'), bi('a group of children comes', 'बच्चों का समूह आता है')], why: bi('This is the order of the story.', 'कहानी का यही क्रम है।') },
        { prompt: bi('Draw a bird from B', 'B से चिड़िया बनाओ'), items: words(['write a capital B', 'add a beak and an eye', 'add a wing and a tail', 'draw the feet and a branch']), why: bi('Start with the B, then add the parts.', 'पहले B, फिर बाकी हिस्से।') },
        { prompt: bi('The mother bird’s kite', 'माँ चिड़िया की पतंग'), items: words(['bring onion peel', 'make a frame of palm leaf', 'tie a spider web thread', 'the little bird flies it']), why: bi('Paper, frame, thread, and then it flies.', 'काग़ज़, ढाँचा, धागा, फिर उड़ान।') },
        { prompt: bi('Make a jute puppet', 'जूट की कठपुतली बनाओ'), items: words(['draw a face on jute', 'cut out the face', 'colour the face', 'stick on wool hair', 'add a handle']), why: bi('Draw, cut, colour, add hair, add a handle.', 'बनाओ, काटो, रंग भरो, बाल लगाओ, हैंडल लगाओ।') },
        { prompt: bi('One to many', 'एक से अनेक'), items: words(['1 toy', '2 toys', '3 toys']), why: bi('The number grows: 1, 2, 3.', 'संख्या बढ़ती है: 1, 2, 3।') },
      ],
    },
  ],
};
