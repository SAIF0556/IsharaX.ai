/**
 * Chapter games for Class 4 English (Santoor), chapter 3: Be Smart, Be Safe (समझदार बनो, सुरक्षित रहो).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * The road signs are drawn by the lesson file's `roadSign`, so a sign looks the same in lessons and games.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class4/english/kit';
import { LOOK_ORDER, NOUNS, RECIPE, roadSign } from '@/lineart/lessons/class4/english/ch3';

type Sign = Parameters<typeof roadSign>[2];

const sign = (kind: Sign) =>
  picture(d => {
    roadSign(d, [160, 110], kind, 0, 60);
  });

const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 110], size);
  });

const countable = (word: string) => NOUNS.find(([w]) => w === word)?.[1] ?? RECIPE.find(([w]) => w === word)?.[1] ?? true;
const cu = (word: string) => ({ text: same(word), bin: countable(word) ? 0 : 1 });

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 3,
  topicId: 'class4.english.3',
  games: [
    {
      id: 'c4-english-ch3-rules-quiz',
      kind: 'quiz',
      title: bi('Road safety rules', 'सड़क सुरक्षा के नियम'),
      intro: bi('Choose the safe answer.', 'सुरक्षित उत्तर चुनो।'),
      rounds: [
        { question: bi('You want to cross a road. What comes first?', 'तुम्हें सड़क पार करनी है। पहले क्या करोगे?'), options: [same(`Stop, look ${LOOK_ORDER.join(', then ')}`), same('Run quickly'), same('Close your eyes')], answer: 0, why: bi('Stop and look both ways, then right again.', 'रुको, दोनों तरफ़ देखो, फिर दोबारा दाएँ।') },
        { question: bi('Where should you walk near the road?', 'सड़क के पास कहाँ चलना चाहिए?'), options: [same('On the footpath'), same('On the road'), same('Between the vehicles')], answer: 0, why: bi('Footpaths are for pedestrians.', 'फ़ुटपाथ पैदल चलने वालों के लिए है।') },
        { question: bi('Why avoid headphones on the road?', 'सड़क पर हेडफ़ोन क्यों नहीं?'), options: [same('They distract you.'), same('They look bad.'), same('They make you run faster.')], answer: 0, why: bi('Your mind goes to the music, not the road.', 'ध्यान गाने में जाता है, सड़क पर नहीं।'), scene: one('headphones', 40) },
        { question: bi('Where should you cross the road?', 'सड़क कहाँ से पार करनी चाहिए?'), options: [same('at the zebra crossing'), same('anywhere'), same('between two buses')], answer: 0, why: bi('The striped zebra crossing is the place to cross.', 'धारीदार ज़ेबरा क्रॉसिंग पार करने की जगह है।') },
        { question: bi('Why hold an adult’s hand while crossing?', 'पार करते समय बड़े का हाथ क्यों पकड़ें?'), options: [same('An adult keeps you safe.'), same('To walk faster.'), same('To play a game.')], answer: 0, why: bi('Adults can see traffic better and guide you.', 'बड़े ट्रैफ़िक को बेहतर देखते हैं और रास्ता दिखाते हैं।') },
        { question: bi('Why put reflective stickers on clothes?', 'कपड़ों पर reflective स्टिकर क्यों?'), options: [same('So drivers see you in the dark.'), same('To look pretty.'), same('To stay warm.')], answer: 0, why: bi('They shine when a car’s light falls on them.', 'गाड़ी की रोशनी पड़ने पर वे चमकते हैं।'), scene: one('sticker', 40) },
      ],
    },
    {
      id: 'c4-english-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('You should always walk on the footpath.'), isTrue: true, why: bi('The footpath keeps you away from vehicles.', 'फ़ुटपाथ गाड़ियों से दूर रखता है।') },
        { statement: same('Running across the road is safe.'), isTrue: false, why: bi('Never run. Walk calmly.', 'कभी मत दौड़ो। आराम से चलो।') },
        { statement: same('The zebra crossing is the place to cross.'), isTrue: true, why: bi('Zebra crossings are made for crossing.', 'ज़ेबरा क्रॉसिंग पार करने के लिए बनी है।') },
        { statement: same('Dark clothes help drivers see you in the evening.'), isTrue: false, why: bi('Dark clothes are hard to see. Use reflective stickers.', 'गहरे कपड़े मुश्किल से दिखते हैं। चमकने वाले स्टिकर लगाओ।') },
        { statement: same('Playing near the road is safe.'), isTrue: false, why: bi('A ball can roll onto the road and a car may come.', 'गेंद सड़क पर जा सकती है और गाड़ी आ सकती है।') },
        { statement: same('Wear headphones while walking on the road.'), isTrue: false, why: bi('Headphones distract you near traffic.', 'हेडफ़ोन ट्रैफ़िक के पास ध्यान भटकाते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch3-signs-quiz',
      kind: 'quiz',
      title: bi('What does the sign say?', 'संकेत क्या कहता है?'),
      intro: bi('Look at the sign. Choose its meaning.', 'संकेत देखो। उसका मतलब चुनो।'),
      rounds: [
        { question: bi('What does this sign mean?', 'इस संकेत का क्या मतलब है?'), options: [same('school ahead'), same('danger ahead'), same('U turn')], answer: 0, why: bi('Two children in a triangle: a school is near. Go slowly.', 'तिकोने में दो बच्चे: पास में स्कूल है। धीरे चलो।'), scene: sign('school') },
        { question: bi('What does this sign mean?', 'इस संकेत का क्या मतलब है?'), options: [same('no left turn'), same('right turn'), same('drive slow')], answer: 0, why: bi('A left arrow with a line through it: do not turn left.', 'बाएँ तीर पर तिरछी रेखा: बाएँ मत मुड़ो।'), scene: sign('noLeft') },
        { question: bi('What does this sign mean?', 'इस संकेत का क्या मतलब है?'), options: [same('U turn'), same('right turn'), same('school ahead')], answer: 0, why: bi('The arrow goes up and comes back down.', 'तीर ऊपर जाकर वापस मुड़ता है।'), scene: sign('uTurn') },
        { question: bi('What does this sign mean?', 'इस संकेत का क्या मतलब है?'), options: [same('danger ahead'), same('no littering'), same('person with disability')], answer: 0, why: bi('A warning triangle with ! means danger.', 'तिकोने में ! का मतलब ख़तरा।'), scene: sign('danger') },
        { question: bi('What does this sign mean?', 'इस संकेत का क्या मतलब है?'), options: [same('right turn'), same('no left turn'), same('U turn')], answer: 0, why: bi('The arrow bends to the right.', 'तीर दाईं ओर मुड़ता है।'), scene: sign('right') },
        { question: bi('What does this sign mean?', 'इस संकेत का क्या मतलब है?'), options: [same('person with disability'), same('drive slow'), same('danger ahead')], answer: 0, why: bi('A person in a wheelchair: a place for people with disability.', 'व्हीलचेयर पर व्यक्ति: विकलांग लोगों की जगह।'), scene: sign('disability') },
      ],
    },
    {
      id: 'c4-english-ch3-safe-sort',
      kind: 'sort',
      title: bi('Safe or unsafe?', 'सुरक्षित या असुरक्षित?'),
      rounds: [
        { prompt: bi('Sort what people do near roads.', 'सड़क के पास के काम छाँटो।'), bins: [bi('safe', 'सुरक्षित'), bi('unsafe', 'असुरक्षित')], items: [{ text: same('looking both ways before crossing'), bin: 0 }, { text: same('playing on the road'), bin: 1 }, { text: same('crossing at a zebra crossing'), bin: 0 }, { text: same('walking on the footpath'), bin: 0 }, { text: same('loud music in headphones'), bin: 1 }], why: bi('Looking, zebra crossings and footpaths keep us safe.', 'देखना, ज़ेबरा क्रॉसिंग और फ़ुटपाथ हमें सुरक्षित रखते हैं।') },
        { prompt: bi('Sort these too.', 'इन्हें भी छाँटो।'), bins: [bi('safe', 'सुरक्षित'), bi('unsafe', 'असुरक्षित')], items: [{ text: same('holding an adult’s hand'), bin: 0 }, { text: same('running across the road'), bin: 1 }, { text: same('stickers on clothes at night'), bin: 0 }, { text: same('looking at a phone while walking'), bin: 1 }, { text: same('waiting for the walk signal'), bin: 0 }], why: bi('Wait, hold hands, be seen; never run or look at a phone.', 'रुको, हाथ पकड़ो, दिखो; दौड़ो मत, फ़ोन मत देखो।') },
        { prompt: bi('Countable or uncountable?', 'गिनने योग्य या नहीं?'), bins: [bi('countable', 'गिन सकते'), bi('uncountable', 'नहीं गिन सकते')], items: ['bananas', 'curd', 'biscuits', 'flour', 'tomatoes', 'coffee'].map(cu), why: bi('We count bananas, biscuits and tomatoes, not curd, flour or coffee.', 'केले, बिस्कुट, टमाटर गिनते हैं; दही, आटा, कॉफ़ी नहीं।') },
        { prompt: bi('Countable or uncountable?', 'गिनने योग्य या नहीं?'), bins: [bi('countable', 'गिन सकते'), bi('uncountable', 'नहीं गिन सकते')], items: ['sandwiches', 'lemonade', 'chocolates', 'tomato ketchup', 'tables', 'mashed potatoes'].map(cu), why: bi('Ketchup, lemonade and mashed potatoes are not counted one by one.', 'केचप, नींबू-पानी, मसले आलू एक-एक करके नहीं गिनते।') },
        { prompt: bi('Road words: countable or uncountable?', 'सड़क के शब्द: गिनने योग्य या नहीं?'), bins: [bi('countable', 'गिन सकते'), bi('uncountable', 'नहीं गिन सकते')], items: [{ text: same('helmet'), bin: 0 }, { text: same('traffic'), bin: 1 }, { text: same('buses'), bin: 0 }, { text: same('pollution'), bin: 1 }, { text: same('bicycle'), bin: 0 }, { text: same('safety'), bin: 1 }, { text: same('pedestrian'), bin: 0 }, { text: same('fuel'), bin: 1 }], why: bi('We count helmets, buses, bicycles and pedestrians.', 'हेलमेट, बसें, साइकिलें और pedestrians गिने जाते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch3-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('How to cross the road', 'सड़क कैसे पार करें'), items: [same('Go to the zebra crossing.'), same('Look right.'), same('Look left.'), same('Look right again.'), same('Cross when it is safe.')], why: bi('Find the crossing, look three times, then cross.', 'क्रॉसिंग ढूँढो, तीन बार देखो, फिर पार करो।') },
        { prompt: bi('At the traffic light', 'ट्रैफ़िक लाइट पर'), items: [same('Stop at the edge.'), same('Wait for the walk signal.'), same('Walk across calmly.')], why: bi('Stop, wait, then walk calmly.', 'रुको, इंतज़ार करो, फिर आराम से चलो।') },
        { prompt: bi('Make a banana milkshake', 'केले का मिल्कशेक बनाओ'), items: [same('Peel two bananas.'), same('Pour in a glass of milk.'), same('Add sugar and honey.'), same('Blend until smooth.'), same('Add ice cubes.')], why: bi('This is the order of the recipe.', 'विधि का यही क्रम है।') },
        { prompt: bi('Parts of the thank-you letter', 'धन्यवाद पत्र के हिस्से'), items: [same('Dear Traffic Police Officer,'), same('Thank you for keeping us safe.'), same('I promise to follow the rules.'), same('Jai Hind!')], why: bi('Greeting, thanks, promise, ending.', 'संबोधन, धन्यवाद, वादा, अंत।') },
        { prompt: bi('Rules 1 to 4, in order', 'नियम 1 से 4, क्रम से'), items: [same('zebra crossing'), same('traffic lights'), same('footpaths'), same('an adult’s hand')], why: bi('This is the order of the rules in the letter.', 'पत्र में नियमों का यही क्रम है।') },
      ],
    },
    {
      id: 'c4-english-ch3-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('pedestrian'), right: bi('a person who walks', 'पैदल चलने वाला') }, { left: same('footpath'), right: bi('path beside a road', 'सड़क किनारे का रास्ता') }, { left: same('reflective'), right: bi('shines in light', 'रोशनी में चमकता') }, { left: same('distract'), right: bi('pull your mind away', 'ध्यान भटकाना') }], why: bi('These are the new words of the chapter.', 'ये पाठ के नए शब्द हैं।') },
        { prompt: bi('Rule and why', 'नियम और कारण'), pairs: [{ left: same('reflective stickers'), right: same('drivers see you') }, { left: same('footpath'), right: same('away from vehicles') }, { left: same('adult’s hand'), right: same('help while crossing') }, { left: same('no headphones'), right: same('stay alert') }], why: bi('Each rule keeps us safe in its own way.', 'हर नियम अपने तरीके से सुरक्षित रखता है।') },
        { prompt: bi('How do children reach school?', 'बच्चे स्कूल कैसे पहुँचते हैं?'), pairs: [{ left: same('walk'), right: same('on foot') }, { left: same('ride'), right: same('by bicycle') }, { left: same('sit in'), right: same('by bus') }], why: bi('On foot, by bicycle or by bus.', 'पैदल, साइकिल से या बस से।') },
        { prompt: bi('Container and what is inside', 'बर्तन और उसमें क्या'), pairs: [{ left: same('a glass of'), right: same('milk') }, { left: same('a bowl of'), right: same('rice') }, { left: same('a drop of'), right: same('water') }, { left: same('a jar of'), right: same('coffee') }], why: bi('We count the glass, bowl, drop or jar, not what is inside.', 'हम गिलास, कटोरी, बूँद, जार गिनते हैं, अंदर की चीज़ नहीं।') },
        { prompt: bi('Sign and meaning', 'संकेत और मतलब'), pairs: [{ left: same('triangle'), right: same('a warning') }, { left: same('line through it'), right: same('not allowed') }, { left: same('walking person'), right: same('you may cross') }], why: bi('The shape and marks of a sign tell its meaning.', 'संकेत का आकार और निशान उसका मतलब बताते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      intro: bi('Choose the right word.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('Footpaths are meant for ___.'), options: [same('pedestrians'), same('buses'), same('cars')], answer: 0, why: bi('People who walk use footpaths.', 'पैदल चलने वाले फ़ुटपाथ पर चलते हैं।') },
        { sentence: same('Cross at the ___ crossing.'), options: [same('zebra'), same('tiger'), same('horse')], answer: 0, why: bi('Its black and white stripes look like a zebra.', 'इसकी काली-सफ़ेद पट्टियाँ ज़ेबरा जैसी दिखती हैं।') },
        { sentence: same('Never ___ across the road.'), options: [same('run'), same('walk'), same('look')], answer: 0, why: bi('Running is not safe. Walk calmly.', 'दौड़ना सुरक्षित नहीं। आराम से चलो।') },
        { sentence: same('Phones can ___ you near traffic.'), options: [same('distract'), same('protect'), same('carry')], answer: 0, why: bi('A phone pulls your eyes away from the road.', 'फ़ोन नज़र सड़क से हटा देता है।') },
        { sentence: same('Pour one ___ of milk into the blender.'), options: [same('glass'), same('milks'), same('drop')], answer: 0, why: bi('Milk is uncountable; we count glasses of milk.', 'दूध गिना नहीं जाता; दूध के गिलास गिनते हैं।') },
        { sentence: same('Add some ice ___ and enjoy.'), options: [same('cubes'), same('water'), same('sugar')], answer: 0, why: bi('Ice cubes can be counted.', 'बर्फ़ के टुकड़े (ice cubes) गिने जा सकते हैं।') },
      ],
    },
  ],
};
