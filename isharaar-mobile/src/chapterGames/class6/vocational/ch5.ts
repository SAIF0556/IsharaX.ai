/**
 * Chapter games for Class 6 Vocational Education, chapter 5: The School Museum (विद्यालयी संग्रहालय).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `vocational-ch5-`.
 * Test: __tests__/chapterGames/class6/vocational/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { CAMERA, COIN, MUSEUM, VASE } from '@/lineart/gen/vocational/kit456';

const orderPrompt = bi('Put the steps in order.', 'चरणों को क्रम में लगाओ।');

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 6,
  subject: 'vocational',
  chapter: 5,
  topicId: 'class6.vocational.5',
  games: [
    {
      id: 'vocational-ch5-quiz',
      kind: 'quiz',
      title: bi('School museum quiz', 'विद्यालयी संग्रहालय प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is a museum?', 'संग्रहालय क्या है?'),
          options: [bi('A place where artefacts are kept', 'वह स्थान जहाँ कलाकृतियाँ रखी जाती हैं'), bi('A place to cook food', 'खाना पकाने का स्थान'), bi('A place to play games', 'खेल खेलने का स्थान')],
          answer: 0,
          why: bi('Museums keep artefacts and help us learn history.', 'संग्रहालय कलाकृतियाँ रखते हैं और इतिहास जानने में सहायता करते हैं।'),
          scene: picture(d => {
            glyph(d, MUSEUM, { at: [160, 100], size: 50 });
            d.text([160, 205], bi('A museum', 'एक संग्रहालय'), { size: 15 });
          }),
        },
        {
          question: bi('Who digs archaeological sites carefully?', 'पुरातात्विक स्थलों की सावधानी से खुदाई कौन करते हैं?'),
          options: [bi('Archaeologists', 'पुरातत्वविद'), bi('Cooks', 'रसोइया'), bi('Programmers', 'प्रोग्रामर')],
          answer: 0,
          why: bi('Archaeologists dig and study what they find.', 'पुरातत्वविद खुदाई करते हैं और मिली वस्तुओं का विश्लेषण करते हैं।'),
        },
        {
          question: bi('Which site from the Indus-Sarasvati civilisation does the book name?', 'पुस्तक में सिंधु-सरस्वती सभ्यता का कौन-सा स्थल बताया गया है?'),
          options: [bi('Dholavira', 'धौलावीरा'), bi('Kisama', 'किसामा'), bi('Bhopal', 'भोपाल')],
          answer: 0,
          why: bi('Dholavira is an archaeological site.', 'धौलावीरा एक पुरातात्विक स्थल है।'),
        },
        {
          question: bi('How do you clean a wooden artefact?', 'लकड़ी की कलाकृति को कैसे साफ करते हैं?'),
          options: [bi('With a soft brush', 'मुलायम ब्रश से'), bi('With a sharp nail', 'नुकीली कील से'), bi('With hot water only', 'केवल गरम पानी से')],
          answer: 0,
          why: bi('A soft brush cleans wood without harm.', 'मुलायम ब्रश लकड़ी को बिना हानि के साफ करता है।'),
          scene: picture(d => {
            glyph(d, VASE, { at: [110, 110], size: 30 });
            glyph(d, COIN, { at: [210, 110], size: 24 });
            d.text([160, 190], bi('Old things', 'पुरानी वस्तुएँ'), { size: 14 });
          }),
        },
        {
          question: bi('What can Google Lens do for old text?', 'गूगल लेंस पुराने पाठ के लिए क्या कर सकता है?'),
          options: [bi('Read and translate it', 'पढ़ना और अनुवाद करना'), bi('Dig it up', 'खोदना'), bi('Polish it', 'पॉलिश करना')],
          answer: 0,
          why: bi('Lens reads text from a picture and can translate it.', 'लेंस चित्र से पाठ पढ़ता और अनुवाद कर सकता है।'),
        },
        {
          question: bi('Why take pictures of an artefact from different angles?', 'कलाकृति के चित्र अलग-अलग कोणों से क्यों लेते हैं?'),
          options: [bi('So viewers can see it as if it is in front of them', 'ताकि देखने वाला उसे सामने जैसा देख सके'), bi('To make it look new', 'ताकि वह नई लगे'), bi('To hide it', 'ताकि वह छिप जाए')],
          answer: 0,
          why: bi('Many angles show the whole artefact.', 'अलग-अलग कोण पूरी कलाकृति दिखाते हैं।'),
          scene: picture(d => {
            glyph(d, VASE, { at: [160, 120], size: 24 });
            glyph(d, CAMERA, { at: [60, 120], size: 18 });
            glyph(d, CAMERA, { at: [260, 120], size: 18 });
          }),
        },
      ],
    },
    {
      id: 'vocational-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: museums', 'सही या गलत: संग्रहालय'),
      rounds: [
        { statement: bi('Museums help us understand our history and culture.', 'संग्रहालय हमें अपने इतिहास और संस्कृति को समझने में सहायता करते हैं।'), isTrue: true, why: bi('They keep things from the past.', 'वे अतीत की वस्तुएँ सँजोकर रखते हैं।') },
        { statement: bi('You should touch every artefact in a museum.', 'संग्रहालय में हर कलाकृति को छूना चाहिए।'), isTrue: false, why: bi('Avoid touching them. They may be delicate.', 'उन्हें छूने से बचो। वे नाजुक हो सकती हैं।') },
        { statement: bi('A science museum is a kind of museum.', 'विज्ञान संग्रहालय भी एक प्रकार का संग्रहालय है।'), isTrue: true, why: bi('It shows science ideas.', 'वह विज्ञान की अवधारणाएँ दिखाता है।') },
        { statement: bi('Only new things can be artefacts.', 'केवल नई वस्तुएँ कलाकृतियाँ हो सकती हैं।'), isTrue: false, why: bi('Artefacts are often old, special or beautiful.', 'कलाकृतियाँ प्रायः पुरानी, अनोखी या सुंदर होती हैं।') },
        { statement: bi('Photographs should be kept flat in an envelope.', 'चित्रों को लिफाफे में सीधा रखना चाहिए।'), isTrue: true, why: bi('So they do not bend or get spoilt.', 'ताकि वे मुड़ें या खराब न हों।') },
        { statement: bi('Share your personal information while on a virtual tour.', 'आभासी भ्रमण में अपनी निजी जानकारी साझा करो।'), isTrue: false, why: bi('Never share personal information online.', 'अंतर्जाल पर निजी जानकारी कभी साझा मत करो।') },
        { statement: bi('A visitor book keeps feedback from visitors.', 'आगंतुक पुस्तिका में आगंतुकों की प्रतिपुष्टि रहती है।'), isTrue: true, why: bi('You can learn from their comments.', 'उनकी टिप्पणियों से सीख सकते हो।') },
      ],
    },
    {
      id: 'vocational-ch5-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: orderPrompt,
          items: [bi('Choose a place', 'स्थान चुनो'), bi('Set tables and boards', 'मेज और बोर्ड लगाओ'), bi('Make posters', 'पोस्टर बनाओ'), bi('Invite visitors', 'आगंतुकों को बुलाओ'), bi('Hold the exhibition', 'प्रदर्शनी करो')],
          why: bi('Plan and prepare first, then invite, then show.', 'पहले तैयारी, फिर निमंत्रण, फिर प्रदर्शनी।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Dig carefully', 'सावधानी से खुदाई करो'), bi('Study what you find', 'मिली वस्तुओं का विश्लेषण करो'), bi('Keep them in a nearby museum', 'पास के संग्रहालय में रखो')],
          why: bi('Finds are studied, then kept in the museum.', 'मिली वस्तुएँ पहले जाँची जाती हैं, फिर संग्रहालय में रखी जाती हैं।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Open the Google app', 'गूगल ऐप खोलो'), bi('Tap the Lens icon', 'लेंस आइकन दबाओ'), bi('Point the camera at the text', 'कैमरा पाठ की ओर करो'), bi('Read, copy or translate', 'पढ़ो, कॉपी या अनुवाद करो')],
          why: bi('You open the app before you use the camera.', 'कैमरा इस्तेमाल करने से पहले ऐप खोला जाता है।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Open a web browser', 'वेब ब्राउजर खोलो'), bi('Choose your language', 'अपनी भाषा चुनो'), bi('Write your text', 'अपना पाठ लिखो'), bi('Translate and listen', 'अनुवाद करो और सुनो'), bi('Practise', 'अभ्यास करो')],
          why: bi('Translate first, then listen and practise.', 'पहले अनुवाद, फिर सुनना और अभ्यास।'),
        },
        {
          prompt: orderPrompt,
          items: [bi('Find artefacts at home', 'घर में कलाकृतियाँ खोजो'), bi('Write about each one', 'हर एक के बारे में लिखो'), bi('Choose the best five', 'सबसे अच्छी पाँच चुनो'), bi('Look after them', 'उनकी देखभाल करो'), bi('Prepare a presentation', 'प्रस्तुति तैयार करो')],
          why: bi('First find, then record, then choose.', 'पहले खोजो, फिर लिखो, फिर चुनो।'),
        },
      ],
    },
    {
      id: 'vocational-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each museum with what it shows.', 'हर संग्रहालय को उसमें दिखाई जाने वाली चीज से मिलाओ।'),
          pairs: [
            { left: bi('Science museum', 'विज्ञान संग्रहालय'), right: bi('Science ideas', 'विज्ञान की अवधारणाएँ') },
            { left: bi('General museum', 'सामान्य संग्रहालय'), right: bi('Traditional clothes', 'पारंपरिक वस्त्र') },
            { left: bi('Tribal museum, Bhopal', 'जनजातीय संग्रहालय, भोपाल'), right: bi('Tribal art and crafts', 'जनजातीय कला और शिल्प') },
            { left: bi('Kisama Heritage Village', 'किसामा हेरिटेज विलेज'), right: bi('Houses of Naga tribes', 'नागालैंड की जनजातियों के घर') },
          ],
        },
        {
          prompt: bi('Match each material with its care.', 'हर सामग्री को उसकी देखभाल से मिलाओ।'),
          pairs: [
            { left: bi('Brass', 'पीतल'), right: bi('Wash and polish', 'धोकर पॉलिश करो') },
            { left: bi('Wood', 'लकड़ी'), right: bi('Clean with a soft brush', 'मुलायम ब्रश से साफ करो') },
            { left: bi('Cloth', 'कपड़ा'), right: bi('Hang away from nails', 'कील से दूर लटकाओ') },
            { left: bi('Photographs', 'चित्र'), right: bi('Keep in an envelope', 'लिफाफे में रखो') },
          ],
        },
        {
          prompt: bi('Match each tool with its use.', 'हर साधन को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Google Lens', 'गूगल लेंस'), right: bi('Reads text from pictures', 'चित्र से पाठ पढ़ता है') },
            { left: bi('Bhashini', 'भाषिणी'), right: bi('Translates Indian languages', 'भारतीय भाषाओं में अनुवाद करता है') },
            { left: bi('Visitor book', 'आगंतुक पुस्तिका'), right: bi('Keeps visitors\' feedback', 'आगंतुकों की प्रतिपुष्टि रखती है') },
          ],
        },
        {
          prompt: bi('Match each way to present with its kind.', 'प्रस्तुति के हर तरीके को मिलाओ।'),
          pairs: [
            { left: bi('Poster', 'पोस्टर'), right: bi('Chart paper and colour pens', 'चार्ट और कलर पेन') },
            { left: bi('Slides', 'स्लाइड'), right: bi('Digital presentation', 'डिजिटल प्रस्तुति') },
            { left: bi('Video', 'वीडियो'), right: bi('Interview or story on screen', 'साक्षात्कार या कहानी') },
            { left: bi('Folk tale', 'लोककथा'), right: bi('Story told aloud', 'बोलकर सुनाई कहानी') },
          ],
        },
        {
          prompt: bi('Match each person with their work.', 'हर व्यक्ति को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Archaeologist', 'पुरातत्वविद'), right: bi('Digs sites carefully', 'स्थल की खुदाई करता है') },
            { left: bi('Curator', 'क्यूरेटर'), right: bi('Looks after museum artefacts', 'संग्रहालय की कलाकृतियों की देखभाल करता है') },
            { left: bi('Local historian', 'स्थानीय इतिहासकार'), right: bi('Knows local history', 'स्थानीय इतिहास जानता है') },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch5-sort',
      kind: 'sort',
      title: bi('Sort them', 'बाँटो'),
      rounds: [
        {
          prompt: bi('Sort the things.', 'वस्तुओं को बाँटो।'),
          bins: [bi('Could be an artefact', 'कलाकृति हो सकती है'), bi('Not an artefact', 'कलाकृति नहीं')],
          items: [
            { text: bi('Old coin', 'पुराना सिक्का'), bin: 0 },
            { text: bi('Old telephone', 'पुराना टेलीफोन'), bin: 0 },
            { text: bi('Stone carving', 'पत्थर की नक्काशी'), bin: 0 },
            { text: bi('Fresh vegetables', 'ताजी सब्जियाँ'), bin: 1 },
            { text: bi('Empty plastic bag', 'खाली प्लास्टिक थैली'), bin: 1 },
          ],
          why: bi('Artefacts are old, special or made by people with care.', 'कलाकृतियाँ पुरानी, अनोखी या मनुष्यों की बनाई होती हैं।'),
        },
        {
          prompt: bi('Do or do not in a museum.', 'संग्रहालय में करें या ना करें।'),
          bins: [bi('Do', 'करें'), bi('Do not', 'ना करें')],
          items: [
            { text: bi('Read the notice board', 'निर्देशपट्ट पढ़ना'), bin: 0 },
            { text: bi('Follow the instructions', 'निर्देशों का पालन करना'), bin: 0 },
            { text: bi('Touch artefacts directly', 'कलाकृतियों को सीधे छूना'), bin: 1 },
            { text: bi('Ignore the signs', 'निर्देशों की अनदेखी करना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort what the tool does.', 'बाँटो कि टूल क्या करता है।'),
          bins: [bi('Reads text', 'पाठ पढ़ना'), bi('Translates', 'अनुवाद करना')],
          items: [
            { text: bi('Copy text from a photo', 'चित्र से पाठ कॉपी करना'), bin: 0 },
            { text: bi('Read small font', 'छोटे अक्षर पढ़ना'), bin: 0 },
            { text: bi('Change Hindi to another language', 'हिंदी को दूसरी भाषा में बदलना'), bin: 1 },
            { text: bi('Speak the translation', 'अनुवाद बोलकर सुनाना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort the objects by material.', 'वस्तुओं को सामग्री के अनुसार बाँटो।'),
          bins: [bi('Brass or metal', 'पीतल या धातु'), bi('Wood', 'लकड़ी'), bi('Paper', 'कागज')],
          items: [
            { text: bi('Brass bell', 'पीतल की घंटी'), bin: 0 },
            { text: bi('Brass kettle', 'पीतल का समोवर'), bin: 0 },
            { text: bi('Wooden stick', 'लकड़ी की लाठी'), bin: 1 },
            { text: bi('Wood carving', 'लकड़ी की नक्काशी'), bin: 1 },
            { text: bi('Old telegram', 'पुराना टेलीग्राम'), bin: 2 },
          ],
          why: bi('The care depends on the material.', 'देखभाल सामग्री पर निर्भर करती है।'),
        },
        {
          prompt: bi('Sort the online safety actions.', 'अंतर्जाल सुरक्षा के कार्य बाँटो।'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('Ask your teacher for help', 'शिक्षक से सहायता लेना'), bin: 0 },
            { text: bi('Share your address', 'अपना पता साझा करना'), bin: 1 },
            { text: bi('Download without asking', 'बिना पूछे डाउनलोड करना'), bin: 1 },
            { text: bi('Take a virtual tour with a teacher', 'शिक्षक के साथ आभासी भ्रमण करना'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A museum keeps ___.', 'संग्रहालय में ___ रखी जाती हैं।'),
          options: [bi('artefacts', 'कलाकृतियाँ'), bi('vegetables', 'सब्जियाँ')],
          answer: 0,
          why: bi('A museum keeps artefacts.', 'संग्रहालय में कलाकृतियाँ रखी जाती हैं।'),
        },
        {
          sentence: bi('Archaeologists ___ sites with care.', 'पुरातत्वविद स्थलों की सावधानी से ___ करते हैं।'),
          options: [bi('dig', 'खुदाई'), bi('paint', 'चित्रकारी'), bi('cook', 'पाकक्रिया')],
          answer: 0,
          why: bi('They dig and study the finds.', 'वे खुदाई करते हैं और मिली वस्तुओं को परखते हैं।'),
        },
        {
          sentence: bi('Wooden artefacts are cleaned with a ___.', 'लकड़ी की कलाकृतियाँ ___ से साफ की जाती हैं।'),
          options: [bi('soft brush', 'मुलायम ब्रश'), bi('sharp blade', 'तेज ब्लेड')],
          answer: 0,
          why: bi('A soft brush does not harm wood.', 'मुलायम ब्रश लकड़ी को हानि नहीं पहुँचाता।'),
        },
        {
          sentence: bi('The class chooses ___ artefacts for the exhibition.', 'कक्षा प्रदर्शनी के लिए ___ कलाकृतियाँ चुनती है।'),
          options: [bi('five', 'पाँच'), bi('fifty', 'पचास'), bi('one', 'एक')],
          answer: 0,
          why: bi('The book asks for five artefacts.', 'पुस्तक में पाँच कलाकृतियों का चयन करना है।'),
        },
        {
          sentence: bi('Visitors write their feedback in the ___ book.', 'आगंतुक अपनी प्रतिपुष्टि ___ पुस्तिका में लिखते हैं।'),
          options: [bi('visitor', 'आगंतुक'), bi('cooking', 'व्यंजन')],
          answer: 0,
          why: bi('The visitor book keeps comments and suggestions.', 'आगंतुक पुस्तिका में टिप्पणियाँ और सुझाव रहते हैं।'),
        },
        {
          sentence: bi('Every artefact has a ___ behind it.', 'हर कलाकृति के पीछे एक ___ होती है।'),
          options: [bi('story', 'कहानी'), bi('recipe', 'व्यंजन विधि')],
          answer: 0,
          why: bi('You can tell the story as a tale, video or poster.', 'कहानी को लोककथा, वीडियो या पोस्टर से बता सकते हैं।'),
        },
      ],
    },
  ],
};
