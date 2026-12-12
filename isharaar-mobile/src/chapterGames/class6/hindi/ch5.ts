/**
 * Chapter games for Class 6 Hindi, chapter 5: Rahim's Couplets (रहीम के दोहे).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch5-`.
 * Test: __tests__/chapterGames/class6/hindi/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { NEEDLE, SWORD, thread } from '@/lineart/gen/hindi/ch567-glyphs';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 5,
  topicId: 'class6.hindi.5',
  games: [
    {
      id: 'hindi-ch5-couplet-quiz',
      kind: 'quiz',
      title: bi('Couplet quiz', 'दोहा प्रश्नोत्तरी'),
      intro: bi('Look at the picture and choose one answer.', 'चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which couplet is this picture about?', 'यह चित्र किस दोहे का है?'),
          options: [bi('Needle and sword', 'सुई और तलवार'), bi('Thread of love', 'प्रेम का धागा'), bi('Tree and pond', 'पेड़ और तालाब')],
          answer: 0,
          why: bi('The couplet says a needle and a sword each have their own use.', 'दोहा कहता है कि सुई और तलवार दोनों का अपना काम है।'),
          scene: picture(d => {
            glyph(d, SWORD, { at: [100, 110], size: 55 });
            d.after(0.6);
            glyph(d, NEEDLE, { at: [225, 110], size: 24 });
          }),
        },
        {
          question: bi('What does the couplet of the snapped thread teach?', 'टूटे धागे वाला दोहा क्या सिखाता है?'),
          options: [bi('Keep love and relations safe', 'प्रेम और रिश्तों को सहेजकर रखो'), bi('Buy strong thread', 'मज़बूत धागा खरीदो'), bi('Sew every day', 'रोज़ सिलाई करो')],
          answer: 0,
          why: bi('A snapped thread leaves a knot, like a hurt in love.', 'टूटे धागे में गाँठ पड़ती है, जैसे रिश्ते में चोट।'),
          scene: picture(d => {
            d.circle([60, 120], 18, { stroke: 3 });
            d.circle([260, 120], 18, { stroke: 3 });
            thread(d, [78, 120], [145, 120], { dur: 0.3 });
            thread(d, [175, 120], [242, 120], { dur: 0.3 });
            d.at(0.6).circle([160, 120], 14, { role: 'accent', stroke: 4 });
          }),
        },
        {
          question: bi('Who does not eat its own fruit?', 'अपना फल खुद कौन नहीं खाता?'),
          options: [bi('The tree (taruvar)', 'तरुवर (पेड़)'), bi('The pond (sarvar)', 'सरवर (तालाब)'), bi('The pearl', 'मोती')],
          answer: 0,
          why: bi('The tree does not eat its fruit; it is for others.', 'पेड़ अपना फल नहीं खाता, वह दूसरों के लिए है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'tree', { at: [110, 196], size: 55 });
            thing(d, 'apple', { at: [200, 180], size: 12, start: 0.8 });
          }),
        },
        {
          question: bi('Who is a true friend, says Rahim?', 'रहीम के अनुसार सच्चा मित्र कौन है?'),
          options: [bi('One who stays in trouble', 'जो विपदा में साथ रहे'), bi('One who gives gifts', 'जो उपहार दे'), bi('One who speaks sweetly', 'जो मीठा बोले')],
          answer: 0,
          why: bi('Trouble is the test of friends.', 'विपदा मित्रों की कसौटी है।'),
        },
        {
          question: bi('What is the message of the tongue couplet?', 'जीभ वाले दोहे का भाव क्या है?'),
          options: [bi('Think before speaking', 'सोच-समझकर बोलना'), bi('Speak softly', 'धीरे बोलना'), bi('Always speak the truth', 'सदा सच बोलना')],
          answer: 0,
          why: bi('The tongue speaks, but the head takes the blame.', 'जीभ बोल देती है, पर सज़ा सिर को मिलती है।'),
        },
        {
          question: bi('How many meanings of "paani" are in the couplet?', 'दोहे में "पानी" के कितने अर्थ हैं?'),
          options: [bi('Three', 'तीन'), bi('One', 'एक'), bi('Two', 'दो'), bi('Four', 'चार')],
          answer: 0,
          why: bi('Honour, water and shine.', 'सम्मान, जल और चमक।'),
        },
      ],
    },
    {
      id: 'hindi-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: couplets', 'सही या गलत: दोहे'),
      rounds: [
        { statement: bi('Rahim was a poet of the Bhakti period.', 'रहीम भक्तिकाल के कवि थे।'), isTrue: true, why: bi('The book calls him a famous poet of that period.', 'पाठ में उन्हें उस काल का प्रसिद्ध कवि बताया गया है।') },
        { statement: bi('A sword can do the work of a needle.', 'तलवार सुई का काम कर सकती है।'), isTrue: false, why: bi('A sword cannot sew; a needle can.', 'तलवार सिल नहीं सकती, सुई सिलती है।') },
        { statement: bi('A tree eats its own fruit.', 'पेड़ अपना फल खुद खाता है।'), isTrue: false, why: bi('The tree does not eat its fruit.', 'पेड़ अपना फल नहीं खाता।') },
        { statement: bi('A snapped thread of love leaves a knot.', 'प्रेम का टूटा धागा जुड़ने पर गाँठ पड़ जाती है।'), isTrue: true, why: bi('The couplet says it does not join smoothly again.', 'दोहा कहता है कि वह फिर पहले जैसा नहीं जुड़ता।') },
        { statement: bi('Trouble for a few days can be good.', 'थोड़े दिन की विपदा अच्छी हो सकती है।'), isTrue: true, why: bi('It shows who is our friend.', 'उससे पता चलता है कि कौन अपना है।') },
        { statement: bi('A couplet (doha) has four lines.', 'दोहा चार पंक्तियों का होता है।'), isTrue: false, why: bi('A doha has two lines.', 'दोहा दो पंक्तियों का होता है।') },
        { statement: bi('Rahim wrote in Awadhi and Braj.', 'रहीम ने अवधी और ब्रजभाषा में लिखा।'), isTrue: true, why: bi('The book says he wrote in both.', 'पाठ के अनुसार उन्होंने दोनों में लिखा।') },
      ],
    },
    {
      id: 'hindi-ch5-word-match',
      kind: 'match',
      title: bi('Match the word and meaning', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Taruvar', 'तरुवर'), right: bi('Tree', 'पेड़') },
            { left: bi('Sarvar', 'सरवर'), right: bi('Pond', 'तालाब') },
            { left: bi('Bipati', 'बिपति'), right: bi('Trouble', 'मुसीबत') },
          ],
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Sujan', 'सुजान'), right: bi('Wise person', 'समझदार व्यक्ति') },
            { left: bi('Saanche', 'साँचे'), right: bi('True', 'सच्चे') },
            { left: bi('Kapaal', 'कपाल'), right: bi('Forehead', 'माथा') },
          ],
        },
        {
          prompt: bi('Match the meaning of "paani".', '"पानी" के अर्थ मिलाओ।'),
          pairs: [
            { left: bi('Paani for a person', 'मनुष्य का पानी'), right: bi('Honour', 'सम्मान') },
            { left: bi('Paani for a pearl', 'मोती का पानी'), right: bi('Shine', 'चमक') },
            { left: bi('Paani for flour', 'चून का पानी'), right: bi('Water', 'जल') },
          ],
        },
        {
          prompt: bi('One word, two meanings: phal and patra.', 'एक शब्द, दो अर्थ: फल और पत्र।'),
          pairs: [
            { left: bi('Eat a phal', 'फल खाओ'), right: bi('Fruit', 'खाने वाला फल') },
            { left: bi('Hard work gives phal', 'मेहनत का फल'), right: bi('Result', 'परिणाम') },
            { left: bi('Patra on a tree', 'पेड़ का पत्र'), right: bi('Leaf', 'पत्ता') },
            { left: bi('Patra by post', 'डाक का पत्र'), right: bi('Letter', 'चिट्ठी') },
          ],
        },
        {
          prompt: bi('Match the tools with their work.', 'औज़ार को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Needle', 'सुई'), right: bi('Joins', 'जोड़ती है') },
            { left: bi('Sword', 'तलवार'), right: bi('Cuts', 'काटती है') },
            { left: bi('Tree', 'पेड़'), right: bi('Gives fruit', 'फल देता है') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch5-meaning-match',
      kind: 'match',
      title: bi('Couplet and its message', 'दोहा और उसका भाव'),
      rounds: [
        {
          prompt: bi('Join each couplet line with its message.', 'हर दोहे की पंक्ति को उसके भाव से जोड़ो।'),
          pairs: [
            { left: bi('"Rahiman dhaga prem ka"', '"रहिमन धागा प्रेम का"'), right: bi('Keep relations safe', 'रिश्तों को सहेजकर रखो') },
            { left: bi('"Taruvar phal nahin khaat hain"', '"तरुवर फल नहिं खात हैं"'), right: bi('Wise people save for others', 'सज्जन परहित के लिए जोड़ते हैं') },
            { left: bi('"Bipati kasauti je kase"', '"बिपति कसौटी जे कसे"'), right: bi('True friends stay in trouble', 'सच्चे मित्र विपदा में साथ रहते हैं') },
          ],
          why: bi('Each couplet has one clear message.', 'हर दोहे का एक साफ़ भाव है।'),
        },
        {
          prompt: bi('Join each couplet line with its message.', 'हर दोहे की पंक्ति को उसके भाव से जोड़ो।'),
          pairs: [
            { left: bi('"Jahan kaam aave sui"', '"जहाँ काम आवे सुई"'), right: bi('Every thing has its use', 'हर चीज़ का अपना महत्व है') },
            { left: bi('"Rahiman jihva bavri"', '"रहिमन जिह्वा बावरी"'), right: bi('Think before you speak', 'सोच-समझकर बोलो') },
            { left: bi('"Rahiman paani raakhiye"', '"रहिमन पानी राखिये"'), right: bi('Keep your honour', 'अपना सम्मान बनाए रखो') },
          ],
        },
        {
          prompt: bi('Who is like what?', 'कौन किसके जैसा है?'),
          pairs: [
            { left: bi('Love', 'प्रेम'), right: bi('Fine thread', 'महीन धागा') },
            { left: bi('Trouble', 'विपदा'), right: bi('Test of friends', 'मित्रों की कसौटी') },
            { left: bi('Wise person', 'सुजान'), right: bi('Tree and pond', 'पेड़ और तालाब') },
          ],
        },
        {
          prompt: bi('Match the thing to the idea.', 'वस्तु को उसके भाव से मिलाओ।'),
          pairs: [
            { left: bi('Needle', 'सुई'), right: bi('Do not despise the small', 'छोटे को छोटा न समझो') },
            { left: bi('Knot', 'गाँठ'), right: bi('A hurt that stays', 'रिश्ते में रह गई चोट') },
            { left: bi('Tongue', 'जीभ'), right: bi('Careless words', 'बिना सोचे बोले शब्द') },
          ],
        },
        {
          prompt: bi('Match the poet and the facts.', 'कवि और तथ्य मिलाओ।'),
          pairs: [
            { left: bi('Rahim', 'रहीम'), right: bi('Poet of the Bhakti period', 'भक्तिकाल के कवि') },
            { left: bi('Doha', 'दोहा'), right: bi('Two lines', 'दो पंक्तियाँ') },
            { left: bi('Awadhi', 'अवधी'), right: bi('A language Rahim used', 'रहीम की एक भाषा') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('A needle ___ and a sword cuts.', 'सुई ___ है और तलवार काटती है।'), options: [bi('joins', 'जोड़ती'), bi('breaks', 'तोड़ती'), bi('burns', 'जलाती')], answer: 0, why: bi('A needle joins cloth.', 'सुई कपड़े को जोड़ती है।') },
        { sentence: bi('A tree does not eat its own ___.', 'पेड़ अपना ___ खुद नहीं खाता।'), options: [bi('fruit', 'फल'), bi('leaf', 'पत्ता'), bi('shade', 'छाया')], answer: 0, why: bi('The fruit is for others.', 'फल दूसरों के लिए है।') },
        { sentence: bi('A broken thread leaves a ___.', 'टूटे धागे में ___ पड़ जाती है।'), options: [bi('knot', 'गाँठ'), bi('colour', 'रंग'), bi('hole', 'छेद')], answer: 0, why: bi('A knot stays after tying.', 'जोड़ने पर गाँठ रह जाती है।') },
        { sentence: bi('True friends are tested in ___.', 'सच्चे मित्र ___ में परखे जाते हैं।'), options: [bi('trouble', 'विपदा'), bi('games', 'खेल'), bi('a feast', 'दावत')], answer: 0, why: bi('Trouble is the touchstone of friends.', 'विपदा मित्रों की कसौटी है।') },
        { sentence: bi('The tongue speaks, the ___ takes the blame.', 'जीभ बोलती है, सज़ा ___ को मिलती है।'), options: [bi('head', 'सिर'), bi('hand', 'हाथ'), bi('foot', 'पैर')], answer: 0, why: bi('The couplet says the head suffers.', 'दोहे में सिर को सज़ा मिलती है।') },
        { sentence: bi('Without paani, a pearl, a person and flour are ___.', 'पानी के बिना मोती, मनुष्य और चून ___ हैं।'), options: [bi('empty', 'सूने'), bi('heavy', 'भारी'), bi('red', 'लाल')], answer: 0, why: bi('"Sab soon" means all are empty.', '"सब सून" का अर्थ है सब सूने हैं।') },
      ],
    },
    {
      id: 'hindi-ch5-sort',
      kind: 'sort',
      title: bi('Sort the ideas', 'विचार बाँटो'),
      rounds: [
        {
          prompt: bi('Who does this work?', 'यह काम कौन करता है?'),
          bins: [bi('Needle', 'सुई'), bi('Sword', 'तलवार')],
          items: [
            { text: bi('Sew a torn shirt', 'फटी कमीज़ सिलना'), bin: 0 },
            { text: bi('Join two cloths', 'दो कपड़े जोड़ना'), bin: 0 },
            { text: bi('Cut a rope', 'रस्सी काटना'), bin: 1 },
            { text: bi('Cut a branch', 'डाली काटना'), bin: 1 },
          ],
          why: bi('A needle joins; a sword cuts.', 'सुई जोड़ती है, तलवार काटती है।'),
        },
        {
          prompt: bi('Good or not good, as the couplets say?', 'दोहों के अनुसार अच्छा या बुरा?'),
          bins: [bi('Good', 'अच्छा'), bi('Not good', 'अच्छा नहीं')],
          items: [
            { text: bi('Think before speaking', 'सोचकर बोलना'), bin: 0 },
            { text: bi('Say anything at once', 'कुछ भी तुरंत कह देना'), bin: 1 },
            { text: bi('Keep relations safe', 'रिश्ते सहेजना'), bin: 0 },
            { text: bi('Break a bond in anger', 'गुस्से में रिश्ता तोड़ना'), bin: 1 },
          ],
          why: bi('The couplets teach care in words and love.', 'दोहे बोल और प्रेम में सावधानी सिखाते हैं।'),
        },
        {
          prompt: bi('Where is the lesson from?', 'यह सीख कहाँ से मिलती है?'),
          bins: [bi('From nature', 'प्रकृति से'), bi('From relations', 'रिश्तों से')],
          items: [
            { text: bi('Tree gives fruit', 'पेड़ फल देता है'), bin: 0 },
            { text: bi('Pond gives water', 'तालाब पानी देता है'), bin: 0 },
            { text: bi('Friend stays in trouble', 'मित्र विपदा में साथ देता है'), bin: 1 },
            { text: bi('Thread of love', 'प्रेम का धागा'), bin: 1 },
          ],
          why: bi('The first two come from nature.', 'पहले दो उदाहरण प्रकृति के हैं।'),
        },
        {
          prompt: bi('Respect small or big?', 'सम्मान किसका करें?'),
          bins: [bi('Right action', 'सही व्यवहार'), bi('Wrong action', 'गलत व्यवहार')],
          items: [
            { text: bi('Respect every small thing', 'हर छोटी चीज़ का सम्मान'), bin: 0 },
            { text: bi('Throw away a small thing', 'छोटी चीज़ फेंक देना'), bin: 1 },
            { text: bi('See use in every work', 'हर काम की उपयोगिता समझना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Which meaning of "phal"?', '"फल" का कौन-सा अर्थ?'),
          bins: [bi('Fruit', 'खाने वाला फल'), bi('Result', 'परिणाम')],
          items: [
            { text: bi('Eat an apple', 'सेब खाना'), bin: 0 },
            { text: bi('Hard work pays off', 'मेहनत रंग लाती है'), bin: 1 },
            { text: bi('Buy a banana', 'केला खरीदना'), bin: 0 },
            { text: bi('Good marks after study', 'पढ़ाई के बाद अच्छे अंक'), bin: 1 },
          ],
        },
      ],
    },
  ],
};
