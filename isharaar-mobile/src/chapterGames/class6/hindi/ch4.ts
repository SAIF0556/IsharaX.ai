/**
 * Chapter games for Class 6 Hindi, chapter 4: Victory in Defeat (हार की जीत).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch4-`.
 * Test: __tests__/chapterGames/class6/hindi/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, person, thing } from '@/lineart/gen/figures';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 4,
  topicId: 'class6.hindi.4',
  games: [
    {
      id: 'hindi-ch4-story-quiz',
      kind: 'quiz',
      title: bi('Who said it? Story quiz', 'किसने कहा? कहानी प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote "Haar ki Jeet"?', '"हार की जीत" किसने लिखी?'),
          options: [bi('Sudarshan', 'सुदर्शन'), bi('Sohanlal Dwivedi', 'सोहनलाल द्विवेदी'), bi('Gopalkrishna Kaul', 'गोपालकृष्ण कौल')],
          answer: 0,
          why: bi('The story is by Sudarshan.', 'यह कहानी सुदर्शन ने लिखी है।'),
        },
        {
          question: bi('What did Baba Bharati call his horse?', 'बाबा भारती अपने घोड़े को क्या कहकर पुकारते थे?'),
          options: [bi('Sultan', 'सुलतान'), bi('Khadag', 'खड्ग'), bi('Mor', 'मोर')],
          answer: 0,
          why: bi('The horse was named Sultan.', 'घोड़े का नाम सुलतान था।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'horse', { at: [160, 196], scale: 1, facing: 'right' });
          }),
        },
        {
          question: bi('Who was Khadag Singh?', 'खड्गसिंह कौन था?'),
          options: [bi('a famous dacoit', 'प्रसिद्ध डाकू'), bi('a doctor', 'वैद्य'), bi('a farmer', 'किसान')],
          answer: 0,
          why: bi('He was the famous dacoit of the area.', 'वह उस इलाके का प्रसिद्ध डाकू था।'),
        },
        {
          question: bi('Whom did Khadag Singh pretend to be?', 'खड्गसिंह किसका रूप बनाकर आया था?'),
          options: [bi('a disabled man', 'एक अपाहिज'), bi('a monk', 'एक साधु'), bi('a soldier', 'एक सिपाही')],
          answer: 0,
          why: bi('He lay under a tree as a helpless man.', 'वह पेड़ के नीचे अपाहिज बनकर पड़ा था।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'tree', { at: [90, 196], size: 40 });
            person(d, { at: [200, 196], pose: 'sit', look: 'adult', height: 90 });
          }),
        },
        {
          question: bi('What did Baba ask Khadag Singh not to do?', 'बाबा ने खड्गसिंह से क्या न करने को कहा?'),
          options: [bi('tell anyone about the trick', 'इस घटना को किसी को बताना'), bi('ride the horse', 'घोड़े पर चढ़ना'), bi('come to the temple', 'मंदिर आना')],
          answer: 0,
          why: bi('So that people would not stop trusting the poor.', 'ताकि लोग गरीबों पर विश्वास करना न छोड़ें।'),
        },
        {
          question: bi('Where did Khadag Singh tie Sultan at night?', 'रात को खड्गसिंह ने सुलतान को कहाँ बाँधा?'),
          options: [bi('in his stable', 'उसके अस्तबल में'), bi('under a tree', 'पेड़ के नीचे'), bi('in the temple', 'मंदिर के अंदर')],
          answer: 0,
          why: bi('He returned the horse to its place.', 'उसने घोड़ा उसकी जगह पर लौटा दिया।'),
        },
      ],
    },
    {
      id: 'hindi-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Baba Bharati loved his horse very much.', 'बाबा भारती को अपने घोड़े से बहुत प्रेम था।'), isTrue: true, why: bi('He fed and brushed Sultan himself.', 'वे सुलतान को खुद दाना खिलाते और खरहरा करते थे।') },
        { statement: bi('Baba Bharati lived in a big city.', 'बाबा भारती बड़े नगर में रहते थे।'), isTrue: false, why: bi('He lived in a small temple outside the village.', 'वे गाँव से बाहर एक छोटे मंदिर में रहते थे।') },
        { statement: bi('Khadag Singh was jealous of the horse.', 'खड्गसिंह को घोड़े से जलन हुई।'), isTrue: true, why: bi('Seeing Sultan, a snake rolled on his heart.', 'सुलतान को देखकर उसके हृदय पर साँप लोट गया।') },
        { statement: bi('Baba Bharati forgot the fear and was careless.', 'कुछ महीने बाद बाबा असावधान हो गए।'), isTrue: true, why: bi('Months passed and Khadag Singh did not come.', 'कई मास बीत गए और खड्गसिंह नहीं आया।') },
        { statement: bi('Baba asked Khadag Singh to return the horse.', 'बाबा ने खड्गसिंह से घोड़ा लौटाने को कहा।'), isTrue: false, why: bi('He only asked him to keep the matter secret.', 'उन्होंने केवल यह घटना किसी को न बताने को कहा।') },
        { statement: bi('Khadag Singh cried with regret at the stable.', 'खड्गसिंह की आँखों में पश्चाताप के आँसू थे।'), isTrue: true, why: bi('He felt sorry for what he had done.', 'उसे अपने किए पर पछतावा हुआ।') },
      ],
    },
    {
      id: 'hindi-ch4-idiom-match',
      kind: 'match',
      title: bi('Match the idioms', 'मुहावरे और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match idiom and meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('lattu hona', 'लट्टू होना'), right: bi('very fond of', 'बहुत मोहित होना') },
            { left: bi('saanp lotna', 'साँप लोटना'), right: bi('to feel envy', 'जलन होना') },
            { left: bi('phoole na samana', 'फूले न समाना'), right: bi('very happy', 'बहुत खुश होना') },
          ],
          why: bi('These are the meanings of the story idioms.', 'कहानी के मुहावरों के यही अर्थ हैं।'),
        },
        {
          prompt: bi('Match idiom and meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('munh mod lena', 'मुँह मोड़ लेना'), right: bi('to turn away', 'ध्यान हटा लेना') },
            { left: bi('mukh khil jana', 'मुख खिल जाना'), right: bi('face lights up', 'चेहरा खुशी से चमकना') },
            { left: bi('saanp lotna', 'साँप लोटना'), right: bi('to feel envy', 'जलन होना') },
          ],
        },
        {
          prompt: bi('Match the word and its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('ghrina', 'घृणा'), right: bi('hatred', 'नफरत') },
            { left: bi('adheer', 'अधीर'), right: bi('restless', 'बेचैन') },
            { left: bi('prashansa', 'प्रशंसा'), right: bi('praise', 'तारीफ़') },
            { left: bi('pashchatap', 'पश्चाताप'), right: bi('regret', 'पछतावा') },
          ],
        },
        {
          prompt: bi('Match the character and the quality.', 'पात्र को उसके गुण से मिलाओ।'),
          pairs: [
            { left: bi('Baba Bharati', 'बाबा भारती'), right: bi('kind', 'दयालु') },
            { left: bi('Khadag Singh', 'खड्गसिंह'), right: bi('strong dacoit', 'बाहुबली डाकू') },
            { left: bi('Sultan', 'सुलतान'), right: bi('beautiful horse', 'सुंदर घोड़ा') },
          ],
        },
        {
          prompt: bi('Match the feeling to the moment.', 'भाव को प्रसंग से मिलाओ।'),
          pairs: [
            { left: bi('chakit (amazed)', 'चकित'), right: bi('Khadag saw the horse', 'खड्गसिंह ने घोड़ा देखा') },
            { left: bi('dar (fear)', 'डर'), right: bi('Baba after the threat', 'धमकी के बाद बाबा') },
            { left: bi('nirasha (despair)', 'निराशा'), right: bi('the horse was taken', 'घोड़ा छिन गया') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch4-order',
      kind: 'order',
      title: bi('Put the story in order', 'घटनाओं का क्रम'),
      rounds: [
        {
          prompt: bi('Order the story.', 'कहानी की घटनाओं को क्रम से लगाओ।'),
          items: [bi('Khadag Singh comes to see Sultan', 'खड्गसिंह सुलतान को देखने आता है'), bi('He says he will take the horse', 'वह घोड़ा ले जाने की बात कहता है'), bi('The disabled man is helped onto the horse', 'अपाहिज को घोड़े पर बिठाया जाता है'), bi('The dacoit rides away', 'डाकू घोड़ा लेकर भाग जाता है')],
        },
        {
          prompt: bi('Order what Baba does.', 'बाबा भारती के काम क्रम से लगाओ।'),
          items: [bi('Hears the cry for help', 'मदद की पुकार सुनता है'), bi('Stops the horse', 'घोड़े को रोकता है'), bi('Gets down and lets the man ride', 'उतरकर उसे सवार करता है'), bi('Calls out "Wait!"', '"ज़रा ठहर जाओ" कहता है')],
        },
        {
          prompt: bi('Order the ending.', 'अंत की घटनाओं का क्रम लगाओ।'),
          items: [bi('Khadag Singh ties Sultan in the stable', 'खड्गसिंह सुलतान को अस्तबल में बाँधता है'), bi('Baba walks to the stable at dawn', 'भोर में बाबा अस्तबल जाते हैं'), bi('Sultan neighs', 'सुलतान हिनहिनाता है'), bi('Baba hugs his horse and cries', 'बाबा घोड़े से लिपटकर रोते हैं')],
        },
        {
          prompt: bi('Order Baba\'s feelings.', 'बाबा के मन के भाव क्रम से लगाओ।'),
          items: [bi('Happy with Sultan', 'सुलतान के साथ प्रसन्नता'), bi('Fear of the dacoit', 'डाकू का भय'), bi('Despair when the horse is gone', 'घोड़ा जाने पर निराशा'), bi('Joy at getting him back', 'लौटने पर खुशी')],
        },
        {
          prompt: bi('Order a day with Sultan.', 'सुलतान के साथ बाबा का दिन क्रम से लगाओ।'),
          items: [bi('Prayer in the temple', 'मंदिर में भजन'), bi('Brushing and feeding Sultan', 'सुलतान को खरहरा और दाना'), bi('Evening ride', 'शाम की सवारी'), bi('Night watch at the stable', 'रात को अस्तबल की रखवाली')],
        },
      ],
    },
    {
      id: 'hindi-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        { sentence: bi('Baba Bharati named his horse ___.', 'बाबा भारती ने घोड़े का नाम ___ रखा।'), options: [bi('Sultan', 'सुलतान'), bi('Mor', 'मोर'), bi('Khadag', 'खड्ग')], answer: 0, why: bi('The horse was Sultan.', 'घोड़ा सुलतान था।') },
        { sentence: bi('Baba was fond of ___ horse\'s walk.', 'बाबा सुलतान की चाल पर ___ थे।'), options: [bi('lattu', 'लट्टू'), bi('naraz', 'नाराज़'), bi('dare', 'डरे')], answer: 0, why: bi('"Lattu hona" means very fond.', '"लट्टू होना" का अर्थ बहुत मोहित होना है।') },
        { sentence: bi('The dacoit\'s name was ___.', 'डाकू का नाम ___ था।'), options: [bi('Khadag Singh', 'खड्गसिंह'), bi('Durga Dutt', 'दुर्गादत्त'), bi('Bharati', 'भारती')], answer: 0, why: bi('Khadag Singh was the dacoit.', 'डाकू खड्गसिंह था।') },
        { sentence: bi('Words that tell quality are called ___.', 'गुण बताने वाले शब्द ___ कहलाते हैं।'), options: [bi('visheshan', 'विशेषण'), bi('sangya', 'संज्ञा'), bi('kriya', 'क्रिया')], answer: 0, why: bi('Dayalu, sundar are visheshan.', 'दयालु, सुंदर विशेषण हैं।') },
        { sentence: bi('Baba feared people would lose ___ in the poor.', 'बाबा को डर था कि लोग गरीबों पर ___ न करेंगे।'), options: [bi('trust', 'विश्वास'), bi('anger', 'क्रोध')], answer: 0, why: bi('Baba wanted trust to remain.', 'बाबा चाहते थे कि विश्वास बना रहे।') },
      ],
    },
    {
      id: 'hindi-ch4-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द बाँटो'),
      rounds: [
        {
          prompt: bi('Name or quality word?', 'संज्ञा या विशेषण?'),
          bins: [bi('Name (sangya)', 'संज्ञा'), bi('Quality (visheshan)', 'विशेषण')],
          items: [
            { text: bi('horse', 'घोड़ा'), bin: 0 },
            { text: bi('temple', 'मंदिर'), bin: 0 },
            { text: bi('dacoit', 'डाकू'), bin: 0 },
            { text: bi('beautiful', 'सुंदर'), bin: 1 },
            { text: bi('kind', 'दयालु'), bin: 1 },
            { text: bi('strong', 'बलवान'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who is it: Baba or Khadag?', 'किसका गुण: बाबा या खड्गसिंह?'),
          bins: [bi('Baba Bharati', 'बाबा भारती'), bi('Khadag Singh', 'खड्गसिंह')],
          items: [
            { text: bi('kind', 'दयालु'), bin: 0 },
            { text: bi('trusting', 'विश्वासी'), bin: 0 },
            { text: bi('saintly', 'साधु'), bin: 0 },
            { text: bi('dacoit', 'डाकू'), bin: 1 },
            { text: bi('strong-armed', 'बाहुबली'), bin: 1 },
            { text: bi('cruel at first', 'शुरू में बेरहम'), bin: 1 },
          ],
        },
        {
          prompt: bi('Happy or sad feeling?', 'सुख या दुख का भाव?'),
          bins: [bi('Happy', 'प्रसन्नता'), bi('Sad', 'दुख')],
          items: [
            { text: bi('joy', 'प्रसन्नता'), bin: 0 },
            { text: bi('phoole na samana', 'फूले न समाना'), bin: 0 },
            { text: bi('mukh khil jana', 'मुख खिल जाना'), bin: 0 },
            { text: bi('nirasha', 'निराशा'), bin: 1 },
            { text: bi('karuna', 'करुणा'), bin: 1 },
            { text: bi('pashchatap', 'पश्चाताप'), bin: 1 },
          ],
        },
        {
          prompt: bi('Idiom or ordinary word?', 'मुहावरा या सामान्य शब्द?'),
          bins: [bi('Idiom', 'मुहावरा'), bi('Plain word', 'सामान्य शब्द')],
          items: [
            { text: bi('lattu hona', 'लट्टू होना'), bin: 0 },
            { text: bi('saanp lotna', 'साँप लोटना'), bin: 0 },
            { text: bi('munh mod lena', 'मुँह मोड़ लेना'), bin: 0 },
            { text: bi('stable', 'अस्तबल'), bin: 1 },
            { text: bi('gate', 'फाटक'), bin: 1 },
          ],
        },
        {
          prompt: bi('Place in the story: temple or road?', 'कहानी का स्थान: मंदिर या रास्ता?'),
          bins: [bi('At the temple', 'मंदिर पर'), bi('On the road', 'रास्ते में')],
          items: [
            { text: bi('stable gate', 'अस्तबल का फाटक'), bin: 0 },
            { text: bi('night watch', 'रात की रखवाली'), bin: 0 },
            { text: bi('Sultan neighs', 'सुलतान का हिनहिनाना'), bin: 0 },
            { text: bi('disabled man calls', 'अपाहिज की पुकार'), bin: 1 },
            { text: bi('reins slip away', 'लगाम छूटना'), bin: 1 },
          ],
        },
      ],
    },
  ],
};
