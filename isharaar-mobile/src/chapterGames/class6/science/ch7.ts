/**
 * Chapter games for Class 6 Science, chapter 7: Temperature and its Measurement (ताप एवं उसका मापन).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `science-ch7-`.
 * Test: __tests__/chapterGames/class6/science/ch7.test.ts.
 * Facts come from the book (fhcu107.pdf): 37.0 °C = 98.6 °F, kelvin = Celsius + 273.15, a laboratory thermometer
 * reads -10 °C to 110 °C, a clinical one about 35 °C to 42 °C.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { label } from '@/lineart/gen/science/ch7-9-lab';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 7,
  topicId: 'class6.science.7',
  games: [
    {
      id: 'science-ch7-thermometer-quiz',
      kind: 'quiz',
      title: bi('Temperature quiz', 'ताप प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does a thermometer measure?', 'तापमापी (थर्मामीटर) क्या मापता है?'),
          options: [bi('Temperature', 'ताप'), bi('Weight', 'भार'), bi('Length', 'लंबाई')],
          answer: 0,
          why: bi('A thermometer measures how hot or cold something is.', 'तापमापी बताता है कि कोई वस्तु कितनी गरम या ठंडी है।'),
          scene: picture(d => {
            thing(d, 'thermometer', { at: [160, 110], size: 40 });
            label(d, [160, 210], bi('thermometer', 'तापमापी'), { size: 16 });
          }),
        },
        {
          question: bi('What is the normal temperature of a healthy adult body?', 'स्वस्थ वयस्क मानव शरीर का सामान्य ताप लगभग कितना होता है?'),
          options: [same('37.0 °C'), same('98.6 °C'), same('32.0 °C'), same('27.0 °C')],
          answer: 0,
          why: bi('The normal body temperature is 37.0 °C, which is 98.6 °F.', 'सामान्य ताप 37.0 °C होता है, जो 98.6 °F के बराबर है।'),
        },
        {
          question: bi('37 °C is the same as which temperature?', '37 °C किस ताप के समान है?'),
          options: [same('97.4 °F'), same('97.6 °F'), same('98.4 °F'), same('98.6 °F')],
          answer: 3,
          why: bi('37.0 °C on the Celsius scale is 98.6 °F on the Fahrenheit scale.', 'सेल्सियस पर 37.0 °C फारेनहाइट पर 98.6 °F होता है।'),
        },
        {
          question: bi('Which thermometer measures the temperature of the human body?', 'मानव शरीर का ताप कौन-सा तापमापी मापता है?'),
          options: [bi('Clinical thermometer', 'डॉक्टरी थर्मामीटर'), bi('Laboratory thermometer', 'प्रयोगशाला तापमापी')],
          answer: 0,
          why: bi('The clinical thermometer is made for the body.', 'डॉक्टरी थर्मामीटर शरीर का ताप मापने के लिए होता है।'),
        },
        {
          question: bi('What is the usual range of a laboratory thermometer?', 'प्रयोगशाला तापमापी की मापन सीमा प्रायः क्या होती है?'),
          options: [bi('10 °C to 100 °C', '10 °C से 100 °C'), bi('-10 °C to 110 °C', '-10 °C से 110 °C'), bi('32 °C to 45 °C', '32 °C से 45 °C'), bi('35 °C to 42 °C', '35 °C से 42 °C')],
          answer: 1,
          why: bi('Figure 7.3 (a) shows a range from -10 °C to 110 °C.', 'चित्र 7.3 (क) का परिसर -10 °C से 110 °C है।'),
        },
        {
          question: bi('Which is the SI unit of temperature?', 'ताप का SI मात्रक कौन-सा है?'),
          options: [bi('kelvin (K)', 'केल्विन (K)'), bi('degree Celsius (°C)', 'डिग्री सेल्सियस (°C)'), bi('degree Fahrenheit (°F)', 'डिग्री फारेनहाइट (°F)')],
          answer: 0,
          why: bi('The kelvin is the SI unit of temperature.', 'केल्विन ताप का SI मात्रक है।'),
        },
      ],
    },
    {
      id: 'science-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: temperature', 'सही या गलत: ताप'),
      rounds: [
        { statement: bi('We can always trust our touch to say if water is hot or cold.', 'गरम या ठंडा जानने के लिए हम सदैव स्पर्श पर भरोसा कर सकते हैं।'), isTrue: false, why: bi('One hand felt the same water cold and the other felt it warm.', 'एक हाथ को वही जल ठंडा और दूसरे को गरम लगा।') },
        { statement: bi('A hot body has a higher temperature than a cold body.', 'गरम पिंड का ताप ठंडे पिंड से अधिक होता है।'), isTrue: true, why: bi('Temperature is the measure of hotness.', 'ताप गरमाहट का विश्वसनीय माप है।') },
        { statement: bi('A clinical thermometer can measure the temperature of boiling water.', 'डॉक्टरी थर्मामीटर से उबलते जल का ताप मापा जा सकता है।'), isTrue: false, why: bi('Boiling water is outside its range.', 'उबलते जल का ताप उसकी मापन-सीमा से बाहर है।') },
        { statement: bi('Kelvin temperature is Celsius temperature plus 273.15.', 'केल्विन पर ताप = सेल्सियस पर ताप + 273.15।'), isTrue: true, why: bi('This is how the book converts Celsius to kelvin.', 'पुस्तक में सेल्सियस से केल्विन इसी प्रकार बदला जाता है।') },
        { statement: bi('We should lift a laboratory thermometer by its bulb.', 'प्रयोगशाला तापमापी को बल्ब से पकड़कर उठाना चाहिए।'), isTrue: false, why: bi('Never hold it by the bulb.', 'इसे बल्ब से पकड़कर नहीं उठाना चाहिए।') },
        { statement: bi('Our eye should be level with the liquid column when reading.', 'पाठ्यांक पढ़ते समय आँख द्रव स्तंभ के स्तर की सीध में होनी चाहिए।'), isTrue: true, why: bi('Then the reading is correct.', 'तब पाठ्यांक सही पढ़ा जाता है।') },
        { statement: bi('A reading under the arm is higher than the real body temperature.', 'काँख में मापा गया ताप शरीर के वास्तविक ताप से अधिक होता है।'), isTrue: false, why: bi('It is 0.5 °C to 1 °C lower.', 'वह 0.5 °C से 1 °C कम होता है।') },
        { statement: bi('Mercury thermometers are being replaced because mercury is poisonous.', 'पारे वाले थर्मामीटर बदले जा रहे हैं क्योंकि पारा विषैला है।'), isTrue: true, why: bi('Digital thermometers have no such risk.', 'अंकीय तापमापी में ऐसा जोखिम नहीं होता।') },
      ],
    },
    {
      id: 'science-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('How hot or cold a body is, is told by its ___.', 'किसी पिंड की गरमाहट या ठंडक उसके ___ से पता चलती है।'), options: [bi('temperature', 'ताप'), bi('weight', 'भार')], answer: 0, why: bi('Temperature measures hotness.', 'ताप गरमाहट का माप है।') },
        { sentence: bi('The unit of temperature on the Celsius scale is degree ___.', 'सेल्सियस स्केल पर ताप का मात्रक डिग्री ___ है।'), options: [bi('Celsius', 'सेल्सियस'), bi('Fahrenheit', 'फारेनहाइट')], answer: 0, why: bi('It is written °C.', 'इसे °C से दर्शाते हैं।') },
        { sentence: bi('A digital clinical thermometer is kept under the ___.', 'अंकीय डॉक्टरी थर्मामीटर ___ के नीचे रखा जाता है।'), options: [bi('tongue', 'जीभ'), bi('foot', 'पैर')], answer: 0, why: bi('The tip goes under the tongue and the mouth is closed.', 'अग्रभाग जीभ के नीचे रखकर मुँह बंद करते हैं।') },
        { sentence: bi('When reading, the bulb of a laboratory thermometer must be ___ in the water.', 'पाठ्यांक लेते समय प्रयोगशाला तापमापी का बल्ब जल में ___ रहना चाहिए।'), options: [bi('dipped', 'डूबा'), bi('lifted out', 'बाहर')], answer: 0, why: bi('The column falls once it is taken out.', 'बाहर निकालते ही द्रव स्तंभ गिरने लगता है।') },
        { sentence: bi('The thermometer should be held ___, not tilted.', 'तापमापी को ___ रखना चाहिए, तिरछा नहीं।'), options: [bi('upright', 'ऊर्ध्वाधर'), bi('slanted', 'तिरछा')], answer: 0, why: bi('Figure 7.4 shows it upright.', 'चित्र 7.4 में वह ऊर्ध्वाधर है।') },
        { sentence: bi('While water boils, its temperature stays ___.', 'जल उबलते समय उसका ताप ___ रहता है।'), options: [bi('steady', 'स्थिर'), bi('rising', 'बढ़ता')], answer: 0, why: bi('The temperature of boiling water does not change.', 'उबलते जल का ताप नहीं बदलता।') },
      ],
    },
    {
      id: 'science-ch7-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Measure body temperature with a digital thermometer.', 'अंकीय थर्मामीटर से शरीर का ताप मापो।'),
          items: [bi('Wash the tip with soap and water', 'अग्रभाग को साबुन और जल से धोओ'), bi('Press the reset button', 'रीसेट बटन दबाओ'), bi('Put the tip under the tongue', 'अग्रभाग जीभ के नीचे रखो'), bi('Wait for the beep', 'बीप की ध्वनि की प्रतीक्षा करो'), bi('Read the number on the display', 'प्रदर्श पर ताप पढ़ो')],
          why: bi('We clean and reset first, then measure, then read.', 'पहले धोकर रीसेट करते हैं, फिर मापते हैं, फिर पढ़ते हैं।'),
        },
        {
          prompt: bi('Measure the temperature of water with a laboratory thermometer.', 'प्रयोगशाला तापमापी से जल का ताप मापो।'),
          items: [bi('Take lukewarm water in a beaker', 'बीकर में गुनगुना जल लो'), bi('Dip the bulb in the water', 'बल्ब को जल में डुबाओ'), bi('Wait until the column stops rising', 'द्रव स्तंभ का चढ़ना रुकने तक रुको'), bi('Read with the eye level with the column', 'आँख को स्तंभ की सीध में रखकर पढ़ो'), bi('Note the reading', 'पाठ्यांक लिख लो')],
          why: bi('Read only after the column is steady.', 'स्तंभ स्थिर होने पर ही पढ़ना चाहिए।'),
        },
        {
          prompt: bi('Activity 7.1: can we trust our touch?', 'क्रियाकलाप 7.1: क्या स्पर्श पर भरोसा कर सकते हैं?'),
          items: [bi('Right hand in hot water, left hand in cold water', 'दायाँ हाथ गरम जल में, बायाँ ठंडे जल में'), bi('Keep them there for 1 to 2 minutes', '1 से 2 मिनट तक रहने दो'), bi('Put both hands in tap water', 'दोनों हाथ नल के जल में डुबाओ'), bi('Compare what each hand feels', 'हर हाथ का अनुभव मिलाओ')],
          why: bi('The same water feels different to each hand.', 'वही जल हर हाथ को अलग लगता है।'),
        },
        {
          prompt: bi('From the lowest to the highest temperature.', 'सबसे कम ताप से सबसे अधिक ताप की ओर।'),
          items: [bi('Melting ice', 'पिघलती बर्फ'), bi('Healthy body', 'स्वस्थ शरीर'), bi('Boiling water', 'उबलता जल')],
          why: bi('Ice is about 0 °C, the body 37 °C, boiling water near 100 °C.', 'बर्फ लगभग 0 °C, शरीर 37 °C, उबलता जल लगभग 100 °C के निकट होता है।'),
        },
        {
          prompt: bi('Find the smallest value a thermometer can read.', 'तापमापी का अल्पतम पाठ्यांक ज्ञात करो।'),
          items: [bi('Look at two long marks', 'दो बड़े चिह्न देखो'), bi('Find the difference between them', 'उनके बीच तापांतर निकालो'), bi('Count the small parts between them', 'उनके बीच छोटे भाग गिनो'), bi('Divide the difference by the parts', 'तापांतर को भागों से भाग दो')],
          why: bi('10 °C divided by 10 parts gives 1 °C.', '10 °C को 10 भागों से भाग देने पर 1 °C मिलता है।'),
        },
      ],
    },
    {
      id: 'science-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Temperature', 'ताप'), right: bi('How hot or cold', 'कितना गरम या ठंडा') },
            { left: bi('Thermometer', 'तापमापी'), right: bi('Measures temperature', 'ताप मापता है') },
            { left: bi('Reading', 'पाठ्यांक'), right: bi('Value shown on the scale', 'मापक्रम पर दिखा मान') },
          ],
        },
        {
          prompt: bi('Match the thermometer with its use.', 'तापमापी को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Clinical', 'डॉक्टरी'), right: bi('Body temperature', 'शरीर का ताप') },
            { left: bi('Laboratory', 'प्रयोगशाला'), right: bi('Many other purposes', 'कई अन्य कार्य') },
            { left: bi('Room thermometer', 'कक्ष-तापमापी'), right: bi('Approximate room temperature', 'कक्ष का लगभग ताप') },
            { left: bi('Infrared', 'अवरक्त'), right: bi('Measures without touching', 'बिना छुए मापता है') },
          ],
        },
        {
          prompt: bi('Match the unit with its symbol.', 'मात्रक को उसके संकेत से मिलाओ।'),
          pairs: [
            { left: bi('degree Celsius', 'डिग्री सेल्सियस'), right: same('°C') },
            { left: bi('degree Fahrenheit', 'डिग्री फारेनहाइट'), right: same('°F') },
            { left: bi('kelvin', 'केल्विन'), right: same('K') },
          ],
        },
        {
          prompt: bi('Match each fact with its number.', 'हर तथ्य को उसकी संख्या से मिलाओ।'),
          pairs: [
            { left: bi('Normal body temperature', 'सामान्य शरीर का ताप'), right: same('37.0 °C') },
            { left: bi('The same in Fahrenheit', 'फारेनहाइट में वही ताप'), right: same('98.6 °F') },
            { left: bi('Range of lab thermometer', 'प्रयोगशाला तापमापी का परिसर'), right: bi('-10 °C to 110 °C', '-10 °C से 110 °C') },
            { left: bi('Number added for kelvin', 'केल्विन के लिए जोड़ी संख्या'), right: same('273.15') },
          ],
        },
        {
          prompt: bi('Match the thing with its fact.', 'वस्तु को उसके तथ्य से मिलाओ।'),
          pairs: [
            { left: bi('Mercury', 'पारा'), right: bi('Very poisonous', 'अत्यधिक विषैला') },
            { left: bi('Digital thermometer', 'अंकीय तापमापी'), right: bi('Runs on a battery', 'बैटरी से चलता है') },
            { left: bi('Laboratory thermometer', 'प्रयोगशाला तापमापी'), right: bi('Can break if hit', 'टकराने पर टूट सकता है') },
            { left: bi('Weather report', 'मौसम रिपोर्ट'), right: bi('Highest and lowest air temperature', 'अधिकतम और न्यूनतम वायु ताप') },
          ],
        },
      ],
    },
    {
      id: 'science-ch7-sort',
      kind: 'sort',
      title: bi('Sort the facts', 'तथ्यों को बाँटो'),
      rounds: [
        {
          prompt: bi('Which thermometer does each fact tell about?', 'हर तथ्य किस तापमापी के बारे में है?'),
          bins: [bi('Clinical thermometer', 'डॉक्टरी थर्मामीटर'), bi('Laboratory thermometer', 'प्रयोगशाला तापमापी')],
          items: [
            { text: bi('Measures body temperature', 'शरीर का ताप मापता है'), bin: 0 },
            { text: bi('Kept under the tongue', 'जीभ के नीचे रखा जाता है'), bin: 0 },
            { text: bi('Runs on a battery', 'बैटरी से चलता है'), bin: 0 },
            { text: bi('Range -10 °C to 110 °C', 'परिसर -10 °C से 110 °C'), bin: 1 },
            { text: bi('Liquid column in a glass tube', 'काँच की नली में द्रव स्तंभ'), bin: 1 },
            { text: bi('Used for water and many things', 'जल और अन्य वस्तुओं के लिए'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which scale does each value belong to?', 'हर मान किस मापक्रम का है?'),
          bins: [bi('Celsius', 'सेल्सियस'), bi('Fahrenheit', 'फारेनहाइट'), bi('Kelvin', 'केल्विन')],
          items: [
            { text: same('37.0 °C'), bin: 0 },
            { text: same('110 °C'), bin: 0 },
            { text: same('98.6 °F'), bin: 1 },
            { text: same('104 °F'), bin: 1 },
            { text: same('310.15 K'), bin: 2 },
            { text: same('273.15 K'), bin: 2 },
          ],
        },
        {
          prompt: bi('Is this the right way to use a laboratory thermometer?', 'क्या प्रयोगशाला तापमापी इस प्रकार प्रयोग करना सही है?'),
          bins: [bi('Right way', 'सही तरीका'), bi('Wrong way', 'गलत तरीका')],
          items: [
            { text: bi('Bulb fully in the water', 'बल्ब पूरा जल में'), bin: 0 },
            { text: bi('Thermometer held upright', 'तापमापी ऊर्ध्वाधर'), bin: 0 },
            { text: bi('Eye level with the column', 'आँख स्तंभ की सीध में'), bin: 0 },
            { text: bi('Bulb touching the beaker bottom', 'बल्ब बीकर की तली को छूता'), bin: 1 },
            { text: bi('Held by the bulb', 'बल्ब से पकड़ना'), bin: 1 },
            { text: bi('Reading after taking it out', 'बाहर निकालकर पढ़ना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Safe or not safe with a digital thermometer?', 'अंकीय तापमापी के साथ क्या सुरक्षित है?'),
          bins: [bi('Do this', 'यह करो'), bi('Do not do this', 'यह मत करो')],
          items: [
            { text: bi('Read the instruction booklet', 'निर्देश पुस्तिका पढ़ना'), bin: 0 },
            { text: bi('Wash the tip before and after', 'पहले और बाद में अग्रभाग धोना'), bin: 0 },
            { text: bi('Let water fall on the display', 'प्रदर्श पर जल पड़ने देना'), bin: 1 },
            { text: bi('Hold it by the tip', 'अग्रभाग से पकड़ना'), bin: 1 },
            { text: bi('Press reset before use', 'उपयोग से पहले रीसेट करना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Can a clinical thermometer measure it?', 'क्या डॉक्टरी थर्मामीटर इसे माप सकता है?'),
          bins: [bi('Can measure', 'माप सकता है'), bi('Cannot measure', 'नहीं माप सकता')],
          items: [
            { text: bi('A child’s body', 'बच्चे का शरीर'), bin: 0 },
            { text: bi('A friend with fever', 'ज्वर वाला मित्र'), bin: 0 },
            { text: bi('Your own body', 'अपना शरीर'), bin: 0 },
            { text: bi('Boiling water', 'उबलता जल'), bin: 1 },
            { text: bi('Melting ice', 'पिघलती बर्फ'), bin: 1 },
          ],
          why: bi('Boiling water and ice are outside its range.', 'उबलता जल और बर्फ उसकी मापन-सीमा के बाहर हैं।'),
        },
      ],
    },
  ],
};
