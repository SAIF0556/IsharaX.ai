/**
 * Chapter games for Class 3 Arts, chapter 18: Look Around (आस-पास देखें). Book: Bansuri – I, cebu118.pdf / chbu118.pdf.
 * Game ids start with `c3-arts-ch18-`. Test: __tests__/chapterGames/class3/arts/ch18.test.ts.
 * The games test observing vs seeing, reading a person from their props, the steps of observation and picture
 * storytelling, and the six theatre forms with their states.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, front, ground, type FrontPose } from '@/lineart/gen/figures';
import { CARRY_CAN, milkCan, NOTICE, PEOPLE, shopCounter, stove, THEATRE_FORMS } from '@/lineart/lessons/class3/arts/ch18';

const SERVE: FrontPose = { arms: [[14, 4], [70, -30]], legs: [[4, 0], [4, 0]] };
const STIR: FrontPose = { arms: [[14, 4], [60, -50]], legs: [[4, 0], [4, 0]] };
const WALK: FrontPose = { arms: [[24, 0], [8, 10]], legs: [[16, -8], [2, 0]] };

const form = (i: number) => THEATRE_FORMS[i] ?? { name: same('?'), state: same('?') };
const MAACH = form(0);
const BHAND = form(1);
const ANKIYA = form(2);
const BHAVAI = form(3);
const BAYALATA = form(4);
const JATRA = form(5);
const [WALK_NOTE, PROPS_NOTE, CLOTHES_NOTE, ACTION_NOTE] = NOTICE;

export const CHAPTER_18_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 18,
  topicId: 'class3.arts.18',
  games: [
    {
      id: 'c3-arts-ch18-who-is-it',
      kind: 'quiz',
      title: bi('Observe and guess', 'देखो और पहचानो'),
      intro: bi('Look closely at the props and actions. Who is it, or what happens next?', 'चीज़ें और काम ध्यान से देखो। यह कौन है, या आगे क्या होगा?'),
      rounds: [
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: [PEOPLE.milkman, PEOPLE.shopkeeper, PEOPLE.cook],
          answer: 1,
          why: bi('A counter and a balance: a shopkeeper.', 'काउंटर और तराज़ू: दुकानदार।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [120, 200], pose: SERVE, look: 'adult', height: 150, start: 0.2 });
            shopCounter(d, 80, 230, 150, 0.6);
          }),
        },
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: [PEOPLE.cook, PEOPLE.shopkeeper, PEOPLE.milkman],
          answer: 2,
          why: bi('He walks with a big milk can: a milkman.', 'वह दूध का बड़ा डिब्बा लेकर चलता है: दूधवाला।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [140, 200], pose: CARRY_CAN, look: 'adult', height: 150, start: 0.2 });
            milkCan(d, [186, 200], 30, 0.6);
            animal(d, 'cow', { at: [270, 200], scale: 0.8, facing: 'left', start: 0.9 });
          }),
        },
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: [PEOPLE.cook, PEOPLE.milkman, PEOPLE.shopkeeper],
          answer: 0,
          why: bi('A stove, a pot and a stirring hand: cooking.', 'चूल्हा, बर्तन और चलाता हाथ: खाना बनाना।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [130, 200], pose: STIR, look: 'woman', height: 150, start: 0.2 });
            stove(d, [186, 200], 0.6);
          }),
        },
        {
          question: bi('What is the ring showing?', 'घेरा क्या दिखा रहा है?'),
          options: [WALK_NOTE, PROPS_NOTE, CLOTHES_NOTE],
          answer: 1,
          why: bi('The ring is on the can he carries: a prop.', 'घेरा उसके डिब्बे पर है: उसकी चीज़।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [140, 200], pose: CARRY_CAN, look: 'adult', height: 150, start: 0.2 });
            milkCan(d, [186, 200], 30, 0.5);
            d.circle([186, 176], 32, { role: 'accent', stroke: 3, at: 1.0 });
          }),
        },
        {
          question: bi('What is the ring showing?', 'घेरा क्या दिखा रहा है?'),
          options: [PROPS_NOTE, ACTION_NOTE, WALK_NOTE],
          answer: 2,
          why: bi('The ring is on the feet and the steps: how he walks.', 'घेरा पैरों और कदमों पर है: चलने का ढंग।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 200], pose: WALK, look: 'adult', height: 150, start: 0.2 });
            d.circle([160, 186], 30, { role: 'accent', stroke: 3, at: 1.0 });
            [60, 90, 230, 260].forEach((x, i) => d.circle([x, 206], 4, { stroke: 2, at: 0.6 + i * 0.1 }));
          }),
        },
        {
          question: bi('Two pictures, one story. What may happen next?', 'दो चित्र, एक कहानी। आगे क्या हो सकता है?'),
          options: [bi('The cat eyes the fish!', 'बिल्ली मछली को ताकती है!'), bi('The fish drives a car', 'मछली गाड़ी चलाती है'), bi('Nothing at all', 'कुछ भी नहीं')],
          answer: 0,
          why: bi('Notice the details: a hungry cat looks at the fish bowl.', 'बातें देखो: भूखी बिल्ली मछली के कटोरे को देखती है।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'cat', { at: [100, 200], scale: 1.6, start: 0.2 });
            d.circle([240, 160], 40, { stroke: 2.5, at: 0.5 });
            animal(d, 'fish', { at: [240, 168], scale: 1.1, start: 0.7 });
            const h: [number, number] = [158, 128];
            d.line(h, [200, 150], { role: 'accent', stroke: 1.5, dash: true, at: 1.0 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch18-true-false',
      kind: 'true_false',
      title: bi('True or false: look around', 'सही या गलत: आस-पास देखो'),
      rounds: [
        { statement: bi('Seeing and observing mean the same thing.', 'देखना और अवलोकन एक ही बात है।'), isTrue: false, why: bi('Observing is watching closely to learn more.', 'अवलोकन यानी अधिक जानने के लिए ध्यान से देखना।') },
        { statement: bi('The book says to observe one person for 2–3 days.', 'पुस्तक एक व्यक्ति को 2–3 दिन देखने को कहती है।'), isTrue: true, why: bi('A few days show their habits clearly.', 'कुछ दिनों में उनकी आदतें साफ़ दिखती हैं।') },
        { statement: bi('Your story about the person may be imaginary.', 'उस व्यक्ति के बारे में कहानी काल्पनिक हो सकती है।'), isTrue: true, why: bi('The person is real; the story can be made up.', 'व्यक्ति सच्चा है; कहानी गढ़ी जा सकती है।') },
        { statement: bi('Jatra is a theatre form from Assam.', 'जात्रा असम की रंगमंच शैली है।'), isTrue: false, why: bi('Jatra is from West Bengal; Ankiya Naat is from Assam.', 'जात्रा पश्चिम बंगाल की; अंकिया नाट असम की।') },
        { statement: bi('India has many art forms, a new one about every 100 km.', 'भारत में बहुत कला शैलियाँ हैं, लगभग हर 100 किमी पर नई।'), isTrue: true, why: bi('Our country is rich in art and culture.', 'हमारा देश कला और संस्कृति में समृद्ध है।') },
        { statement: bi('A picture story needs only one quick look.', 'चित्र-कहानी के लिए एक झलक काफ़ी है।'), isTrue: false, why: bi('Observe all the details first.', 'पहले सारी बातें ध्यान से देखो।') },
      ],
    },
    {
      id: 'c3-arts-ch18-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the theatre form to its state.', 'रंगमंच शैली को राज्य से मिलाओ।'),
          pairs: [MAACH, BHAND, ANKIYA].map(f => ({ left: f.name, right: f.state })),
          why: bi('Maach: Madhya Pradesh. Bhand Pather: Kashmir. Ankiya Naat: Assam.', 'माच: मध्य प्रदेश। भांड पाथेर: कश्मीर। अंकिया नाट: असम।'),
        },
        {
          prompt: bi('Match the theatre form to its state.', 'रंगमंच शैली को राज्य से मिलाओ।'),
          pairs: [BHAVAI, BAYALATA, JATRA].map(f => ({ left: f.name, right: f.state })),
          why: bi('Bhavai: Gujarat. Bayalata: Karnataka. Jatra: West Bengal.', 'भवाई: गुजरात। बयलाटा: कर्नाटक। जात्रा: पश्चिम बंगाल।'),
        },
        {
          prompt: bi('Match the person to a prop you may notice.', 'व्यक्ति को उसकी चीज़ से मिलाओ।'),
          pairs: [
            { left: PEOPLE.shopkeeper, right: bi('A balance', 'तराज़ू') },
            { left: PEOPLE.milkman, right: bi('A milk can', 'दूध का डिब्बा') },
            { left: PEOPLE.cook, right: bi('A pot and ladle', 'बर्तन और करछी') },
          ],
          why: bi('Props tell you who a person is.', 'चीज़ें बताती हैं कि व्यक्ति कौन है।'),
        },
        {
          prompt: bi('Match the word to its meaning.', 'शब्द को अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Seeing', 'देखना'), right: bi('Looking without stopping', 'बिना रुके देखना') },
            { left: bi('Observing', 'अवलोकन'), right: bi('Watching closely to learn', 'जानने को ध्यान से देखना') },
            { left: bi('Enacting', 'अभिनय'), right: bi('Becoming the person', 'वही व्यक्ति बन जाना') },
          ],
          why: bi('Observe first, then you can enact.', 'पहले अवलोकन, फिर अभिनय।'),
        },
        {
          prompt: bi('Match the note to what you saw.', 'नोट को देखी बात से मिलाओ।'),
          pairs: [
            { left: WALK_NOTE, right: bi('Slow steps, a little limp', 'धीमे कदम, थोड़ा लँगड़ाना') },
            { left: CLOTHES_NOTE, right: bi('A white cap and kurta', 'सफ़ेद टोपी और कुर्ता') },
            { left: ACTION_NOTE, right: bi('Taps the can twice', 'डिब्बे पर दो बार थपकी') },
          ],
          why: bi('Small details make your acting real.', 'छोटी बातें अभिनय को सच्चा बनाती हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch18-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Just seeing, or observing?', 'बस देखना या अवलोकन?'),
          bins: [bi('Just seeing', 'बस देखना'), bi('Observing', 'अवलोकन')],
          items: [
            { text: bi('Passing many people', 'कई लोगों के पास से गुज़रना'), bin: 0 },
            { text: bi('Noting how one man walks', 'एक आदमी की चाल लिखना'), bin: 1 },
            { text: bi('A quick look at a shop', 'दुकान पर एक झलक'), bin: 0 },
            { text: bi('Watching mother cook for days', 'कई दिन माँ को खाना बनाते देखना'), bin: 1 },
            { text: bi('Cars rushing past', 'तेज़ गुज़रती गाड़ियाँ'), bin: 0 },
            { text: bi('Spotting the milkman’s habit', 'दूधवाले की आदत पहचानना'), bin: 1 },
          ],
          why: bi('Observing means paying more attention to learn more.', 'अवलोकन यानी अधिक जानने को अधिक ध्यान।'),
        },
        {
          prompt: bi('Walk, prop or clothes?', 'चाल, चीज़ या कपड़े?'),
          bins: [WALK_NOTE, PROPS_NOTE, CLOTHES_NOTE],
          items: [
            { text: bi('Quick, short steps', 'तेज़, छोटे कदम'), bin: 0 },
            { text: bi('A big umbrella', 'बड़ा छाता'), bin: 1 },
            { text: bi('A red turban', 'लाल पगड़ी'), bin: 2 },
            { text: bi('Walks with a stick', 'छड़ी लेकर चलना'), bin: 0 },
            { text: bi('A balance', 'तराज़ू'), bin: 1 },
            { text: bi('An apron', 'एप्रन'), bin: 2 },
          ],
          why: bi('Each note helps you act the person.', 'हर नोट व्यक्ति का अभिनय करने में मदद करता है।'),
        },
        {
          prompt: bi('East or west? Sort the theatre forms by state.', 'पूर्व या पश्चिम? शैलियों को राज्य से छाँटो।'),
          bins: [bi('East: Assam, W. Bengal', 'पूर्व: असम, प. बंगाल'), bi('West: Gujarat', 'पश्चिम: गुजरात')],
          items: [
            { text: ANKIYA.name, bin: 0 },
            { text: BHAVAI.name, bin: 1 },
            { text: JATRA.name, bin: 0 },
          ],
          why: bi('Ankiya Naat (Assam) and Jatra (West Bengal) are in the east; Bhavai (Gujarat) is in the west.', 'अंकिया नाट (असम) और जात्रा (प. बंगाल) पूर्व में; भवाई (गुजरात) पश्चिम में।'),
        },
        {
          prompt: bi('Easier or harder level?', 'आसान या कठिन स्तर?'),
          bins: [bi('Easier', 'आसान'), bi('Harder', 'कठिन')],
          items: [
            { text: bi('Describe the person', 'व्यक्ति का वर्णन'), bin: 0 },
            { text: bi('Act as the person', 'व्यक्ति का अभिनय'), bin: 1 },
            { text: bi('A story from one picture', 'एक चित्र से कहानी'), bin: 0 },
            { text: bi('Join two pictures', 'दो चित्र जोड़ना'), bin: 1 },
          ],
          why: bi('Start simple, then add more.', 'सरल से शुरू करो, फिर और जोड़ो।'),
        },
        {
          prompt: bi('A person to observe, or a theatre form?', 'देखने वाला व्यक्ति या रंगमंच शैली?'),
          bins: [bi('Person', 'व्यक्ति'), bi('Theatre form', 'रंगमंच शैली')],
          items: [
            { text: PEOPLE.shopkeeper, bin: 0 },
            { text: MAACH.name, bin: 1 },
            { text: PEOPLE.milkman, bin: 0 },
            { text: JATRA.name, bin: 1 },
            { text: PEOPLE.cook, bin: 0 },
            { text: BAYALATA.name, bin: 1 },
          ],
          why: bi('We observe people near us; theatre forms are styles of plays.', 'हम आस-पास के लोगों को देखते हैं; शैलियाँ नाटक के ढंग हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch18-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Observe a person. Put the steps in order.', 'व्यक्ति का अवलोकन। कदम क्रम से लगाओ।'),
          items: [bi('Pick one person', 'एक व्यक्ति चुनो'), bi('Watch for 2–3 days', '2–3 दिन देखो'), bi('Note what you notice', 'देखी बातें लिखो'), bi('Describe the person', 'व्यक्ति का वर्णन करो'), bi('Act as the person', 'व्यक्ति का अभिनय करो')],
          why: bi('Pick, watch, note, describe, then act.', 'चुनो, देखो, लिखो, बताओ, फिर करो।'),
        },
        {
          prompt: bi('Tell a picture story. Put the steps in order.', 'चित्र-कहानी। कदम क्रम से लगाओ।'),
          items: [bi('Look at the picture', 'चित्र देखो'), bi('Notice every detail', 'हर बात ध्यान से देखो'), bi('Make up a story', 'कहानी बनाओ'), bi('Tell it with actions', 'कार्यों से बताओ')],
          why: bi('Your story grows from what you notice.', 'कहानी उसी से बनती है जो तुम देखते हो।'),
        },
        {
          prompt: bi('Find theatre near you. Put the steps in order.', 'पास का रंगमंच खोजो। कदम क्रम से लगाओ।'),
          items: [bi('Ask your family', 'परिवार से पूछो'), bi('Find two theatre forms', 'दो शैलियाँ खोजो'), bi('Draw a picture of each', 'हर एक का चित्र बनाओ'), bi('Write three lines', 'तीन पंक्तियाँ लिखो')],
          why: bi('Ask, find, draw, write.', 'पूछो, खोजो, बनाओ, लिखो।'),
        },
        {
          prompt: bi('The cat and fish story. Put it in order.', 'बिल्ली और मछली की कहानी। क्रम से लगाओ।'),
          items: [bi('A cat is hungry', 'बिल्ली भूखी है'), bi('It sees a fish bowl', 'उसे मछली का कटोरा दिखता है'), bi('It creeps up slowly', 'वह धीरे-धीरे पास जाती है'), bi('The fish hides!', 'मछली छिप जाती है!')],
          why: bi('One idea for joining two pictures. Yours can be different!', 'दो चित्र जोड़ने का एक विचार। तुम्हारा अलग हो सकता है!'),
        },
        {
          prompt: bi('Smallest to biggest: how much you look.', 'सबसे कम से सबसे अधिक: कितना ध्यान।'),
          items: [bi('A quick look', 'एक झलक'), bi('Seeing on the way', 'रास्ते में देखना'), bi('Watching one person', 'एक व्यक्ति को देखना'), bi('Observing for days', 'कई दिन अवलोकन')],
          why: bi('The more attention you pay, the more you learn.', 'जितना अधिक ध्यान, उतना अधिक सीखना।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch18-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Watching something closely to learn about it is ___.', 'किसी चीज़ को जानने के लिए ध्यान से देखना ___ है।'),
          options: [bi('sleeping', 'सोना'), bi('observing', 'अवलोकन'), bi('running', 'दौड़ना')],
          answer: 1,
          why: bi('Observing gives you more information.', 'अवलोकन से अधिक जानकारी मिलती है।'),
        },
        {
          sentence: bi('Bhand Pather is a theatre form from ___.', 'भांड पाथेर ___ की रंगमंच शैली है।'),
          options: [BHAVAI.state, BHAND.state, JATRA.state],
          answer: 1,
          why: bi('Bhand Pather is from Kashmir.', 'भांड पाथेर कश्मीर की है।'),
        },
        {
          sentence: bi('Keep a ___ to jot down ideas for stories.', 'कहानियों के विचार लिखने के लिए ___ रखो।'),
          options: [bi('notebook', 'कॉपी'), bi('ball', 'गेंद'), bi('drum', 'ढोल')],
          answer: 0,
          why: bi('A note today can become your next play.', 'आज का नोट तुम्हारा अगला नाटक बन सकता है।'),
        },
        {
          sentence: bi('Maach is a theatre form from ___.', 'माच ___ की रंगमंच शैली है।'),
          options: [MAACH.state, BAYALATA.state, ANKIYA.state],
          answer: 0,
          why: bi('Maach is from Madhya Pradesh.', 'माच मध्य प्रदेश की है।'),
        },
        {
          sentence: bi('In the harder picture story, you join ___ pictures.', 'कठिन चित्र-कहानी में तुम ___ चित्र जोड़ते हो।'),
          options: [same('1'), same('2'), same('10')],
          answer: 1,
          why: bi('Two pictures, like a cat and a fish, make one new story.', 'दो चित्र, जैसे बिल्ली और मछली, एक नई कहानी बनाते हैं।'),
        },
      ],
    },
  ],
};
