/**
 * Chapter games for Class 3 Hindi, chapter 12: Everyone's Own Work (अपना-अपना काम). Book: Veena, chve112.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch12-`. Test: __tests__/chapterGames/class3/hindi/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { fruitTree, honeyJar, nest } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { hi } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { HONEY_USES, MY_DAY, NOT_NOUNS, NOUNS, TREE_WORK, WISHES } from '@/lineart/lessons/class3/hindi/ch12';

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 12,
  topicId: 'class3.hindi.12',
  games: [
    {
      id: 'c3-hindi-ch12-story-quiz',
      kind: 'quiz',
      title: bi('The story of सिमरन', 'सिमरन की कहानी'),
      intro: bi('Questions on the story.', 'कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('Where does सिमरन sit to do her school work?', 'सिमरन स्कूल का काम करने कहाँ बैठी है?'),
          options: [bi('in a garden', 'बाग में'), bi('on a bus', 'बस में'), bi('in a shop', 'दुकान में')],
          answer: 0,
          why: bi('The story begins with सिमरन in a बाग.', 'कहानी शुरू होती है: सिमरन बाग में बैठी है।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [70, 196], size: 46 });
            person(d, { at: [190, 196], pose: 'sit', look: 'girl', height: 100, holding: 'book' });
            ground(d);
          }),
        },
        {
          question: bi('What does सिमरन first wish to be?', 'सिमरन पहले क्या बनना चाहती है?'),
          options: [hi('मधुमक्खी'), hi('पेड़'), hi('चिड़िया')],
          answer: 0,
          why: bi('She sees bees flying happily and wants to be one.', 'वह मधुमक्खियों को उड़ते देखकर मधुमक्खी बनना चाहती है।'),
          scene: picture(d => {
            thing(d, 'flower', { at: [120, 160], size: 22 });
            glyph(d, bee, { at: [200, 100], size: 24, start: 0.4 });
          }),
        },
        {
          question: bi('What makes the bees’ wings tired?', 'मधुमक्खियों के पंख किससे थक जाते हैं?'),
          options: [bi('flying all day for nectar', 'दिनभर रस के लिए उड़ने से'), bi('sleeping', 'सोने से'), bi('reading books', 'पुस्तकें पढ़ने से')],
          answer: 0,
          why: bi('They fly from flower to flower all day.', 'वे सारे दिन फूल-फूल उड़ती हैं।'),
        },
        {
          question: bi('Which part of the tree makes food all day?', 'पेड़ का कौन-सा अंग दिनभर खाना बनाता है?'),
          options: [hi('पत्ते'), hi('जड़ें'), hi('फल')],
          answer: 0,
          why: bi('The tree says its leaves make food all day.', 'पेड़ बताता है कि पत्ते दिनभर खाना बनाते हैं।'),
          scene: picture(d => {
            glyph(d, fruitTree(true), { at: [160, 110], size: 100 });
          }),
        },
        {
          question: bi('What is hard work for the bird?', 'चिड़िया के लिए क्या परिश्रम का काम है?'),
          options: [bi('finding grain and building a nest', 'दाना ढूँढ़ना और घोंसला बनाना'), bi('reading books', 'पुस्तकें पढ़ना'), bi('making honey', 'शहद बनाना')],
          answer: 0,
          why: bi('The bird looks for grain all day and builds its nest.', 'चिड़िया दिनभर दाना ढूँढ़ती है और घोंसला बनाती है।'),
          scene: picture(d => {
            glyph(d, nest, { at: [130, 120], size: 50 });
            animal(d, 'bird', { at: [240, 150], scale: 1, facing: 'left', start: 0.5 });
          }),
        },
        {
          question: bi('What does सिमरन learn at the end?', 'अंत में सिमरन क्या सीखती है?'),
          options: [bi('everyone lives by hard work', 'परिश्रम से ही सब जीते हैं'), bi('studying is not needed', 'पढ़ना ज़रूरी नहीं'), bi('bees do no work', 'मधुमक्खियाँ काम नहीं करतीं')],
          answer: 0,
          why: bi('So she sits down to study with eagerness.', 'इसलिए वह उत्साह से पढ़ने बैठ जाती है।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { statement: bi('सिमरन was tired of so much reading and writing.', 'सिमरन बहुत पढ़ने-लिखने से थक गई थी।'), isTrue: true, why: bi('She studies at school and at home.', 'वह स्कूल में भी पढ़ती है और घर पर भी।') },
        { statement: bi('The tree says it stands at ease and does nothing.', 'पेड़ कहता है कि वह आराम से खड़ा रहता है, कुछ नहीं करता।'), isTrue: false, why: bi('It says every part of it works day and night.', 'वह कहता है कि उसका हर अंग दिन-रात काम करता है।') },
        { statement: bi('Roots pull water from the soil.', 'जड़ें मिट्टी से पानी खींचती हैं।'), isTrue: true, why: bi('The tree tells सिमरन this.', 'पेड़ ने सिमरन को यही बताया।') },
        { statement: bi('The tree eats its own fruit.', 'पेड़ अपने फल खुद खाता है।'), isTrue: false, why: bi('It gives its fruit to us.', 'वह अपने फल हमें दे देता है।') },
        { statement: bi('Bees make honey by going from flower to flower.', 'मधुमक्खी फूल-फूल जाकर शहद बनाती है।'), isTrue: true, why: bi('They collect nectar from flowers.', 'वे फूलों से रस इकट्ठा करती हैं।') },
        { statement: bi('At the end, सिमरन turns into a bird.', 'अंत में सिमरन चिड़िया बन जाती है।'), isTrue: false, why: bi('She stays a girl and studies with eagerness.', 'वह लड़की ही रहती है और उत्साह से पढ़ती है।') },
      ],
    },
    {
      id: 'c3-hindi-ch12-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Who does which work?', 'कौन क्या काम करता है?'),
          pairs: WISHES.map(w => ({ left: hi(w.who), right: bi(w.work[0], w.work[1]) })),
        },
        {
          prompt: bi('Match each part of the tree with its work.', 'पेड़ के अंग को उसके काम से मिलाओ।'),
          pairs: TREE_WORK.map(([part, en, h]) => ({ left: hi(part), right: bi(en, h) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('परिश्रम'), right: hi('मेहनत') },
            { left: hi('आनंदपूर्वक'), right: hi('खुशी से') },
            { left: hi('अचंभित'), right: hi('हैरान') },
            { left: hi('लदा'), right: hi('भरा हुआ') },
            { left: hi('उत्साह'), right: bi('eagerness', 'काम करने का खुशी भरा मन') },
          ],
        },
        {
          prompt: bi('Match the naming word with its kind.', 'संज्ञा को उसके प्रकार से मिलाओ।'),
          pairs: [
            { left: hi('सिमरन'), right: bi('a person', 'व्यक्ति') },
            { left: hi('चिड़िया'), right: bi('an animal', 'जीव') },
            { left: hi('पुस्तक'), right: bi('a thing', 'वस्तु') },
            { left: hi('स्कूल'), right: bi('a place', 'जगह') },
          ],
        },
        {
          prompt: bi('Who said it?', 'यह किसने कहा?'),
          pairs: [
            { left: bi('“Our wings get tired.”', '“हमारे पंख थक जाते हैं।”'), right: hi('मधुमक्खी') },
            { left: bi('“My roots pull up water.”', '“मेरी जड़ें पानी खींचती हैं।”'), right: hi('पेड़') },
            { left: bi('“I hunt for grain all day.”', '“मैं दिनभर दाना ढूँढ़ती हूँ।”'), right: hi('चिड़िया') },
            { left: bi('“I must study with care.”', '“मुझे मन लगाकर पढ़ना चाहिए।”'), right: hi('सिमरन') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch12-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it a naming word (संज्ञा)?', 'क्या यह संज्ञा है?'),
          bins: [hi('संज्ञा'), bi('not a naming word', 'संज्ञा नहीं')],
          items: [...[NOUNS.person[0], NOUNS.place[0], NOUNS.thing[1]].map(w => ({ text: hi(w), bin: 0 })), ...NOT_NOUNS.slice(0, 3).map(w => ({ text: hi(w), bin: 1 }))],
          why: bi('A naming word names a person, an animal, a thing or a place.', 'संज्ञा किसी व्यक्ति, जीव, वस्तु या जगह का नाम है।'),
        },
        {
          prompt: bi('Person, animal or place?', 'व्यक्ति, जीव या जगह?'),
          bins: [bi('person', 'व्यक्ति'), bi('animal', 'जीव'), bi('place', 'जगह')],
          items: [
            { text: hi('सिमरन'), bin: 0 },
            { text: hi('माँ'), bin: 0 },
            { text: hi('मधुमक्खी'), bin: 1 },
            { text: hi('चिड़िया'), bin: 1 },
            { text: hi('बाग'), bin: 2 },
            { text: hi('स्कूल'), bin: 2 },
          ],
          why: bi('सिमरन and माँ are people; bees and birds are animals.', 'सिमरन और माँ व्यक्ति हैं; मधुमक्खी और चिड़िया जीव हैं।'),
        },
        {
          prompt: bi('Whose work is it?', 'यह किसका काम है?'),
          bins: [hi('मधुमक्खी'), hi('पेड़'), hi('चिड़िया')],
          items: [
            { text: bi('collect nectar', 'रस इकट्ठा करना'), bin: 0 },
            { text: bi('make honey', 'शहद बनाना'), bin: 0 },
            { text: bi('pull up water', 'पानी खींचना'), bin: 1 },
            { text: bi('grow fruit', 'फल उगाना'), bin: 1 },
            { text: bi('find grain', 'दाना ढूँढ़ना'), bin: 2 },
            { text: bi('build a nest', 'घोंसला बनाना'), bin: 2 },
          ],
          why: bi('Each one has its own work: अपना-अपना काम.', 'सबका अपना-अपना काम है।'),
        },
        {
          prompt: bi('Is honey used for this?', 'क्या शहद इस काम आता है?'),
          bins: [bi('yes', 'हाँ'), bi('no', 'नहीं')],
          items: [...HONEY_USES.map(([en, , short]) => ({ text: bi(en, short), bin: 0 })), { text: bi('to wash clothes', 'कपड़े धोना'), bin: 1 }, { text: bi('to write on paper', 'कागज़ पर लिखना'), bin: 1 }],
          why: bi('Honey is a sweet food and a home medicine.', 'शहद मीठा खाना है और घरेलू दवा भी।'),
        },
        {
          prompt: bi('Morning or night?', 'सुबह या रात?'),
          bins: [bi('morning', 'सुबह'), bi('night', 'रात')],
          items: [
            { text: bi('wake up', 'उठना'), bin: 0 },
            { text: bi('go to school', 'स्कूल जाना'), bin: 0 },
            { text: bi('brush my teeth', 'दाँत साफ़ करना'), bin: 0 },
            { text: bi('eat dinner', 'रात का खाना'), bin: 1 },
            { text: bi('go to sleep', 'सोना'), bin: 1 },
          ],
          why: bi('The day starts with waking up and ends with sleep.', 'दिन उठने से शुरू होता है और सोने पर खत्म।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('Bees fly from flower to flower to collect ___.', 'मधुमक्खियाँ ___ इकट्ठा करने फूल-फूल उड़ती हैं।'),
          options: [hi('रस'), hi('दाना'), hi('पानी')],
          answer: 0,
          why: bi('रस is the sweet juice inside flowers.', 'रस फूलों के अंदर का मीठा पानी है।'),
        },
        {
          sentence: bi('The tree was ___ with fruit.', 'पेड़ फलों से ___ था।'),
          options: [hi('लदा'), hi('खाली'), hi('थका')],
          answer: 0,
          why: bi('लदा means full, loaded.', 'लदा यानी भरा हुआ।'),
        },
        {
          sentence: bi('___ pull water from the soil.', '___ मिट्टी से पानी खींचती हैं।'),
          options: [hi('जड़ें'), hi('पत्ते'), hi('फल')],
          answer: 0,
          why: bi('Roots are under the ground, in the soil.', 'जड़ें ज़मीन के नीचे मिट्टी में होती हैं।'),
        },
        {
          sentence: bi('Everyone lives by ___ (hard work).', '___ से ही सब जीते हैं।'),
          options: [hi('परिश्रम'), hi('आराम'), hi('खेल')],
          answer: 0,
          why: bi('This is what सिमरन learns.', 'सिमरन यही सीखती है।'),
        },
        {
          sentence: bi('सिमरन is a ___ (naming word).', 'सिमरन एक ___ है।'),
          options: [hi('संज्ञा'), bi('doing word', 'काम वाला शब्द')],
          answer: 0,
          why: bi('It is the name of a person.', 'यह एक व्यक्ति का नाम है।'),
        },
        {
          sentence: bi('In the book, honey is used to make ___ sweet.', 'किताब में शहद से ___ मीठा किया जाता है।'),
          options: [hi('दूध'), hi('नमक'), hi('पानी')],
          answer: 0,
          why: bi('The book’s example: to sweeten milk.', 'किताब का उदाहरण: दूध मीठा करना।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch12-order',
      kind: 'order',
      title: bi('Put them in order', 'सही क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What did सिमरन wish to be, in order?', 'सिमरन ने क्रम से क्या-क्या बनना चाहा?'),
          items: WISHES.map(w => hi(w.who)),
          why: bi('First a bee, then a tree, then a bird.', 'पहले मधुमक्खी, फिर पेड़, फिर चिड़िया।'),
        },
        {
          prompt: bi('Order the story.', 'कहानी का क्रम लगाओ।'),
          items: [bi('सिमरन is tired of studying', 'सिमरन पढ़ते-पढ़ते थक जाती है'), bi('the bees talk to her', 'मधुमक्खियाँ उससे बात करती हैं'), bi('the tree talks to her', 'पेड़ उससे बात करता है'), bi('a bird talks to her', 'चिड़िया उससे बात करती है'), bi('she studies with eagerness', 'वह उत्साह से पढ़ती है')],
          why: bi('Tired, then three talks, then back to work.', 'थकान, फिर तीन बातचीत, फिर से काम।'),
        },
        {
          prompt: bi('How does a tree give us fruit?', 'पेड़ हमें फल कैसे देता है?'),
          items: [bi('roots pull up water', 'जड़ें पानी खींचती हैं'), bi('leaves make food', 'पत्ते खाना बनाते हैं'), bi('fruit grows', 'फल उगते हैं'), bi('we eat the fruit', 'हम फल खाते हैं')],
          why: bi('Water and food first; then fruit grows.', 'पहले पानी और खाना; फिर फल उगते हैं।'),
        },
        {
          prompt: bi('A day’s work, from morning to night.', 'दिनभर के काम, सुबह से रात तक।'),
          items: MY_DAY.slice(0, 5).map(([en, h]) => bi(en, h)),
          why: bi('We wake up first and play after school work.', 'पहले उठते हैं, स्कूल का काम करके खेलते हैं।'),
        },
        {
          prompt: bi('How honey reaches us.', 'शहद हम तक कैसे पहुँचता है।'),
          items: [bi('the bee visits flowers', 'मधुमक्खी फूलों पर जाती है'), bi('it collects nectar', 'वह रस इकट्ठा करती है'), bi('it makes honey', 'वह शहद बनाती है'), bi('we sweeten milk with it', 'हम उससे दूध मीठा करते हैं')],
          why: bi('Flowers, nectar, honey, then our use.', 'फूल, रस, शहद, फिर हमारा उपयोग।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch12-picture-quiz',
      kind: 'quiz',
      title: bi('What do you see?', 'चित्र में क्या है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        {
          question: bi('What is in this jar?', 'इस बर्तन में क्या है?'),
          options: [hi('शहद'), hi('पानी'), hi('दाना')],
          answer: 0,
          why: bi('Bees make honey; we keep it in a jar.', 'मधुमक्खियाँ शहद बनाती हैं; हम उसे बर्तन में रखते हैं।'),
          scene: picture(d => {
            glyph(d, honeyJar, { at: [130, 120], size: 46 });
            glyph(d, bee, { at: [230, 90], size: 22, start: 0.5 });
          }),
        },
        {
          question: bi('Which part of the tree is marked?', 'पेड़ का कौन-सा अंग दिखाया गया है?'),
          options: [hi('जड़ें'), hi('पत्ते'), hi('फल')],
          answer: 0,
          why: bi('The marked part is under the ground.', 'दिखाया गया अंग ज़मीन के नीचे है।'),
          scene: picture(d => {
            glyph(d, fruitTree(true), { at: [160, 110], size: 100 });
            ground(d, 165);
            d.circle([160, 190], 26, { role: 'accent', stroke: 3, dash: true, at: 0.8 });
          }),
        },
        {
          question: bi('What did the bird build?', 'चिड़िया ने क्या बनाया?'),
          options: [hi('घोंसला'), hi('पिटारा'), hi('बाग')],
          answer: 0,
          why: bi('A bird builds a nest with hard work.', 'चिड़िया परिश्रम से घोंसला बनाती है।'),
          scene: picture(d => {
            d.path([[24, 120], [296, 110]], { stroke: 4 });
            glyph(d, nest, { at: [170, 100], size: 40 });
          }),
        },
        {
          question: bi('What is सिमरन doing?', 'सिमरन क्या कर रही है?'),
          options: [bi('reading a book', 'पुस्तक पढ़ रही है'), bi('flying', 'उड़ रही है'), bi('sleeping', 'सो रही है')],
          answer: 0,
          why: bi('She sits with her book: school work.', 'वह पुस्तक लेकर बैठी है: स्कूल का काम।'),
          scene: picture(d => {
            person(d, { at: [160, 196], pose: 'sit', look: 'girl', height: 110, holding: 'book' });
            ground(d);
          }),
        },
        {
          question: bi('Where do the bees go to collect nectar?', 'रस इकट्ठा करने मधुमक्खियाँ कहाँ जाती हैं?'),
          options: [bi('to flowers', 'फूलों पर'), bi('to the river', 'नदी पर'), bi('to school', 'स्कूल')],
          answer: 0,
          why: bi('Nectar is inside flowers.', 'रस फूलों के अंदर होता है।'),
          scene: picture(d => {
            [100, 220].forEach(x => thing(d, 'flower', { at: [x, 170], size: 22 }));
            glyph(d, bee, { at: [160, 90], size: 22, start: 0.5 });
          }),
        },
      ],
    },
  ],
};
