/**
 * Chapter games for Class 4 Arts, chapter 3: Aqua World (जलीय जीवन). Book: Bansuri, debu103.pdf / dhbu103.pdf.
 * Game ids start with `c4-arts-ch3-`. Test: __tests__/chapterGames/class4/arts/ch3.test.ts.
 * The games test the lines of water, the patterns on water animals, reflections, the book's underwater
 * professionals, kolams and the hanging mobile.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { arc, glyph } from '@/lineart/gen/figures';
import { deer, ellipse, fishKolam, kolamDots, octopus, paperFish, upsideDown } from '@/lineart/gen/class4/arts/ch1to8-kit';
import {
  ANIMAL_PATTERNS,
  FISH_KOLAM_STEPS,
  JOBS,
  KOLAM_MATERIALS,
  MOBILE_STEPS,
  REFLECTION_STEPS,
  WATER_LINES,
} from '@/lineart/lessons/class4/arts/ch3';

const drops = WATER_LINES[0].name;
const ripples = WATER_LINES[1].name;
const waves = WATER_LINES[2].name;
const scales = ANIMAL_PATTERNS[0].pattern;
const plates = ANIMAL_PATTERNS[1].pattern;
const spiral = ANIMAL_PATTERNS[2].pattern;

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 3,
  topicId: 'class4.arts.3',
  games: [
    {
      id: 'c4-arts-ch3-look-quiz',
      kind: 'quiz',
      title: bi('Water world quiz', 'जलीय जीवन: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does this picture show?', 'यह चित्र क्या दिखाता है?'),
          options: [waves, ripples, drops],
          answer: 1,
          why: bi('Rings, one inside another, spread out from where a pebble fell.', 'एक के अंदर एक घेरे वहाँ से फैलते हैं जहाँ कंकड़ गिरा।'),
          scene: picture(d => [1, 2, 3, 4].forEach(i => d.poly(ellipse([160, 120], 30 * i, 11 * i, 32), { role: 'primary', stroke: 2.5 }))),
        },
        {
          question: bi('Which animal has this pattern?', 'किस जीव पर यह पैटर्न होता है?'),
          options: [bi('Fish', 'मछली'), bi('Snail', 'घोंघा'), bi('Octopus', 'ऑक्टोपस')],
          answer: 0,
          why: bi('Rows of small U-shaped curves are a fish\u2019s scales.', 'U जैसे छोटे घुमावों की कतारें मछली के शल्क हैं।'),
          scene: picture(d => {
            d.rect([90, 50], [230, 190], { stroke: 2.5 });
            for (let r = 0; r < 6; r++) {
              for (let i = 0; i < 6 - (r % 2); i++) d.path(arc([106 + i * 22 + (r % 2) * 11, 70 + r * 22], 11, 0, 180, 6), { stroke: 1.8 });
            }
          }),
        },
        {
          question: bi('The deer stands at a pond. Which one is its reflection?', 'हिरन तालाब पर खड़ा है। उसका प्रतिबिंब कौन-सा है?'),
          options: [bi('The one upside down', 'जो उल्टा है'), bi('The one in the sky', 'जो आसमान में है'), bi('There is none', 'कोई नहीं')],
          answer: 0,
          why: bi('Still water shows things upside down, like a mirror lying flat.', 'शांत पानी चीज़ों को उल्टा दिखाता है, ज़मीन पर रखे दर्पण जैसा।'),
          scene: picture(d => {
            d.line([30, 120], [290, 120], { stroke: 2.5 });
            glyph(d, deer, { at: [160, 120], size: 46, standing: true });
            glyph(d, upsideDown(deer), { at: [160, 166], size: 46, role: 'primary', dash: true, start: 0.2 });
          }),
        },
        {
          question: bi('What is this floor design called in Tamil Nadu?', 'तमिलनाडु में फ़र्श के इस रेखाचित्र को क्या कहते हैं?'),
          options: [bi('A mobile', 'मोबाइल'), bi('A collage', 'कोलाज'), bi('A kolam', 'कोलम')],
          answer: 2,
          why: bi('A kolam is made of dots and lines on the floor.', 'कोलम फ़र्श पर बिंदुओं और रेखाओं से बनता है।'),
          scene: picture(d => {
            kolamDots(d, [170, 120], 3, 3, 26, { at: 0 });
            fishKolam(d, [170, 120], 26, { at: 0 });
          }),
        },
        {
          question: bi('Which job does the book give the octopus?', 'किताब में ऑक्टोपस को कौन-सा काम दिया गया है?'),
          options: [JOBS[0].job, JOBS[4].job, JOBS[1].job],
          answer: 1,
          why: bi('The book imagines an octopus fashion model.', 'किताब फ़ैशन मॉडल ऑक्टोपस की कल्पना करती है।'),
          scene: picture(d => glyph(d, octopus, { at: [160, 110], size: 70 })),
        },
        {
          question: bi('This paper fish hangs on a thread. What is it part of?', 'यह कागज़ की मछली धागे से लटकी है। यह किसका हिस्सा है?'),
          options: [bi('A kolam', 'कोलम'), bi('A mobile', 'मोबाइल'), bi('A diorama', 'डायोरामा')],
          answer: 1,
          why: bi('A mobile is made of hanging pieces that move in the air.', 'मोबाइल लटकते टुकड़ों से बनता है जो हवा में हिलते हैं।'),
          scene: picture(d => {
            d.line([60, 30], [260, 30], { stroke: 4 });
            d.line([160, 30], [160, 120], { stroke: 1.5 });
            glyph(d, paperFish, { at: [160, 150], size: 40 });
          }),
        },
      ],
    },
    {
      id: 'c4-arts-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: aqua world', 'सही या गलत: जलीय जीवन'),
      rounds: [
        {
          statement: bi('Aqua is another word for water.', 'एक्वा पानी का दूसरा नाम है।'),
          isTrue: true,
          why: bi('That is why a fish tank is called an aquarium.', 'इसीलिए मछलीघर को एक्वेरियम कहते हैं।'),
        },
        {
          statement: bi('Ripples make straight lines.', 'तरंगें सीधी रेखाएँ बनाती हैं।'),
          isTrue: false,
          why: bi('Ripples are rings that spread out, one inside another.', 'तरंगें घेरे हैं जो फैलते हैं, एक के अंदर एक।'),
        },
        {
          statement: bi('In still water, a reflection is upside down.', 'शांत पानी में प्रतिबिंब उल्टा दिखता है।'),
          isTrue: true,
          why: bi('The water acts like a mirror lying flat.', 'पानी ज़मीन पर रखे दर्पण जैसा काम करता है।'),
        },
        {
          statement: bi('A kolam is drawn with rice flour, stone powder or chalk.', 'कोलम चावल के आटे, पत्थर के चूर्ण या चॉक से बनता है।'),
          isTrue: true,
          why: bi('These soft powders make clear lines on a floor.', 'ये बारीक चूर्ण फ़र्श पर साफ़ रेखाएँ बनाते हैं।'),
        },
        {
          statement: bi('In this chapter, a mobile is a phone.', 'इस अध्याय में मोबाइल एक फ़ोन है।'),
          isTrue: false,
          why: bi('Here a mobile is a hanging artwork that moves.', 'यहाँ मोबाइल एक लटकती कलाकृति है जो हिलती है।'),
        },
        {
          statement: bi('A snail shell is a spiral.', 'घोंघे का खोल सर्पिल होता है।'),
          isTrue: true,
          why: bi('Its line goes round and round from the middle.', 'उसकी रेखा बीच से गोल-गोल घूमती है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch3-order',
      kind: 'order',
      title: bi('Steps in order', 'चरण सही क्रम में'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Draw a reflection in water.', 'पानी में प्रतिबिंब बनाओ।'),
          items: [...REFLECTION_STEPS],
          why: bi('Water line, the animal, its upside-down copy, then wavy lines.', 'पानी की रेखा, जीव, उसकी उल्टी नकल, फिर लहरदार रेखाएँ।'),
        },
        {
          prompt: bi('Draw a fish kolam.', 'मछली का कोलम बनाओ।'),
          items: [...FISH_KOLAM_STEPS],
          why: bi('Dots first, then the body line, the tail, and the eye.', 'पहले बिंदु, फिर शरीर की रेखा, पूँछ और आँख।'),
        },
        {
          prompt: bi('Make a mobile.', 'मोबाइल बनाओ।'),
          items: [...MOBILE_STEPS],
          why: bi('Fold the animals, tie threads, tie them to a stick, then hang it.', 'जीव मोड़ो, धागे बाँधो, डंडी से बाँधो, फिर टाँगो।'),
        },
        {
          prompt: bi('What happens when a pebble falls into a pond?', 'तालाब में कंकड़ गिरने पर क्या होता है?'),
          items: [
            bi('The pebble drops in', 'कंकड़ गिरता है'),
            bi('A small ring appears', 'एक छोटा घेरा बनता है'),
            bi('More rings form round it', 'उसके चारों ओर और घेरे बनते हैं'),
            bi('The rings spread out wide', 'घेरे दूर तक फैल जाते हैं'),
          ],
          why: bi('Ripples start small and grow outwards.', 'तरंगें छोटी शुरू होकर बाहर की ओर बढ़ती हैं।'),
        },
        {
          prompt: bi('Make a snake kolam.', 'साँप का कोलम बनाओ।'),
          items: [
            bi('Put a column of dots', 'बिंदुओं की एक कतार बनाओ'),
            bi('Weave one line round them', 'उनके चारों ओर एक रेखा घुमाओ'),
            bi('Weave a second line the other way', 'दूसरी रेखा उल्टी ओर घुमाओ'),
            bi('Add the head and tail', 'सिर और पूँछ बनाओ'),
          ],
          why: bi('The two lines cross between the dots. The head comes last.', 'दोनों रेखाएँ बिंदुओं के बीच काटती हैं। सिर आख़िर में बनता है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch3-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each animal to its job in the book.', 'हर जीव को किताब में दिए उसके काम से मिलाओ।'),
          pairs: JOBS.slice(0, 3).map(j => ({ left: j.animal, right: j.job })),
          why: bi('A teacher crab, a doctor fish and a chef tortoise.', 'शिक्षक केकड़ा, चिकित्सक मछली और रसोइया कछुआ।'),
        },
        {
          prompt: bi('Match each animal to its job in the book.', 'हर जीव को किताब में दिए उसके काम से मिलाओ।'),
          pairs: JOBS.slice(3).map(j => ({ left: j.animal, right: j.job })),
          why: bi('A crocodile actor, an octopus fashion model and a lawyer shark.', 'अभिनेता मगरमच्छ, फ़ैशन मॉडल ऑक्टोपस और वकील शार्क।'),
        },
        {
          prompt: bi('Match the water to its lines.', 'पानी को उसकी रेखाओं से मिलाओ।'),
          pairs: WATER_LINES.map(w => ({ left: w.name, right: w.line })),
          why: bi('Drops are pointed, ripples are rings, waves rise and fall.', 'बूँदें नुकीली, तरंगें घेरे, लहरें उठती-गिरती।'),
        },
        {
          prompt: bi('Match each animal to its pattern.', 'हर जीव को उसके पैटर्न से मिलाओ।'),
          pairs: ANIMAL_PATTERNS.map(a => ({ left: a.animal, right: a.pattern })),
          why: bi('Fish have scales, a tortoise has plates, a snail has a spiral.', 'मछली पर शल्क, कछुए पर परतें, घोंघे पर सर्पिल।'),
        },
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Aqua', 'एक्वा'), right: bi('Water', 'पानी') },
            { left: bi('Kolam', 'कोलम'), right: bi('A floor design', 'फ़र्श का रेखाचित्र') },
            { left: bi('Mobile', 'मोबाइल'), right: bi('A hanging artwork', 'लटकती कलाकृति') },
            { left: bi('Origami', 'ऑरिगामी'), right: bi('Paper folding', 'कागज़ मोड़ना') },
          ],
          why: bi('Each word is a key idea of this chapter.', 'हर शब्द इस अध्याय का एक मुख्य विचार है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch3-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Does it live in water?', 'क्या यह पानी में रहता है?'),
          bins: [bi('Lives in water', 'पानी में रहता है'), bi('Lives on land', 'ज़मीन पर रहता है')],
          items: [
            { text: bi('Fish', 'मछली'), bin: 0 },
            { text: bi('Octopus', 'ऑक्टोपस'), bin: 0 },
            { text: bi('Shark', 'शार्क'), bin: 0 },
            { text: bi('Camel', 'ऊँट'), bin: 1 },
            { text: bi('Horse', 'घोड़ा'), bin: 1 },
            { text: bi('Hen', 'मुर्गी'), bin: 1 },
          ],
          why: bi('Fish, octopuses and sharks are water animals. Camels, horses and hens live on land.', 'मछली, ऑक्टोपस और शार्क जलीय जीव हैं। ऊँट, घोड़ा और मुर्गी ज़मीन पर रहते हैं।'),
        },
        {
          prompt: bi('Can you draw a kolam with it?', 'क्या इससे कोलम बना सकते हो?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            { text: KOLAM_MATERIALS[0], bin: 0 },
            { text: KOLAM_MATERIALS[1], bin: 0 },
            { text: KOLAM_MATERIALS[2], bin: 0 },
            { text: bi('Glue', 'गोंद'), bin: 1 },
            { text: bi('A spoon of water', 'एक चम्मच पानी'), bin: 1 },
          ],
          why: bi('A kolam needs a powder or chalk that leaves a line on the floor.', 'कोलम के लिए चूर्ण या चॉक चाहिए जो फ़र्श पर रेखा छोड़े।'),
        },
        {
          prompt: bi('Can you see a reflection in it?', 'क्या इसमें प्रतिबिंब दिखता है?'),
          bins: [bi('Shows a reflection', 'प्रतिबिंब दिखता है'), bi('Does not', 'नहीं दिखता')],
          items: [
            { text: bi('A mirror', 'दर्पण'), bin: 0 },
            { text: bi('A still pond', 'शांत तालाब'), bin: 0 },
            { text: bi('A shiny steel plate', 'चमकती स्टील की थाली'), bin: 0 },
            { text: bi('A brick', 'ईंट'), bin: 1 },
            { text: bi('A cloth bag', 'कपड़े का थैला'), bin: 1 },
          ],
          why: bi('Smooth, shiny or still surfaces reflect. Rough, dull ones do not.', 'चिकनी, चमकीली या शांत सतहों में प्रतिबिंब दिखता है। खुरदरी, फीकी में नहीं।'),
        },
        {
          prompt: bi('Which pattern is it?', 'यह कौन-सा पैटर्न है?'),
          bins: [scales, spiral],
          items: [
            { text: bi('Rows of U shapes', 'U आकारों की कतारें'), bin: 0 },
            { text: bi('On a fish', 'मछली पर'), bin: 0 },
            { text: bi('Overlapping curves', 'एक-दूसरे पर चढ़े घुमाव'), bin: 0 },
            { text: bi('Round and round', 'गोल-गोल घूमता'), bin: 1 },
            { text: bi('On a snail', 'घोंघे पर'), bin: 1 },
          ],
          why: bi('Scales repeat small curves in rows. A spiral winds out from the middle.', 'शल्क छोटे घुमाव कतारों में दोहराते हैं। सर्पिल बीच से बाहर घूमता है।'),
        },
        {
          prompt: bi('Good to hang on a mobile?', 'क्या मोबाइल पर लटकाने लायक है?'),
          bins: [bi('Light: hang it', 'हल्का: लटकाओ'), bi('Too heavy', 'बहुत भारी')],
          items: [
            { text: bi('Paper fish', 'कागज़ की मछली'), bin: 0 },
            { text: bi('Paper turtle', 'कागज़ का कछुआ'), bin: 0 },
            { text: bi('A feather', 'पंख'), bin: 0 },
            { text: bi('A brick', 'ईंट'), bin: 1 },
            { text: bi('A big stone', 'बड़ा पत्थर'), bin: 1 },
          ],
          why: bi('Light pieces turn and sway in moving air. Heavy ones just hang still.', 'हल्के टुकड़े हवा में घूमते और झूलते हैं। भारी टुकड़े बस लटके रहते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch3-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Aqua is another word for ___.', 'एक्वा ___ का दूसरा नाम है।'),
          options: [bi('water', 'पानी'), bi('sand', 'रेत'), bi('air', 'हवा')],
          answer: 0,
          why: bi('An aquarium is a home with water for fish.', 'एक्वेरियम मछलियों का पानी वाला घर है।'),
        },
        {
          sentence: bi('A fish is covered with ___.', 'मछली का शरीर ___ से ढका होता है।'),
          options: [plates, scales, spiral],
          answer: 1,
          why: bi('Draw scales as rows of small curves.', 'शल्कों को छोटे घुमावों की कतारों में बनाओ।'),
        },
        {
          sentence: bi('A kolam is a design drawn on the ___.', 'कोलम ___ पर बना रेखाचित्र है।'),
          options: [bi('wall', 'दीवार'), bi('floor', 'फ़र्श'), bi('roof', 'छत')],
          answer: 1,
          why: bi('In Tamil Nadu, kolams are drawn on the floor.', 'तमिलनाडु में कोलम फ़र्श पर बनाए जाते हैं।'),
        },
        {
          sentence: bi('Kolams are drawn with dots and ___.', 'कोलम बिंदुओं और ___ से बनते हैं।'),
          options: [bi('lines', 'रेखाओं'), bi('stickers', 'स्टिकरों'), bi('paint', 'रंग')],
          answer: 0,
          why: bi('Lines loop round a grid of dots.', 'रेखाएँ बिंदुओं के जाल के चारों ओर घूमती हैं।'),
        },
        {
          sentence: bi('Folding paper into animals is called ___.', 'कागज़ मोड़कर जीव बनाने को ___ कहते हैं।'),
          options: [bi('collage', 'कोलाज'), bi('frottage', 'फ्रोटाज'), bi('origami', 'ऑरिगामी')],
          answer: 2,
          why: bi('Origami turtles and fish can hang on a mobile.', 'ऑरिगामी कछुए और मछलियाँ मोबाइल पर लटक सकते हैं।'),
        },
      ],
    },
  ],
};
