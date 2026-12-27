/**
 * Chapter games for Class 5 Arts, chapter 4: Imaginary Beings (काल्पनिक जीव). Book: Bansuri, eebu104.pdf / ehbu104.pdf.
 * Game ids start with `c5-arts-ch4-`. Test: __tests__/chapterGames/class5/arts/ch4.test.ts.
 * The games test the parts of Navagunjara, dreams that became inventions, the ideal-being table, and how to create an
 * imaginary being and its world. The right back leg (deer or horse) is left out of scored rounds: sources differ.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { navagunjara, navagunjaraAt, type NavagunjaraPart } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { IDEAL_COLUMNS, INVENTIONS, NAVAGUNJARA } from '@/lineart/lessons/class5/arts/ch4';
import type { Bi } from '@/lineart/scene';

const being = (part: NavagunjaraPart): Bi => NAVAGUNJARA.find(n => n.part === part)?.being ?? bi('', '');
const partName = (part: NavagunjaraPart): Bi => NAVAGUNJARA.find(n => n.part === part)?.name ?? bi('', '');

/** A quiz picture: Navagunjara with one part ringed. */
const partScene = (part: NavagunjaraPart) =>
  picture(d => {
    navagunjara(d, [140, 130], 50, { at: 0, every: 0.05 });
    const p = navagunjaraAt(part, [140, 130], 50);
    d.circle(p, 16, { role: 'accent', stroke: 4, at: 0.8 });
  });

