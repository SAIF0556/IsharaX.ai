/**
 * Chapter games for Class 5 English (Santoor), chapter 6: What a Tank! (क्या टंकी है!).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (contractions, animal families, endings) come from the lesson file, so games and pictures agree.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class5/english/kit';
import { CONTRACTIONS, FAMILIES } from '@/lineart/lessons/class5/english/ch6';

const onRoof = (word: string, size = 30) =>
  picture(d => {
    ground(d, 210);
    d.rect([100, 130], [220, 210], { stroke: 3 });
    d.rect([152, 175], [168, 210], { stroke: 2.5 });
    pic(d, word, [160, 130 - size * 0.9], size);
  });
const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 115], size);
  });

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 6,
  topicId: 'class5.english.6',
  games: [
    {
      id: 'c5-english-ch6-story-quiz',
      kind: 'quiz',
      title: bi('What a Tank!', 'पाठ: What a Tank!'),
      intro: bi('Think about the lesson. Choose one answer.', 'पाठ के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Where is an overhead tank kept?', 'overhead tank कहाँ रखी जाती है?'), options: [same('under the ground'), same('on the roof'), same('in the kitchen')], answer: 1, why: bi('Overhead means above our heads.', 'overhead = सिर के ऊपर।'), scene: onRoof('tank', 26) },
        { question: bi('Which state has tanks in unusual shapes?', 'किस राज्य में अनोखे आकार की टंकियाँ हैं?'), options: [same('Punjab'), same('Kerala'), same('Assam')], answer: 0, why: bi('The villages of Punjab.', 'पंजाब के गाँव।'), scene: onRoof('aeroplane', 36) },
        { question: bi('A farmer’s tank may look like a…', 'किसान की टंकी किस जैसी हो सकती है?'), options: [same('ship'), same('book'), same('tractor')], answer: 2, why: bi('It shows the owner’s work.', 'यह मालिक का काम दिखाती है।'), scene: onRoof('tractor', 30) },
        { question: bi('What makes the frame of these tanks?', 'इन टंकियों का ढाँचा किससे बनता है?'), options: [same('wood'), same('steel rods'), same('glass')], answer: 1, why: bi('Steel rods, then concrete.', 'लोहे की छड़ें, फिर कंक्रीट।') },
        { question: bi('In which state are Tankas common?', 'Tanka किस राज्य में आम हैं?'), options: [same('Rajasthan'), same('Punjab'), same('Kerala')], answer: 0, why: bi('In the Thar desert area.', 'थार रेगिस्तान वाले इलाके में।') },
        { question: bi('Which well never dries up, even in summer?', 'कौन-सा कुआँ गर्मी में भी नहीं सूखता?'), options: [same('Tanka'), same('Oorani'), same('Panam Keni')], answer: 2, why: bi('Panam Keni wells of Kerala.', 'केरल के Panam Keni कुएँ।') },
      ],
    },
    {
      id: 'c5-english-ch6-suma-quiz',
      kind: 'quiz',
      title: bi('A day without water', 'बिना पानी का एक दिन'),
      intro: bi('Read about Suma’s day. Choose one answer.', 'Suma के दिन के बारे में पढ़ो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Why was Suma surprised in the morning?', 'सुबह Suma क्यों चौंकी?'), options: [same('No water came from the tap.'), same('She saw a rainbow.'), same('It was a holiday.')], answer: 0, why: bi('The tap was dry.', 'नल सूखा था।'), scene: one('tap', 50) },
        { question: bi('How did people get water that day?', 'उस दिन लोगों ने पानी कैसे पाया?'), options: [same('They went swimming.'), same('bottles and a tanker'), same('They drank juice.')], answer: 1, why: bi('They bought bottles and waited for a tanker.', 'बोतलें खरीदीं और टैंकर का इंतज़ार किया।'), scene: one('bottle', 50) },
        { question: bi('What did Suma promise?', 'Suma ने क्या वादा किया?'), options: [same('to buy a new tank'), same('to play more'), same('never to waste water')], answer: 2, why: bi('She learnt water is precious.', 'उसने सीखा कि पानी कीमती है।') },
        { question: bi('What did the school plan?', 'स्कूल ने क्या योजना बनाई?'), options: [same('Water Conservation Week'), same('a sports day'), same('a picnic')], answer: 0, why: bi('Posters, planting trees and a contest.', 'पोस्टर, पेड़ लगाना और प्रतियोगिता।') },
        { question: bi('What did Suma ask her parents to set up?', 'Suma ने माता-पिता से क्या लगवाने को कहा?'), options: [same('a swimming pool'), same('rainwater harvesting'), same('a new tap')], answer: 1, why: bi('It stores rain for later.', 'इससे बारिश का पानी बाद के लिए जमा होता है।') },
      ],
    },
    {
      id: 'c5-english-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('A Tanka is an underground tank.'), isTrue: true, why: bi('It is built under the ground.', 'यह ज़मीन के नीचे बनता है।') },
        { statement: same('The tanks of Punjab are made of paper.'), isTrue: false, why: bi('They are made of cement and steel.', 'ये सीमेंट और लोहे से बनती हैं।') },
        { statement: same('Brushing with the tap running wastes water.'), isTrue: true, why: bi('Use a mug instead.', 'उसकी जगह मग इस्तेमाल करो।') },
        { statement: same('An exclamation mark looks like this: ?'), isTrue: false, why: bi('It looks like this: !', 'वह ऐसा दिखता है: !') },
        { statement: same('can’t is the short form of cannot.'), isTrue: true, why: bi('The apostrophe replaces the missing letters.', 'apostrophe हटे अक्षरों की जगह आता है।') },
        { statement: same('A young horse is called a cub.'), isTrue: false, why: bi('A young horse is a foal.', 'घोड़े का बच्चा foal है।') },
      ],
    },
    {
      id: 'c5-english-ch6-fill',
      kind: 'fill_blank',
      title: bi('Choose the short form', 'छोटा रूप चुनो'),
      intro: bi('Choose the short form that fits the gap.', 'खाली जगह के लिए सही छोटा रूप चुनो।'),
      rounds: [
        { sentence: same('Tina ___ go out to play in the rain.'), options: [same('can’t'), same('don’t'), same('isn’t')], answer: 0, why: bi('cannot, can’t.', 'cannot का छोटा रूप can’t।') },
        { sentence: same('Partho ___ feeling well today.'), options: [same('aren’t'), same('isn’t'), same('didn’t')], answer: 1, why: bi('is not, isn’t.', 'is not का छोटा रूप isn’t।') },
        { sentence: same('We ___ waste water at home.'), options: [same('isn’t'), same('couldn’t'), same('don’t')], answer: 2, why: bi('do not, don’t.', 'do not का छोटा रूप don’t।') },
        { sentence: same('The tap was dry, so she ___ brush.'), options: [same('couldn’t'), same('aren’t'), same('isn’t')], answer: 0, why: bi('could not, couldn’t.', 'could not का छोटा रूप couldn’t।') },
        { sentence: same('The children ___ happy without water.'), options: [same('isn’t'), same('aren’t'), same('can’t')], answer: 1, why: bi('are not, aren’t: children is plural.', 'children बहुवचन है: aren’t।') },
      ],
    },
    {
      id: 'c5-english-ch6-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join the long form to its short form.', 'लंबे रूप को छोटे रूप से जोड़ो।'), pairs: CONTRACTIONS.slice(0, 4).map(([long, short]) => ({ left: same(long), right: same(short) })), why: bi('An apostrophe shows the missing letters.', 'apostrophe हटे अक्षर दिखाता है।') },
        { prompt: bi('Join each animal to its young one.', 'हर जानवर को उसके बच्चे से जोड़ो।'), pairs: [{ left: same('cow'), right: same('calf') }, { left: same('hen'), right: same('chick') }, { left: same('mare'), right: same('foal') }, { left: same('lioness'), right: same('cub') }], why: bi('Animal families from the lesson.', 'पाठ के जानवर परिवार।') },
        { prompt: bi('Join the male to the female.', 'नर को मादा से जोड़ो।'), pairs: FAMILIES.slice(0, 4).map(([father, mother]) => ({ left: same(father), right: same(mother) })), why: bi('father, mother.', 'नर, मादा।') },
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('unique'), right: same('one of a kind') }, { left: same('overhead'), right: same('above our heads') }, { left: same('conservation'), right: same('saving, not wasting') }, { left: same('heritage'), right: same('passed down to us') }], why: bi('The new words of the lesson.', 'पाठ के नए शब्द।') },
        { prompt: bi('Join each way of storing water to its state.', 'पानी जमा करने के हर तरीके को राज्य से जोड़ो।'), pairs: [{ left: same('Oorani'), right: same('Tamil Nadu') }, { left: same('Panam Keni'), right: same('Kerala') }, { left: same('Tanka'), right: same('Rajasthan') }], why: bi('Old ways that still work.', 'पुराने तरीके जो आज भी काम आते हैं।') },
      ],
    },
    {
      id: 'c5-english-ch6-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Saves water or wastes water?', 'पानी बचाता है या बर्बाद करता है?'), bins: [bi('Saves', 'बचाता है'), bi('Wastes', 'बर्बाद करता है')], items: [{ text: same('a mug for brushing') }, { text: same('a bucket bath') }, { text: same('fixing a leaky tap') }, { text: same('tap left running') }, { text: same('a long shower') }, { text: same('washing a car daily') }].map((it, i) => ({ ...it, bin: i < 3 ? 0 : 1 })), why: bi('Use only what you need.', 'उतना ही इस्तेमाल करो जितना ज़रूरी।') },
        { prompt: bi('Exclamation or plain sentence?', 'विस्मयादिबोधक या सामान्य वाक्य?'), bins: [bi('Exclamation', 'विस्मयादिबोधक'), bi('Plain', 'सामान्य')], items: [{ text: same('What a tank!'), bin: 0 }, { text: same('Hurrah! We won!'), bin: 0 }, { text: same('Oh no! The tap is dry!'), bin: 0 }, { text: same('The tank is on the roof.'), bin: 1 }, { text: same('Suma has a bottle.'), bin: 1 }], why: bi('Strong feeling and ! make an exclamation.', 'तेज़ भाव और ! से विस्मयादिबोधक।') },
        { prompt: bi('Which ending?', 'कौन-सा अंत?'), bins: [same('er'), same('or'), same('at')], items: [{ text: same('water'), bin: 0 }, { text: same('farmer'), bin: 0 }, { text: same('doctor'), bin: 1 }, { text: same('floor'), bin: 1 }, { text: same('cat'), bin: 2 }, { text: same('mat'), bin: 2 }], why: bi('Look at the last letters.', 'आख़िरी अक्षर देखो।') },
        { prompt: bi('Male or female?', 'नर या मादा?'), bins: [bi('Male', 'नर'), bi('Female', 'मादा')], items: [{ text: same('lion'), bin: 0 }, { text: same('bull'), bin: 0 }, { text: same('stallion'), bin: 0 }, { text: same('tigress'), bin: 1 }, { text: same('mare'), bin: 1 }, { text: same('hen'), bin: 1 }], why: bi('Animal families from the lesson.', 'पाठ के जानवर परिवार।') },
        { prompt: bi('Ways to store water: old or new?', 'पानी जमा करना: पुराना या नया तरीका?'), bins: [bi('Old way', 'पुराना तरीका'), bi('New way', 'नया तरीका')], items: [{ text: same('Tanka'), bin: 0 }, { text: same('Oorani'), bin: 0 }, { text: same('Panam Keni'), bin: 0 }, { text: same('overhead tank'), bin: 1 }, { text: same('plastic bottle'), bin: 1 }], why: bi('Old ways are hundreds of years old.', 'पुराने तरीके सैकड़ों साल पुराने हैं।') },
      ],
    },
    {
      id: 'c5-english-ch6-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('How a Punjab tank is made', 'पंजाब की टंकी कैसे बनती है'), items: [same('make a frame of steel rods'), same('cover it with concrete'), same('let it dry and set'), same('put it on the roof')], why: bi('Frame, concrete, then the roof.', 'ढाँचा, कंक्रीट, फिर छत।') },
        { prompt: bi('Suma’s day', 'Suma का दिन'), items: [same('The tap is dry.'), same('People wait for a tanker.'), same('The water comes back.'), same('Suma makes a poster.')], why: bi('Morning to evening, then school.', 'सुबह से शाम, फिर स्कूल।') },
        { prompt: bi('Rainwater harvesting', 'वर्षा जल संचयन'), items: [same('Rain falls on the roof.'), same('It flows down a pipe.'), same('It is stored in a tank.'), same('We use it later.')], why: bi('Roof, pipe, tank, use.', 'छत, पाइप, टंकी, इस्तेमाल।') },
        { prompt: bi('The thirsty crow', 'प्यासा कौआ'), items: [same('The crow is thirsty.'), same('It finds a pot.'), same('It drops in stones.'), same('It drinks the water.')], why: bi('The stones raise the water.', 'पत्थर पानी ऊपर लाते हैं।') },
        { prompt: bi('Make a short form', 'छोटा रूप बनाओ'), items: [same('Write: do not'), same('Join the words.'), same('Drop the o.'), same('Add ’ : don’t')], why: bi('The apostrophe takes the place of o.', 'o की जगह apostrophe आता है।') },
      ],
    },
  ],
};