/** A quiz round: which being gives the ringed part? */
const partRound = (part: NavagunjaraPart, wrong: [NavagunjaraPart, NavagunjaraPart], answer: 0 | 1 | 2, why: Bi) => {
  const options = [being(wrong[0]), being(wrong[1])];
  options.splice(answer, 0, being(part));
  return {
    question: bi(`The ${partName(part).en.toLowerCase()} is ringed. Which being does it come from?`, `${partName(part).hi} पर घेरा है। यह किस जीव से आया है?`),
    options,
    answer,
    why,
    scene: partScene(part),
  };
};

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 4,
  topicId: 'class5.arts.4',
  games: [
    {
      id: 'c5-arts-ch4-navagunjara-quiz',
      kind: 'quiz',
      title: bi('Navagunjara’s parts', 'नवगुंजर के अंग'),
      intro: bi('Look at the ringed part. Choose the being it comes from.', 'घेरे वाला अंग देखो। चुनो कि वह किस जीव का है।'),
      rounds: [
        partRound('crown', ['hump', 'tail'], 0, bi('The crown on its head is a rooster’s.', 'सिर का मुकुट मुर्गे का है।')),
        partRound('beak', ['crown', 'neck'], 2, bi('The curved beak is a parrot’s.', 'मुड़ी हुई चोंच तोते की है।')),
        partRound('neck', ['beak', 'belly'], 1, bi('The long neck with eye marks is a peacock’s.', 'आँख जैसे निशानों वाली लंबी गर्दन मोर की है।')),
        partRound('hump', ['belly', 'crown'], 2, bi('The hump on the back is a bull’s.', 'पीठ का कूबड़ बैल का है।')),
        partRound('tail', ['neck', 'hump'], 0, bi('The tail is in the form of a snake.', 'पूँछ साँप के रूप में है।')),
        partRound('frontLeg', ['leftHind', 'tail'], 1, bi('The thick front leg is an elephant’s.', 'मोटा अगला पैर हाथी का है।')),
      ],
    },
    {
      id: 'c5-arts-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: imaginary beings', 'सही या गलत: काल्पनिक जीव'),
      rounds: [
        {
          statement: bi('Navagunjara has parts of nine different beings.', 'नवगुंजर में नौ अलग जीवों के अंग हैं।'),
          isTrue: true,
          why: bi('Its name even starts with ‘nava’, which means nine.', 'इसके नाम में ‘नव’ है, जिसका अर्थ नौ है।'),
        },
        {
          statement: bi('Navagunjara stands on four legs.', 'नवगुंजर चार पैरों पर खड़ा है।'),
          isTrue: false,
          why: bi('It stands on three legs. The fourth limb is a human hand.', 'यह तीन पैरों पर खड़ा है। चौथा अंग मानव हाथ है।'),
        },
        {
          statement: bi('Navagunjara’s human hand holds a flower.', 'नवगुंजर का मानव हाथ एक फूल पकड़े है।'),
          isTrue: true,
          why: bi('The raised human hand holds a flower.', 'उठा हुआ मानव हाथ एक फूल पकड़े है।'),
        },
        {
          statement: bi('The dream of flying like a bird led to the aeroplane.', 'पक्षी की तरह उड़ने के सपने से हवाई जहाज़ बना।'),
          isTrue: true,
          why: bi('Imagination and hard work turned the dream into an invention.', 'कल्पना और मेहनत ने सपने को आविष्कार बना दिया।'),
        },
        {
          statement: bi('An artist can only draw things that really exist.', 'कलाकार केवल असली चीज़ें ही बना सकता है।'),
          isTrue: false,
          why: bi('An artist can create anything they dream of.', 'कलाकार जो सपना देखे वह बना सकता है।'),
        },
        {
          statement: bi('An ideal being joins the qualities you like most.', 'आदर्श जीव तुम्हें सबसे अच्छे लगने वाले गुणों को जोड़ता है।'),
          isTrue: true,
          why: bi('It may not exist, but art can bring it to life.', 'यह असल में न हो, पर कला इसे जीवित कर सकती है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch4-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each part of Navagunjara to its being.', 'नवगुंजर के हर अंग को उसके जीव से मिलाओ।'),
          pairs: (['crown', 'beak', 'neck', 'hump'] as const).map(p => ({ left: partName(p), right: being(p) })),
          why: bi('The top half: rooster, parrot, peacock and bull.', 'ऊपरी आधा: मुर्गा, तोता, मोर और बैल।'),
        },
        {
          prompt: bi('Match each part of Navagunjara to its being.', 'नवगुंजर के हर अंग को उसके जीव से मिलाओ।'),
          pairs: (['belly', 'frontLeg', 'leftHind', 'tail'] as const).map(p => ({ left: partName(p), right: being(p) })),
          why: bi('The lower half: lion, elephant, tiger and snake.', 'निचला आधा: सिंह, हाथी, बाघ और साँप।'),
        },
        {
          prompt: bi('Match each dream to the invention it led to.', 'हर सपने को उससे बने आविष्कार से मिलाओ।'),
          pairs: INVENTIONS.map(i => ({ left: i.like, right: i.made })),
          why: bi('People copy what animals do and build machines to do it.', 'लोग जानवरों के काम देखकर वैसा करने की मशीनें बनाते हैं।'),
        },
        {
          prompt: bi('Match each part of the table to an example.', 'तालिका के हर भाग को उदाहरण से मिलाओ।'),
          pairs: [
            { left: IDEAL_COLUMNS[0], right: bi('A kind teacher', 'दयालु शिक्षक') },
            { left: IDEAL_COLUMNS[1], right: bi('A fast horse', 'तेज़ घोड़ा') },
            { left: IDEAL_COLUMNS[2], right: bi('A shady tree', 'छायादार पेड़') },
            { left: IDEAL_COLUMNS[3], right: bi('A strong wheel', 'मज़बूत पहिया') },
          ],
          why: bi('Pick a person, an animal, a plant and an object you admire.', 'ऐसे व्यक्ति, पशु, पौधे और वस्तु चुनो जो तुम्हें पसंद हों।'),
        },
        {
          prompt: bi('Match each friend’s question to an answer.', 'मित्र के हर प्रश्न को एक उत्तर से मिलाओ।'),
          pairs: [
            { left: bi('What does it eat?', 'यह क्या खाता है?'), right: bi('Sunlight and rain', 'धूप और बारिश') },
            { left: bi('How does it move?', 'यह कैसे चलता है?'), right: bi('It rolls on wheels', 'पहियों पर लुढ़कता है') },
            { left: bi('Where does it live?', 'यह कहाँ रहता है?'), right: bi('In a tall tree', 'ऊँचे पेड़ पर') },
          ],
          why: bi('Your answers help you build a world for your being.', 'तुम्हारे उत्तर तुम्हारे जीव का संसार बनाने में मदद करते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch4-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the steps for your imaginary being in order.', 'अपने काल्पनिक जीव के चरण क्रम में लगाओ।'),
          items: [
            bi('Choose qualities you like', 'पसंद के गुण चुनो'),
            bi('Draw body parts in a table', 'तालिका में अंग बनाओ'),
            bi('Combine the parts', 'अंगों को जोड़ो'),
            bi('Add clothes and colour', 'कपड़े और रंग जोड़ो'),
            bi('Give it a name', 'इसे एक नाम दो'),
          ],
          why: bi('Ideas first, then the drawing, decoration and a name.', 'पहले विचार, फिर चित्र, सजावट और नाम।'),
        },
        {
          prompt: bi('Put Navagunjara’s parts in order from top to bottom.', 'नवगुंजर के अंगों को ऊपर से नीचे क्रम में लगाओ।'),
          items: [partName('crown'), partName('neck'), partName('hump'), partName('belly'), partName('frontLeg')],
          why: bi('The crown is highest and the legs are lowest.', 'मुकुट सबसे ऊपर और पैर सबसे नीचे हैं।'),
        },
        {
          prompt: bi('Put the body rows of the table in order.', 'तालिका की शरीर वाली पंक्तियाँ क्रम में लगाओ।'),
          items: [bi('Upper body', 'ऊपरी शरीर'), bi('Middle body', 'मध्य शरीर'), bi('Lower body', 'निचला शरीर')],
          why: bi('The table goes from the head down to the feet.', 'तालिका सिर से पैरों की ओर जाती है।'),
        },
        {
          prompt: bi('Put the story of an invention in order.', 'एक आविष्कार की कहानी क्रम में लगाओ।'),
          items: [
            bi('Watch a bird fly', 'पक्षी को उड़ते देखो'),
            bi('Dream of flying', 'उड़ने का सपना देखो'),
            bi('Work hard on the idea', 'विचार पर मेहनत करो'),
            bi('Build the aeroplane', 'हवाई जहाज़ बनाओ'),
          ],
          why: bi('A dream comes first. Hard work makes it real.', 'पहले सपना आता है। मेहनत उसे सच बनाती है।'),
        },
        {
          prompt: bi('Put the final artwork steps in order.', 'अंतिम कलाकृति के चरण क्रम में लगाओ।'),
          items: [
            bi('Answer friends’ questions', 'मित्रों के प्रश्नों के उत्तर दो'),
            bi('Imagine its world', 'उसके संसार की कल्पना करो'),
            bi('Draw it in action', 'उसे काम करते हुए बनाओ'),
            bi('Add shadows and colour', 'परछाईं और रंग जोड़ो'),
          ],
          why: bi('The answers shape the world. Colour comes last.', 'उत्तरों से संसार बनता है। रंग अंत में।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch4-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Is it a bird or a four-legged animal in Navagunjara?', 'नवगुंजर में यह पक्षी है या चौपाया?'),
          bins: [bi('Bird', 'पक्षी'), bi('Four-legged animal', 'चौपाया')],
          items: [
            { text: being('crown'), bin: 0 },
            { text: being('beak'), bin: 0 },
            { text: being('neck'), bin: 0 },
            { text: being('hump'), bin: 1 },
            { text: being('belly'), bin: 1 },
            { text: being('frontLeg'), bin: 1 },
            { text: being('leftHind'), bin: 1 },
          ],
          why: bi('Three birds give the top; four-legged animals give the body and legs.', 'तीन पक्षी ऊपरी भाग देते हैं; चौपाये शरीर और पैर देते हैं।'),
        },
        {
          prompt: bi('Is the part from the top or the bottom of Navagunjara?', 'यह अंग नवगुंजर के ऊपर का है या नीचे का?'),
          bins: [bi('Top', 'ऊपर'), bi('Bottom', 'नीचे')],
          items: [
            { text: partName('crown'), bin: 0 },
            { text: partName('beak'), bin: 0 },
            { text: partName('neck'), bin: 0 },
            { text: partName('frontLeg'), bin: 1 },
            { text: partName('leftHind'), bin: 1 },
            { text: partName('rightHind'), bin: 1 },
          ],
          why: bi('The head parts are on top. The legs hold it up from below.', 'सिर के अंग ऊपर हैं। पैर नीचे से उसे थामते हैं।'),
        },
        {
          prompt: bi('Is it a person, an animal or a plant?', 'यह व्यक्ति है, पशु है या पौधा?'),
          bins: [IDEAL_COLUMNS[0], IDEAL_COLUMNS[1], IDEAL_COLUMNS[2]],
          items: [
            { text: bi('Teacher', 'शिक्षक'), bin: 0 },
            { text: bi('Doctor', 'डॉक्टर'), bin: 0 },
            { text: bi('Horse', 'घोड़ा'), bin: 1 },
            { text: bi('Elephant', 'हाथी'), bin: 1 },
            { text: bi('Neem tree', 'नीम का पेड़'), bin: 2 },
            { text: bi('Lotus', 'कमल'), bin: 2 },
          ],
          why: bi('The table has a column for each kind of being.', 'तालिका में हर तरह के जीव का एक स्तंभ है।'),
        },
        {
          prompt: bi('Is it from our real world, or only imaginary?', 'यह हमारे असली संसार का है या केवल काल्पनिक?'),
          bins: [bi('Real', 'असली'), bi('Imaginary', 'काल्पनिक')],
          items: [
            { text: bi('Aeroplane', 'हवाई जहाज़'), bin: 0 },
            { text: bi('Peacock', 'मोर'), bin: 0 },
            { text: bi('River', 'नदी'), bin: 0 },
            { text: bi('Navagunjara', 'नवगुंजर'), bin: 1 },
            { text: bi('A lion with roots', 'जड़ों वाला सिंह'), bin: 1 },
            { text: bi('A two-headed bull', 'दो सिर वाला बैल'), bin: 1 },
          ],
          why: bi('Imaginary beings come from art and stories, not from nature.', 'काल्पनिक जीव कला और कहानियों से आते हैं, प्रकृति से नहीं।'),
        },
        {
          prompt: bi('Is it part of our world, or something we built?', 'यह प्रकृति का भाग है या हमने बनाया?'),
          bins: [bi('Nature', 'प्रकृति'), bi('We built it', 'हमने बनाया')],
          items: [
            { text: bi('Air', 'हवा'), bin: 0 },
            { text: bi('Sun', 'सूरज'), bin: 0 },
            { text: bi('River', 'नदी'), bin: 0 },
            { text: bi('House', 'घर'), bin: 1 },
            { text: bi('Road', 'सड़क'), bin: 1 },
            { text: bi('Tools', 'औज़ार'), bin: 1 },
          ],
          why: bi('Air, sun and rivers are nature. Houses, roads and tools make life easier.', 'हवा, सूरज और नदियाँ प्रकृति हैं। घर, सड़कें और औज़ार जीवन आसान बनाते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch4-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Navagunjara has parts of ___ different beings.', 'नवगुंजर में ___ अलग जीवों के अंग हैं।'),
          options: [bi('nine', 'नौ'), bi('three', 'तीन'), bi('five', 'पाँच')],
          answer: 0,
          why: bi('Nine beings give it nine parts.', 'नौ जीवों से इसे नौ अंग मिले हैं।'),
        },
        {
          sentence: bi('Navagunjara stands on ___ legs.', 'नवगुंजर ___ पैरों पर खड़ा है।'),
          options: [bi('four', 'चार'), bi('three', 'तीन'), bi('two', 'दो')],
          answer: 1,
          why: bi('It stands on three legs and lifts a human hand.', 'यह तीन पैरों पर खड़ा है और एक मानव हाथ उठाता है।'),
        },
        {
          sentence: bi('Navagunjara’s tail is in the form of a ___.', 'नवगुंजर की पूँछ ___ के रूप में है।'),
          options: [bi('peacock', 'मोर'), bi('lion', 'सिंह'), bi('snake', 'साँप')],
          answer: 2,
          why: bi('The tail is a snake.', 'पूँछ एक साँप है।'),
        },
        {
          sentence: bi('The dream of flying like a bird led to the ___.', 'पक्षी की तरह उड़ने के सपने से ___ बना।'),
          options: [bi('aeroplane', 'हवाई जहाज़'), bi('bicycle', 'साइकिल'), bi('boat', 'नाव')],
          answer: 0,
          why: bi('The aeroplane lets people fly.', 'हवाई जहाज़ से लोग उड़ पाते हैं।'),
        },
        {
          sentence: bi('Navagunjara’s hump comes from a ___.', 'नवगुंजर का कूबड़ ___ से आया है।'),
          options: [bi('tiger', 'बाघ'), bi('bull', 'बैल'), bi('parrot', 'तोते')],
          answer: 1,
          why: bi('A bull has a hump on its back.', 'बैल की पीठ पर कूबड़ होता है।'),
        },
      ],
    },
  ],
};
